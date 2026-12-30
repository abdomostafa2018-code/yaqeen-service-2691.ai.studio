package studio.yaqeen.app;

import android.app.AlarmManager;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.UserManager;
import android.util.Log;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Native AlarmManager scheduler for ALL non-service reminders (pre-prayer,
 * salawat, istighfar, dhikr, nafahat, daily adhkar/wird, qiyam, sadaqah,
 * Friday, fasting) plus the 60-second closed-app test alarm.
 *
 * Reliability architecture:
 * - Safe Replace: updates request codes 810000..810259 BEFORE cancelling stale slots,
 *   so an error or process kill never wipes already-armed alarms.
 * - Self-healing Chain Alarm (request code 819001, showPi 819002): after save,
 *   restore, and every fired reminder, explicitly arms the single earliest unfired
 *   future reminder using AlarmManager.setAlarmClock() (when exact alarms are allowed)
 *   so Doze / App Standby 9-15 min allowWhileIdle throttling cannot drop the next alert.
 * - Deduplication: keeps the last 60 fired alarmKeys in SharedPreferences (committed
 *   synchronously) so overlapping bulk/chain/restore triggers never duplicate an alert.
 * - Direct Boot guard: checks UserManager.isUserUnlocked() before reading CE prefs.
 */
public final class YaqeenReminderScheduler {

    private static final String TAG = "YaqeenNotif";
    public static final int REMINDER_REQ_BASE = 810000;
    public static final int MAX_REMINDERS = 260;
    public static final int CHAIN_NEXT_REQ_CODE = 819001;
    public static final int CHAIN_SHOW_REQ_CODE = 819002;
    public static final int TEST_60S_REQ_CODE = 819060;

    private static final int MAX_FIRED_KEYS = 60;

    private static final String KEY_REMINDERS_JSON = "yaqeen_reminders_schedule_json";
    private static final String KEY_SCHEDULED_COUNT = "yaqeen_reminders_scheduled_count";
    private static final String KEY_FIRST_FIVE_JSON = "yaqeen_reminders_first_five_json";
    private static final String KEY_LAST_SYNC_AT = "yaqeen_reminders_last_sync_at";
    private static final String KEY_LAST_ERROR = "yaqeen_reminders_last_error";
    private static final String KEY_FIRED_KEYS_JSON = "yaqeen_reminders_fired_keys_json";

    private static final String KEY_CHAIN_NEXT_AT = "yaqeen_chain_next_at_ms";
    private static final String KEY_CHAIN_NEXT_TITLE = "yaqeen_chain_next_title";
    private static final String KEY_CHAIN_NEXT_METHOD = "yaqeen_chain_next_method";

    private static final String KEY_RUN_NATIVE_SYNC_AT = "yaqeen_last_run_native_sync_at";
    private static final String KEY_RUN_NATIVE_SYNC_COUNT = "yaqeen_last_run_native_sync_count";
    private static final String KEY_RUN_NATIVE_SYNC_ERROR = "yaqeen_last_run_native_sync_error";

    private YaqeenReminderScheduler() {}

    public static boolean isUserUnlocked(Context context) {
        if (context == null) return false;
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.N) return true;
        try {
            UserManager um = (UserManager) context.getSystemService(Context.USER_SERVICE);
            return um == null || um.isUserUnlocked();
        } catch (Throwable ignored) {
            return true;
        }
    }

    public static boolean canScheduleExactAlarms(Context context) {
        if (context == null) return false;
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return true;
        try {
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            return am != null && am.canScheduleExactAlarms();
        } catch (Throwable ignored) {
            return false;
        }
    }

    /**
     * Synchronously records a fired alarmKey and returns true only if it was NOT
     * already shown (prevents duplicate notifications when both bulk and chain alarms
     * target the same occurrence or after restoreAll()).
     */
    public static synchronized boolean markFiredAndShouldShow(Context context, String alarmKey) {
        if (context == null || !isUserUnlocked(context)) return true;
        if (alarmKey == null || alarmKey.trim().isEmpty()) return true;
        String safeKey = alarmKey.trim();
        try {
            SharedPreferences prefs = context.getSharedPreferences(
                YaqeenAdhanService.PREFS_NAME,
                Context.MODE_PRIVATE
            );
            JSONArray prev;
            try {
                prev = new JSONArray(prefs.getString(KEY_FIRED_KEYS_JSON, "[]"));
            } catch (Throwable ignored) {
                prev = new JSONArray();
            }
            for (int i = 0; i < prev.length(); i++) {
                if (safeKey.equals(prev.optString(i, ""))) {
                    return false;
                }
            }
            JSONArray next = new JSONArray();
            int start = Math.max(0, prev.length() - (MAX_FIRED_KEYS - 1));
            for (int i = start; i < prev.length(); i++) {
                String k = prev.optString(i, "");
                if (!k.isEmpty()) next.put(k);
            }
            next.put(safeKey);
            prefs.edit().putString(KEY_FIRED_KEYS_JSON, next.toString()).commit();
            return true;
        } catch (Throwable ignored) {
            return true;
        }
    }

    private static java.util.Set<String> readFiredKeySet(SharedPreferences prefs) {
        java.util.Set<String> set = new java.util.HashSet<String>();
        try {
            JSONArray arr = new JSONArray(prefs.getString(KEY_FIRED_KEYS_JSON, "[]"));
            for (int i = 0; i < arr.length(); i++) {
                String k = arr.optString(i, "");
                if (!k.isEmpty()) set.add(k);
            }
        } catch (Throwable ignored) {}
        return set;
    }

    public static String saveAndSchedule(Context context, String jsonPayload) {
        JSONObject result = new JSONObject();
        if (context == null || jsonPayload == null || jsonPayload.trim().isEmpty()) {
            try {
                result.put("ok", false);
                result.put("count", 0);
                result.put("error", "empty-payload");
            } catch (Throwable ignored) {}
            return result.toString();
        }
        if (!isUserUnlocked(context)) {
            try {
                result.put("ok", false);
                result.put("count", 0);
                result.put("error", "user-locked");
            } catch (Throwable ignored) {}
            return result.toString();
        }
        try {
            YaqeenNotificationChannels.ensureAll(context);
            // Parse & validate BEFORE modifying persisted state or existing alarms
            JSONObject obj = new JSONObject(jsonPayload);
            SharedPreferences prefs = context.getSharedPreferences(
                YaqeenAdhanService.PREFS_NAME,
                Context.MODE_PRIVATE
            );
            prefs.edit()
                .putString(KEY_REMINDERS_JSON, jsonPayload)
                .putLong(KEY_LAST_SYNC_AT, System.currentTimeMillis())
                .commit();

            JSONObject scheduledObj = scheduleFromJson(context, obj);
            armNextChainAlarm(context);
            return scheduledObj.toString();
        } catch (Throwable err) {
            String msg = "saveAndSchedule:" + err.getClass().getSimpleName();
            recordError(context, msg);
            try {
                result.put("ok", false);
                result.put("count", 0);
                result.put("error", msg);
            } catch (Throwable ignored) {}
            return result.toString();
        }
    }

    public static void restoreAll(Context context) {
        if (context == null || !isUserUnlocked(context)) return;
        try {
            YaqeenNotificationChannels.ensureAll(context);
            SharedPreferences prefs = context.getSharedPreferences(
                YaqeenAdhanService.PREFS_NAME,
                Context.MODE_PRIVATE
            );
            String json = prefs.getString(KEY_REMINDERS_JSON, "");
            if (json == null || json.trim().isEmpty()) {
                return;
            }
            JSONObject restored = scheduleFromJson(context, new JSONObject(json));
            armNextChainAlarm(context);
            Log.i(
                TAG,
                "restoreAll completed: count=" + restored.optInt("count", 0)
                    + " exact=" + restored.optInt("exactCount", 0)
                    + " inexact=" + restored.optInt("inexactCount", 0)
                    + " canExact=" + restored.optBoolean("canExact", false)
            );
        } catch (Throwable err) {
            recordError(context, "restoreAll:" + err.getClass().getSimpleName());
        }
    }

    public static void cancelAll(Context context) {
        if (context == null) return;
        try {
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            cancelRange(context, am, 0, MAX_REMINDERS);
            cancelChainAlarm(context, am);
        } catch (Throwable err) {
            recordError(context, "cancelAll:" + err.getClass().getSimpleName());
        }
    }

    private static void cancelRange(Context context, AlarmManager am, int fromIndex, int toExclusive) {
        int piFlags = PendingIntent.FLAG_NO_CREATE;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        for (int i = fromIndex; i < toExclusive; i++) {
            Intent intent = new Intent(context, NotificationReceiver.class);
            intent.setAction(NotificationReceiver.ACTION_FIRE_REMINDER);
            PendingIntent pi = PendingIntent.getBroadcast(context, REMINDER_REQ_BASE + i, intent, piFlags);
            if (pi != null) {
                am.cancel(pi);
                pi.cancel();
            }
        }
    }

    private static void cancelChainAlarm(Context context, AlarmManager am) {
        try {
            int piFlags = PendingIntent.FLAG_NO_CREATE;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }
            Intent intent = new Intent(context, NotificationReceiver.class);
            intent.setAction(NotificationReceiver.ACTION_FIRE_REMINDER);
            PendingIntent pi = PendingIntent.getBroadcast(context, CHAIN_NEXT_REQ_CODE, intent, piFlags);
            if (pi != null) {
                am.cancel(pi);
                pi.cancel();
            }
            if (isUserUnlocked(context)) {
                context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                    .edit()
                    .putLong(KEY_CHAIN_NEXT_AT, 0L)
                    .putString(KEY_CHAIN_NEXT_TITLE, "")
                    .putString(KEY_CHAIN_NEXT_METHOD, "")
                    .apply();
            }
        } catch (Throwable ignored) {}
    }

    /**
     * Finds the single earliest unfired future reminder in KEY_REMINDERS_JSON and arms it
     * on the dedicated CHAIN_NEXT_REQ_CODE slot using setAlarmClock() (when exact alarms
     * are allowed) so Doze / OEM standby killers cannot silence the next scheduled alert.
     */
    public static synchronized void armNextChainAlarm(Context context) {
        if (context == null || !isUserUnlocked(context)) return;
        try {
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            SharedPreferences prefs = context.getSharedPreferences(
                YaqeenAdhanService.PREFS_NAME,
                Context.MODE_PRIVATE
            );
            String json = prefs.getString(KEY_REMINDERS_JSON, "");
            if (json == null || json.trim().isEmpty()) {
                cancelChainAlarm(context, am);
                return;
            }
            JSONObject obj = new JSONObject(json);
            JSONArray alarms = obj.optJSONArray("alarms");
            if (alarms == null || alarms.length() == 0) {
                cancelChainAlarm(context, am);
                return;
            }

            long nowMs = System.currentTimeMillis();
            java.util.Set<String> firedKeys = readFiredKeySet(prefs);
            JSONObject nextItem = null;
            long bestAtMs = Long.MAX_VALUE;

            for (int i = 0; i < alarms.length(); i++) {
                JSONObject item = alarms.optJSONObject(i);
                if (item == null) continue;
                long atMs = item.optLong("atMs", 0L);
                if (atMs <= nowMs + 2000L) continue;
                String alarmKey = item.optString("alarmKey", "rem-" + atMs);
                if (firedKeys.contains(alarmKey)) continue;
                if (atMs < bestAtMs) {
                    bestAtMs = atMs;
                    nextItem = item;
                }
            }

            if (nextItem == null) {
                cancelChainAlarm(context, am);
                return;
            }

            int notifId = nextItem.optInt("id", CHAIN_NEXT_REQ_CODE);
            String title = nextItem.optString("title", "يقين");
            String body = nextItem.optString("body", "سبحان الله وبحمده، سبحان الله العظيم");
            String channelId = nextItem.optString("channelId", YaqeenNotificationChannels.CHANNEL_DHIKR);
            String kind = nextItem.optString("kind", "dhikr");
            String alarmKey = nextItem.optString("alarmKey", "rem-" + bestAtMs);

            Intent intent = new Intent(context, NotificationReceiver.class);
            intent.setAction(NotificationReceiver.ACTION_FIRE_REMINDER);
            intent.putExtra(NotificationReceiver.EXTRA_NOTIF_ID, notifId);
            intent.putExtra(NotificationReceiver.EXTRA_TITLE, title);
            intent.putExtra(NotificationReceiver.EXTRA_BODY, body);
            intent.putExtra(NotificationReceiver.EXTRA_CHANNEL_ID, channelId);
            intent.putExtra(NotificationReceiver.EXTRA_KIND, kind);
            intent.putExtra(NotificationReceiver.EXTRA_ALARM_KEY, alarmKey);

            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }
            PendingIntent pi = PendingIntent.getBroadcast(context, CHAIN_NEXT_REQ_CODE, intent, piFlags);

            boolean canExact = canScheduleExactAlarms(context);
            String method = scheduleSingleAlarmWithMethod(
                context,
                am,
                bestAtMs,
                pi,
                canExact,
                true,
                CHAIN_SHOW_REQ_CODE
            );

            prefs.edit()
                .putLong(KEY_CHAIN_NEXT_AT, bestAtMs)
                .putString(KEY_CHAIN_NEXT_TITLE, title.length() > 80 ? title.substring(0, 80) : title)
                .putString(KEY_CHAIN_NEXT_METHOD, method)
                .commit();
            Log.i(
                TAG,
                "armNextChainAlarm armed: atMs=" + bestAtMs
                    + " method=" + method
                    + " canExact=" + canExact
                    + " channel=" + channelId
                    + " key=" + alarmKey
            );
        } catch (Throwable err) {
            recordError(context, "armNextChain:" + err.getClass().getSimpleName());
        }
    }

    private static JSONObject scheduleFromJson(Context context, JSONObject obj) {
        JSONObject out = new JSONObject();
        JSONArray firstFive = new JSONArray();
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) {
            try {
                out.put("ok", false);
                out.put("count", 0);
                out.put("error", "alarm-manager-null");
            } catch (Throwable ignored) {}
            return out;
        }

        SharedPreferences prefs = context.getSharedPreferences(
            YaqeenAdhanService.PREFS_NAME,
            Context.MODE_PRIVATE
        );

        JSONArray alarms = obj.optJSONArray("alarms");
        if (alarms == null || alarms.length() == 0) {
            cancelRange(context, am, 0, MAX_REMINDERS);
            cancelChainAlarm(context, am);
            prefs.edit()
                .putInt(KEY_SCHEDULED_COUNT, 0)
                .putString(KEY_FIRST_FIVE_JSON, "[]")
                .putString(KEY_LAST_ERROR, "")
                .commit();
            try {
                out.put("ok", true);
                out.put("count", 0);
                out.put("canExact", canScheduleExactAlarms(context));
                out.put("firstFive", firstFive);
            } catch (Throwable ignored) {}
            return out;
        }

        long nowMs = System.currentTimeMillis();
        boolean canExact = canScheduleExactAlarms(context);
        java.util.Set<String> firedKeys = readFiredKeySet(prefs);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }

        // Collect & sort chronologically so nearest occurrences always win the 260-slot budget
        java.util.List<JSONObject> sorted = new java.util.ArrayList<JSONObject>();
        for (int i = 0; i < alarms.length(); i++) {
            JSONObject item = alarms.optJSONObject(i);
            if (item == null) continue;
            long triggerAtMs = item.optLong("atMs", 0L);
            if (triggerAtMs <= nowMs + 5000L) continue;
            String alarmKey = item.optString("alarmKey", "rem-" + triggerAtMs);
            if (firedKeys.contains(alarmKey)) continue;
            sorted.add(item);
        }
        java.util.Collections.sort(sorted, new java.util.Comparator<JSONObject>() {
            @Override
            public int compare(JSONObject a, JSONObject b) {
                return Long.compare(a.optLong("atMs", 0L), b.optLong("atMs", 0L));
            }
        });

        int scheduled = 0;
        int exactCount = 0;
        int inexactCount = 0;
        String lastErr = "";

        for (int i = 0; i < sorted.size() && scheduled < MAX_REMINDERS; i++) {
            JSONObject item = sorted.get(i);
            long triggerAtMs = item.optLong("atMs", 0L);
            int notifId = item.optInt("id", REMINDER_REQ_BASE + scheduled);
            String title = item.optString("title", "يقين");
            String body = item.optString("body", "سبحان الله وبحمده، سبحان الله العظيم");
            String channelId = item.optString("channelId", YaqeenNotificationChannels.CHANNEL_DHIKR);
            String kind = item.optString("kind", "dhikr");
            String alarmKey = item.optString("alarmKey", "rem-" + triggerAtMs);

            Intent intent = new Intent(context, NotificationReceiver.class);
            intent.setAction(NotificationReceiver.ACTION_FIRE_REMINDER);
            intent.putExtra(NotificationReceiver.EXTRA_NOTIF_ID, notifId);
            intent.putExtra(NotificationReceiver.EXTRA_TITLE, title);
            intent.putExtra(NotificationReceiver.EXTRA_BODY, body);
            intent.putExtra(NotificationReceiver.EXTRA_CHANNEL_ID, channelId);
            intent.putExtra(NotificationReceiver.EXTRA_KIND, kind);
            intent.putExtra(NotificationReceiver.EXTRA_ALARM_KEY, alarmKey);

            PendingIntent pi = PendingIntent.getBroadcast(
                context,
                REMINDER_REQ_BASE + scheduled,
                intent,
                piFlags
            );

            try {
                // Bulk reminder slots use exact/inexact allowWhileIdle backups;
                // armNextChainAlarm() arms the single earliest unfired reminder with setAlarmClock().
                String method = scheduleSingleAlarmWithMethod(
                    context,
                    am,
                    triggerAtMs,
                    pi,
                    canExact,
                    false,
                    REMINDER_REQ_BASE + 500 + scheduled
                );
                boolean usedExact =
                    "setAlarmClock".equals(method)
                        || "setExactAndAllowWhileIdle".equals(method)
                        || "setExact".equals(method);
                if (usedExact) exactCount++; else inexactCount++;
                if (firstFive.length() < 5) {
                    JSONObject row = new JSONObject();
                    row.put("atMs", triggerAtMs);
                    row.put("title", title);
                    row.put("kind", kind);
                    row.put("channelId", channelId);
                    firstFive.put(row);
                }
                scheduled++;
            } catch (Throwable err) {
                lastErr = "schedule:" + err.getClass().getSimpleName();
                Log.w(TAG, "Failed scheduling reminder slot=" + scheduled + " key=" + alarmKey, err);
            }
        }

        // Safe Replace: cancel ONLY stale slots AFTER updating 0..scheduled-1
        cancelRange(context, am, scheduled, MAX_REMINDERS);

        prefs.edit()
            .putInt(KEY_SCHEDULED_COUNT, scheduled)
            .putString(KEY_FIRST_FIVE_JSON, firstFive.toString())
            .putString(KEY_LAST_ERROR, lastErr)
            .commit();

        Log.i(
            TAG,
            "scheduleFromJson done: scheduled=" + scheduled
                + " exact=" + exactCount
                + " inexact=" + inexactCount
                + " canExact=" + canExact
                + (lastErr.isEmpty() ? "" : " lastErr=" + lastErr)
        );

        try {
            out.put("ok", true);
            out.put("count", scheduled);
            out.put("exactCount", exactCount);
            out.put("inexactCount", inexactCount);
            out.put("canExact", canExact);
            out.put("firstFive", firstFive);
            out.put("error", lastErr);
        } catch (Throwable ignored) {}
        return out;
    }

    public static String scheduleTestAlarm60s(
        Context context,
        String title,
        String body,
        String channelId
    ) {
        JSONObject out = new JSONObject();
        try {
            YaqeenNotificationChannels.ensureAll(context);
            NotificationManager nm =
                (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.N && !nm.areNotificationsEnabled()) {
                Log.w(TAG, "scheduleTestAlarm60s blocked: system notifications disabled");
                out.put("ok", false);
                out.put("error", "notifications-disabled");
                return out.toString();
            }
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) {
                Log.e(TAG, "scheduleTestAlarm60s failed: AlarmManager is null");
                out.put("ok", false);
                out.put("error", "alarm-manager-null");
                return out.toString();
            }

            boolean canExact = canScheduleExactAlarms(context);
            long triggerAtMs = System.currentTimeMillis() + 60_000L;
            String safeChannel = (channelId == null || channelId.trim().isEmpty())
                ? YaqeenNotificationChannels.CHANNEL_DHIKR
                : channelId.trim();
            String safeTitle = (title == null || title.trim().isEmpty())
                ? "اختبار إشعار يقين بعد دقيقة"
                : title.trim();
            String safeBody = (body == null || body.trim().isEmpty())
                ? "وصل الإشعار بنجاح والتطبيق مغلق عبر AlarmManager."
                : body.trim();

            int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }

            Intent intent = new Intent(context, NotificationReceiver.class);
            intent.setAction(NotificationReceiver.ACTION_FIRE_TEST_60S);
            intent.putExtra(NotificationReceiver.EXTRA_NOTIF_ID, TEST_60S_REQ_CODE);
            intent.putExtra(NotificationReceiver.EXTRA_TITLE, safeTitle);
            intent.putExtra(NotificationReceiver.EXTRA_BODY, safeBody);
            intent.putExtra(NotificationReceiver.EXTRA_CHANNEL_ID, safeChannel);
            intent.putExtra(NotificationReceiver.EXTRA_KIND, "dhikr");
            intent.putExtra(NotificationReceiver.EXTRA_ALARM_KEY, "test-60s-" + triggerAtMs);

            PendingIntent pi = PendingIntent.getBroadcast(context, TEST_60S_REQ_CODE, intent, piFlags);
            am.cancel(pi);

            String method = scheduleSingleAlarmWithMethod(
                context,
                am,
                triggerAtMs,
                pi,
                canExact,
                true,
                TEST_60S_REQ_CODE + 1
            );

            if (isUserUnlocked(context)) {
                try {
                    context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                        .edit()
                        .putLong(NotificationReceiver.PREF_LAST_TEST_60S_AT, System.currentTimeMillis())
                        .putString(NotificationReceiver.PREF_LAST_TEST_60S_RESULT, "scheduled:" + method)
                        .commit();
                } catch (Throwable ignored) {}
            }

            Log.i(
                TAG,
                "Scheduled 60s test alarm: triggerAtMs=" + triggerAtMs
                    + " method=" + method
                    + " canExact=" + canExact
                    + " channel=" + safeChannel
            );
            out.put("ok", true);
            out.put("triggerAtMs", triggerAtMs);
            out.put("canExact", canExact);
            out.put("channelId", safeChannel);
            out.put("method", method);
            return out.toString();
        } catch (Throwable err) {
            Log.e(TAG, "scheduleTestAlarm60s failed", err);
            try {
                out.put("ok", false);
                out.put("error", err.getClass().getSimpleName() + ": " + (err.getMessage() == null ? "" : err.getMessage()));
            } catch (Throwable ignored) {}
            return out.toString();
        }
    }

    private static String scheduleSingleAlarmWithMethod(
        Context context,
        AlarmManager am,
        long triggerAtMs,
        PendingIntent pi,
        boolean canExact,
        boolean preferAlarmClock,
        int showReqCode
    ) {
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }
        if (preferAlarmClock && canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            try {
                Intent showIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
                if (showIntent != null) {
                    showIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                } else {
                    showIntent = new Intent(context, MainActivity.class);
                    showIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                }
                PendingIntent showPi = PendingIntent.getActivity(context, showReqCode, showIntent, piFlags);
                am.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAtMs, showPi), pi);
                return "setAlarmClock";
            } catch (Throwable err) {
                // fall through to setExactAndAllowWhileIdle
                Log.w(TAG, "setAlarmClock failed for showReqCode=" + showReqCode + ", falling back", err);
            }
        }
        if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return "setExactAndAllowWhileIdle";
        } else if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
            am.setExact(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return "setExact";
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return "setAndAllowWhileIdle";
        } else {
            am.set(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return "set";
        }
    }

    public static String getSummaryJson(Context context) {
        if (context == null || !isUserUnlocked(context)) return "{}";
        try {
            SharedPreferences prefs = context.getSharedPreferences(
                YaqeenAdhanService.PREFS_NAME,
                Context.MODE_PRIVATE
            );
            JSONObject out = new JSONObject();
            out.put("scheduledCount", prefs.getInt(KEY_SCHEDULED_COUNT, 0));
            out.put("canExactAlarms", canScheduleExactAlarms(context));
            out.put("lastSyncAt", prefs.getLong(KEY_LAST_SYNC_AT, 0L));
            out.put("lastError", prefs.getString(KEY_LAST_ERROR, ""));
            out.put("chainNextAtMs", prefs.getLong(KEY_CHAIN_NEXT_AT, 0L));
            out.put("chainNextTitle", prefs.getString(KEY_CHAIN_NEXT_TITLE, ""));
            out.put("chainNextMethod", prefs.getString(KEY_CHAIN_NEXT_METHOD, ""));
            out.put("lastDeliveredAt", prefs.getLong(NotificationReceiver.PREF_LAST_DELIVERED_AT, 0L));
            out.put("lastDeliveredLabel", prefs.getString(NotificationReceiver.PREF_LAST_DELIVERED_LABEL, ""));
            out.put("lastDeliveredChannel", prefs.getString(NotificationReceiver.PREF_LAST_DELIVERED_CHANNEL, ""));
            out.put("lastReceiverAt", prefs.getLong(NotificationReceiver.PREF_LAST_RECEIVER_AT, 0L));
            out.put("lastReceiverAction", prefs.getString(NotificationReceiver.PREF_LAST_RECEIVER_ACTION, ""));
            out.put("lastReceiverResult", prefs.getString(NotificationReceiver.PREF_LAST_RECEIVER_RESULT, ""));
            out.put("lastReceiverChannel", prefs.getString(NotificationReceiver.PREF_LAST_RECEIVER_CHANNEL, ""));
            out.put(
                "lastReceiverChannelImportance",
                prefs.getInt(NotificationReceiver.PREF_LAST_RECEIVER_CHANNEL_IMPORTANCE, -1)
            );
            out.put("lastTest60sAt", prefs.getLong(NotificationReceiver.PREF_LAST_TEST_60S_AT, 0L));
            out.put("lastTest60sResult", prefs.getString(NotificationReceiver.PREF_LAST_TEST_60S_RESULT, ""));
            try {
                out.put("firstFive", new JSONArray(prefs.getString(KEY_FIRST_FIVE_JSON, "[]")));
            } catch (Throwable ignored) {
                out.put("firstFive", new JSONArray());
            }
            return out.toString();
        } catch (Throwable ignored) {
            return "{}";
        }
    }

    public static void recordRunNativeSync(Context context, int scheduledCount, String errorMsg) {
        if (context == null || !isUserUnlocked(context)) return;
        try {
            String safeErr = errorMsg == null ? "" : errorMsg.trim();
            if (safeErr.length() > 180) safeErr = safeErr.substring(0, 180);
            context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putLong(KEY_RUN_NATIVE_SYNC_AT, System.currentTimeMillis())
                .putInt(KEY_RUN_NATIVE_SYNC_COUNT, Math.max(0, scheduledCount))
                .putString(KEY_RUN_NATIVE_SYNC_ERROR, safeErr)
                .apply();
        } catch (Throwable ignored) {}
    }

    /**
     * Reads the EXACT raw SharedPreferences JSON payloads used by YaqeenAdhanReceiver
     * and NotificationReceiver during restoreAll() after device reboot.
     * Zero recalculation — returns stored entries split into upcoming vs expired.
     */
    public static String getStoredScheduleSnapshotJson(Context context) {
        JSONObject out = new JSONObject();
        if (context == null || !isUserUnlocked(context)) {
            try {
                out.put("available", false);
                out.put("error", "user-locked");
            } catch (Throwable ignored) {}
            return out.toString();
        }
        try {
            long nowMs = System.currentTimeMillis();
            SharedPreferences prefs = context.getSharedPreferences(
                YaqeenAdhanService.PREFS_NAME,
                Context.MODE_PRIVATE
            );

            JSONObject adhanInfo = YaqeenAdhanScheduler.getRawStoredInfo(context);
            String adhanRaw = adhanInfo.optString("rawJson", "");
            boolean adhanAutoPlay = adhanInfo.optBoolean("autoPlay", false);
            int adhanLastScheduledCount = adhanInfo.optInt("scheduledCount", 0);
            String adhanLastError = adhanInfo.optString("lastError", "");

            String remRaw = prefs.getString(KEY_REMINDERS_JSON, "");
            int remLastScheduledCount = prefs.getInt(KEY_SCHEDULED_COUNT, 0);
            long remLastSyncAt = prefs.getLong(KEY_LAST_SYNC_AT, 0L);
            String remLastError = prefs.getString(KEY_LAST_ERROR, "");
            java.util.Set<String> firedKeys = readFiredKeySet(prefs);

            java.util.List<JSONObject> futureList = new java.util.ArrayList<JSONObject>();
            JSONObject latestPast = null;
            long latestPastMs = Long.MIN_VALUE;

            int adhanStoredTotal = 0;
            int adhanFutureCount = 0;
            int adhanPastCount = 0;
            if (adhanRaw != null && !adhanRaw.trim().isEmpty()) {
                try {
                    JSONObject adhanObj = new JSONObject(adhanRaw);
                    JSONArray arr = adhanObj.optJSONArray("alarms");
                    if (arr != null) {
                        for (int i = 0; i < arr.length(); i++) {
                            JSONObject item = arr.optJSONObject(i);
                            if (item == null) continue;
                            long atMs = item.optLong("atMs", 0L);
                            if (atMs <= 0L) continue;
                            adhanStoredTotal++;
                            JSONObject row = new JSONObject();
                            row.put("atMs", atMs);
                            row.put("kind", "adhan");
                            row.put("title", item.optString("label", "أذان الصلاة"));
                            row.put("channelId", YaqeenNotificationChannels.CHANNEL_ADHAN);
                            row.put("source", "adhan_prefs");
                            if (atMs > nowMs) {
                                adhanFutureCount++;
                                futureList.add(row);
                            } else {
                                adhanPastCount++;
                                if (atMs > latestPastMs) {
                                    latestPastMs = atMs;
                                    latestPast = row;
                                }
                            }
                        }
                    }
                } catch (Throwable ignored) {}
            }

            int remStoredTotal = 0;
            int remFutureCount = 0;
            int remPastCount = 0;
            if (remRaw != null && !remRaw.trim().isEmpty()) {
                try {
                    JSONObject remObj = new JSONObject(remRaw);
                    JSONArray arr = remObj.optJSONArray("alarms");
                    if (arr != null) {
                        for (int i = 0; i < arr.length(); i++) {
                            JSONObject item = arr.optJSONObject(i);
                            if (item == null) continue;
                            long atMs = item.optLong("atMs", 0L);
                            if (atMs <= 0L) continue;
                            String alarmKey = item.optString("alarmKey", "rem-" + atMs);
                            boolean alreadyFired = firedKeys.contains(alarmKey);
                            remStoredTotal++;
                            JSONObject row = new JSONObject();
                            row.put("atMs", atMs);
                            row.put("kind", item.optString("kind", "dhikr"));
                            row.put("title", item.optString("title", "تذكير"));
                            row.put("channelId", item.optString("channelId", YaqeenNotificationChannels.CHANNEL_DHIKR));
                            row.put("source", "reminder_prefs");
                            if (atMs > nowMs && !alreadyFired) {
                                remFutureCount++;
                                futureList.add(row);
                            } else {
                                remPastCount++;
                                if (atMs > latestPastMs) {
                                    latestPastMs = atMs;
                                    latestPast = row;
                                }
                            }
                        }
                    }
                } catch (Throwable ignored) {}
            }

            java.util.Collections.sort(futureList, new java.util.Comparator<JSONObject>() {
                @Override
                public int compare(JSONObject a, JSONObject b) {
                    return Long.compare(a.optLong("atMs", 0L), b.optLong("atMs", 0L));
                }
            });

            JSONArray top10 = new JSONArray();
            for (int i = 0; i < futureList.size() && i < 10; i++) {
                top10.put(futureList.get(i));
            }

            out.put("available", true);
            out.put("nowMs", nowMs);
            out.put("canExactAlarms", canScheduleExactAlarms(context));
            out.put("adhanAutoPlay", adhanAutoPlay);
            out.put("adhanStoredTotal", adhanStoredTotal);
            out.put("adhanFutureCount", adhanFutureCount);
            out.put("adhanPastCount", adhanPastCount);
            out.put("adhanLastScheduledCount", adhanLastScheduledCount);
            out.put("adhanLastError", adhanLastError);
            out.put("remindersStoredTotal", remStoredTotal);
            out.put("remindersFutureCount", remFutureCount);
            out.put("remindersPastCount", remPastCount);
            out.put("remindersLastScheduledCount", remLastScheduledCount);
            out.put("remindersLastSyncAt", remLastSyncAt);
            out.put("remindersLastError", remLastError);
            out.put("chainNextAtMs", prefs.getLong(KEY_CHAIN_NEXT_AT, 0L));
            out.put("chainNextTitle", prefs.getString(KEY_CHAIN_NEXT_TITLE, ""));
            out.put("chainNextMethod", prefs.getString(KEY_CHAIN_NEXT_METHOD, ""));
            out.put("storedTotal", adhanStoredTotal + remStoredTotal);
            out.put("futureCount", adhanFutureCount + remFutureCount);
            out.put("pastCount", adhanPastCount + remPastCount);
            out.put("lastRunNativeSyncAt", prefs.getLong(KEY_RUN_NATIVE_SYNC_AT, 0L));
            out.put("lastRunNativeSyncCount", prefs.getInt(KEY_RUN_NATIVE_SYNC_COUNT, 0));
            out.put("lastRunNativeSyncError", prefs.getString(KEY_RUN_NATIVE_SYNC_ERROR, ""));
            out.put("upcomingTop10", top10);
            if (latestPast != null) {
                out.put("latestPastItem", latestPast);
            }
        } catch (Throwable err) {
            try {
                out.put("available", false);
                out.put("error", err.getClass().getSimpleName());
            } catch (Throwable ignored) {}
        }
        return out.toString();
    }

    private static void recordError(Context context, String msg) {
        Log.e(TAG, "YaqeenReminderScheduler: " + msg);
        if (context == null || !isUserUnlocked(context)) return;
        try {
            context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(KEY_LAST_ERROR, msg.length() > 120 ? msg.substring(0, 120) : msg)
                .apply();
        } catch (Throwable err) {
            Log.w(TAG, "Failed persisting reminder error: " + err.getClass().getSimpleName());
        }
    }
}
