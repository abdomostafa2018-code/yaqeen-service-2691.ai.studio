package studio.yaqeen.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Native AlarmManager scheduler for ALL non-service reminders (pre-prayer,
 * salawat, istighfar, dhikr, daily adhkar/wird) plus the 60-second closed-app test alarm.
 *
 * Uses compact JSON in SharedPreferences (survives app kill, swipe-away, and reboot)
 * and lightweight explicit BroadcastIntents (request codes 810000..810299 and 819060).
 */
public final class YaqeenReminderScheduler {

    public static final int REMINDER_REQ_BASE = 810000;
    public static final int MAX_REMINDERS = 260;
    public static final int TEST_60S_REQ_CODE = 819060;

    private static final String KEY_REMINDERS_JSON = "yaqeen_reminders_schedule_json";
    private static final String KEY_SCHEDULED_COUNT = "yaqeen_reminders_scheduled_count";
    private static final String KEY_FIRST_FIVE_JSON = "yaqeen_reminders_first_five_json";
    private static final String KEY_LAST_SYNC_AT = "yaqeen_reminders_last_sync_at";
    private static final String KEY_LAST_ERROR = "yaqeen_reminders_last_error";

    private YaqeenReminderScheduler() {}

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
        try {
            YaqeenNotificationChannels.ensureAll(context);
            JSONObject obj = new JSONObject(jsonPayload);
            SharedPreferences prefs = context.getSharedPreferences(
                YaqeenAdhanService.PREFS_NAME,
                Context.MODE_PRIVATE
            );
            prefs.edit()
                .putString(KEY_REMINDERS_JSON, jsonPayload)
                .putLong(KEY_LAST_SYNC_AT, System.currentTimeMillis())
                .apply();

            cancelAll(context);
            JSONObject scheduledObj = scheduleFromJson(context, obj);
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
        if (context == null) return;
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
            cancelAll(context);
            scheduleFromJson(context, new JSONObject(json));
        } catch (Throwable err) {
            recordError(context, "restoreAll:" + err.getClass().getSimpleName());
        }
    }

    public static void cancelAll(Context context) {
        if (context == null) return;
        try {
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            int piFlags = PendingIntent.FLAG_NO_CREATE;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                piFlags |= PendingIntent.FLAG_IMMUTABLE;
            }
            for (int i = 0; i < MAX_REMINDERS; i++) {
                Intent intent = new Intent(context, NotificationReceiver.class);
                intent.setAction(NotificationReceiver.ACTION_FIRE_REMINDER);
                PendingIntent pi = PendingIntent.getBroadcast(context, REMINDER_REQ_BASE + i, intent, piFlags);
                if (pi != null) {
                    am.cancel(pi);
                    pi.cancel();
                }
            }
        } catch (Throwable err) {
            recordError(context, "cancelAll:" + err.getClass().getSimpleName());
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

        JSONArray alarms = obj.optJSONArray("alarms");
        if (alarms == null || alarms.length() == 0) {
            context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putInt(KEY_SCHEDULED_COUNT, 0)
                .putString(KEY_FIRST_FIVE_JSON, "[]")
                .putString(KEY_LAST_ERROR, "")
                .apply();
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
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }

        int scheduled = 0;
        int exactCount = 0;
        int inexactCount = 0;
        String lastErr = "";

        for (int i = 0; i < alarms.length() && scheduled < MAX_REMINDERS; i++) {
            JSONObject item = alarms.optJSONObject(i);
            if (item == null) continue;
            long triggerAtMs = item.optLong("atMs", 0L);
            if (triggerAtMs <= nowMs + 5000L) continue;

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
                boolean usedExact = scheduleSingleAlarm(context, am, triggerAtMs, pi, canExact, "adhan".equals(kind), REMINDER_REQ_BASE + 500 + scheduled);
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
            }
        }

        context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putInt(KEY_SCHEDULED_COUNT, scheduled)
            .putString(KEY_FIRST_FIVE_JSON, firstFive.toString())
            .putString(KEY_LAST_ERROR, lastErr)
            .apply();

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
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) {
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

            String method;
            if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                try {
                    Intent showIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
                    if (showIntent != null) {
                        showIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                    } else {
                        showIntent = new Intent(context, NotificationReceiver.class);
                    }
                    PendingIntent showPi = PendingIntent.getActivity(context, TEST_60S_REQ_CODE + 1, showIntent, piFlags);
                    am.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAtMs, showPi), pi);
                    method = "setAlarmClock";
                } catch (Throwable ignored) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                        method = "setExactAndAllowWhileIdle";
                    } else {
                        am.setExact(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                        method = "setExact";
                    }
                }
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                method = "setAndAllowWhileIdle";
            } else {
                am.set(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                method = "set";
            }

            out.put("ok", true);
            out.put("triggerAtMs", triggerAtMs);
            out.put("canExact", canExact);
            out.put("channelId", safeChannel);
            out.put("method", method);
            return out.toString();
        } catch (Throwable err) {
            try {
                out.put("ok", false);
                out.put("error", err.getClass().getSimpleName() + ": " + (err.getMessage() == null ? "" : err.getMessage()));
            } catch (Throwable ignored) {}
            return out.toString();
        }
    }

    private static boolean scheduleSingleAlarm(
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
                    showIntent = new Intent(context, NotificationReceiver.class);
                }
                PendingIntent showPi = PendingIntent.getActivity(context, showReqCode, showIntent, piFlags);
                am.setAlarmClock(new AlarmManager.AlarmClockInfo(triggerAtMs, showPi), pi);
                return true;
            } catch (Throwable ignored) {
                // fall through to setExactAndAllowWhileIdle
            }
        }
        if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return true;
        } else if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
            am.setExact(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return true;
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return false;
        } else {
            am.set(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
            return false;
        }
    }

    public static String getSummaryJson(Context context) {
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
            out.put("lastDeliveredAt", prefs.getLong(NotificationReceiver.PREF_LAST_DELIVERED_AT, 0L));
            out.put("lastDeliveredLabel", prefs.getString(NotificationReceiver.PREF_LAST_DELIVERED_LABEL, ""));
            out.put("lastDeliveredChannel", prefs.getString(NotificationReceiver.PREF_LAST_DELIVERED_CHANNEL, ""));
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

    private static final String KEY_RUN_NATIVE_SYNC_AT = "yaqeen_last_run_native_sync_at";
    private static final String KEY_RUN_NATIVE_SYNC_COUNT = "yaqeen_last_run_native_sync_count";
    private static final String KEY_RUN_NATIVE_SYNC_ERROR = "yaqeen_last_run_native_sync_error";

    public static void recordRunNativeSync(Context context, int scheduledCount, String errorMsg) {
        if (context == null) return;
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
                            remStoredTotal++;
                            JSONObject row = new JSONObject();
                            row.put("atMs", atMs);
                            row.put("kind", item.optString("kind", "dhikr"));
                            row.put("title", item.optString("title", "تذكير"));
                            row.put("channelId", item.optString("channelId", YaqeenNotificationChannels.CHANNEL_DHIKR));
                            row.put("source", "reminder_prefs");
                            if (atMs > nowMs) {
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
        try {
            context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(KEY_LAST_ERROR, msg.length() > 120 ? msg.substring(0, 120) : msg)
                .apply();
        } catch (Throwable ignored) {}
    }
}
