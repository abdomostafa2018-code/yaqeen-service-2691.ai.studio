#!/usr/bin/env bash
set -euo pipefail

# Always resolve repo root regardless of caller's current directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT_DIR"

echo "=== Yaqeen / يقين (3.4.0) — Capacitor Android Setup ==="

# 1) Ensure Java / Android SDK hints are clear
if ! command -v java >/dev/null 2>&1; then
  echo "WARNING: Java JDK not found in PATH. Install JDK 21 (or Android Studio) before running Gradle release builds."
fi

# 2) Build production web bundle (skip if CI already built dist/) and verify sw-notifications.js parity
if [ "${SKIP_BUILD:-0}" = "1" ] && [ -d "dist" ] && [ -f "dist/index.html" ]; then
  echo "[1/6] Skipping npm run build (SKIP_BUILD=1 and dist/ already exists)..."
else
  echo "[1/6] Building web bundle (dist/)..."
  npm run build
fi

if [ -f "public/sw-notifications.js" ]; then
  if [ -f "dist/sw-notifications.js" ]; then
    cmp -s public/sw-notifications.js dist/sw-notifications.js || cp public/sw-notifications.js dist/sw-notifications.js
  else
    cp public/sw-notifications.js dist/sw-notifications.js
  fi
  echo "      Verified public/sw-notifications.js == dist/sw-notifications.js"
fi

# 3) Install Capacitor 7 packages (matches Java 21 + Android SDK 35) with --legacy-peer-deps
echo "[2/6] Installing Capacitor packages..."
npm install --no-audit --no-fund --legacy-peer-deps \
  @capacitor/core@^7 \
  @capacitor/android@^7 \
  @capacitor/app@^7 \
  @capacitor/local-notifications@^7 \
  @capacitor/push-notifications@^7 \
  @capacitor/status-bar@^7 \
  @capacitor/splash-screen@^7 \
  @onesignal/capacitor-plugin
npm install --no-audit --no-fund --legacy-peer-deps -D \
  @capacitor/cli@^7 \
  @capacitor/assets

# 3.5) Generate capacitor.config.json from capacitor.config.ts to bypass @capacitor/cli requireTS/loadExtConfigTS crash (TS 7 + ESM)
CAP_TS_BACKUP=""
CAP_JSON_CREATED=0
cleanup_cap_config() {
  if [ "${KEEP_CAP_JSON:-0}" != "1" ]; then
    if [ -n "$CAP_TS_BACKUP" ] && [ -f "$CAP_TS_BACKUP" ]; then
      mv "$CAP_TS_BACKUP" capacitor.config.ts
    fi
    if [ "$CAP_JSON_CREATED" = "1" ] && [ -f "capacitor.config.json" ]; then
      rm -f capacitor.config.json
    fi
  fi
}
trap cleanup_cap_config EXIT

if [ -f "capacitor.config.ts" ]; then
  echo "[2.5/6] Generating capacitor.config.json from capacitor.config.ts (bypassing requireTS)..."
  node --input-type=module <<'EOF'
import fs from 'node:fs';
const src = fs.readFileSync('capacitor.config.ts', 'utf8');
const withoutComments = src
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/(^|\s)\/\/.*$/gm, '');
const js = withoutComments
  .replace(/import\s+type\s+[^;]+;/g, '')
  .replace(/:\s*CapacitorConfig\b/g, '')
  .replace(/export\s+default\s+config\s*;?/, 'return config;');
const cfg = new Function(js)();
fs.writeFileSync('capacitor.config.json', JSON.stringify(cfg, null, 2) + '\n', 'utf8');
EOF
  CAP_JSON_CREATED=1
  CAP_TS_BACKUP=".capacitor.config.ts.bak"
  mv capacitor.config.ts "$CAP_TS_BACKUP"
fi

# 4) Create native android/ project non-interactively if missing
if [ ! -d "android" ]; then
  echo "[3/6] Creating android/ project via Capacitor..."
  CI=true npx --no-install cap add android
else
  echo "[3/6] android/ already exists — skipping cap add."
fi

if [ -f "android/gradlew" ]; then
  chmod +x android/gradlew
fi

# 5) Copy Yaqeen resources (ic_stat_yaqeen, strings.xml, colors.xml)
echo "[4/6] Merging Yaqeen Android resources..."
mkdir -p android/app/src/main/res/drawable android/app/src/main/res/values android/app/src/main/res/raw
cp android-template/res/drawable/ic_stat_yaqeen.png android/app/src/main/res/drawable/ic_stat_yaqeen.png
cp android-template/res/values/strings.xml android/app/src/main/res/values/strings.xml
cp android-template/res/values/colors.xml android/app/src/main/res/values/colors.xml
if [ -d "android-template/res/raw" ]; then
  cp -f android-template/res/raw/* android/app/src/main/res/raw/ 2>/dev/null || true
  echo "      Copied raw audio files into android/app/src/main/res/raw/"
fi
if [ -f "android-template/google-services.json" ]; then
  cp -f android-template/google-services.json android/app/google-services.json
  echo "      Copied android-template/google-services.json -> android/app/google-services.json"
elif [ -f "android/app/google-services.json" ]; then
  echo "      Found existing android/app/google-services.json"
else
  echo "      NOTICE: android/app/google-services.json not found yet (needed only for Firebase/FCM & OneSignal push)."
fi

# 6) Generate launcher icons & splash screen matching official Yaqeen green (#184534)
echo "[5/6] Generating Android launcher icons and splash screens..."
TEMP_ASSETS_CREATED=0
if [ ! -d "assets" ] && [ -f "public/pwa-512x512.png" ]; then
  mkdir -p assets
  cp public/pwa-512x512.png assets/icon.png
  cp public/pwa-512x512.png assets/icon-only.png
  cp public/pwa-512x512.png assets/splash.png
  TEMP_ASSETS_CREATED=1
fi

npx --no-install @capacitor/assets generate --android --iconBackgroundColor '#184534' --splashBackgroundColor '#184534' || \
  echo "WARNING: @capacitor/assets skipped — default launcher icons kept."

if [ "$TEMP_ASSETS_CREATED" = "1" ]; then
  rm -rf assets
fi

# Re-assert Yaqeen notification icon/strings/colors after asset generator
cp android-template/res/drawable/ic_stat_yaqeen.png android/app/src/main/res/drawable/ic_stat_yaqeen.png
cp android-template/res/values/strings.xml android/app/src/main/res/values/strings.xml
cp android-template/res/values/colors.xml android/app/src/main/res/values/colors.xml
# Keep color/ic_launcher_background defined solely in ic_launcher_background.xml (avoids Gradle duplicate resource error)
cat > android/app/src/main/res/values/ic_launcher_background.xml <<'EOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#184534</color>
</resources>
EOF

# 7) Install native Yaqeen notification channel helper, boot receiver, and patch MainActivity + AndroidManifest.xml
echo "[6/7] Configuring native Android notification channels & receivers..."
NATIVE_JAVA_DIR="android/app/src/main/java/studio/yaqeen/app"
mkdir -p "$NATIVE_JAVA_DIR"
if [ -d "android-template/java/studio/yaqeen/app" ]; then
  cp android-template/java/studio/yaqeen/app/*.java "$NATIVE_JAVA_DIR/"
fi

MAIN_ACTIVITY="$NATIVE_JAVA_DIR/MainActivity.java"
cat > "$MAIN_ACTIVITY" <<'EOF'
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
EOF

if [ -f "android/app/src/main/AndroidManifest.xml" ]; then
  node <<'EOF'
const fs = require('fs');
const manifestPath = 'android/app/src/main/AndroidManifest.xml';
let xml = fs.readFileSync(manifestPath, 'utf8');

const permissions = [
  'android.permission.INTERNET',
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.USE_EXACT_ALARM',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.WAKE_LOCK',
  'android.permission.FOREGROUND_SERVICE',
  'android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK',
  'android.permission.VIBRATE',
  'android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS',
];

const missingPerms = permissions
  .filter((p) => !xml.includes(`android:name="${p}"`))
  .map((p) => `    <uses-permission android:name="${p}" />`);

if (missingPerms.length > 0) {
  xml = xml.replace('</manifest>', `${missingPerms.join('\n')}\n</manifest>`);
}

if (!xml.includes('android.intent.action.TTS_SERVICE')) {
  const ttsQuery = `    <queries>\n        <intent>\n            <action android:name="android.intent.action.TTS_SERVICE" />\n        </intent>\n    </queries>`;
  xml = xml.replace('</manifest>', `${ttsQuery}\n</manifest>`);
}

xml = xml.replace(/<application\b([^>]*)>/, (full, attrs) => {
  let next = attrs;
  if (!/android:usesCleartextTraffic=/.test(next)) {
    next += '\n        android:usesCleartextTraffic="false"';
  } else {
    next = next.replace(/android:usesCleartextTraffic="[^"]*"/, 'android:usesCleartextTraffic="false"');
  }
  if (!/android:supportsRtl=/.test(next)) {
    next += '\n        android:supportsRtl="true"';
  }
  if (!/android:allowBackup=/.test(next)) {
    next += '\n        android:allowBackup="true"';
  }
  return `<application${next}>`;
});

const metaEntries = [
  {
    name: 'com.google.firebase.messaging.default_notification_icon',
    attr: 'android:resource="@drawable/ic_stat_yaqeen"',
  },
  {
    name: 'com.google.firebase.messaging.default_notification_color',
    attr: 'android:resource="@color/yaqeen_green"',
  },
  {
    name: 'com.google.firebase.messaging.default_notification_channel_id',
    attr: 'android:value="yaqeen_reminders_v1"',
  },
];

const missingMeta = metaEntries
  .filter((m) => !xml.includes(`android:name="${m.name}"`))
  .map((m) => `        <meta-data\n            android:name="${m.name}"\n            ${m.attr} />`);

if (missingMeta.length > 0) {
  xml = xml.replace('</application>', `${missingMeta.join('\n')}\n    </application>`);
}

if (!xml.includes('android:name=".YaqeenChannelReceiver"')) {
  const receiverBlock = `        <receiver
            android:name=".YaqeenChannelReceiver"
            android:directBootAware="true"
            android:enabled="true"
            android:exported="false">
            <intent-filter>
                <action android:name="android.intent.action.LOCKED_BOOT_COMPLETED" />
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.QUICKBOOT_POWERON" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
            </intent-filter>
        </receiver>`;
  xml = xml.replace('</application>', `${receiverBlock}\n    </application>`);
}

if (!xml.includes('android:name=".YaqeenAdhanReceiver"')) {
  const adhanReceiverBlock = `        <receiver
            android:name=".YaqeenAdhanReceiver"
            android:directBootAware="true"
            android:enabled="true"
            android:exported="false">
            <intent-filter>
                <action android:name="studio.yaqeen.app.ACTION_FIRE_ADHAN" />
                <action android:name="android.intent.action.LOCKED_BOOT_COMPLETED" />
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.USER_UNLOCKED" />
                <action android:name="android.intent.action.QUICKBOOT_POWERON" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.app.action.SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED" />
            </intent-filter>
        </receiver>`;
  xml = xml.replace('</application>', `${adhanReceiverBlock}\n    </application>`);
}

if (!xml.includes('android:name=".NotificationReceiver"')) {
  const notifReceiverBlock = `        <receiver
            android:name=".NotificationReceiver"
            android:directBootAware="true"
            android:enabled="true"
            android:exported="false">
            <intent-filter>
                <action android:name="studio.yaqeen.app.ACTION_FIRE_REMINDER" />
                <action android:name="studio.yaqeen.app.ACTION_FIRE_TEST_60S" />
                <action android:name="android.intent.action.LOCKED_BOOT_COMPLETED" />
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.USER_UNLOCKED" />
                <action android:name="android.intent.action.QUICKBOOT_POWERON" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
                <action android:name="android.intent.action.TIME_SET" />
                <action android:name="android.intent.action.TIMEZONE_CHANGED" />
                <action android:name="android.intent.action.DATE_CHANGED" />
                <action android:name="android.app.action.SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED" />
            </intent-filter>
        </receiver>`;
  xml = xml.replace('</application>', `${notifReceiverBlock}\n    </application>`);
}

if (!xml.includes('android:name=".YaqeenAdhanService"')) {
  const adhanServiceBlock = `        <service
            android:name=".YaqeenAdhanService"
            android:enabled="true"
            android:exported="false"
            android:foregroundServiceType="mediaPlayback" />`;
  xml = xml.replace('</application>', `${adhanServiceBlock}\n    </application>`);
}

fs.writeFileSync(manifestPath, xml, 'utf8');
console.log('      Merged native permissions, metadata, YaqeenChannelReceiver, YaqeenAdhanReceiver, NotificationReceiver, and YaqeenAdhanService into AndroidManifest.xml');
EOF
fi

# 8) Sync web assets & plugins
echo "[7/7] Running npx cap sync android..."
CI=true npx --no-install cap sync android

# Verify Android SDK hint when running in CI with ANDROID_HOME
if [ -n "${ANDROID_HOME:-}" ] && [ ! -f "android/local.properties" ]; then
  printf 'sdk.dir=%s\n' "$ANDROID_HOME" > android/local.properties
fi

echo ""
echo "=== Setup Complete ==="
echo "Native notification channels (adhan_v2, prayer_reminder_v2, salawat_v2, istighfar_v2, dhikr_v2 + yaqeen_reminders_v1), raw audio, boot receiver, permissions, and metadata are merged automatically."
echo ""
echo "Release APK / AAB commands:"
echo "  1) Create signing keystore (once, keep it SAFE & private):"
echo "     keytool -genkey -v -keystore yaqeen-release.jks -alias yaqeen -keyalg RSA -keysize 2048 -validity 10000"
echo "  2) Build signed AAB (Google Play):"
echo "     cd android && ./gradlew bundleRelease"
echo "  3) Build release APK:"
echo "     cd android && ./gradlew assembleRelease"
echo "  4) Or open in Android Studio:"
echo "     npx cap open android"
