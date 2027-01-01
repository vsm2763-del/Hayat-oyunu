# Aşama 1.1 raporu: bağımsız denetim sonrası düzeltmeler

Sürüm 10.1, dal `paragraf-10.1`. Yayınlanmadı, canlı sürüm (8.5) değişmedi, 2. aşamaya geçilmedi.
Yedek: GitHub dalı `yedek-10.0-denetim-1.1-oncesi` ve proje dosyalarında `paragraf/yedek-10.0/`.

## İki kritik hata
İkisi de önce 10.0 sürümünde yeniden üretildi (`kanit/hata-uretimi-10.0.txt`).

| Hata | 10.0 | 10.1 |
|---|---|---|
| Cevap C, doğru cevap boş | Yanlış sayılıyordu | Doğrulanmadı; yanlışa, grafiğe, beceriye, öneriye girmez |
| C/D/H01, sonra C/C | Eski etiket kalıyor, soru "Analiz bekliyor"da duruyordu | Etiket temizlenir, soru yanlışlardan çıkar, eski analiz geçmişte durur |

Yeni hesap testleri 10.0 kodunda çalıştırıldığında 30 testin 10'u kaldı, 10.1'de hepsi geçti.

## Değişiklik listesi
**Veri**
- Dört durum: Doğru, Yanlış, Boş, Doğrulanmadı. Yanlış defteri, plan ve koç da aynı kuralı kullanır.
- Yanlış defterinden gelen eski kayıtlar yanlış kalır. Hiçbir kayıt toplu değiştirilmedi, veri sürümü aynı.
- Otomatik etiket ile elle yazılan etiket ayrıldı. Notlar ve tekrar geçmişi korunur.
- "Doğru yaptım ama emin değildim" işareti ve ayrı süzgeç. Doğru cevap, öğrenildi demek değildir.
- Doğrulanmamış sorunun doğru cevabı defterden tek dokunuşla girilir.

**Genel:** Başlık, menü ve demo bildirimi daraltıldı. Demo göstergesi menünün yanında küçük bir etiket.

**Günlük Bakış:** Ortalama süre tek satır, kartlar eş yükseklikte, saatli süreler doğru. Son hatalar ilk ekranda görünür.

**Çözüm Masası:** Soru alanı büyüdü, odak modu eklendi, kaydet düğmesi hep erişilebilir. Kaydedilmemiş değişiklik işaretlenir, kaldırırken sorulur. Telefonda Soru ve Cevabım arasında geçiş var.

**Hata Haritası:** Halka en üstte, listeyle hizalı. Dilimlerde numara var, listedeki numarayla aynı. Çalışmalarda yanlış, defterdeki yanlış, türü belirlenen ve doğrulanmamış ayrı gösterilir.

**Zirve Rotası:** Sahne baştan çizildi: dağ katmanları, kar, bayrak, öğrenci, yol, ağaç ve gölgeler. Etiketler ekrana göre hesaplanarak yerleşir. Dar ekranda dikey rota.

**Tekrar Defteri:** İkincil yazılar büyüdü, tarih ve kaynak belirginleşti, durum etiketleri eklendi.

**Koyu tema:** Arkadaki gerçek piksellerle ölçüldü: normal yazı en az 4,5:1, büyük yazı en az 3:1. Kapalı düğmeler ölçüme girmez.

## Testler
| Takım | Sonuç |
|---|---|
| Paragraf hesap | 30/30 |
| Paragraf ekran (7 boyut, 2 tema) | 41/41 |
| Aşama 1.1 ekran (yeni) | 39/39 |
| Ofis ekran, güvenlik, eşitleme | 30/30, 26/26, 26/26 |
| Ofis veri | 32/32 |

Değiştirilen eski testler:
- `hesap.test.cjs`: iki beklenti, "doğru cevap yoksa yanlış" kuralı kalktığı için yeni kurala göre güncellendi.
- `guvenlik.test.cjs`: sürüm yazısı 10.0 yerine 10.1.
- Başka hiçbir eski test değişmedi.

## Bilinen eksikler
- Gerçek MatePad, kalem, iki parmakla yakınlaştırma, gerçek ekran klavyesi ve bölünmüş ekran denenmedi. Klavye, ekran küçültülerek taklit edildi.
- Android uygulamasının içinde tam ekran izni denenmedi. İzin yoksa odak modu yine menüleri gizler, sistem çubukları kalabilir.
- Zirve Rotası'nda yazı zorla büyütülürse (15, 18, 22 piksel) kimi genişlikte 1–3 etiket gizlenir. Durak ve alttaki liste kalır. Normal yazıda denenen 14 genişliğin hepsinde on etiket de görünür.
- Görseller hâlâ kalıcı değil; Gemini raporu içe aktarma, ses, kalem ve hataya özel egzersiz kapalı (2. aşama ve sonrası).
- Modülün dışında, eskiden kalma bir hata: Ayarlar → Profiller kutusu boş. Bu aşamada dokunulmadı.
