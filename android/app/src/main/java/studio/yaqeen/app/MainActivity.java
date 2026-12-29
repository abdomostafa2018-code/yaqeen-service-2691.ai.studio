package studio.yaqeen.app;

import android.Manifest;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private static final String TAG = "YaqeenNotif";
    private static final int REQ_CODE_POST_NOTIFICATIONS = 81033;
    private static final String KEY_POST_NOTIF_REQUESTED = "yaqeen_post_notif_requested_v1";

    private YaqeenNativeBridge nativeBridge;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            YaqeenNotificationChannels.ensureAll(this);
        } catch (Throwable err) {
            Log.w(TAG, "MainActivity ensureAll failed: " + err.getClass().getSimpleName(), err);
        }
        try {
            if (getBridge() != null && getBridge().getWebView() != null) {
                WebView webView = getBridge().getWebView();
                nativeBridge = new YaqeenNativeBridge(this);
                webView.addJavascriptInterface(nativeBridge, "YaqeenNative");
            }
        } catch (Throwable err) {
            Log.e(TAG, "MainActivity YaqeenNative bridge registration failed", err);
        }
        requestPostNotificationsOnceIfNeeded();
    }

    /**
     * Requests POST_NOTIFICATIONS at runtime on Android 13+ (API 33+) at most once
     * automatically on first launch, without blocking WebView startup or duplicating
     * prompts across app opens.
     */
    private void requestPostNotificationsOnceIfNeeded() {
        if (Build.VERSION.SDK_INT < 33) {
            return;
        }
        try {
            if (checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) {
                return;
            }
            final SharedPreferences prefs = getSharedPreferences(YaqeenAdhanService.PREFS_NAME, MODE_PRIVATE);
            if (prefs.getBoolean(KEY_POST_NOTIF_REQUESTED, false)) {
                return;
            }
            if (getWindow() == null || getWindow().getDecorView() == null) {
                return;
            }
            getWindow().getDecorView().post(new Runnable() {
                @Override
                public void run() {
                    try {
                        if (!isFinishing() && !isDestroyed()
                            && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                            prefs.edit().putBoolean(KEY_POST_NOTIF_REQUESTED, true).apply();
                            requestPermissions(
                                new String[] { Manifest.permission.POST_NOTIFICATIONS },
                                REQ_CODE_POST_NOTIFICATIONS
                            );
                        }
                    } catch (Throwable err) {
                        Log.w(TAG, "POST_NOTIFICATIONS runtime prompt failed: " + err.getClass().getSimpleName(), err);
                    }
                }
            });
        } catch (Throwable err) {
            Log.w(TAG, "POST_NOTIFICATIONS check failed: " + err.getClass().getSimpleName(), err);
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        // Always delegate to Capacitor BridgeActivity first so plugin callbacks work normally.
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_CODE_POST_NOTIFICATIONS) {
            boolean granted = grantResults != null
                && grantResults.length > 0
                && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            Log.i(TAG, "POST_NOTIFICATIONS runtime result: granted=" + granted);
            if (granted) {
                try {
                    YaqeenNotificationChannels.ensureAll(this);
                } catch (Throwable err) {
                    Log.w(TAG, "ensureAll after POST_NOTIFICATIONS grant failed", err);
                }
            }
        }
    }

    @Override
    public void onDestroy() {
        try {
            if (nativeBridge != null) {
                nativeBridge.shutdown();
            }
        } catch (Throwable err) {
            Log.w(TAG, "MainActivity nativeBridge shutdown failed: " + err.getClass().getSimpleName());
        }
        super.onDestroy();
    }
}
