package studio.yaqeen.app;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.Locale;
import java.util.Set;

/**
 * Exposes safe native Android utilities to the Yaqeen WebView as `window.YaqeenNative`.
 * Connects JS prayer schedules to native AlarmManager Adhan playback, offline caching,
 * native Android Arabic TextToSpeech (reliable in WebView), battery-optimization checks,
 * and system settings screens.
 */
public class YaqeenNativeBridge {

    private static final String[] MALE_VOICE_HINTS = new String[] {
        "maged", "majed", "tarik", "tariq", "naayf", "nayef", "hamza",
        "omar", "karim", "ali", "ahmad", "ahmed", "yousef", "hassan",
        "khaled", "khalid", "faisal", "male", "ard-network", "arc-local"
    };

    private static final String[] FEMALE_VOICE_HINTS = new String[] {
        "hoda", "zaynab", "zeina", "salma", "laila", "mona", "mariam",
        "amira", "fatima", "nora", "sara", "female", "ara-local"
    };

    private final Activity activity;
    private final Object ttsLock = new Object();
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private volatile boolean ttsInitializing = false;
    private volatile boolean hasArabicVoice = false;
    private String pendingText = null;
    private float pendingRate = 0.92f;
    private float pendingPitch = 0.88f;
    private AudioManager audioManager;
    private AudioFocusRequest ttsFocusRequest;

    public YaqeenNativeBridge(Activity activity) {
        this.activity = activity;
        try {
            this.audioManager = (AudioManager) activity.getApplicationContext().getSystemService(Context.AUDIO_SERVICE);
        } catch (Throwable ignored) {
            this.audioManager = null;
        }
    }

    private void ensureTtsInitialized() {
        synchronized (ttsLock) {
            if (ttsReady && tts != null) return;
            if (ttsInitializing) return;
            ttsInitializing = true;
            try {
                final Context appCtx = activity.getApplicationContext();
                tts = new TextToSpeech(appCtx, new TextToSpeech.OnInitListener() {
                    @Override
                    public void onInit(int status) {
                        synchronized (ttsLock) {
                            ttsInitializing = false;
                            if (status != TextToSpeech.SUCCESS || tts == null) {
                                ttsReady = false;
                                hasArabicVoice = false;
                                return;
                            }
                            try {
                                configureArabicTts(tts);
                                attachTtsListener(tts);
                                ttsReady = true;
                                if (pendingText != null && !pendingText.trim().isEmpty()) {
                                    String toSpeak = pendingText;
                                    float r = pendingRate;
                                    float p = pendingPitch;
                                    pendingText = null;
                                    speakInternal(toSpeak, r, p);
                                }
                            } catch (Throwable ignored) {
                                ttsReady = false;
                            }
                        }
                    }
                });
            } catch (Throwable ignored) {
                ttsInitializing = false;
                ttsReady = false;
            }
        }
    }

    private void configureArabicTts(TextToSpeech engine) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            AudioAttributes attrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_MEDIA)
                .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                .build();
            engine.setAudioAttributes(attrs);
        }

        Locale[] preferredLocales = new Locale[] {
            new Locale("ar", "SA"),
            new Locale("ar", "EG"),
            new Locale("ar", "AE"),
            new Locale("ar")
        };

        boolean localeSet = false;
        for (Locale loc : preferredLocales) {
            try {
                int avail = engine.isLanguageAvailable(loc);
                if (avail >= TextToSpeech.LANG_AVAILABLE) {
                    engine.setLanguage(loc);
                    localeSet = true;
                    break;
                }
            } catch (Throwable ignored) {
                // try next Arabic locale
            }
        }
        hasArabicVoice = localeSet;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            try {
                Set<Voice> voices = engine.getVoices();
                if (voices != null && !voices.isEmpty()) {
                    Voice bestMale = null;
                    Voice bestNeutral = null;
                    Voice firstArabic = null;
                    for (Voice v : voices) {
                        if (v == null || v.getLocale() == null) continue;
                        String lang = v.getLocale().getLanguage();
                        if (lang == null || !lang.toLowerCase(Locale.ROOT).startsWith("ar")) continue;
                        hasArabicVoice = true;
                        if (firstArabic == null) firstArabic = v;
                        String name = v.getName() == null ? "" : v.getName().toLowerCase(Locale.ROOT);
                        boolean looksFemale = containsAny(name, FEMALE_VOICE_HINTS);
                        boolean looksMale = containsAny(name, MALE_VOICE_HINTS);
                        if (looksMale && !looksFemale) {
                            if (bestMale == null || (!v.isNetworkConnectionRequired() && bestMale.isNetworkConnectionRequired())) {
                                bestMale = v;
                            }
                        } else if (!looksFemale) {
                            if (bestNeutral == null || (!v.isNetworkConnectionRequired() && bestNeutral.isNetworkConnectionRequired())) {
                                bestNeutral = v;
                            }
                        }
                    }
                    Voice chosen = bestMale != null ? bestMale : (bestNeutral != null ? bestNeutral : firstArabic);
                    if (chosen != null) {
                        engine.setVoice(chosen);
                    }
                }
            } catch (Throwable ignored) {
                // Keep default locale voice
            }
        }
    }

    private static boolean containsAny(String haystack, String[] needles) {
        for (String n : needles) {
            if (haystack.contains(n)) return true;
        }
        return false;
    }

    private void attachTtsListener(TextToSpeech engine) {
        engine.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override
            public void onStart(String utteranceId) {
                // no-op
            }

            @Override
            public void onDone(String utteranceId) {
                abandonTtsFocus();
            }

            @Override
            public void onError(String utteranceId) {
                abandonTtsFocus();
            }

            @Override
            public void onStop(String utteranceId, boolean interrupted) {
                abandonTtsFocus();
            }
        });
    }

    private void requestTtsFocus() {
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build();
                ttsFocusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK)
                    .setAudioAttributes(attrs)
                    .setWillPauseWhenDucked(false)
                    .build();
                audioManager.requestAudioFocus(ttsFocusRequest);
            } else {
                audioManager.requestAudioFocus(
                    null,
                    AudioManager.STREAM_MUSIC,
                    AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK
                );
            }
        } catch (Throwable ignored) {
            // continue even if focus request fails on custom ROM
        }
    }

    private void abandonTtsFocus() {
        if (audioManager == null) return;
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && ttsFocusRequest != null) {
                audioManager.abandonAudioFocusRequest(ttsFocusRequest);
                ttsFocusRequest = null;
            } else {
                audioManager.abandonAudioFocus(null);
            }
        } catch (Throwable ignored) {
            // ignore
        }
    }

    private boolean speakInternal(String text, float rate, float pitch) {
        try {
            float safeRate = Math.max(0.5f, Math.min(1.6f, rate));
            float safePitch = Math.max(0.6f, Math.min(1.4f, pitch));
            tts.setSpeechRate(safeRate);
            tts.setPitch(safePitch);
            requestTtsFocus();
            String uttId = "yaqeen-tts-" + System.currentTimeMillis();
            int rc;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                rc = tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, uttId);
            } else {
                rc = tts.speak(text, TextToSpeech.QUEUE_FLUSH, null);
            }
            return rc == TextToSpeech.SUCCESS;
        } catch (Throwable ignored) {
            abandonTtsFocus();
            return false;
        }
    }

    @JavascriptInterface
    public boolean speakArabic(String text) {
        return speakArabicWithOptions(text, 0.92f, 0.88f);
    }

    @JavascriptInterface
    public boolean speakArabicWithOptions(String text, float rate, float pitch) {
        if (text == null) return false;
        final String clean = text.trim();
        if (clean.isEmpty()) return false;
        synchronized (ttsLock) {
            if (ttsReady && tts != null) {
                return speakInternal(clean, rate, pitch);
            }
            // Queue text until TextToSpeech finishes initializing asynchronously
            pendingText = clean;
            pendingRate = rate;
            pendingPitch = pitch;
        }
        ensureTtsInitialized();
        return true;
    }

    @JavascriptInterface
    public boolean stopSpeech() {
        synchronized (ttsLock) {
            pendingText = null;
            try {
                if (tts != null) {
                    tts.stop();
                }
            } catch (Throwable ignored) {
                // ignore
            }
        }
        abandonTtsFocus();
        return true;
    }

    @JavascriptInterface
    public boolean isTtsReady() {
        return ttsReady;
    }

    @JavascriptInterface
    public boolean hasArabicTtsVoice() {
        return hasArabicVoice;
    }

    public void shutdown() {
        synchronized (ttsLock) {
            pendingText = null;
            ttsReady = false;
            ttsInitializing = false;
            if (tts != null) {
                try {
                    tts.stop();
                    tts.shutdown();
                } catch (Throwable ignored) {
                    // ignore
                }
                tts = null;
            }
        }
        abandonTtsFocus();
    }

    @JavascriptInterface
    public boolean syncAdhanSchedule(String jsonPayload) {
        try {
            YaqeenAdhanScheduler.saveAndSchedule(activity.getApplicationContext(), jsonPayload);
            return true;
        } catch (Throwable err) {
            Log.e("YaqeenNotif", "bridge.syncAdhanSchedule failed", err);
            return false;
        }
    }

    @JavascriptInterface
    public boolean cancelAdhanSchedule() {
        try {
            YaqeenAdhanScheduler.cancelAll(activity.getApplicationContext());
            return true;
        } catch (Throwable err) {
            Log.e("YaqeenNotif", "bridge.cancelAdhanSchedule failed", err);
            return false;
        }
    }

    @JavascriptInterface
    public boolean downloadAdhanAudio(String voiceId, String url) {
        try {
            YaqeenAdhanScheduler.downloadVoiceAsync(activity.getApplicationContext(), voiceId, url);
            return true;
        } catch (Throwable ignored) {
            return false;
        }
    }

    @JavascriptInterface
    public boolean hasLocalAdhanAudio(String voiceId) {
        try {
            return YaqeenAdhanScheduler.hasLocalAdhanAudio(activity.getApplicationContext(), voiceId);
        } catch (Throwable ignored) {
            return false;
        }
    }

    @JavascriptInterface
    public boolean stopAdhan() {
        try {
            Intent intent = new Intent(activity.getApplicationContext(), YaqeenAdhanService.class);
            intent.setAction(YaqeenAdhanService.ACTION_STOP);
            activity.getApplicationContext().startService(intent);
            return true;
        } catch (Throwable ignored) {
            return false;
        }
    }

    @JavascriptInterface
    public boolean previewAdhan(String voiceId, String url, String label) {
        try {
            Intent intent = new Intent(activity.getApplicationContext(), YaqeenAdhanService.class);
            intent.setAction(YaqeenAdhanService.ACTION_PLAY);
            intent.putExtra(YaqeenAdhanService.EXTRA_ALARM_KEY, "preview-" + System.currentTimeMillis());
            intent.putExtra(YaqeenAdhanService.EXTRA_VOICE_ID, voiceId);
            intent.putExtra(YaqeenAdhanService.EXTRA_VOICE_URL, url);
            intent.putExtra(YaqeenAdhanService.EXTRA_LABEL, label);
            intent.putExtra(YaqeenAdhanService.EXTRA_IS_PREVIEW, true);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                activity.getApplicationContext().startForegroundService(intent);
            } else {
                activity.getApplicationContext().startService(intent);
            }
            return true;
        } catch (Throwable ignored) {
            return false;
        }
    }

    @JavascriptInterface
    public String getLastAdhanStatus() {
        try {
            return YaqeenAdhanScheduler.getStatusJson(activity.getApplicationContext());
        } catch (Throwable ignored) {
            return "{}";
        }
    }

    @JavascriptInterface
    public boolean canScheduleExactAlarms() {
        try {
            return YaqeenReminderScheduler.canScheduleExactAlarms(activity.getApplicationContext());
        } catch (Throwable err) {
            Log.w("YaqeenNotif", "bridge.canScheduleExactAlarms failed", err);
            return false;
        }
    }

    @JavascriptInterface
    public String syncReminderSchedule(String jsonPayload) {
        try {
            return YaqeenReminderScheduler.saveAndSchedule(activity.getApplicationContext(), jsonPayload);
        } catch (Throwable err) {
            Log.e("YaqeenNotif", "bridge.syncReminderSchedule failed", err);
            return "{\"ok\":false,\"count\":0,\"error\":\"bridge-error\"}";
        }
    }

    @JavascriptInterface
    public boolean cancelReminderSchedule() {
        try {
            YaqeenReminderScheduler.cancelAll(activity.getApplicationContext());
            return true;
        } catch (Throwable err) {
            Log.e("YaqeenNotif", "bridge.cancelReminderSchedule failed", err);
            return false;
        }
    }

    @JavascriptInterface
    public String scheduleTestAlarm60s(String title, String body, String channelId) {
        try {
            return YaqeenReminderScheduler.scheduleTestAlarm60s(
                activity.getApplicationContext(),
                title,
                body,
                channelId
            );
        } catch (Throwable err) {
            Log.e("YaqeenNotif", "bridge.scheduleTestAlarm60s failed", err);
            return "{\"ok\":false,\"error\":\"bridge-error\"}";
        }
    }

    @JavascriptInterface
    public String getReminderScheduleSummary() {
        try {
            return YaqeenReminderScheduler.getSummaryJson(activity.getApplicationContext());
        } catch (Throwable err) {
            Log.w("YaqeenNotif", "bridge.getReminderScheduleSummary failed", err);
            return "{}";
        }
    }

    @JavascriptInterface
    public String getNativeStoredScheduleJson() {
        try {
            return YaqeenReminderScheduler.getStoredScheduleSnapshotJson(activity.getApplicationContext());
        } catch (Throwable err) {
            Log.w("YaqeenNotif", "bridge.getNativeStoredScheduleJson failed", err);
            return "{\"available\":false,\"error\":\"bridge-error\"}";
        }
    }

    @JavascriptInterface
    public void recordRunNativeSync(int scheduledCount, String errorMsg) {
        try {
            YaqeenReminderScheduler.recordRunNativeSync(activity.getApplicationContext(), scheduledCount, errorMsg);
        } catch (Throwable err) {
            Log.w("YaqeenNotif", "bridge.recordRunNativeSync failed", err);
        }
    }

    @JavascriptInterface
    public boolean isIgnoringBatteryOptimizations() {
        try {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
                return true;
            }
            PowerManager pm = (PowerManager) activity.getSystemService(Activity.POWER_SERVICE);
            return pm != null && pm.isIgnoringBatteryOptimizations(activity.getPackageName());
        } catch (Throwable ignored) {
            return false;
        }
    }

    @JavascriptInterface
    public boolean openNotificationSettings() {
        try {
            Intent intent = new Intent();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                intent.setAction(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
                intent.putExtra(Settings.EXTRA_APP_PACKAGE, activity.getPackageName());
            } else {
                intent.setAction(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                intent.setData(Uri.parse("package:" + activity.getPackageName()));
            }
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(intent);
            return true;
        } catch (Throwable ignored) {
            return false;
        }
    }

    @JavascriptInterface
    public boolean openBatterySettings() {
        try {
            Intent intent;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                intent = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
            } else {
                intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                intent.setData(Uri.parse("package:" + activity.getPackageName()));
            }
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(intent);
            return true;
        } catch (Throwable ignored) {
            try {
                Intent fallback = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                fallback.setData(Uri.parse("package:" + activity.getPackageName()));
                fallback.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(fallback);
                return true;
            } catch (Throwable ignored2) {
                return false;
            }
        }
    }

    @JavascriptInterface
    public boolean openExactAlarmSettings() {
        try {
            Intent intent;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                intent = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM);
                intent.setData(Uri.parse("package:" + activity.getPackageName()));
            } else {
                intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                intent.setData(Uri.parse("package:" + activity.getPackageName()));
            }
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(intent);
            return true;
        } catch (Throwable ignored) {
            try {
                Intent fallback = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                fallback.setData(Uri.parse("package:" + activity.getPackageName()));
                fallback.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(fallback);
                return true;
            } catch (Throwable ignored2) {
                return false;
            }
        }
    }

    @JavascriptInterface
    public void setNavigationBarColor(final String colorHex, final boolean lightIcons) {
        activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.LOLLIPOP) return;
                    Window window = activity.getWindow();
                    if (window == null) return;
                    window.setNavigationBarColor(Color.parseColor(colorHex));
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        View decor = window.getDecorView();
                        int flags = decor.getSystemUiVisibility();
                        if (lightIcons) {
                            flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                        } else {
                            flags &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                        }
                        decor.setSystemUiVisibility(flags);
                    }
                } catch (Throwable ignored) {
                    // ignore
                }
            }
        });
    }

    @JavascriptInterface
    public String getMissingRawSoundsJson() {
        String[] required = new String[] {
            "adhan",
            "prayer_reminder",
            "salawat",
            "istighfar",
            "dhikr"
        };
        StringBuilder sb = new StringBuilder("[");
        boolean first = true;
        Context appCtx = activity.getApplicationContext();
        for (String name : required) {
            if (!YaqeenNotificationChannels.hasRawSound(appCtx, name)) {
                if (!first) sb.append(",");
                sb.append("\"").append(name).append("\"");
                first = false;
            }
        }
        sb.append("]");
        return sb.toString();
    }

    @JavascriptInterface
    public boolean saveImageToGallery(String base64DataUrl, String filename, String mimeType) {
        if (base64DataUrl == null || base64DataUrl.trim().isEmpty()) {
            return false;
        }
        try {
            String rawBase64 = base64DataUrl;
            int commaIdx = base64DataUrl.indexOf(',');
            if (commaIdx >= 0) {
                rawBase64 = base64DataUrl.substring(commaIdx + 1);
            }
            byte[] bytes = Base64.decode(rawBase64, Base64.DEFAULT);
            String safeName = (filename == null || filename.trim().isEmpty())
                ? "yaqeen-image.png"
                : filename.replaceAll("[^a-zA-Z0-9._-]", "_");
            String safeMime = (mimeType == null || mimeType.trim().isEmpty())
                ? "image/png"
                : mimeType;

            Context appCtx = activity.getApplicationContext();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentResolver resolver = appCtx.getContentResolver();
                ContentValues values = new ContentValues();
                values.put(MediaStore.MediaColumns.DISPLAY_NAME, safeName);
                values.put(MediaStore.MediaColumns.MIME_TYPE, safeMime);
                values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Yaqeen");
                values.put(MediaStore.MediaColumns.IS_PENDING, 1);

                Uri uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                if (uri == null) return false;
                try (OutputStream out = resolver.openOutputStream(uri)) {
                    if (out == null) return false;
                    out.write(bytes);
                    out.flush();
                }
                values.clear();
                values.put(MediaStore.MediaColumns.IS_PENDING, 0);
                resolver.update(uri, values, null, null);
                return true;
            } else {
                File dir = new File(
                    Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES),
                    "Yaqeen"
                );
                if (!dir.exists() && !dir.mkdirs()) return false;
                File outFile = new File(dir, safeName);
                try (FileOutputStream fos = new FileOutputStream(outFile)) {
                    fos.write(bytes);
                    fos.flush();
                }
                Intent scanIntent = new Intent(Intent.ACTION_MEDIA_SCANNER_SCAN_FILE);
                scanIntent.setData(Uri.fromFile(outFile));
                appCtx.sendBroadcast(scanIntent);
                return true;
            }
        } catch (Throwable ignored) {
            return false;
        }
    }
}
