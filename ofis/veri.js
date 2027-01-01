/* ===== Ofis veri katmanı =====
   Ekranlar yalnız VERI.oku / VERI.yap kullanır; verinin nereden geldiğini bilmez.
   Üç kaynak vardır: 'yok' (varsayılan, boş durum), 'demo' (etiketli örnek), 'canli' (kullanıcının yazdığı adres).
   Kayıt anahtarı 'ofis-' ile başlar: Hayat'ın 'hayat-oyun-*' kayıtlarına hiçbir zaman dokunmaz. */
const ofisAnahtar=(ad,pid)=>'ofis-'+ad+(pid&&pid!=='p1'?'@'+pid:'');
const BOS_KAYIT=()=>({v:1,tema:'koyu',mod:1,demo:false,adres:'',nisler:[],bildirim:{gunluk_telegram:true,gunluk_eposta:false,haftalik_telegram:false,haftalik_eposta:true},arastirma:{dil:'en',format:'short',siklik:'gunluk'}});
const nesne=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const metin=x=>typeof x==='string'?x.trim():'';
const metinler=x=>(Array.isArray(x)?x:String(x||'').split(',')).map(metin).filter(Boolean);

/* Cihazdaki eski veya yarım kaydı açılabilir biçime getirir. Dışarıda bıraktığını 'sorun' listesine yazar. */
function kayitOnar(o,sorun=[]){
  const b=BOS_KAYIT();if(!nesne(o)){if(o!==null)sorun.push('Kayıt okunamadı');return b}
  if(o.v!==undefined&&o.v!==1)sorun.push('Kayıt başka bir sürümden');
  if(o.tema==='acik')b.tema='acik';
  if([0,1,2].includes(o.mod))b.mod=o.mod;
  b.demo=o.demo===true;
  if(typeof o.adres==='string'&&!adresDenetle(o.adres).hata)b.adres=adresDenetle(o.adres).adres;
  if(Array.isArray(o.nisler)){const g=new Set();for(const n of o.nisler){const t=nesne(n)&&nisTemizle(n);if(!t||nisDenetle(t).length||g.has(t.nis_id)){sorun.push('Okunamayan niş');continue}g.add(t.nis_id);b.nisler.push(t)}}
  else if(o.nisler!==undefined)sorun.push('Niş listesi okunamadı');
  if(nesne(o.bildirim))for(const k in b.bildirim)if(typeof o.bildirim[k]==='boolean')b.bildirim[k]=o.bildirim[k];
  if(nesne(o.arastirma)){const a=o.arastirma;if(DILLER.some(d=>d[0]===a.dil))b.arastirma.dil=a.dil;if(['short','long'].includes(a.format))b.arastirma.format=a.format;if(SIKLIK.some(d=>d[0]===a.siklik))b.arastirma.siklik=a.siklik}
  return b}

/* --- niş kuralları: araştırma sistemindeki nis.py ile aynı alanlar --- */
const kimlikYap=ad=>metin(ad).toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',â:'a',î:'i',û:'u'}[c])).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');
function kanalCoz(s){s=metin(s);
  const u=s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?youtube\.com\/(?:channel\/(UC[\w-]{22})|(@[^/?#\s]+))/i);if(u)s=u[1]||u[2];
  if(/^UC[\w-]{22}$/.test(s))return {kanal_id:s,rol:'rakip'};
  return /^@[\p{L}\p{N}._-]{2,60}$/u.test(s)?{handle:s.toLowerCase(),rol:'rakip'}:null}
const kanalAnahtar=k=>k.kanal_id||'@'+String(k.handle||'').replace(/^@+/,'').toLowerCase();
function nisTemizle(n){const ul=metinler(n.ulke);return {nis_id:metin(n.nis_id)||kimlikYap(n.ad),ad:metin(n.ad).slice(0,120).trim(),tur:n.tur,durum:n.durum||'aktif',dil:metin(n.dil)||'bilinmiyor',ulke:ul.length?ul:['bilinmiyor'],kitle:metin(n.kitle)||'bilinmiyor',
  format:n.format||'short',oncelik:+n.oncelik||5,siklik:n.siklik||'gunluk',anahtar_kelimeler:metinler(n.anahtar_kelimeler),haric_konular:metinler(n.haric_konular),
  kanallar:(Array.isArray(n.kanallar)?n.kanallar:[]).filter(nesne).map(k=>kanalCoz(k.kanal_id||'@'+String(k.handle||'').replace(/^@+/,''))).filter(Boolean)}}
function nisDenetle(n){const h=[];
  if(!metin(n.ad))h.push('Nişe bir ad yaz.');else if(!/^[a-z0-9][a-z0-9-]{0,59}$/.test(n.nis_id))h.push('Adda en az bir harf veya rakam olmalı.');
  if(!['izleme','kesif'].includes(n.tur))h.push('Tür seç: izleme veya keşif.');
  if(!NIS_DURUM[n.durum])h.push('Durum geçersiz.');
  if(!['short','long'].includes(n.format))h.push('Biçim seç.');
  if(!SIKLIK.some(s=>s[0]===n.siklik))h.push('Sıklık seç.');
  if(!(Number.isInteger(n.oncelik)&&n.oncelik>=1&&n.oncelik<=9))h.push('Öncelik 1 ile 9 arasında olmalı.');
  if(new Set(n.kanallar.map(kanalAnahtar)).size!==n.kanallar.length)h.push('Aynı kanal iki kez eklenmiş.');
  return h}

/* Yedek dosyası katı denetlenir: eksik, fazla veya geçersiz tek alan bütün dosyayı reddettirir, hiçbir şey sessizce düzeltilmez. Sorun yoksa '' döner. */
const ayni=(a,b)=>nesne(a)&&nesne(b)?Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>k in b&&ayni(a[k],b[k])):Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every((x,i)=>ayni(x,b[i])):a===b;
function kayitSorunu(o){const b=BOS_KAYIT(),ek=Object.keys(b).filter(k=>!(k in o)),faz=Object.keys(o).filter(k=>!(k in b));
  if(o.v!==undefined&&o.v!==1)return 'Yedeğin sürümü desteklenmiyor.';
  if(ek.length)return 'Yedekte eksik alan var: '+ek.join(', ')+'.';if(faz.length)return 'Yedekte tanınmayan alan var: '+faz.join(', ')+'.';
  const kotu=a=>'Yedekteki “'+a+'” alanı geçersiz.';
  if(!['koyu','acik'].includes(o.tema))return kotu('tema');if(![0,1,2].includes(o.mod))return kotu('mod');if(typeof o.demo!=='boolean')return kotu('demo');
  if(typeof o.adres!=='string'||adresDenetle(o.adres).hata||adresDenetle(o.adres).adres!==o.adres)return kotu('adres');
  if(!nesne(o.bildirim)||Object.keys(o.bildirim).length!==4||Object.keys(b.bildirim).some(k=>typeof o.bildirim[k]!=='boolean'))return kotu('bildirim');
  const a=o.arastirma;if(!nesne(a)||Object.keys(a).length!==3||!DILLER.some(d=>d[0]===a.dil)||!['short','long'].includes(a.format)||!SIKLIK.some(d=>d[0]===a.siklik))return kotu('arastirma');
  if(!Array.isArray(o.nisler))return kotu('nisler');
  const g=new Set();for(const [i,n] of o.nisler.entries()){const t=nesne(n)&&nisTemizle(n),h=!t||!ayni(t,n)?'alanları eksik veya geçersiz':nisDenetle(t)[0]||(g.has(t.nis_id)?'aynı niş iki kez var':'');if(h)return 'Yedekteki '+(i+1)+'. niş okunamadı: '+h.replace(/\.$/,'')+'.';g.add(t.nis_id)}
  return ''}
const kayitSay=k=>({nis:k.nisler.length,kanal:k.nisler.reduce((t,n)=>t+n.kanallar.length,0)});

/* Yalnız https veya bu bilgisayarın kabul edilir; adres içine kullanıcı adı, şifre veya anahtar yazılamaz. */
function adresDenetle(s){s=metin(s);if(!s)return {adres:''};let u;try{u=new URL(s)}catch(e){return {hata:'Adres okunamadı. Örnek biçim: http://127.0.0.1:PORT'}}
  const yerel=['127.0.0.1','localhost','[::1]'].includes(u.hostname);
  if(u.protocol!=='https:'&&!(u.protocol==='http:'&&yerel))return {hata:'Adres https ile başlamalı. http yalnız bu bilgisayardaki 127.0.0.1 için kullanılabilir.'};
  if(u.username||u.password||u.search||u.hash)return {hata:'Adrese şifre, anahtar veya soru işaretli ek yazma.'};
  return {adres:(u.origin+u.pathname).replace(/\/+$/,'')}}

/* --- canlı kaynak: api.py fonksiyonlarını adıyla çağırır, sözleşme ofis/SOZLESME.md dosyasında --- */
const OKUMA={
  nisler:{f:'nis_listele',d:v=>v.nisler},rakipler:{f:'rakip_listele'},kesif:{f:'arastirma_listele'},gecmis:{f:'arastirma_gecmisi'},
  raporlar:{f:'rapor_listele'},arsiv:{f:'arsiv_raporlari'},ajanlar:{f:'ajan_performansi'},kota:{f:'kota_ozeti'},durum:{f:'durum'},gorevler:{f:'gorevler'},hatalar:{f:'hatalar'},
  nis:{f:'nis_getir'},rapor:{f:'rapor_getir'},arsivRapor:{f:'arsiv_raporu'},
  /* son günlük raporun bulguları; ayrı bir trend fonksiyonu yoktur */
  trendler:{birlesik:async cagir=>{const r=(await cagir('rapor_listele')).filter(x=>x.tur==='gunluk').sort((a,b)=>a.donem<b.donem?1:-1)[0];return r?raporBulgu(await cagir('rapor_getir',{rapor_id:r.rapor_id})):[]}},
  /* api.py içinde karşılığı henüz yok */
  fikirler:{yok:'Araştırma sistemi henüz fikir listesi vermiyor.'}};
const YAZMA={nisEkle:'nis_ekle',nisGuncelle:'nis_guncelle',nisDurum:'nis_durum'};
const raporBulgu=r=>(r.nisler||[]).flatMap(n=>[
  ...(n.trend&&n.trend.sonuc&&n.trend.sonuc!=='olculemeyen'?[{baslik:n.ad,nis:'Trend (7 gün)',not:String(n.trend.sonuc)}]:[]),
  ...(n.tetikler||[]).slice(0,5).map(x=>({baslik:String(x.kanal),nis:n.ad,not:'Bir video aynı yaştaki videoların '+x.kat+' katı izlendi'}))]);
/* Kimlik arayüzü (SOZLESME.md): {hazir():boolean, baslik():Promise<string>, birak()}. Gerçek sunucu olmadığı için bugün verilmez (null); o zaman canlı bağlantı salt okunurdur.
   Oturum bilgisi yalnız bu nesnenin belleğinde durur; kayda, yedeğe ve sayfaya yazılmaz. */
const YETKI='Değişiklik göndermek için güvenli giriş gerekiyor. Araştırma sisteminde bu giriş henüz yok, bağlantı salt okunur.';
class OfisHata extends Error{constructor(kod,m){super(m);this.kod=kod}}
function canliKaynak(adres,getir,sure=10000,kimlik=null){
  const girisli=()=>!!kimlik&&kimlik.hazir()===true;
  const cagir=async(f,arg={})=>{const bas={'Content-Type':'application/json'};if(girisli())bas.Authorization=await kimlik.baslik();const k=new AbortController(),z=setTimeout(()=>k.abort(),sure);let y;
    try{
      try{y=await getir(adres+'/api/'+f,{method:'POST',headers:bas,body:JSON.stringify(arg),credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:k.signal})}
      catch(e){throw new OfisHata('ulasilamadi',k.signal.aborted?'Araştırma sistemi zamanında yanıt vermedi.':'Araştırma sistemine ulaşılamadı. Bilgisayar ve sunucu açık mı?')}
      let g=null;try{g=await y.json()}catch(e){if(k.signal.aborted)throw new OfisHata('ulasilamadi','Araştırma sistemi zamanında yanıt vermedi.')}
      if(y.status===401||y.status===403)throw new OfisHata('yetkisiz','Araştırma sistemi bu isteğe izin vermedi. Giriş gerekiyor.');
      if(nesne(g)&&g.tamam===false)throw new OfisHata('reddedildi',metin(g.hata)||'Araştırma sistemi işlemi kabul etmedi.');
      if(!y.ok||!nesne(g)||g.tamam!==true)throw new OfisHata('bozuk','Araştırma sistemi beklenmeyen bir yanıt verdi ('+y.status+').');
      return g.veri
    }finally{clearTimeout(z)}};
  return {tur:'canli',cagir,get yazabilir(){return girisli()},
    oku:async(b,arg)=>{const o=OKUMA[b];if(!o||o.yok)throw new OfisHata('desteklenmiyor',o?o.yok:'Bilinmeyen bölüm: '+b);if(o.birlesik)return o.birlesik(cagir);const v=await cagir(o.f,arg);const s=o.d?o.d(v||{}):v;if(s===undefined||s===null)throw new OfisHata('bozuk','Araştırma sistemi eksik veri döndürdü.');return s},
    yap:(i,arg)=>YAZMA[i]?girisli()?cagir(YAZMA[i],arg):Promise.reject(new OfisHata('yetkisiz',YETKI)):Promise.reject(new OfisHata('desteklenmiyor','Bu işlem araştırma sisteminde henüz yok.'))}}
const yokKaynak=()=>{const h=()=>Promise.reject(new OfisHata('baglanti-yok','Araştırma sistemi bağlı değil.'));return {tur:'yok',yazabilir:false,oku:h,yap:h}};
/* Örnek veri yalnız bellekte değişir; sayfa yenilenince ilk haline döner. */
function demoKaynak(D){const k=JSON.parse(JSON.stringify(D));
  const bul=id=>{const n=k.nisler.find(x=>x.nis_id===id);if(!n)throw new OfisHata('reddedildi','Niş bulunamadı.');return n};
  return {tur:'demo',yazabilir:true,
    oku:async(b,arg)=>{if(b==='nis')return JSON.parse(JSON.stringify(bul(arg.nis_id)));
      if(b==='rapor'||b==='arsivRapor'){const r=k.metinler[arg.rapor_id||arg.dosya];if(!r)throw new OfisHata('reddedildi','Rapor bulunamadı.');return r}
      if(!(b in k))throw new OfisHata('desteklenmiyor','Örnek veri yok.');return JSON.parse(JSON.stringify(k[b]))},
    yap:async(i,a)=>{if(i==='nisEkle'){if(k.nisler.some(x=>x.nis_id===a.icerik.nis_id))throw new OfisHata('reddedildi','Bu adla bir niş zaten var.');k.nisler.push({...a.icerik,kanal:a.icerik.kanallar.length});return}
      if(i==='nisGuncelle'){Object.assign(bul(a.nis_id),a.degisiklik,a.degisiklik.kanallar?{kanal:a.degisiklik.kanallar.length}:{});return}
      if(i==='nisDurum'){bul(a.nis_id).durum=a.durum;return}
      if(i==='fikirKarar'){const f=k.fikirler.find(x=>x.id===a.id);if(!f||!FIKIR_DURUM[a.durum])throw new OfisHata('reddedildi','Fikir bulunamadı.');f.durum=a.durum;return}
      throw new OfisHata('desteklenmiyor','Bu işlem örnek veride yok.')}}}

/* Önbellek yalnız bellektedir: canlı veri cihaza kopyalanmaz. */
function veriKur({depo,pid,getir,demo,kimlik=null}){
  const A=ofisAnahtar('v1',pid),AO=ofisAnahtar('onceki',pid),AB=ofisAnahtar('bozuk',pid),sorun=[];let K,kaynak,bekleyen=null,bellek={},no=0;
  /* yazdıktan sonra geri okunur: sessizce yazmayan depo başarılı sayılmaz */
  const koy=(a,m)=>{try{depo.setItem(a,m);return depo.getItem(a)===m}catch(e){return false}};
  let ham=null;try{ham=depo.getItem(A)}catch(e){}
  let o=null;try{o=ham?JSON.parse(ham):null}catch(e){o=undefined}
  K=kayitOnar(o,sorun);
  /* tam okunamayan kayıt silinmez, yanına kopyalanır; kopya alınana kadar üstüne yazılmaz */
  let kopyaBekle=sorun.length>0;const kopyala=()=>{if(kopyaBekle&&koy(AB,ham))kopyaBekle=false;return !kopyaBekle};kopyala();
  const sec=()=>{no++;bellek={};if(kimlik)kimlik.birak();kaynak=K.demo?demoKaynak(demo):K.adres?canliKaynak(K.adres,getir,undefined,kimlik):yokKaynak()};sec();
  /* Kaydedilemeyen değişiklik 'bekleyen' içinde durur, ekrandaki kayıt değişmez; sonraki başarılı kayıtta birlikte yazılır. */
  const yaz=(f,beklet=true)=>{const y=JSON.parse(JSON.stringify(bekleyen||K));f(y);
    if(kopyala()&&koy(A,JSON.stringify(y))){K=y;bekleyen=null;return true}
    if(beklet)bekleyen=y;return false};
  const yedekDenetle=s=>{let o;try{o=JSON.parse(s)}catch(e){return {hata:'Dosya okunamadı. Eksik inmiş veya bozulmuş olabilir.'}}
    if(!nesne(o)||!('__ofis' in o)||'kayit' in o&&!nesne(o.kayit))return {hata:'Bu dosya bir Ofis yedeği değil.'};
    if(o.__ofis!==1)return {hata:'Yedeğin sürümü desteklenmiyor.'};if(!o.kayit)return {hata:'Yedekte kayıt bölümü eksik.'};
    if('t' in o&&!(typeof o.t==='string'&&Date.parse(o.t)))return {hata:'Yedeğin tarihi geçersiz.'};
    const h=kayitSorunu(o.kayit);return h?{hata:h}:{kayit:o.kayit,t:o.t||'',simdi:kayitSay(bekleyen||K),gelen:kayitSay(o.kayit)}};
  const yedek=()=>JSON.stringify({__ofis:1,t:new Date().toISOString(),kayit:bekleyen||K},null,1);
  const ad=(b,arg)=>b+(arg?JSON.stringify(arg):'');
  return {get k(){return K},get tur(){return kaynak.tur},get yazabilir(){return kaynak.yazabilir},get bekleyen(){return !!bekleyen},anahtar:A,sorun,bozuk:sorun.length>0,yaz,yedek,yedekDenetle,
    tekrarDene:()=>!bekleyen||yaz(()=>{}),
    /* {d:'bekle'|'tamam'|'hata', v, kod, m} */
    bak:(b,arg)=>kaynak.tur==='yok'?{d:'hata',kod:'baglanti-yok',m:'Araştırma sistemi bağlı değil.'}:bellek[ad(b,arg)]||{d:'bekle'},
    async oku(b,arg,taze){const a=ad(b,arg),n=no;if(!taze&&bellek[a])return bellek[a];let s;
      try{s={d:'tamam',v:await kaynak.oku(b,arg)}}catch(e){s={d:'hata',kod:e.kod||'bozuk',m:e.kod?e.message:'Beklenmeyen veri biçimi.'}}
      if(n===no)bellek[a]=s;return s},
    async yap(i,arg){const n=no,v=await kaynak.yap(i,arg);if(n===no)bellek={};return v},
    yenile(){bellek={}},
    demoSec(a){const r=yaz(k=>{k.demo=!!a},false);if(r)sec();return r},
    adresSec(s){const r=adresDenetle(s);if(r.hata)return r;if(!yaz(k=>{k.adres=r.adres;k.demo=false},false))return {hata:'Adres kaydedilemedi, tarayıcının depolama alanı dolu olabilir.'};sec();return r},
    /* son geri yüklemeden önceki kayıt, yedek metni olarak; yoksa null */
    onceki(){try{const o=JSON.parse(depo.getItem(AO));return nesne(o)?JSON.stringify(o.__ofis?o:{__ofis:1,kayit:o}):null}catch(e){return null}},
    /* Sıra: önce şimdiki kayıt ayrı anahtara, sonra yeni kayıt tek adımda yerine. Arada kesilirse eski kayıt yerinde durur. */
    yedekYukle(s){const r=yedekDenetle(s);if(r.hata)return r.hata;
      let eski=null;try{eski=depo.getItem(AO)}catch(e){}
      const geri=()=>{if(eski===null)try{depo.removeItem(AO)}catch(e){}else koy(AO,eski)};
      if(!kopyala()||!koy(AO,yedek())){geri();return 'Şimdiki kaydın kopyası saklanamadı, depolama alanı dolu olabilir.'}
      /* tek anahtara yazma bölünmez: başarısızsa eski kayıt aynen durur */
      if(!koy(A,JSON.stringify(r.kayit))){geri();return 'Yedek yazılamadı, depolama alanı dolu olabilir.'}
      K=JSON.parse(JSON.stringify(r.kayit));bekleyen=null;sec();return ''}}}
