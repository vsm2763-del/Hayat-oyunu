# Paragraf Laboratuvarı: 1. aşama raporu

Tarih 2027-01-01, sürüm 10.0, dal `paragraf-10.0`. **Yayınlanmadı**, canlı sürüm 8.5.

## 1. Özet
Akademi'ye Paragraf sekmesi ve içinde beş ekran eklendi. Çalışma ve soru kayıtları Hayat'ın mevcut kayıtlarına bağlı.

## 2. Oluşturulan dosyalar
`paragraf/` (`sabit.js`, `veri.js`, `demo.js`, `cizim.js`, `ekran.js`, `paragraf.css`, `derle.py`, `test/hesap.test.cjs`, `test/ekran.test.cjs`) ve dört `PARAGRAF_*.md` belgesi.

## 3. Değiştirilen dosyalar
`android/index.template.html`, ondan üretilen `index.html`; `ofis/test/ekran.test.cjs` ve `ofis/test/guvenlik.test.cjs` (yeni sekme adı, sürüm numarası ve dakikayla değişen "dk kaldı" yazısı).

## 4. Yedek
GitHub dalı `yedek-9.0-paragraf-oncesi` ve proje dosyalarında `paragraf/yedek-9.0/`.

## 5. Mevcut veriler
Örnek veri dosyasıyla denendi: beş ekranı gezmek hiçbir kaydı değiştirmiyor, XP 8.5 ile aynı, veri sürümü aynı. Kişisel veriyle test yapılmadı.

## 6–8. Ekranlar
| Ekran | Çalışan | Yalnız arayüz |
|---|---|---|
| Günlük Bakış | hedef, plan, kayıt formu, beş tarih filtresi, karşılaştırma, son hatalar, hatırlatmalar | – |
| Çözüm Masası | çoklu görsel, yakınlaştırma, döndürme, sıra, bütün cevap alanları, taslak, üç mod, üç öğretmen, talimat kopyalama | işaretleme araçları, ses, Gemini raporu yapıştırma |
| Hata Haritası | halka grafik, sorulara geçiş, en sık hata, altı grafik, altı filtre | hataya özel egzersiz |
| Zirve Rotası | on durak, kayıttan hesaplanan ilerleme, göreve geçiş | kalıcılık sınavı |
| Tekrar Defteri | üç sütun, ayrıntı, tekrar, favori, inatçı, hata türü seçme | rapor içe aktarma; sürükle-bırak planlandı, yapılmadı |

Görseller bilerek kalıcı değil, ekranda yazıyor.

## 9. Testler
| Takım | Sonuç |
|---|---|
| Paragraf hesapları | 18 / 18 |
| Paragraf, Chrome | 40 / 40 |
| Mevcut Hayat ve Ofis testleri | 114 / 114 |

Chrome testleri 1440×960, 1280×800, 1100×734, 1024×768, 768×1024, 600×900, 390×844 boyutlarında, açık ve koyu temada taşma, 44 px dokunma alanı, en az 13 px yazı ve konsol hatasını denetler. 600 çalışma ve 400 soruyla, dört kat yavaşlatılmış işlemcide ekran geçişi en çok 112 ms ölçüldü.

## 10. Yapılamayanlar
- Gerçek Huawei MatePad, M-Pencil, sanal klavye ve bölünmüş ekran denenmedi; yalnız ekran boyutları taklit edildi.
- İki parmakla yakınlaştırma kodu var, gerçek dokunmatikte denenmedi.
- Android uygulamasının içinde denenmedi; APK bu ortamda derlenemiyor.
- Gemini tarafındaki sonuç denenmedi, yalnız talimatın hazırlanması ve kopyalanması denendi.

## 11. Sorunlar
- Android uygulaması bir seferde tek görsel seçtirir; görseller tek tek eklenince sıraya girer.
- Testlerde bulunan ve düzeltilenler: 1024×768'de Çözüm Masası tek sütuna düşüyordu; uzun kaynak adı telefonda Hata Haritası'nı taşırıyordu.
- Hayat'ta önceden var olan, bu işte dokunulmayan sorun: Ayarlar → Profiller kutusu boş görünüyor.

## 12–13. Veri mimarisi ve sonraki aşama
`PARAGRAF_VERI_MODELI.md` ve `PARAGRAF_YOL_HARITASI.md`.
