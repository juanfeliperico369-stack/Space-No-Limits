#!/usr/bin/env bash
# APK y AAB firmados sin Gradle. Variables:
#   ANDROID_BT   carpeta de build-tools 35     ANDROID_JAR  android.jar de la plataforma 36
#   SNL_KS       llave .p12 (NUNCA en el repositorio)   SNL_KS_PASS  su contraseña
#   BUNDLETOOL   (opcional) bundletool.jar, para el .aab de Google Play
set -euo pipefail
R=$(cd "$(dirname "$0")/.." && pwd); BT=${ANDROID_BT:?}; JAR=${ANDROID_JAR:?}; KS=${SNL_KS:?}; : "${SNL_KS_PASS:?}"; AL=${SNL_KS_ALIAS:-espacio}
V=$(node -p "require('$R/package.json').version"); IFS=. read -r a b c <<< "$V"; COD=$((a * 10000 + b * 100 + c)); O=$R/android/obra; rm -rf "$O"; mkdir -p "$O"/{classes,dex,assets,res,mod}
node "$R/tools/construir.mjs" > /dev/null; cp "$R/dist/ediciones/libre.html" "$O/assets/index.html"; cp -r "$R/android/res/." "$O/res/"
for d in mdpi:48:108 hdpi:72:162 xhdpi:96:216 xxhdpi:144:324 xxxhdpi:192:432; do IFS=: read -r n i f <<< "$d"; mkdir -p "$O/res/mipmap-$n"; cp "$R/android/iconos/icono-$i.png" "$O/res/mipmap-$n/ic_launcher.png"; cp "$R/android/iconos/frente-$f.png" "$O/res/mipmap-$n/ic_frente.png"; done
"$BT/aapt2" compile --dir "$O/res" -o "$O/res.zip"
enlaza() { "$BT/aapt2" link "$@" -I "$JAR" --manifest "$R/android/AndroidManifest.xml" --min-sdk-version 24 --target-sdk-version 36 --version-code $COD --version-name "$V" -A "$O/assets" "$O/res.zip" --auto-add-overlay; }
enlaza -o "$O/base.apk"
javac --release 11 -encoding UTF-8 -nowarn -cp "$JAR" -d "$O/classes" $(find "$R/android/java" -name '*.java') 2>&1 | grep -v "Picked up\|^Note" || true
"$BT/d8" --release --min-api 24 --lib "$JAR" --output "$O/dex" $(find "$O/classes" -name '*.class')
(cd "$O/dex" && zip -q -j "$O/base.apk" classes.dex); "$BT/zipalign" -f 4 "$O/base.apk" "$O/al.apk"
"$BT/apksigner" sign --ks "$KS" --ks-pass env:SNL_KS_PASS --ks-key-alias "$AL" --out "$R/dist/Space-No-Limits-$V.apk" "$O/al.apk"; "$BT/apksigner" verify --print-certs "$R/dist/Space-No-Limits-$V.apk" | grep "SHA-256" | head -1
if [ -n "${BUNDLETOOL:-}" ]; then enlaza --proto-format -o "$O/p.apk"; (cd "$O/mod" && unzip -q ../p.apk && mkdir -p manifest dex && mv AndroidManifest.xml manifest/ && cp ../dex/classes.dex dex/ && zip -q -r ../base.zip .); A=$R/dist/Space-No-Limits-$V.aab; java -jar "$BUNDLETOOL" build-bundle --modules="$O/base.zip" --output="$A" 2>/dev/null; jarsigner -keystore "$KS" -storepass:env SNL_KS_PASS "$A" "$AL" > /dev/null 2>&1; java -jar "$BUNDLETOOL" validate --bundle="$A" > /dev/null 2>&1 && echo "AAB válido"; fi
rm -rf "$O"; ls -la "$R/dist" | grep -E "apk|aab"
