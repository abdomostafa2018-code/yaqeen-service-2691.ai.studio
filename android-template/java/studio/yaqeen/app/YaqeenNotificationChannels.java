package studio.yaqeen.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.ContentResolver;
import android.content.Context;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.util.Log;

/**
 * Ensures Yaqeen notification channels exist natively on Android 8+ (API 26+)
 * before any AlarmManager / LocalNotifications receiver fires — including when
 * the app is swiped away from Recent Apps, after reboot, or after an update.
 *
 * Five independent channels requested for Yaqeen (v2 IDs so devices bind fresh raw audio):
 *   - adhan_v2            (raw sound: res/raw/adhan.*)
 *   - prayer_reminder_v2  (raw sound: res/raw/prayer_reminder.*)
 *   - salawat_v2          (raw sound: res/raw/salawat.*)
 *   - istighfar_v2        (raw sound: res/raw/istighfar.*)
 *   - dhikr_v2            (raw sound: res/raw/dhikr.*)
 *
 * IMPORTANT: If a raw audio file is missing, we NEVER substitute another sound.
 * Old v1 silent channel IDs are cleanly removed so Android recreates fresh audio channels.
 * We preserve the existing legacy yaqeen_*_v1 channels as well so nothing breaks.
 */
public final class YaqeenNotificationChannels {

    private static final String TAG = "YaqeenNotif";
    public static final String CHANNEL_ADHAN = "adhan_v2";
    public static final String CHANNEL_PRAYER_REMINDER = "prayer_reminder_v2";
    public static final String CHANNEL_SALAWAT = "salawat_v2";
    public static final String CHANNEL_ISTIGHFAR = "istighfar_v2";
    public static final String CHANNEL_DHIKR = "dhikr_v2";

    private static final String[] LEGACY_SILENT_V1_CHANNELS = new String[] {
        "adhan",
        "prayer_reminder",
        "salawat",
        "istighfar",
        "dhikr"
    };

    public static final String CHANNEL_REMINDERS = "yaqeen_reminders_v1";
    public static final String CHANNEL_SILENT_SPEECH = "yaqeen_silent_speech_v1";
    public static final String CHANNEL_MEDIA_PLAYBACK = "yaqeen_media_playback_v1";

    private YaqeenNotificationChannels() {}

    private static Uri resolveRawSoundUri(Context context, String rawName) {
        try {
            int resId = context.getResources().getIdentifier(rawName, "raw", context.getPackageName());
            if (resId == 0) {
                return null;
            }
            return new Uri.Builder()
                .scheme(ContentResolver.SCHEME_ANDROID_RESOURCE)
                .authority(context.getPackageName())
                .appendPath("raw")
                .appendPath(rawName)
                .build();
        } catch (Throwable ignored) {
            return null;
        }
    }

    public static boolean hasRawSound(Context context, String rawName) {
        try {
            return context.getResources().getIdentifier(rawName, "raw", context.getPackageName()) != 0;
        } catch (Throwable ignored) {
            return false;
        }
    }

    private static void createCustomChannel(
        NotificationManager manager,
        Context context,
        String channelId,
        String channelName,
        String description,
        String rawSoundName,
        AudioAttributes attrs
    ) {
        try {
            NotificationChannel ch = new NotificationChannel(
                channelId,
                channelName,
                NotificationManager.IMPORTANCE_HIGH
            );
            ch.setDescription(description);
            ch.enableLights(true);
            ch.setLightColor(Color.parseColor("#184534"));
            ch.enableVibration(true);
            ch.setShowBadge(true);
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);

            Uri customSound = resolveRawSoundUri(context, rawSoundName);
            if (customSound != null) {
                ch.setSound(customSound, attrs);
            } else {
                // Do NOT substitute another audio file when the requested raw sound is missing.
                ch.setSound(null, null);
            }
            manager.createNotificationChannel(ch);
        } catch (Throwable err) {
            // Keep creating remaining channels even if a custom ROM rejects one option
            Log.w(TAG, "Failed creating channel " + channelId, err);
        }
    }

    public static void ensureAll(Context context) {
        if (context == null || Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            return;
        }
        try {
            NotificationManager manager =
                (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (manager == null) {
                return;
            }

            AudioAttributes alarmAttrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();

            AudioAttributes notifAttrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();

            // Remove old v1 channels that may have been cached without sound on Android 8+
            for (String oldId : LEGACY_SILENT_V1_CHANNELS) {
                try {
                    manager.deleteNotificationChannel(oldId);
                } catch (Throwable ignored) {
                    // ignore if channel never existed or ROM restricts removal
                }
            }

            // Independent 5 requested channels (v2 IDs, each bound solely to its own res/raw audio)
            createCustomChannel(
                manager, context,
                CHANNEL_ADHAN,
                "الأذان",
                "صوت الأذان الكامل عند دخول وقت كل صلاة مفعّلة",
                "adhan",
                alarmAttrs
            );
            createCustomChannel(
                manager, context,
                CHANNEL_PRAYER_REMINDER,
                "تنبيه قبل الصلاة",
                "تنبيه اقتراب موعد الصلاة حسب الإعداد المختار",
                "prayer_reminder",
                notifAttrs
            );
            createCustomChannel(
                manager, context,
                CHANNEL_SALAWAT,
                "صلِّ على النبي ﷺ",
                "تذكير دوري مستقل بالصلاة على النبي ﷺ",
                "salawat",
                notifAttrs
            );
            createCustomChannel(
                manager, context,
                CHANNEL_ISTIGHFAR,
                "الاستغفار",
                "تذكير دوري مستقل بالاستغفار",
                "istighfar",
                notifAttrs
            );
            createCustomChannel(
                manager, context,
                CHANNEL_DHIKR,
                "اذكر الله",
                "تذكير دوري مستقل بذكر الله (سبحان الله وبحمده، سبحان الله العظيم)",
                "dhikr",
                notifAttrs
            );

            // Preserve legacy channels so existing schedules and media controls keep working
            Uri defaultSound = null;
            try {
                defaultSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            } catch (Throwable ignored) {
                defaultSound = null;
            }

            try {
                NotificationChannel reminders = new NotificationChannel(
                    CHANNEL_REMINDERS,
                    "تذكيرات يقين والمواقيت",
                    NotificationManager.IMPORTANCE_HIGH
                );
                reminders.setDescription(
                    "تنبيهات الأذان واقتراب الصلاة والأذكار والورد اليومي والتذكير بالصلاة على النبي ﷺ"
                );
                reminders.enableLights(true);
                reminders.setLightColor(Color.parseColor("#184534"));
                reminders.enableVibration(true);
                reminders.setShowBadge(true);
                reminders.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                if (defaultSound != null) {
                    reminders.setSound(defaultSound, notifAttrs);
                }
                manager.createNotificationChannel(reminders);
            } catch (Throwable err) {
                Log.w(TAG, "Failed creating channel " + CHANNEL_REMINDERS, err);
            }

            try {
                NotificationChannel speech = new NotificationChannel(
                    CHANNEL_SILENT_SPEECH,
                    "تنبيهات الأذان (صامت النظام)",
                    NotificationManager.IMPORTANCE_HIGH
                );
                speech.setDescription("إشعارات دخول وقت الصلاة وفتح مشغل الأذان بدون نغمة نظام متداخلة");
                speech.enableLights(true);
                speech.setLightColor(Color.parseColor("#184534"));
                speech.enableVibration(true);
                speech.setShowBadge(true);
                speech.setSound(null, null);
                speech.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                manager.createNotificationChannel(speech);
            } catch (Throwable err) {
                Log.w(TAG, "Failed creating channel " + CHANNEL_SILENT_SPEECH, err);
            }

            try {
                NotificationChannel media = new NotificationChannel(
                    CHANNEL_MEDIA_PLAYBACK,
                    "مشغل الصوت في الخلفية",
                    NotificationManager.IMPORTANCE_LOW
                );
                media.setDescription("التحكم في تشغيل القرآن الكريم والتواشيح والإذاعة في الخلفية");
                media.enableVibration(false);
                media.setSound(null, null);
                media.setShowBadge(false);
                media.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
                manager.createNotificationChannel(media);
            } catch (Throwable err) {
                Log.w(TAG, "Failed creating channel " + CHANNEL_MEDIA_PLAYBACK, err);
            }
        } catch (Throwable err) {
            // Never crash app startup or broadcast receivers
            Log.e(TAG, "YaqeenNotificationChannels.ensureAll failed", err);
        }
    }
}
