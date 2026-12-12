# Hayat Oyunu — Android kaynakları (yedek)

- `src/`, `res/`, `AndroidManifest.xml`: Android kabuğu (WebView, bildirim, takvim, kamera).
- `index.template.html`: uygulamanın kaynak şablonu (`__CAL__` yerine takvim verisi konur; kişisel veri içermez).
- `build_apk.sh`: derleme betiği. İmza anahtarı ve şifresi bu depoda yoktur, ayrı saklanır.
- Uygulama her açılışta depo kökündeki `index.html` dosyasını indirir.
