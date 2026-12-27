package studio.yaqeen.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

/**
 * Fires native Automatic Adhan playback via YaqeenAdhanService when AlarmManager
 * triggers, and restores saved Adhan alarms after boot, update, timezone, or clock change.
 */
public class YaqeenAdhanReceiver extends BroadcastReceiver {

    public static final String ACTION_FIRE_ADHAN = "studio.yaqeen.app.ACTION_FIRE_ADHAN";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (context == null || intent == null) return;
        String action = intent.getAction();
        if (action == null) return;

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
            || Intent.ACTION_DATE_CHANGED.equals(action)) {
            YaqeenAdhanScheduler.restoreAll(context);
            return;
        }

        if (!ACTION_FIRE_ADHAN.equals(action)) {
            return;
        }

        try {
            SharedPreferences prefs = context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE);
            if (!prefs.getBoolean("adhan_auto_play", false)) {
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
            serviceIntent.putExtra(
                YaqeenAdhanService.EXTRA_LABEL,
                intent.getStringExtra(YaqeenAdhanService.EXTRA_LABEL)
            );

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                context.startForegroundService(serviceIntent);
            } else {
                context.startService(serviceIntent);
            }
        } catch (Throwable err) {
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
        }
    }
}
