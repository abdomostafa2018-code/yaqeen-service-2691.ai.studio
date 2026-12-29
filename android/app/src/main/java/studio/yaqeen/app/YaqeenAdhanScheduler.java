package studio.yaqeen.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Log;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Locale;
import java.util.regex.Pattern;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Native AlarmManager scheduler & offline MP3 cache for Automatic Adhan.
 * Uses deterministic request codes 800001..800099 (separate from Capacitor's
 * 700000..701999 local notifications so there is zero conflict or duplication).
 */
public final class YaqeenAdhanScheduler {

    private static final String TAG = "YaqeenNotif";
    public static final int ALARM_REQ_BASE = 800001;
    public static final int MAX_ALARMS = 35;

    private static final String KEY_SCHEDULE_JSON = "adhan_schedule_json";
    private static final String KEY_AUTO_PLAY = "adhan_auto_play";
    private static final String KEY_SCHEDULED_COUNT = "adhan_scheduled_count";
    private static final String KEY_LAST_RESTORE_AT = "adhan_last_restore_at";
    private static final String KEY_LAST_ERROR = "adhan_last_error";

    private static final Pattern SAFE_VOICE_ID = Pattern.compile("^[a-z0-9_-]{1,40}$");

    private YaqeenAdhanScheduler() {}

    public static String sanitizeVoiceId(String raw) {
        if (raw == null) return "makkah";
        String cleaned = raw.trim().toLowerCase(Locale.ROOT);
        return SAFE_VOICE_ID.matcher(cleaned).matches() ? cleaned : "makkah";
    }

    public static boolean isAllowedHttpsUrl(String rawUrl) {
        if (rawUrl == null || rawUrl.length() > 600) return false;
        try {
            URL u = new URL(rawUrl.trim());
            if (!"https".equalsIgnoreCase(u.getProtocol())) return false;
            String host = u.getHost() == null ? "" : u.getHost().toLowerCase(Locale.ROOT);
            if ("archive.org".equals(host) || host.endsWith(".archive.org")) return true;
            if ("cdn.aladhan.com".equals(host)) return true;
            if ("cdn.mp3quran.net".equals(host) || host.endsWith(".mp3quran.net")) return true;
            return false;
        } catch (Throwable ignored) {
            return false;
        }
    }

    public static File getAdhanDir(Context context) {
        File dir = new File(context.getFilesDir(), "yaqeen_adhan");
        if (!dir.exists()) {
            //noinspection ResultOfMethodCallIgnored
            dir.mkdirs();
        }
        return dir;
    }

    public static File getLocalAdhanFile(Context context, String voiceId) {
        String safe = sanitizeVoiceId(voiceId);
        return new File(getAdhanDir(context), safe + ".mp3");
    }

    public static boolean hasLocalAdhanAudio(Context context, String voiceId) {
        File f = getLocalAdhanFile(context, voiceId);
        return f.exists() && f.length() > 1024L;
    }

    public static void saveAndSchedule(Context context, String jsonPayload) {
        if (context == null || jsonPayload == null || jsonPayload.trim().isEmpty()) {
            return;
        }
        if (!YaqeenReminderScheduler.isUserUnlocked(context)) {
            return;
        }
        try {
            JSONObject obj = new JSONObject(jsonPayload);
            boolean autoPlay = obj.optBoolean("autoPlay", false);
            SharedPreferences prefs = context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE);
            prefs.edit()
                .putString(KEY_SCHEDULE_JSON, jsonPayload)
                .putBoolean(KEY_AUTO_PLAY, autoPlay)
                .commit();

            if (!autoPlay) {
                cancelAll(context);
                prefs.edit().putInt(KEY_SCHEDULED_COUNT, 0).putString(KEY_LAST_ERROR, "").commit();
                return;
            }
            scheduleFromJson(context, obj);
        } catch (Throwable err) {
            recordError(context, "saveAndSchedule:" + err.getClass().getSimpleName());
        }
    }

    public static void restoreAll(Context context) {
        if (context == null || !YaqeenReminderScheduler.isUserUnlocked(context)) return;
        try {
            SharedPreferences prefs = context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE);
            boolean autoPlay = prefs.getBoolean(KEY_AUTO_PLAY, false);
            String json = prefs.getString(KEY_SCHEDULE_JSON, "");
            if (!autoPlay || json == null || json.isEmpty()) {
                return;
            }
            int count = scheduleFromJson(context, new JSONObject(json));
            prefs.edit()
                .putLong(KEY_LAST_RESTORE_AT, System.currentTimeMillis())
                .putInt(KEY_SCHEDULED_COUNT, count)
                .commit();
        } catch (Throwable err) {
            recordError(context, "restoreAll:" + err.getClass().getSimpleName());
        }
    }

    public static void ensureNextArmed(Context context) {
        restoreAll(context);
    }

    public static void cancelAll(Context context) {
        if (context == null) return;
        try {
            AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            cancelRange(context, am, 0, MAX_ALARMS);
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
            Intent intent = new Intent(context, YaqeenAdhanReceiver.class);
            intent.setAction(YaqeenAdhanReceiver.ACTION_FIRE_ADHAN);
            PendingIntent pi = PendingIntent.getBroadcast(context, ALARM_REQ_BASE + i, intent, piFlags);
            if (pi != null) {
                am.cancel(pi);
                pi.cancel();
            }
        }
    }

    private static int scheduleFromJson(Context context, JSONObject obj) {
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return 0;

        JSONArray alarms = obj.optJSONArray("alarms");
        if (alarms == null || alarms.length() == 0) return 0;

        long nowMs = System.currentTimeMillis();
        boolean canExact = true;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            try {
                canExact = am.canScheduleExactAlarms();
            } catch (Throwable ignored) {
                canExact = false;
            }
        }

        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }

        int scheduled = 0;
        for (int i = 0; i < alarms.length() && scheduled < MAX_ALARMS; i++) {
            JSONObject item = alarms.optJSONObject(i);
            if (item == null) continue;
            long triggerAtMs = item.optLong("atMs", 0L);
            if (triggerAtMs <= nowMs + 5000L) continue;

            String alarmKey = item.optString("alarmKey", "adhan-" + triggerAtMs);
            String voiceId = sanitizeVoiceId(item.optString("voiceId", "makkah"));
            String voiceUrl = item.optString("voiceUrl", "");
            String label = item.optString("label", "حان الآن موعد الأذان");

            Intent intent = new Intent(context, YaqeenAdhanReceiver.class);
            intent.setAction(YaqeenAdhanReceiver.ACTION_FIRE_ADHAN);
            intent.putExtra(YaqeenAdhanService.EXTRA_ALARM_KEY, alarmKey);
            intent.putExtra(YaqeenAdhanService.EXTRA_VOICE_ID, voiceId);
            intent.putExtra(YaqeenAdhanService.EXTRA_VOICE_URL, voiceUrl);
            intent.putExtra(YaqeenAdhanService.EXTRA_LABEL, label);

            PendingIntent pi = PendingIntent.getBroadcast(
                context,
                ALARM_REQ_BASE + scheduled,
                intent,
                piFlags
            );

            try {
                boolean scheduledWithAlarmClock = false;
                if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    try {
                        Intent showIntent = context.getPackageManager().getLaunchIntentForPackage(context.getPackageName());
                        if (showIntent != null) {
                            showIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
                        } else {
                            showIntent = new Intent(context, YaqeenAdhanReceiver.class);
                        }
                        PendingIntent showPi = PendingIntent.getActivity(
                            context,
                            ALARM_REQ_BASE + 90 + scheduled,
                            showIntent,
                            piFlags
                        );
                        AlarmManager.AlarmClockInfo info = new AlarmManager.AlarmClockInfo(triggerAtMs, showPi);
                        am.setAlarmClock(info, pi);
                        scheduledWithAlarmClock = true;
                    } catch (Throwable err) {
                        Log.w(TAG, "setAlarmClock failed for adhan slot=" + scheduled + ", falling back", err);
                        scheduledWithAlarmClock = false;
                    }
                }
                if (!scheduledWithAlarmClock) {
                    if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                    } else if (canExact && Build.VERSION.SDK_INT >= Build.VERSION_CODES.KITKAT) {
                        am.setExact(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                    } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                    } else {
                        am.set(AlarmManager.RTC_WAKEUP, triggerAtMs, pi);
                    }
                }
                scheduled++;
            } catch (Throwable err) {
                recordError(context, "scheduleAlarm:" + err.getClass().getSimpleName());
            }
        }

        // Safe Replace: cancel ONLY stale slots after updating 0..scheduled-1
        cancelRange(context, am, scheduled, MAX_ALARMS);

        context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putInt(KEY_SCHEDULED_COUNT, scheduled)
            .putString(KEY_LAST_ERROR, "")
            .commit();
        return scheduled;
    }

    public static void downloadVoiceAsync(final Context context, final String voiceId, final String rawUrl) {
        if (context == null || !isAllowedHttpsUrl(rawUrl)) return;
        final Context appCtx = context.getApplicationContext();
        final String safeId = sanitizeVoiceId(voiceId);
        new Thread(new Runnable() {
            @Override
            public void run() {
                File target = getLocalAdhanFile(appCtx, safeId);
                if (target.exists() && target.length() > 10240L) {
                    return;
                }
                File tmp = new File(getAdhanDir(appCtx), safeId + ".mp3.tmp");
                HttpURLConnection conn = null;
                InputStream in = null;
                FileOutputStream out = null;
                try {
                    String currentUrl = rawUrl.trim();
                    for (int hop = 0; hop < 5; hop++) {
                        if (!isAllowedHttpsUrl(currentUrl)) return;
                        conn = (HttpURLConnection) new URL(currentUrl).openConnection();
                        conn.setInstanceFollowRedirects(false);
                        conn.setConnectTimeout(10000);
                        conn.setReadTimeout(25000);
                        conn.setRequestProperty("User-Agent", "YaqeenAndroid/3.4");
                        int code = conn.getResponseCode();
                        if (code >= 300 && code < 400) {
                            String loc = conn.getHeaderField("Location");
                            conn.disconnect();
                            conn = null;
                            if (loc == null || loc.isEmpty()) return;
                            currentUrl = new URL(new URL(currentUrl), loc).toString();
                            continue;
                        }
                        if (code < 200 || code >= 300) {
                            return;
                        }
                        break;
                    }
                    if (conn == null) return;
                    in = conn.getInputStream();
                    out = new FileOutputStream(tmp);
                    byte[] buf = new byte[8192];
                    int read;
                    long total = 0L;
                    long maxBytes = 15L * 1024L * 1024L;
                    while ((read = in.read(buf)) != -1) {
                        total += read;
                        if (total > maxBytes) {
                            //noinspection ResultOfMethodCallIgnored
                            tmp.delete();
                            return;
                        }
                        out.write(buf, 0, read);
                    }
                    out.flush();
                    out.close();
                    out = null;
                    if (total > 10240L) {
                        if (target.exists()) {
                            //noinspection ResultOfMethodCallIgnored
                            target.delete();
                        }
                        //noinspection ResultOfMethodCallIgnored
                        tmp.renameTo(target);
                    } else {
                        //noinspection ResultOfMethodCallIgnored
                        tmp.delete();
                    }
                } catch (Throwable err) {
                    recordError(appCtx, "download:" + err.getClass().getSimpleName());
                    try {
                        //noinspection ResultOfMethodCallIgnored
                        tmp.delete();
                    } catch (Throwable ignored) {
                        // ignore
                    }
                } finally {
                    try { if (out != null) out.close(); } catch (Throwable ignored) {}
                    try { if (in != null) in.close(); } catch (Throwable ignored) {}
                    if (conn != null) conn.disconnect();
                }
            }
        }).start();
    }

    public static String getStatusJson(Context context) {
        try {
            SharedPreferences prefs = context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE);
            JSONObject out = new JSONObject();
            out.put("autoPlay", prefs.getBoolean(KEY_AUTO_PLAY, false));
            out.put("scheduledCount", prefs.getInt(KEY_SCHEDULED_COUNT, 0));
            out.put("lastRestoreAt", prefs.getLong(KEY_LAST_RESTORE_AT, 0L));
            out.put("lastError", prefs.getString(KEY_LAST_ERROR, ""));
            out.put("lastAdhanResult", prefs.getString(YaqeenAdhanService.KEY_LAST_ADHAN_RESULT, ""));
            out.put("lastAdhanAt", prefs.getLong(YaqeenAdhanService.KEY_LAST_ADHAN_AT, 0L));

            JSONArray localVoices = new JSONArray();
            File[] files = getAdhanDir(context).listFiles();
            if (files != null) {
                for (File f : files) {
                    if (f.isFile() && f.getName().endsWith(".mp3") && f.length() > 1024L) {
                        localVoices.put(f.getName().replace(".mp3", ""));
                    }
                }
            }
            out.put("localVoices", localVoices);
            return out.toString();
        } catch (Throwable ignored) {
            return "{}";
        }
    }

    public static JSONObject getRawStoredInfo(Context context) {
        JSONObject info = new JSONObject();
        try {
            SharedPreferences prefs = context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE);
            info.put("autoPlay", prefs.getBoolean(KEY_AUTO_PLAY, false));
            info.put("scheduledCount", prefs.getInt(KEY_SCHEDULED_COUNT, 0));
            info.put("lastRestoreAt", prefs.getLong(KEY_LAST_RESTORE_AT, 0L));
            info.put("lastError", prefs.getString(KEY_LAST_ERROR, ""));
            info.put("rawJson", prefs.getString(KEY_SCHEDULE_JSON, ""));
        } catch (Throwable ignored) {}
        return info;
    }

    private static void recordError(Context context, String msg) {
        Log.e(TAG, "YaqeenAdhanScheduler: " + msg);
        try {
            context.getSharedPreferences(YaqeenAdhanService.PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(KEY_LAST_ERROR, msg.length() > 120 ? msg.substring(0, 120) : msg)
                .apply();
        } catch (Throwable err) {
            Log.w(TAG, "Failed persisting adhan error: " + err.getClass().getSimpleName());
        }
    }
}
