package studio.yaqeen.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Build;
import android.os.PowerManager;

/**
 * Native AlarmManager BroadcastReceiver for Yaqeen reminders (dhikr, salawat,
 * istighfar, pre-prayer reminders, daily adhkar/wird, and the 1-minute test alarm).
 *
 * Completely independent of WebView / JavaScript timers so notifications arrive
 * even when the app is closed, swiped away from Recents, or the device is in Doze.
 */
public class NotificationReceiver extends BroadcastReceiver {

    public static final String ACTION_FIRE_REMINDER = "studio.yaqeen.app.ACTION_FIRE_REMINDER";
    public static final String ACTION_FIRE_TEST_60S = "studio.yaqeen.app.ACTION_FIRE_TEST_60S";

    public static final String EXTRA_NOTIF_ID = "notif_id";
    public static final String EXTRA_TITLE = "title";
    public static final String EXTRA_BODY = "body";
    public static final String EXTRA_CHANNEL_ID = "channel_id";
    public static final String EXTRA_KIND = "kind";
    public static final String EXTRA_ALARM_KEY = "alarm_key";

    public static final String PREF_LAST_DELIVERED_AT = "last_reminder_delivered_at";
    public static final String PREF_LAST_DELIVERED_LABEL = "last_reminder_delivered_label";
    public static final String PREF_LAST_DELIVERED_CHANNEL = "last_reminder_delivered_channel";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) return;
        String action = intent.getAction();
        if (action == null) return;

        // Always guarantee all v2 + legacy channels exist BEFORE posting or restoring
        try {
            YaqeenNotificationChannels.ensureAll(context);
        } catch (Throwable ignored) {
            // keep going
        }

        if (Intent.ACTION_BOOT_COMPLETED.equals(action)
            || Intent.ACTION_LOCKED_BOOT_COMPLETED.equals(action)
            || "android.intent.action.QUICKBOOT_POWERON".equals(action)
            || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)
            || Intent.ACTION_TIME_CHANGED.equals(action)
            || Intent.ACTION_TIMEZONE_CHANGED.equals(action)
            || Intent.ACTION_DATE_CHANGED.equals(action)
            || AlarmManager.ACTION_SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED.equals(action)) {
            YaqeenReminderScheduler.restoreAll(context);
            return;
        }

        if (!ACTION_FIRE_REMINDER.equals(action) && !ACTION_FIRE_TEST_60S.equals(action)) {
            return;
        }

        PowerManager.WakeLock wakeLock = null;
        try {
            PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
            if (pm != null) {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "yaqeen:notification_receiver");
                wakeLock.setReferenceCounted(false);
                wakeLock.acquire(5000L);
            }
        } catch (Throwable ignored) {
            wakeLock = null;
        }

        try {
            int notifId = intent.getIntExtra(EXTRA_NOTIF_ID, (int) (System.currentTimeMillis() & 0x7FFFFF));
            String title = safe(intent.getStringExtra(EXTRA_TITLE), "يقين");
            String body = safe(intent.getStringExtra(EXTRA_BODY), "اذكر الله — سبحان الله وبحمده، سبحان الله العظيم");
            String channelId = resolveSafeChannelId(intent.getStringExtra(EXTRA_CHANNEL_ID));
            String kind = safe(intent.getStringExtra(EXTRA_KIND), "dhikr");

            showNotification(context, notifId, title, body, channelId, kind);

            try {
                SharedPreferences prefs = context.getSharedPreferences(
                    YaqeenAdhanService.PREFS_NAME,
                    Context.MODE_PRIVATE
                );
                prefs.edit()
                    .putLong(PREF_LAST_DELIVERED_AT, System.currentTimeMillis())
                    .putString(PREF_LAST_DELIVERED_LABEL, title.length() > 80 ? title.substring(0, 80) : title)
                    .putString(PREF_LAST_DELIVERED_CHANNEL, channelId)
                    .apply();
            } catch (Throwable ignored) {
                // ignore
            }
        } finally {
            try {
                if (wakeLock != null && wakeLock.isHeld()) {
                    wakeLock.release();
                }
            } catch (Throwable ignored) {
                // ignore
            }
        }
    }

    public static void showNotification(
        Context context,
        int notifId,
        String title,
        String body,
        String channelId,
        String kind
    ) {
        try {
            YaqeenNotificationChannels.ensureAll(context);
            NotificationManager manager =
                (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (manager == null) return;

            int iconRes = context.getResources().getIdentifier("ic_stat_yaqeen", "drawable", context.getPackageName());
            if (iconRes == 0) {
                iconRes = android.R.drawable.ic_popup_reminder;
            }

            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }
            Intent openIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
            PendingIntent contentPi = null;
            if (openIntent != null) {
                openIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                openIntent.putExtra("yaqeen_notif_kind", kind);
                contentPi = PendingIntent.getActivity(context, notifId, openIntent, piFlags);
            }

            String safeChannel = resolveSafeChannelId(channelId);
            Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(context, safeChannel)
                : new Notification.Builder(context);

            builder
                .setSmallIcon(iconRes)
                .setContentTitle(title)
                .setContentText(body)
                .setAutoCancel(true)
                .setShowWhen(true)
                .setWhen(System.currentTimeMillis());

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN) {
                builder.setStyle(new Notification.BigTextStyle().bigText(body));
            }
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                builder.setColor(Color.parseColor("#184534"));
                builder.setVisibility(Notification.VISIBILITY_PUBLIC);
                builder.setCategory(
                    "adhan".equals(kind) ? Notification.CATEGORY_ALARM : Notification.CATEGORY_REMINDER
                );
            }
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
                builder.setPriority(Notification.PRIORITY_HIGH);
                builder.setDefaults(Notification.DEFAULT_ALL);
            }
            if (contentPi != null) {
                builder.setContentIntent(contentPi);
            }

            manager.notify(notifId, builder.build());
        } catch (Throwable ignored) {
            // Never crash BroadcastReceiver
        }
    }

    private static String resolveSafeChannelId(String raw) {
        if (YaqeenNotificationChannels.CHANNEL_ADHAN.equals(raw)) return raw;
        if (YaqeenNotificationChannels.CHANNEL_PRAYER_REMINDER.equals(raw)) return raw;
        if (YaqeenNotificationChannels.CHANNEL_SALAWAT.equals(raw)) return raw;
        if (YaqeenNotificationChannels.CHANNEL_ISTIGHFAR.equals(raw)) return raw;
        if (YaqeenNotificationChannels.CHANNEL_DHIKR.equals(raw)) return raw;
        if (YaqeenNotificationChannels.CHANNEL_REMINDERS.equals(raw)) return raw;
        if (YaqeenNotificationChannels.CHANNEL_SILENT_SPEECH.equals(raw)) return raw;
        return YaqeenNotificationChannels.CHANNEL_DHIKR;
    }

    private static String safe(String s, String fallback) {
        if (s == null) return fallback;
        String trimmed = s.trim();
        return trimmed.isEmpty() ? fallback : trimmed;
    }
}
