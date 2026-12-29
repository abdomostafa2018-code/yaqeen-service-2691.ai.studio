package studio.yaqeen.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.PowerManager;
import android.util.Log;

/**
 * Fires native Automatic Adhan playback via YaqeenAdhanService when AlarmManager
 * triggers, and restores saved Adhan alarms after boot, update, timezone, clock,
 * or exact-alarm permission changes.
 */
public class YaqeenAdhanReceiver extends BroadcastReceiver {

    private static final String TAG = "YaqeenNotif";
    public static final String ACTION_FIRE_ADHAN = "studio.yaqeen.app.ACTION_FIRE_ADHAN";
    private static final int FALLBACK_NOTIFICATION_ID = 708002;

    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) return;
        String action = intent.getAction();
        if (action == null) return;

        try {
            YaqeenNotificationChannels.ensureAll(context);
        } catch (Throwable err) {
            Log.w(TAG, "ensureAll in YaqeenAdhanReceiver failed: " + err.getClass().getSimpleName(), err);
        }

        if (Intent.ACTION_BOOT_COMPLETED.equals(action)
            || Intent.ACTION_LOCKED_BOOT_COMPLETED.equals(action)
            || "android.intent.action.USER_UNLOCKED".equals(action)
            || "android.intent.action.QUICKBOOT_POWERON".equals(action)
            || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)
            || Intent.ACTION_TIME_CHANGED.equals(action)
            || Intent.ACTION_TIMEZONE_CHANGED.equals(action)
            || Intent.ACTION_DATE_CHANGED.equals(action)
            || AlarmManager.ACTION_SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED.equals(action)) {
            if (YaqeenReminderScheduler.isUserUnlocked(context)) {
                YaqeenAdhanScheduler.restoreAll(context);
            } else {
                Log.w(TAG, "Skipping adhan restore while user storage is locked (" + action + ")");
            }
            return;
        }

        if (!ACTION_FIRE_ADHAN.equals(action)) {
            return;
        }

        String label = intent.getStringExtra(YaqeenAdhanService.EXTRA_LABEL);
        if (label == null || label.trim().isEmpty()) {
            label = "حان الآن موعد الأذان";
        }

        PowerManager.WakeLock wakeLock = null;
        try {
            PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
            if (pm != null) {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "yaqeen:adhan_receiver");
                wakeLock.setReferenceCounted(false);
                wakeLock.acquire(10_000L);
            }
        } catch (Throwable err) {
            Log.w(TAG, "Adhan receiver WakeLock failed: " + err.getClass().getSimpleName());
            wakeLock = null;
        }

        try {
            SharedPreferences prefs = context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE);
            if (!prefs.getBoolean("adhan_auto_play", true)) {
                postFallbackNotification(context, label, "حان الآن موعد الأذان — اضغط لفتح مشغل الأذان والدعاء.");
                return;
            }

            Intent serviceIntent = new Intent(context, YaqeenAdhanService.class);
            serviceIntent.setAction(YaqeenAdhanService.ACTION_PLAY);
            serviceIntent.putExtra(
                YaqeenAdhanService.EXTRA_ALARM_KEY,
                intent.getStringExtra(YaqeenAdhanService.EXTRA_ALARM_KEY)
            );
            serviceIntent.putExtra(
                YaqeenAdhanService.EXTRA_VOICE_ID,
                intent.getStringExtra(YaqeenAdhanService.EXTRA_VOICE_ID)
            );
            serviceIntent.putExtra(
                YaqeenAdhanService.EXTRA_VOICE_URL,
                intent.getStringExtra(YaqeenAdhanService.EXTRA_VOICE_URL)
            );
            serviceIntent.putExtra(YaqeenAdhanService.EXTRA_LABEL, label);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(serviceIntent);
            } else {
                context.startService(serviceIntent);
            }
        } catch (Throwable err) {
            Log.e(TAG, "Failed starting YaqeenAdhanService; posting fallback notification", err);
            postFallbackNotification(context, label, "اضغط لفتح مشغل الأذان والدعاء الآن.");
            try {
                context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                    .edit()
                    .putString(
                        YaqeenAdhanService.KEY_LAST_ADHAN_RESULT,
                        "failed-receiver:" + err.getClass().getSimpleName()
                    )
                    .putLong(YaqeenAdhanService.KEY_LAST_ADHAN_AT, System.currentTimeMillis())
                    .apply();
            } catch (Throwable ignored) {
                // ignore
            }
        } finally {
            try {
                YaqeenAdhanScheduler.ensureNextArmed(context);
            } catch (Throwable err) {
                Log.e(TAG, "ensureNextArmed failed in YaqeenAdhanReceiver", err);
            }
            try {
                if (wakeLock != null && wakeLock.isHeld()) {
                    wakeLock.release();
                }
            } catch (Throwable err) {
                Log.w(TAG, "Adhan receiver WakeLock release failed: " + err.getClass().getSimpleName());
            }
        }
    }

    public static void postFallbackNotification(Context context, String title, String body) {
        try {
            YaqeenNotificationChannels.ensureAll(context);
            NotificationManager manager =
                (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (manager == null) {
                Log.w(TAG, "NotificationManager unavailable for adhan fallback");
                return;
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N && !manager.areNotificationsEnabled()) {
                Log.w(TAG, "Notifications disabled; skipping adhan fallback notification");
                return;
            }

            int iconRes = context.getResources().getIdentifier("ic_stat_yaqeen", "drawable", context.getPackageName());
            if (iconRes == 0) {
                iconRes = android.R.drawable.ic_lock_idle_alarm;
            }

            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }
            Intent openIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
            PendingIntent contentPi = null;
            if (openIntent != null) {
                openIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                contentPi = PendingIntent.getActivity(context, 708012, openIntent, piFlags);
            }

            Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(context, YaqeenNotificationChannels.CHANNEL_ADHAN)
                : new Notification.Builder(context);

            builder
                .setSmallIcon(iconRes)
                .setContentTitle(title)
                .setContentText(body)
                .setAutoCancel(true);

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                builder.setVisibility(Notification.VISIBILITY_PUBLIC);
                builder.setCategory(Notification.CATEGORY_ALARM);
            }
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
                builder.setPriority(Notification.PRIORITY_HIGH);
                builder.setDefaults(Notification.DEFAULT_ALL);
            }
            if (contentPi != null) {
                builder.setContentIntent(contentPi);
            }

            manager.notify(FALLBACK_NOTIFICATION_ID, builder.build());
        } catch (Throwable err) {
            // never crash broadcast receiver
            Log.e(TAG, "postFallbackNotification failed", err);
        }
    }
}
