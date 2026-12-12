#!/bin/bash
# Derleme betiği. İmza anahtarı ve şifresi bu depoda YOKTUR.
# Kullanım: KEYSTORE=/yol/hayat.keystore KS_PASS=... BT=<build-tools> AJ=<android.jar> ./build_apk.sh
set -e
cd "$(dirname "$0")"
: "${KEYSTORE:?KEYSTORE gerekli}" "${KS_PASS:?KS_PASS gerekli}" "${BT:?BT gerekli}" "${AJ:?AJ gerekli}"
mkdir -p build/classes build/res build/dex
$BT/aapt2 compile --dir res -o build/res/res.zip
$BT/aapt2 link -o build/base.apk -I $AJ --manifest AndroidManifest.xml -A assets build/res/res.zip --min-sdk-version 24 --target-sdk-version 34
javac -nowarn -encoding UTF-8 -source 8 -target 8 -bootclasspath $AJ -classpath $AJ -d build/classes src/com/hayat/oyunu/*.java
(cd build/classes && jar cf ../classes.jar .)
$BT/d8 --release --min-api 24 --lib $AJ --output build/dex build/classes.jar
cp build/base.apk build/unsigned.apk && (cd build/dex && zip -q -j ../unsigned.apk classes.dex)
$BT/zipalign -f -p 4 build/unsigned.apk build/aligned.apk
$BT/apksigner sign --ks "$KEYSTORE" --ks-key-alias hayat --ks-pass env:KS_PASS --key-pass env:KS_PASS --out "build/Hayat Oyunu.apk" build/aligned.apk
