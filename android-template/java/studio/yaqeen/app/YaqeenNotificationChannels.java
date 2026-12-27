package studio.yaqeen.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Context;
import android.graphics.Color;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;

/**
 * Ensures Yaqeen notification channels exist natively on Android 8+ (API 26+)
 * before any AlarmManager / LocalNotifications receiver fires — including when
 * the app is swiped away from Recent Apps, after reboot, or after an update.
 */
public final class YaqeenNotificationChannels {

    public static final String CHANNEL_REMINDERS = "yaqeen_reminders_v1";
    public static final String CHANNEL_SILENT_SPEECH = "yaqeen_silent_speech_v1";
    public static final String CHANNEL_MEDIA_PLAYBACK = "yaqeen_media_playback_v1";

    private YaqeenNotificationChannels() {}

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

            Uri defaultSound = null;
            try {
                defaultSound = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            } catch (Throwable ignored) {
                defaultSound = null;
            }

            AudioAttributes notifAudioAttrs = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();

            // 1) Primary high-importance channel for pre-prayer, Salawat, Istighfar, Nafahat & fallback alerts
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
                    reminders.setSound(defaultSound, notifAudioAttrs);
                }
                manager.createNotificationChannel(reminders);
            } catch (Throwable ignored) {
                // Keep creating remaining channels even if a custom ROM rejects one option
            }

            // 2) Silent high-importance channel for exact Adhan visual alerts while YaqeenAdhanService plays audio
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
            } catch (Throwable ignored) {
                // ignore
            }

            // 3) Low-importance background playback control channel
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
            } catch (Throwable ignored) {
                // ignore
            }
        } catch (Throwable ignored) {
            // Never crash app startup or broadcast receivers
        }
    }
}
