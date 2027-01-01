# Paragraf Laboratuvarı: mimari

Sürüm 10.0, dal `paragraf-10.0` (`ofis-9.0` üstüne kurulu, yayınlanmadı).

## Yer ve akış
Akademi → Paragraf → Günlük Bakış, Çözüm Masası, Hata Haritası, Zirve Rotası, Tekrar Defteri. Hayat'ın `LAYOUT.ders.subs` listesine tek satır ve `<section id="paragraf">` eklendi. Son açılan bölüm cihazda hatırlanır.

## Dosyalar (`paragraf/`)
| Dosya | Görev |
|---|---|
| `sabit.js` | Değişmeyen kimlikler: 11 soru türü, 20 hata türü (H01–H20), 15 teknik, 10 durak (B01–B10), modlar |
| `veri.js` | Hesaplar, doğrulama ve tek veri kapısı `VK` |
| `demo.js` | Yalnız bellekte duran örnek veri |
| `cizim.js` | SVG simgeler, özgün illüstrasyonlar, grafikler |
| `ekran.js` | Beş ekran, pencereler, olaylar |
| `paragraf.css` | Açık ve koyu renk değişkenleri, kapsayıcı sorgulu düzen |
| `derle.py` | Parçaları `android/index.template.html` ve `index.html` içine yerleştirir |
| `test/` | `hesap.test.cjs` (tarayıcısız), `ekran.test.cjs` (Chrome) |

`index.html` içindeki PARAGRAF bölümleri elle değiştirilmez: `python3 paragraf/derle.py`. Ofis bölümleri `ofis/derle.py` ile üretilir; iki araç birbirinin bölümüne dokunmaz.

## Hayat ile bağlantı noktaları
Modül kendi kapsamında çalışır ve Hayat'a yalnız `KPL` nesnesinden ulaşır.

| Nokta | Değişiklik |
|---|---|
| `logQ` | İsteğe bağlı tarih ve `pl` ek alanı alır. Eski çağrılar aynı çalışır. |
| `qsSil` | Çalışma silme kodu ayrı işleve alındı; eski düğme de bunu kullanır. |
| `wqAnswer` → `wqCevap` | Tekrar cevabı iki defterde aynı koddan geçer. `pl` taşıyan kayıtta ayrıntılı geçmiş (`rv.gc`) tutulur. |
| `render`, `applySubs` | Görünürse modülü yeniden çizer. |
| Aşağı çekip yenileme | Pencere ve görsel alanında devre dışı. |

Yazmalar Hayat'ın `change()` yolundan geçer; bu yüzden XP, yedek, geri yükleme, profil ve GitHub eşitlemesi ek iş gerektirmeden çalışır. Veri sürümü (DV=6) değişmedi, geçiş adımı yok.

## Bilinçli kararlar
- **Tek kayıt.** Çalışma `S.qs`, soru `S.wq` içinde durur. İkinci bir depo açılsaydı aynı test iki kez sayılırdı.
- **Soru incelemek soru sayısını artırmaz.** Sayı yalnız çalışma formundan gelir.
- **Rota saklanmaz ve XP vermez.** İlerleme her açılışta kayıtlardan hesaplanır. Her durağın üçte biri 2. aşamadaki kalıcılık ölçümüne ayrıldı, bu yüzden hiçbir durak şimdi %100 olmaz.
- **Eski yanlışlar tahminle sınıflandırılmaz.** "Dikkatsizlik" gibi eski nedenler 20 türden birine çevrilmez, "Analiz bekliyor" ya da "Sınıflandırılmamış" görünür.
- **"En sık hata" için en az üç kayıt gerekir.** Daha azıyla kişisel sonuç söylenmez.
- **Önbellek.** Servis çalışanı önce ağa bakar; yeni dosya eklenmediği için sürüm değişikliği gerekmedi.

## Demo
`demoUret()` Hayat'ın `S` nesnesiyle aynı biçimde bir nesneyi bellekte kurar. Açıkken `VK` bütün okuma ve yazmaları ona yönlendirir; `localStorage`, XP ve eşitleme yolları hiç çağrılmaz. Kapatınca ya da sayfa yenilenince gerçek kayıtlar görünür.

## Gemini (yarı otomatik)
1. aşamada: mod seçimi, talimatı hazırlama, kopyalama, Gemini'yi açma. API, anahtar, otomatik gönderme yok. Talimatta isim ya da profil bilgisi bulunmaz; "Derin" modda son 30 günün en sık üç hatası eklenir ve ekranda bu söylenir.
Rapor biçimi ve doğrulama adımları: `PARAGRAF_VERI_MODELI.md`.

## Teknik kütüphanesi
15 yöntem sabit kimlikle kayıtlı, çalışma ve soru kayıtlarında seçilebiliyor. Kesin kural olarak sunulmuyor. 2. ve 3. aşamada yöntem kartı (ne zaman dene, adımlar, örnek, kaynak videolar) eklenecek. Karşılaştırma için şart: yöntem başına en az 5 çalışma ve 50 soru; zorluk ve soru türü benzer değilse sonuç söylenmez. Verilen YouTube listesi bu aşamada analiz edilmedi.

## Güvenlik
Kullanıcı metni ekrana `esc()` ile basılır. Seçenek değerleri bilinen listelerle süzülür, sayılar tam sayı ve aralık denetiminden geçer. Görseller yalnız bellekte (`blob:`) açılır.
