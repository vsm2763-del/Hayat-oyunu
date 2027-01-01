# Ofis ile araştırma sistemi arasındaki sözleşme

Ofis, araştırma sisteminin kodunu veya veritabanını içermez. Yalnız kullanıcının Ofis → Ayarlar → Veri bağlantısı alanına yazdığı adrese istek atar.

## İstek ve yanıt

- `POST {adres}/api/{fonksiyon}`, gövde: `tools/departman/api.py` içindeki fonksiyonun adlandırılmış girdileri (JSON nesnesi).
- Başarılı: `200 {"tamam": true, "veri": ...}`. Kullanıcı hatası (`Hata`): `{"tamam": false, "hata": "metin"}`.
- Zaman aşımı 10 saniyedir. Yönlendirme ve çerez kullanılmaz.

## Çağrılan fonksiyonlar

- Okuma: `nis_listele`, `nis_getir`, `rakip_listele`, `arastirma_listele`, `arastirma_gecmisi`, `rapor_listele`, `rapor_getir`, `arsiv_raporlari`, `arsiv_raporu`, `ajan_performansi`, `kota_ozeti`, `durum`, `gorevler`, `hatalar`
- Yazma: `nis_ekle`, `nis_guncelle`, `nis_durum`

Sunucu yalnız bu listeye izin vermeli. `yedek_geri_yukle`, `temizle`, `tik`, `gonderim_yeniden` gibi işlemler dışarı açılmamalı.

## Kimlik doğrulama (sunucudan önce tamamlanması gereken)

Bugün kimlik doğrulama yok. Bu yüzden canlı bağlantı **salt okunurdur**: `VERI.yazabilir` false döner, üç yazma işlemi ağa çıkmadan `yetkisiz` hatası verir, düzenleme düğmeleri çizilmez.

- Ofis'in beklediği arayüz, `veriKur({..., kimlik})`: `hazir(): boolean`, `baslik(): Promise<string>` (`Authorization` başlığının değeri), `birak()` (oturumu unutur; adres veya kaynak değişince çağrılır).
- Oturum kullanıcının o an yaptığı bir eşleştirmeyle alınır (örneğin araştırma bilgisayarında görünen tek kullanımlık kod), kısa ömürlüdür ve yalnız bellekte durur. HTML'e, `localStorage`'a, Ofis yedeğine, adrese veya istek gövdesine yazılmaz.
- Sunucu yazma işlemlerini oturumsuz kabul etmez, `401` veya `403` döner. Bilgisayar dışından erişilecekse okuma için de oturum ister.
- Ön yüzdeki kilit tek başına güvenlik sayılmaz; asıl denetim sunucudadır.

## Ofis yedeği

- Biçim: `{"__ofis": 1, "t": ISO tarih, "kayit": {...}}`; `kayit.v` 1'dir. `kayitSorunu` eksik, fazla veya geçersiz tek alanda bütün dosyayı reddeder. Alan eklenirse sürüm artırılır ve eski sürüm için göç yazılır.
- Geri yükleme sırası: şimdiki kayıt `ofis-onceki`, sonra yeni kayıt `ofis-v1`. Açılışta tam okunamayan kayıt `ofis-bozuk` içinde saklanır.

## Sunucunun uyması gerekenler

- Yalnız `127.0.0.1` dinlenir.
- `Origin` başlığı izin listesiyle karşılaştırılır; `*` kullanılmaz. Site: `https://vsm2763-del.github.io`. `HAYAT.html` ve Android sayfası `file://` ile açıldığı için `Origin: null` gönderir; `null` herkese açık sayılacağından ek bir eşleştirme olmadan izin verilmez.
- `Content-Type: application/json` dışındaki istek reddedilir; `OPTIONS` ön isteği yanıtlanır. Tarayıcı yerel ağ izni sorabilir.
- Anahtarlar yalnız sunucuda durur, yanıtlara yazılmaz.

## api.py tarafında henüz olmayanlar

- Fikir listesi ve karar. Ofis'in beklediği alanlar: `id, baslik, ozet, ayrinti, nis, dil, bicim, durum (inceleme|kabul|bekletildi|red), puan (0-100), guven (yuksek|orta|dusuk), kaynaklar [{ad, url}]`. Fonksiyon eklenince `veri.js` içindeki `OKUMA.fikirler` ve `YAZMA.fikirKarar`, `ekran.js` içinde de karar düğmelerinin koşulu değişir.
- Ajan sürümü, canlı durum, son çalışma, görev geçmişi, ajan bazlı hata ve rapor listesi.
- Görev süresi: `gorev.basladi` ve `gorev.bitti` aynı anı yazdığı için süre ölçülemiyor.
- Telefondan erişim: telefon bilgisayarın `127.0.0.1` adresine ulaşamaz; ayrı bir güvenli yol gerekir.

## Ofis'i değiştirmek

- Kaynak `ofis/` klasöründedir. `index.html` ve `android/index.template.html` içindeki OFIS bölümleri elle değiştirilmez: `python3 ofis/derle.py`.
- Yeni departman veya ajan: `kayit.js`. Yeni ekran: `ekran.js` içindeki `BOLUMLER`. Yeni veri: `veri.js` içindeki `OKUMA` / `YAZMA`.
- Testler: `node --test ofis/test/veri.test.cjs`, `node ofis/test/ekran.test.cjs`, `node ofis/test/guvenlik.test.cjs`, `node ofis/test/esitleme.test.cjs` (`VERI` ile örnek veri ister; ortam değişkenleri `ortak.cjs` başında), `python3 ofis/derle.py --denetle`.
- Başlangıç ekranı (11.2) `baslangic/` klasöründedir, `python3 baslangic/derle.py` üretir. Seçim `window.__ofisAlan(alan)`, dönüş `basaDon()` ile yapılır. Kabuk CSS'inde `#baslangic` Ofis açıkken de gizlenmez, yoksa geçiş yarıda kesilir. Test: `node baslangic/test/ekran.test.cjs`.
