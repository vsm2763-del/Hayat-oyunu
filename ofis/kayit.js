/* ===== Ofis kayıt defteri: yeni bölüm, departman veya ajan eklemek için yalnız bu listelere satır eklenir ===== */
const AJANLAR=[
  {id:'trend-researcher',ad:'Trend araştırmacısı',is:'Niş ve gelişme takibi'},
  {id:'competitor-analyst',ad:'Rakip analisti',is:'Rakip videoları karşılaştırma'},
  {id:'content-strategist',ad:'İçerik stratejisti',is:'Konsept ve fikir geliştirme'},
  {id:'video-critic',ad:'Video eleştirmeni',is:'Video kalite kontrolü'}];
/* durum: kurulu | planlaniyor */
const DEPARTMANLAR=[
  {id:'arastirma',ad:'YouTube araştırma',is:'Niş, rakip ve trend takibi',simge:'ara',durum:'kurulu'},
  {id:'senaryo',ad:'Senaryo',is:'Kabul edilen fikirden konuşma metni',simge:'metin',durum:'planlaniyor'},
  {id:'storyboard',ad:'Storyboard',is:'Metinden sahne sahne plan',simge:'sahne',durum:'planlaniyor'},
  {id:'gorsel',ad:'Görsel üretim',is:'Sahne görselleri ve kapak',simge:'resim',durum:'planlaniyor'},
  {id:'ses',ad:'Seslendirme',is:'Anlatıcı sesi',simge:'ses',durum:'planlaniyor'},
  {id:'video',ad:'Video üretim',is:'Görsellerden hareketli sahne',simge:'video',durum:'planlaniyor'},
  {id:'kurgu',ad:'Kurgu',is:'Ses, görüntü ve altyazı birleştirme',simge:'kurgu',durum:'planlaniyor'},
  {id:'kalite',ad:'Kalite kontrol',is:'Yayın öncesi inceleme',simge:'onay',durum:'planlaniyor'},
  {id:'yayin',ad:'Yayın',is:'Başlık, açıklama ve yayın zamanı',simge:'yayin',durum:'planlaniyor'}];
/* Araştırma sistemindeki zamanlayıcının planı. Yalnız plan olarak gösterilir, çalıştığı anlamına gelmez. */
const PLAN=[{saat:'08.00',ad:'Toplama',uzun:'Veri toplama'},{saat:'08.30',ad:'İnceleme',uzun:'Sonuçları inceleme'},{saat:'09.00',ad:'Rapor',uzun:'Günlük rapor'}];
const DILLER=[['tr','Türkçe'],['en','İngilizce'],['es','İspanyolca'],['de','Almanca'],['fr','Fransızca'],['pt','Portekizce'],['it','İtalyanca'],['ar','Arapça'],['cok','Çok dilli'],['bilinmiyor','Belirlenmedi']];
const SIKLIK=[['gunluk','Her gün'],['iki_gunde','İki günde bir'],['haftalik','Haftada bir']];
const NIS_DURUM={aktif:'Aktif',duraklatildi:'Duraklatıldı',arsiv:'Arşiv'};
const FIKIR_DURUM={inceleme:'İnceleme bekliyor',kabul:'Kabul edildi',bekletildi:'Bekletiliyor',red:'Reddedildi'};
const GUVEN={yuksek:'Yüksek',orta:'Orta',dusuk:'Düşük'};
const GOREV_DURUM={bekliyor:'Bekliyor',calisiyor:'Çalışıyor',tamamlandi:'Tamamlandı',tamam:'Tamamlandı',basarili:'Tamamlandı',belirsiz:'Belirsiz',gonderiliyor:'Gönderiliyor',basarisiz:'Başarısız',basarisiz_kalici:'Başarısız',iptal:'İptal',kismi:'Kısmi',atlandi:'Atlandı',kacirildi:'Kaçırıldı',gonderildi:'Gönderildi'};
