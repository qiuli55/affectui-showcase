#!/usr/bin/env bash
# 不依赖 Gradle：用 Android build-tools 直接编译、打包、签名 APK
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ANDROID="$ROOT/android"
BT="${ANDROID_BUILD_TOOLS:-/opt/android-sdk/build-tools/34.0.0}"
PLATFORM_JAR="${ANDROID_PLATFORM_JAR:-/opt/android-sdk/platforms/android-34/android.jar}"
OUT="$ROOT/build/android"
APK="$ROOT/affectui-showcase.apk"

# ---------- 签名密钥（首次运行生成，之后复用，保证可以覆盖安装升级） ----------
KS="$ANDROID/keystore/release.jks"
PROPS="$ANDROID/keystore/keystore.properties"
if [ ! -f "$KS" ]; then
  mkdir -p "$ANDROID/keystore"
  PASS="$(openssl rand -hex 16)"
  keytool -genkeypair -keystore "$KS" -alias affectui -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$PASS" -keypass "$PASS" \
    -dname "CN=affectUI Showcase, OU=Mobile, O=affectUI, L=Shanghai, C=CN" >/dev/null 2>&1
  printf 'storePassword=%s\nkeyPassword=%s\n' "$PASS" "$PASS" > "$PROPS"
  chmod 600 "$PROPS" "$KS"
  echo "已生成签名密钥 $KS"
fi
# shellcheck disable=SC1090
source "$PROPS"

# ---------- 1. 构建站点并放进 assets ----------
echo "构建站点…"
(cd "$ROOT" && npx vite build >/dev/null)
rm -rf "$OUT"
mkdir -p "$OUT/obj" "$OUT/dex" "$OUT/apk/assets"
cp -r "$ROOT/dist" "$OUT/apk/assets/www"

# ---------- 2. 编译资源并链接 ----------
echo "编译资源…"
"$BT/aapt2" compile --dir "$ANDROID/res" -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$PLATFORM_JAR" \
  --manifest "$ANDROID/AndroidManifest.xml" \
  --min-sdk-version 26 --target-sdk-version 34 \
  "$OUT/res.zip"

# ---------- 3. 编译 Java 字节码并转成 dex ----------
echo "编译 Java…"
javac -source 8 -target 8 -bootclasspath "$PLATFORM_JAR" -nowarn \
  -d "$OUT/obj" "$ANDROID/src/com/affectui/showcase/MainActivity.java" 2>&1 \
  | grep -vE "bootstrap class path|source value 8|target value 8|已过时|deprecat|警告|warning|^注|^Note" || true
ls "$OUT/obj/com/affectui/showcase/"*.class >/dev/null
"$BT/d8" --min-api 26 --lib "$PLATFORM_JAR" --output "$OUT/dex" "$OUT/obj/com/affectui/showcase/"*.class

# ---------- 4. 合并 dex 和 assets ----------
echo "打包…"
cp "$OUT/base.apk" "$OUT/unsigned.apk"
(cd "$OUT/dex" && zip -q -r ../unsigned.apk classes.dex)
(cd "$OUT/apk" && zip -q -r ../unsigned.apk assets)

# ---------- 5. 对齐并签名 ----------
"$BT/zipalign" -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"
"$BT/apksigner" sign --ks "$KS" --ks-pass "pass:$storePassword" --key-pass "pass:$keyPassword" \
  --ks-key-alias affectui --out "$APK" "$OUT/aligned.apk"

echo
"$BT/apksigner" verify --verbose "$APK" | grep -E "Verifies|Verified using" | head -4
"$BT/aapt2" dump badging "$APK" | grep -E "^package|application-label:|sdkVersion|targetSdkVersion" | head -5
ls -lh "$APK"
