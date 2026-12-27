package studio.yaqeen.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;

/**
 * Exposes safe native Android utilities to the Yaqeen WebView as `window.YaqeenNative`.
 * Connects JS prayer schedules to native AlarmManager Adhan playback, offline caching,
 * real battery-optimization status checks, and system settings screens.
 */
public class YaqeenNativeBridge {

    private final Activity activity;

    public YaqeenNativeBridge(Activity activity) {
        this.activity = activity;
    }

    @JavascriptInterface
    public boolean syncAdhanSchedule(String jsonPayload) {
        try {
            YaqeenAdhanScheduler.saveAndSchedule(activity.getApplicationContext(), jsonPayload);
            return true;
        } catch (Throwable ignored) {
            return false;
        }
    }

    @JavascriptInterface
    public boolean cancelAdhanSchedule() {
        try {
            YaqeenAdhanScheduler.cancelAll(activity.getApplicationContext());
            return true;
        } catch (Throwable ignored) {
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
}
