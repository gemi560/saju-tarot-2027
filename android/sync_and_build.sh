#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEB_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
ASSETS_DIR="$SCRIPT_DIR/app/src/main/assets/www"

echo "[1/3] Syncing web app assets into Android bundle..."
rm -rf "$ASSETS_DIR"
mkdir -p "$ASSETS_DIR/src" "$ASSETS_DIR/icons"
cp "$WEB_DIR/index.html" "$WEB_DIR/styles.css" "$WEB_DIR/app.js" "$WEB_DIR/config.js" \
   "$WEB_DIR/privacy-policy.html" "$WEB_DIR/terms.html" "$ASSETS_DIR/"
cp -r "$WEB_DIR/src/"* "$ASSETS_DIR/src/"
cp -r "$WEB_DIR/icons/"* "$ASSETS_DIR/icons/"

# Google Play 정책 준수: 안드로이드 앱 번들 내부에서 외부 결제 URL 문자열 완전 제거
sed -i 's|https://www.latpeed.com/products/3dQXP|#|g' "$ASSETS_DIR/config.js" "$ASSETS_DIR/index.html"

echo "[2/3] Building Signed Release APK and Signed Release AAB..."
export ANDROID_HOME=/opt/android-sdk
export ANDROID_SDK_ROOT=/opt/android-sdk
cd "$SCRIPT_DIR"
gradle assembleRelease bundleRelease --no-daemon

echo "[3/3] Build outputs:"
ls -lh "$SCRIPT_DIR/app/build/outputs/apk/release/"*.apk
ls -lh "$SCRIPT_DIR/app/build/outputs/bundle/release/"*.aab
