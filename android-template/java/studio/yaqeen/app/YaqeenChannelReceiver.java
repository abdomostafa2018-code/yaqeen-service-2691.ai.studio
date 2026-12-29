package studio.yaqeen.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

/**
 * Ensures yaqeen_reminders_v1 and companion notification channels exist right after
 * device boot or app update — before the user opens the app or Capacitor's
 * LocalNotificationRestoreReceiver re-posts saved AlarmManager alerts.
 */
public class YaqeenChannelReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        try {
            YaqeenNotificationChannels.ensureAll(context);
        } catch (Throwable err) {
            // Never crash during boot or package replacement broadcasts
            Log.w("YaqeenNotif", "YaqeenChannelReceiver ensureAll failed", err);
        }
    }
}
