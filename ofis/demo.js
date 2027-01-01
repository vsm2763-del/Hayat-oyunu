/* ===== Örnek veri: uydurmadır, yalnız "Örnek veri" açıkken görünür ===== */
const DEMO=(()=>{const g=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const nis=(nis_id,ad,tur,dil,ulke,oncelik,siklik,n)=>({nis_id,ad,tur,durum:'aktif',dil,ulke,kitle:'bilinmiyor',format:'short',oncelik,siklik,anahtar_kelimeler:[],haric_konular:[],kanallar:Array.from({length:n},(_,i)=>({handle:'@ornek-'+nis_id+'-'+(i+1),rol:'rakip'})),kanal:n});
  const nisler=[nis('ornek-futbol','Futbol hikâyeleri','izleme','es',['ES','419'],1,'gunluk',12),nis('ornek-bilim','8-bit bilim ve insan vücudu','izleme','en',['US'],2,'gunluk',8),nis('ornek-tarih','Tarih ve ilginç olaylar','izleme','en',['US'],3,'iki_gunde',6),nis('ornek-shorts','Yükselen Shorts alanları','kesif','cok',['GLOBAL'],3,'haftalik',0),nis('ornek-kanallar','Hızlı büyüyen kanallar','kesif','cok',['GLOBAL'],3,'haftalik',0)];
  const kay=(ad)=>[{ad:ad+' (örnek kaynak)',url:''}];
  const rap=(tur,n)=>({rapor_id:tur+'-'+g(n),tur,donem:g(n),olusturma:g(n)+'T06:00:00Z',sentetik:1,gonderim:[]});
  const raporlar=[rap('gunluk',0),rap('gunluk',1),rap('haftalik',2)];
  const trend=[{baslik:'Günlük hayatın küçük bilim soruları',nis:'8-bit bilim ve insan vücudu',not:'Örnek: 3 kanalda aynı hafta benzer konu'},{baslik:'Unutulan futbolcuların bugünü',nis:'Futbol hikâyeleri',not:'Örnek: kısa belgesel biçimi öne çıkıyor'}];
  const metinler={};for(const r of raporlar)metinler[r.rapor_id]={rapor_id:r.rapor_id,tur:r.tur,donem:r.donem,sentetik:true,nisler:[{ad:'8-bit bilim ve insan vücudu',notlar:['3 fikir inceleme bekliyor. Öncelik ıslak kum fikri.','Bilimsel kaynak kontrolü bekliyor.']},{ad:'Futbol hikâyeleri',notlar:['Bu örnekte yeni ölçüm yok.']}],kacirilan_gorevler:[],hatalar:{}};
  return {nisler,metinler,raporlar,trendler:trend,
    fikirler:[
      {id:'f1',baslik:'Islak kuma basınca su nereye gider?',ozet:'Bir ayak iziyle başlayan, kum tanelerinin arasına inen kısa bir hikâye.',ayrinti:'Bir ayak izi oluşurken kumun rengi değişiyor. Kesit görünümünde suyun izini takip et.',nis:'8-bit bilim',dil:'İngilizce',bicim:'Piksel animasyon',durum:'inceleme',puan:86,guven:'orta',kaynaklar:kay('Granüler malzeme ders notu')},
      {id:'f2',baslik:'Aynada gözlerini hareket ederken görebilir misin?',ozet:'Aynadaki görüntü ile kamera kaydının farkı.',ayrinti:'Bir gözünden diğerine bak. Aynadaki görüntüyle kamera kaydını karşılaştır.',nis:'8-bit bilim',dil:'İngilizce',bicim:'Piksel animasyon',durum:'inceleme',puan:78,guven:'yuksek',kaynaklar:kay('Göz hareketleri özeti')},
      {id:'f3',baslik:'Dövmenin mürekkebi neden kaybolmuyor?',ozet:'Hücrelerin gözünden bir mürekkep tanesi.',ayrinti:'Bir mürekkep tanesinin hikâyesini hücrelerin gözünden anlat.',nis:'8-bit bilim',dil:'İngilizce',bicim:'Piksel animasyon',durum:'inceleme',puan:71,guven:'dusuk',kaynaklar:[]}],
    rakipler:nisler.flatMap(n=>n.kanallar.map(k=>({kanal:k.handle,nisler:[{nis_id:n.nis_id,rol:'rakip'}],son_olcum:g(1),engel:null}))),
    kesif:[{nis_id:'ornek-shorts',donem:g(0),durum:'bekliyor',neden:null},{nis_id:'ornek-kanallar',donem:g(0),durum:'bekliyor',neden:null}],
    gecmis:[{kimlik:'ornek-1',tur:'trend',tarih:g(4),konu:'Günlük hayat bilimi',ozet:'Örnek araştırma özeti.',guven:'orta'},{kimlik:'ornek-2',tur:'rakip',tarih:g(9),konu:'Futbol belgeselleri',ozet:'Örnek karşılaştırma özeti.',guven:'dusuk'}],
    arsiv:[],
    ajanlar:[{ajan:'trend-researcher',gorev:6,kabul:5,reddedilen:1,token:182000,token_olculemeyen_tur:0},{ajan:'competitor-analyst',gorev:4,kabul:3,reddedilen:1,token:141000,token_olculemeyen_tur:0},{ajan:'content-strategist',gorev:3,kabul:3,reddedilen:0,token:96000,token_olculemeyen_tur:0},{ajan:'video-critic',gorev:2,kabul:2,reddedilen:0,token:54000,token_olculemeyen_tur:0}],
    kota:{kullanim:[{gun:g(0),tur:'kota',kaynak:'ornek_kaynak',nis_id:'ornek-bilim',miktar:120},{gun:g(1),tur:'kota',kaynak:'ornek_kaynak',nis_id:'ornek-futbol',miktar:180}],kaynak_kalan:{ornek_kaynak:9700},nis_butceleri:[]},
    gorevler:[{is_adi:'toplama',donem:g(1),durum:'basarili',basladi:g(1)+'T05:00:00Z',bitti:g(1)+'T05:03:20Z'},{is_adi:'rapor',donem:g(1),durum:'basarili',basladi:g(1)+'T06:00:00Z',bitti:g(1)+'T06:00:45Z'}],
    durum:{durduruldu:false,canli_gonderim:false,toplama_kaynagi:null,bekleyen_gonderim:0,son_gorevler:[]},hatalar:[]}})();
