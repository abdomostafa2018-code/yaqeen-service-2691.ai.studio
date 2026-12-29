package studio.yaqeen.app;

import android.app.Notification;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.util.Log;
import java.io.File;

/**
 * Foreground media playback service for complete native Automatic Adhan playback.
 * Runs independently of WebView/JavaScript, handles WakeLock, AudioFocus,
 * offline cached MP3 playback, HTTPS streaming fallback, and duplicate prevention.
 */
public class YaqeenAdhanService extends Service {

    private static final String TAG = "YaqeenNotif";
    public static final String ACTION_PLAY = "studio.yaqeen.app.ACTION_PLAY_ADHAN";
    public static final String ACTION_STOP = "studio.yaqeen.app.ACTION_STOP_ADHAN";

    public static final String EXTRA_ALARM_KEY = "alarm_key";
    public static final String EXTRA_VOICE_ID = "voice_id";
    public static final String EXTRA_VOICE_URL = "voice_url";
    public static final String EXTRA_LABEL = "label";
    public static final String EXTRA_IS_PREVIEW = "is_preview";

    private static final int NOTIFICATION_ID = 708001;
    private static final long MAX_PLAYBACK_MS = 6L * 60L * 1000L;
    private static final long DUPLICATE_WINDOW_MS = 90L * 1000L;

    public static final String PREFS_NAME = "yaqeen_native_prefs";
    public static final String KEY_LAST_ADHAN_RESULT = "last_adhan_result";
    public static final String KEY_LAST_ADHAN_AT = "last_adhan_at";
    public static final String KEY_LAST_PLAYED_KEY = "last_played_alarm_key";
    public static final String KEY_LAST_PLAYED_AT = "last_played_alarm_at";

    private MediaPlayer mediaPlayer;
    private AudioManager audioManager;
    private AudioFocusRequest focusRequest;
    private PowerManager.WakeLock wakeLock;
    private Handler handler;
    private boolean isPlayingNow = false;
    private String currentAlarmKey = "";
    private String currentSourceMode = "none";

    private final Runnable safetyStopRunnable = new Runnable() {
        @Override
        public void run() {
            stopPlayback("timeout");
        }
    };

    private final AudioManager.OnAudioFocusChangeListener focusChangeListener =
        new AudioManager.OnAudioFocusChangeListener() {
            @Override
            public void onAudioFocusChange(int focusChange) {
                try {
                    if (focusChange == AudioManager.AUDIOFOCUS_LOSS) {
                        stopPlayback("interrupted");
                    } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
                        if (mediaPlayer != null && mediaPlayer.isPlaying()) {
                            mediaPlayer.pause();
                        }
                    } else if (focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT_CAN_DUCK) {
                        if (mediaPlayer != null) {
                            mediaPlayer.setVolume(0.35f, 0.35f);
                        }
                    } else if (focusChange == AudioManager.AUDIOFOCUS_GAIN) {
                        if (mediaPlayer != null) {
                            mediaPlayer.setVolume(1.0f, 1.0f);
                            if (isPlayingNow && !mediaPlayer.isPlaying()) {
                                mediaPlayer.start();
                            }
                        }
                    }
                } catch (Throwable ignored) {
                    // ignore audio focus race errors
                }
            }
        };

    @Override
    public void onCreate() {
        super.onCreate();
        handler = new Handler(Looper.getMainLooper());
        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        try {
            YaqeenNotificationChannels.ensureAll(this);
        } catch (Throwable ignored) {
            // keep going
        }
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null) {
            stopSelf(startId);
            return START_NOT_STICKY;
        }
        String action = intent.getAction();
        if (ACTION_STOP.equals(action)) {
            stopPlayback("stopped-by-user");
            return START_NOT_STICKY;
        }
        if (!ACTION_PLAY.equals(action)) {
            stopSelf(startId);
            return START_NOT_STICKY;
        }

        String alarmKey = safeStr(intent.getStringExtra(EXTRA_ALARM_KEY));
        String voiceId = YaqeenAdhanScheduler.sanitizeVoiceId(intent.getStringExtra(EXTRA_VOICE_ID));
        String voiceUrl = safeStr(intent.getStringExtra(EXTRA_VOICE_URL));
        String label = safeStr(intent.getStringExtra(EXTRA_LABEL));
        boolean isPreview = intent.getBooleanExtra(EXTRA_IS_PREVIEW, false);
        if (label.isEmpty()) {
            label = "حان الآن موعد الأذان";
        }

        // Prevent duplicate playback for the same prayer alarm key
        if (!isPreview && !alarmKey.isEmpty() && isDuplicate(alarmKey)) {
            recordResult("skipped-duplicate:" + alarmKey);
            stopSelf(startId);
            return START_NOT_STICKY;
        }

        startAsForeground(label);
        markPlayed(alarmKey, isPreview);
        startAdhanPlayback(voiceId, voiceUrl, label, alarmKey);
        return START_NOT_STICKY;
    }

    private boolean isDuplicate(String alarmKey) {
        try {
            if (isPlayingNow && alarmKey.equals(currentAlarmKey)) {
                return true;
            }
            SharedPreferences prefs = getSharedPreferences(PREFS_NAME, MODE_PRIVATE);
            String lastKey = prefs.getString(KEY_LAST_PLAYED_KEY, "");
            long lastAt = prefs.getLong(KEY_LAST_PLAYED_AT, 0L);
            return alarmKey.equals(lastKey) && (System.currentTimeMillis() - lastAt) < DUPLICATE_WINDOW_MS;
        } catch (Throwable ignored) {
            return false;
        }
    }

    private void markPlayed(String alarmKey, boolean isPreview) {
        currentAlarmKey = alarmKey;
        if (isPreview || alarmKey.isEmpty()) {
            return;
        }
        try {
            getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
                .edit()
                .putString(KEY_LAST_PLAYED_KEY, alarmKey)
                .putLong(KEY_LAST_PLAYED_AT, System.currentTimeMillis())
                .apply();
        } catch (Throwable ignored) {
            // ignore
        }
    }

    private void startAsForeground(String label) {
        int iconRes = getResources().getIdentifier("ic_stat_yaqeen", "drawable", getPackageName());
        if (iconRes == 0) {
            iconRes = android.R.drawable.ic_lock_idle_alarm;
        }

        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }

        Intent openIntent = getPackageManager().getLaunchIntentForPackage(getPackageName());
        PendingIntent contentPi = null;
        if (openIntent != null) {
            openIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
            contentPi = PendingIntent.getActivity(this, 708010, openIntent, piFlags);
        }

        Intent stopIntent = new Intent(this, YaqeenAdhanService.class);
        stopIntent.setAction(ACTION_STOP);
        PendingIntent stopPi = PendingIntent.getService(this, 708011, stopIntent, piFlags);

        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(this, YaqeenNotificationChannels.CHANNEL_MEDIA_PLAYBACK)
            : new Notification.Builder(this);

        builder
            .setSmallIcon(iconRes)
            .setContentTitle(label)
            .setContentText("تشغيل الأذان الكامل — اضغط «إيقاف الأذان» للإيقاف")
            .setOngoing(true)
            .setAutoCancel(false);

        if (contentPi != null) {
            builder.setContentIntent(contentPi);
        }
        builder.addAction(android.R.drawable.ic_media_pause, "إيقاف الأذان", stopPi);

        Notification notification = builder.build();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                startForeground(
                    NOTIFICATION_ID,
                    notification,
                    ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
                );
            } else {
                startForeground(NOTIFICATION_ID, notification);
            }
        } catch (Throwable err) {
            recordResult("failed-foreground:" + shortMsg(err));
            YaqeenAdhanReceiver.postFallbackNotification(
                this,
                label,
                "اضغط لفتح مشغل الأذان والدعاء الآن."
            );
        }
    }

    private void startAdhanPlayback(String voiceId, String voiceUrl, String label, String alarmKey) {
        releaseMediaAndFocus();
        acquireWakeLock();
        requestFocus();

        File localFile = YaqeenAdhanScheduler.getLocalAdhanFile(this, voiceId);
        boolean hasLocal = localFile != null && localFile.exists() && localFile.length() > 1024L;
        String safeRemote = YaqeenAdhanScheduler.isAllowedHttpsUrl(voiceUrl) ? voiceUrl : "";

        if (!hasLocal && safeRemote.isEmpty()) {
            recordResult("failed-no-audio-source");
            YaqeenAdhanReceiver.postFallbackNotification(
                this,
                label,
                "تعذّر تحميل ملف الأذان — اضغط لفتح مشغل الأذان والدعاء."
            );
            stopPlayback("failed-no-audio-source");
            return;
        }

        if (hasLocal) {
            currentSourceMode = "local";
            prepareAndPlay(localFile.getAbsolutePath(), safeRemote, true, label);
        } else {
            currentSourceMode = "stream";
            prepareAndPlay(safeRemote, "", false, label);
        }
    }

    private void prepareAndPlay(final String primarySource, final String fallbackRemote, final boolean isLocal, final String label) {
        try {
            mediaPlayer = new MediaPlayer();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                mediaPlayer.setAudioAttributes(
                    new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_ALARM)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build()
                );
            } else {
                mediaPlayer.setAudioStreamType(AudioManager.STREAM_ALARM);
            }
            mediaPlayer.setWakeMode(getApplicationContext(), PowerManager.PARTIAL_WAKE_LOCK);
            mediaPlayer.setDataSource(primarySource);
            mediaPlayer.setOnPreparedListener(new MediaPlayer.OnPreparedListener() {
                @Override
                public void onPrepared(MediaPlayer mp) {
                    try {
                        isPlayingNow = true;
                        mp.setVolume(1.0f, 1.0f);
                        mp.start();
                        recordResult(isLocal ? "playing-local" : "playing-stream");
                        handler.removeCallbacks(safetyStopRunnable);
                        handler.postDelayed(safetyStopRunnable, MAX_PLAYBACK_MS);
                    } catch (Throwable err) {
                        recordResult("failed-start:" + shortMsg(err));
                        YaqeenAdhanReceiver.postFallbackNotification(
                            YaqeenAdhanService.this,
                            label,
                            "اضغط لفتح مشغل الأذان والدعاء."
                        );
                        stopPlayback("failed-start");
                    }
                }
            });
            mediaPlayer.setOnCompletionListener(new MediaPlayer.OnCompletionListener() {
                @Override
                public void onCompletion(MediaPlayer mp) {
                    recordResult(isLocal ? "played-local" : "played-stream");
                    stopPlayback("completed");
                }
            });
            mediaPlayer.setOnErrorListener(new MediaPlayer.OnErrorListener() {
                @Override
                public boolean onError(MediaPlayer mp, int what, int extra) {
                    if (isLocal && !fallbackRemote.isEmpty()) {
                        currentSourceMode = "stream-fallback";
                        releaseMediaPlayerOnly();
                        prepareAndPlay(fallbackRemote, "", false, label);
                        return true;
                    }
                    recordResult("failed-player:" + what + "/" + extra);
                    YaqeenAdhanReceiver.postFallbackNotification(
                        YaqeenAdhanService.this,
                        label,
                        "تعذّر تشغيل صوت الأذان — اضغط لفتح المشغل."
                    );
                    stopPlayback("failed-player");
                    return true;
                }
            });
            mediaPlayer.prepareAsync();
        } catch (Throwable err) {
            if (isLocal && !fallbackRemote.isEmpty()) {
                currentSourceMode = "stream-fallback";
                releaseMediaPlayerOnly();
                prepareAndPlay(fallbackRemote, "", false, label);
                return;
            }
            recordResult("failed-prepare:" + shortMsg(err));
            YaqeenAdhanReceiver.postFallbackNotification(
                this,
                label,
                "تعذّر تشغيل صوت الأذان — اضغط لفتح المشغل."
            );
            stopPlayback("failed-prepare");
        }
    }

    private void requestFocus() {
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build();
                focusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK)
                    .setAudioAttributes(attrs)
                    .setOnAudioFocusChangeListener(focusChangeListener)
                    .build();
                audioManager.requestAudioFocus(focusRequest);
            } else {
                audioManager.requestAudioFocus(
                    focusChangeListener,
                    AudioManager.STREAM_ALARM,
                    AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK
                );
            }
        } catch (Throwable ignored) {
            // proceed with playback even if a custom ROM declines focus request
        }
    }

    private void acquireWakeLock() {
        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            if (pm != null && (wakeLock == null || !wakeLock.isHeld())) {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "yaqeen:adhan_playback");
                wakeLock.setReferenceCounted(false);
                wakeLock.acquire(MAX_PLAYBACK_MS);
            }
        } catch (Throwable ignored) {
            // ignore
        }
    }

    private void releaseMediaPlayerOnly() {
        if (mediaPlayer != null) {
            try {
                if (mediaPlayer.isPlaying()) {
                    mediaPlayer.stop();
                }
            } catch (Throwable ignored) {
                // ignore
            }
            try {
                mediaPlayer.reset();
            } catch (Throwable ignored) {
                // ignore
            }
            try {
                mediaPlayer.release();
            } catch (Throwable ignored) {
                // ignore
            }
            mediaPlayer = null;
        }
    }

    private void releaseMediaAndFocus() {
        handler.removeCallbacks(safetyStopRunnable);
        isPlayingNow = false;
        releaseMediaPlayerOnly();
        try {
            if (audioManager != null) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && focusRequest != null) {
                    audioManager.abandonAudioFocusRequest(focusRequest);
                    focusRequest = null;
                } else {
                    audioManager.abandonAudioFocus(focusChangeListener);
                }
            }
        } catch (Throwable ignored) {
            // ignore
        }
        try {
            if (wakeLock != null && wakeLock.isHeld()) {
                wakeLock.release();
            }
        } catch (Throwable ignored) {
            // ignore
        }
        wakeLock = null;
    }

    private void stopPlayback(String reason) {
        if ("stopped-by-user".equals(reason) || "interrupted".equals(reason) || "timeout".equals(reason)) {
            recordResult(reason + ":" + currentSourceMode);
        }
        releaseMediaAndFocus();
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                stopForeground(STOP_FOREGROUND_REMOVE);
            } else {
                stopForeground(true);
            }
        } catch (Throwable ignored) {
            // ignore
        }
        stopSelf();
    }

    private void recordResult(String result) {
        if (result != null && result.startsWith("failed")) {
            Log.e(TAG, "YaqeenAdhanService: " + result);
        } else {
            Log.i(TAG, "YaqeenAdhanService: " + result);
        }
        try {
            getSharedPreferences(PREFS_NAME, MODE_PRIVATE)
                .edit()
                .putString(KEY_LAST_ADHAN_RESULT, result.length() > 120 ? result.substring(0, 120) : result)
                .putLong(KEY_LAST_ADHAN_AT, System.currentTimeMillis())
                .apply();
        } catch (Throwable err) {
            Log.w(TAG, "Failed persisting adhan service result: " + err.getClass().getSimpleName());
        }
    }

    private static String safeStr(String s) {
        return s == null ? "" : s.trim();
    }

    private static String shortMsg(Throwable t) {
        if (t == null) return "err";
        String m = t.getClass().getSimpleName();
        return m == null ? "err" : m;
    }

    @Override
    public void onDestroy() {
        releaseMediaAndFocus();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
