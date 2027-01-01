# Paragraf Laboratuvarı: veri modeli

## Mevcut yapı (9.0)
Ana durum `S`, `localStorage["hayat-oyun-v3"]`. Diğer `hayat-oyun-*` anahtarları p1 dışındaki profillerde `@profil` eki alır. İlgili alanlar:

| Alan | İçerik |
|---|---|
| `S.qs` | Çalışma kayıtları: `id, dk, d, t, c, w, b, min, n` |
| `S.q[gün][ders]` | Günlük soru sayısı (XP ve hedefler buradan) |
| `S.tp[ders\|konu]` | Konu toplamları ve konu tekrarı |
| `S.wq` | Yanlış defteri: `id, d, k, src, type, cz, note, st, t, rv{st,due,n,ok,fail,last,h}` |
| `hayat-oyun-img` | Yanlış defteri fotoğrafları |

Tekrar aralığı ve "öğrenildi" kuralı (beş doğru) Hayat'ın mevcut sistemidir; değiştirilmedi.

## 1. aşamada eklenenler
Yalnız ek alan. Alanı tanımayan 8.5 sürümü de eşitlemede bunları korur (test edildi).

**Çalışma** `S.qs[].pl`: `v` sürüm, `ky` kaynak, `kt` kitap, `ts` test, `sn` toplam saniye, `zr` zorluk 1–5, `od` odak 1–5, `tk` teknik, `st` soru türü.

**Soru** `S.wq[].pl`:

| Alan | Anlam |
|---|---|
| `v, ct, gt` | sürüm, oluşturma, güncelleme (ms) |
| `st, ky, kt, ts, no` | soru türü, kaynak, kitap, test, soru no |
| `ba, dc, ic, ar` | benim cevabım (`-` boş), doğru, ilk cevap, arada kaldıklarım |
| `nd, ne` | neden seçtim, diğerini neden eledim |
| `gv, ok, sn, bs, dg, kk` | güven, okuma sayısı, saniye, süre baskısı, değiştirdim (1/-1), olumsuz kök |
| `h{b,i}` | birincil ve ikincil hata; `b:'bel'` belirsiz |
| `am, om, tk, zr` | analiz modu, öğretmen, teknik, zorluk |
| `gm, fv, et` | talimat kopyalandı, favori, modülün `type` alanına yazdığı neden (elle yazılanda yoktur) |
| `tr` | 1: doğru yaptım ama emin değildim (10.1) |
| `esk` | 1: kayıt Yanlış defterinden geldiği için yanlış olduğu biliniyor (10.1) |
| `gec` | önceki analizler `{id,d,ba,dc,b,i}`, son 10, hesaba girmez (10.1) |

`S.wq[].rv.gc`: tekrar geçmişi `{id,d,ok}`. `S.pl.ay.hd`: günlük hedef.

**Yalnız cihazda** (eşitlenmez): `hayat-oyun-pl-tercih` (son bölüm, dönem, mod), `hayat-oyun-pl-taslak` (masadaki yazılar, görsel yok).

## Sayım kuralları
| `ba` | `dc` | Sonuç |
|---|---|---|
| yok | herhangi | Yanlış (eski defter kaydı) |
| `-` | herhangi | Boş |
| şık | aynı şık | Doğru |
| şık | başka şık | Yanlış |
| şık | yok | Doğrulanmadı; `esk` varsa Yanlış |

- Sonuç saklanmaz, her açılışta hesaplanır. 10.0 ile yazılmış kayıtlar toplu değiştirilmedi.
- Doğru, boş ve doğrulanmamış sorular hata dağılımına ve önerilere girmez.
- "Öğrenildi" yalnız tekrarlarla olur, doğru cevapla olmaz.
- Her soru birincil hatasıyla bir kez sayılır; ikincil hata ayrı gösterilir.
- Genel başarı yalnız `S.qs` toplamından hesaplanır, yanlış defterinden değil.
- Ortalama süreye yalnız süresi yazılmış çalışmalar girer. Net = doğru − yanlış ÷ 4.

## İstenen 14 varlığın karşılığı
| Varlık | Şimdi | Sonra |
|---|---|---|
| paragraphSessions | `S.qs[].pl` | aynı |
| paragraphQuestions, Answers | `S.wq[].pl` | aynı; soru metni IndexedDB `metin` |
| paragraphImages | yok (bellekte) | IndexedDB `gorsel` |
| paragraphAnalyses | `pl.h`, `nd`, `ne` | IndexedDB `analiz`, özeti `pl.h` |
| paragraphErrorTypes, QuestionTypes, Techniques, Skills | `sabit.js` | aynı |
| paragraphReviewHistory | `rv`, `rv.gc` | aynı |
| paragraphStudentProfile | her açılışta hesaplanır | `profil` özeti |
| paragraphRecommendations | üç hatırlatma, hesaplanır | 3. aşama |
| paragraphExercises | yok | 3. aşama |
| paragraphSettings | `S.pl.ay` | aynı |

Gereksiz boş tablo açılmadı.

## IndexedDB planı (2. aşama)
Veritabanı `hayat-paragraf`, her kayıtta `id, pid (profil), soru, ct, gt, v`.
- `gorsel`: sıkıştırılmış blob, boyut, `bitis`, `koru` nedeni
- `metin`: soru metni, şıklar, onay durumu
- `analiz`: içe aktarılan rapor, mod, öğretmen, özet imza

Ekranlar bugün de yalnız `VK` üzerinden okur yazar; 2. aşamada `VK` içine eşzamansız görsel, metin ve analiz işlevleri eklenir. Geçiş sırası: depoyu aç, yeni kayıtları oraya yaz, eski `hayat-oyun-img` fotoğraflarını kopyala, sayı ve boyutla doğrula, ancak ondan sonra ve onayla eskileri kaldır. IndexedDB açılamazsa metin özellikleri çalışmayı sürdürür. GitHub eşitlemesine görsel konmaz; metin ve analizler için ayrı karar gerekir.

## Fotoğraf saklama planı (etkin değil)
En uzun kenar 1600 px, WebP/JPEG. Varsayılan 7 gün. Silme öncesi sırayla bakılır: favori mi, metne çevrilmemiş mi, soru görsele bağlı mı, analiz bekliyor mu. Biri varsa silinmez. Temizlik uygulama açılışında; kullanıcıya dolu alan ve elle temizlik sunulur. Fotoğraf silinince soru, analiz ve tekrar geçmişi kalır.

## Gemini raporu: içe aktarma biçimi (tasarım)
```json
{
  "bicim": "hayat-paragraf-analiz",
  "surum": 1,
  "soru_id": "w1767225600000",
  "istek_id": "r-8f3a",
  "sonuc": {
    "soru_turu": "ana",
    "dogru_cevap": "D",
    "birincil_hata": "H17",
    "ikincil_hata": null,
    "kanit": "yeterli",
    "dusunce_hatasi": "…",
    "metin_dayanagi": "…",
    "celdirici": { "sik": "C", "neden_cekici": "…" },
    "oneri": "…",
    "soru_metni": "…",
    "siklar": { "A": "…", "B": "…", "C": "…", "D": "…", "E": "…" },
    "gorsel_gerekli": false
  }
}
```
Yapıştırılan metin güvenilmez sayılır. Sıra:
1. En fazla 64 KB; kod bloğu işaretleri soyulur, tek JSON nesnesi aranır.
2. Biçim ve sürüm eşleşir; bilinmeyen alanlar atılır, `__proto__` benzeri anahtarlar reddedilir.
3. Her alan tür, uzunluk ve izinli liste denetiminden geçer. `kanit` yetersizse hata `bel` olur.
4. `soru_id` ve `istek_id` bekleyen istekle eşleşmezse durur.
5. Aynı içerik imzası ya da istek daha önce geldiyse ikinci kez yazılmaz.
6. Doğru cevap kullanıcınınkiyle çelişirse gösterilir, kendiliğinden değiştirilmez.
7. Önizleme düz metin basılır, HTML çalıştırılmaz. Onaydan önce hiçbir şey yazılmaz; onayla birlikte tek adımda kaydedilir ve geri alınabilir.
