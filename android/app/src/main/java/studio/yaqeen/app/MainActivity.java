package studio.yaqeen.app;

import android.os.Bundle;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private YaqeenNativeBridge nativeBridge;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            YaqeenNotificationChannels.ensureAll(this);
        } catch (Throwable ignored) {
        }
        try {
            if (getBridge() != null && getBridge().getWebView() != null) {
                WebView webView = getBridge().getWebView();
                nativeBridge = new YaqeenNativeBridge(this);
                webView.addJavascriptInterface(nativeBridge, "YaqeenNative");
            }
        } catch (Throwable ignored) {
        }
    }

    @Override
    public void onDestroy() {
        try {
            if (nativeBridge != null) {
                nativeBridge.shutdown();
            }
        } catch (Throwable ignored) {
        }
        super.onDestroy();
    }
}
