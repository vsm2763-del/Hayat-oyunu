/* ===== cihaz deposu (IndexedDB) =====
   Görseller, soru metinleri ve analizler burada durur; localStorage'a ve GitHub eşitlemesine girmez.
   gorsel : görselin bilgisi (dosyanın kendisi yok)      anahtar id
   dosya  : görselin kendisi, Blob                        anahtar id (gorsel ile aynı)
   metin  : soru metni, kök, şıklar, "kontrol ettim"      anahtar soru
   analiz : Gemini yanıtı, ham ve düzenlenmiş             anahtar id
   ayar   : kilit, saat denetimi, geri yükleme günlüğü    anahtar id
   Ayrı bir gorsel/dosya ikilisi, listeler çizilirken dosyaların belleğe alınmaması içindir. */
const GUNMS=864e5,DKMS=6e4,DEPO_SURUM=2;
const PID=window.__PID||'p1';
const CIHAZ=(()=>{const k='hayat-oyun-pl-cihaz';try{let v=localStorage.getItem(k);if(!/^c[a-z0-9]{6,12}$/.test(v||'')){v='c'+rasgele(8);localStorage.setItem(k,v)}return v}catch(e){return'c'+rasgele(8)}})();
const SEKME=rasgele(10);

/* şema adımları: her sürüm yalnız ekler, hiçbir adım kayıt silmez */
const SEMA={
  1(db){
    const g=db.createObjectStore('gorsel',{keyPath:'id'});
    g.createIndex('soru','soru');g.createIndex('bitis','bitis');g.createIndex('durum','durum');
    db.createObjectStore('dosya',{keyPath:'id'});
    db.createObjectStore('metin',{keyPath:'soru'});
    db.createObjectStore('analiz',{keyPath:'id'}).createIndex('soru','soru');
    db.createObjectStore('ayar',{keyPath:'id'})},
  2(db,t){/* mükerrer görsel araması için içerik özeti; eski kayıtlara görsel türü eklenir */
    const g=t.objectStore('gorsel');g.createIndex('oz','oz');
    g.openCursor().onsuccess=e=>{const c=e.target.result;if(!c)return;if(!c.value.rol)c.update({...c.value,rol:'soru'});c.continue()}}
};
const istek=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kotaMi=e=>!!e&&(e.name==='QuotaExceededError'||/quota/i.test(e.message||''));

function depoKur(ad){
  let db=null,acilis=null;
  const o={ad,hata:'',hazir:false,G:new Map,M:new Map,A:new Map,sira:null};
  o.ac=()=>{
    if(db)return Promise.resolve(db);
    if(acilis)return acilis;
    acilis=new Promise((ok,no)=>{
      if(!window.indexedDB)return no(new Error('Bu tarayıcı görsel deposunu desteklemiyor.'));
      let r;try{r=indexedDB.open(ad,DEPO_SURUM)}catch(e){return no(e)}
      const sure=setTimeout(()=>no(new Error('Görsel deposu yanıt vermedi.')),8000);
      r.onupgradeneeded=e=>{for(let s=e.oldVersion+1;s<=DEPO_SURUM;s++)SEMA[s](r.result,r.transaction)};
      r.onerror=()=>{clearTimeout(sure);no(r.error)};
      r.onsuccess=()=>{clearTimeout(sure);db=r.result;
        /* başka sekme yeni sürüme geçerken ya da tarayıcı bağlantıyı kapatınca yeniden açılır */
        db.onversionchange=()=>{db.close();db=null};db.onclose=()=>{db=null};ok(db)}
    }).then(x=>{o.hata='';return x},e=>{o.hata=e&&e.message||'Görsel deposu açılamadı.';throw e}).finally(()=>{acilis=null});
    return acilis};
  /* f içindeki bütün istekler tek işlemdir: biri olmazsa hiçbiri yazılmaz. Yalnız işlem tamamlanınca başarılı sayılır. */
  o.islem=async(adlar,mod,f,siki)=>{const d=await o.ac();
    return new Promise((ok,no)=>{let t,s,h;try{t=siki?d.transaction(adlar,mod,{durability:'strict'}):d.transaction(adlar,mod)}catch(e){return no(e)}
      t.oncomplete=()=>ok(s);t.onabort=()=>no(h||t.error||new Error('İşlem yarıda kaldı.'));
      Promise.resolve().then(()=>f(t)).then(x=>{s=x},e=>{h=e;try{t.abort()}catch(x){no(e)}})})};
  /* bellekteki dizinler: yalnız bu profilin kayıtları, dosyalar hariç */
  o.yukle=async()=>{const[g,m,a]=await o.islem(['gorsel','metin','analiz'],'readonly',t=>Promise.all(['gorsel','metin','analiz'].map(k=>istek(t.objectStore(k).getAll()))));
    const benim=l=>l.filter(x=>x&&x.pid===PID);
    o.G=new Map(benim(g).map(x=>[x.id,x]));o.M=new Map(benim(m).map(x=>[x.soru,x]));o.A=new Map(benim(a).map(({ham,...x})=>[x.id,x]));o.sira=null;o.hazir=true;return o};
  const dizin=()=>{if(!o.sira){o.sira={g:new Map,a:new Map};for(const[k,l]of[['g',o.G],['a',o.A]])for(const x of l.values()){const s=o.sira[k];s.has(x.soru)?s.get(x.soru).push(x):s.set(x.soru,[x])}
      for(const l of o.sira.g.values())l.sort((a,b)=>a.sira-b.sira||a.ct-b.ct);for(const l of o.sira.a.values())l.sort((a,b)=>a.ct-b.ct)}return o.sira};
  o.hepsi=s=>dizin().g.get(s)||[];
  o.gorseller=s=>o.hepsi(s).filter(x=>x.durum==='hazir'||x.durum==='ham');
  o.analizler=s=>dizin().a.get(s)||[];
  const bellege=(l,sil)=>{for(const x of l)sil?o.G.delete(x):o.G.set(x.id,x);o.sira=null};
  /* ---- görsel ---- */
  o.dosya=async id=>{const x=await o.islem(['dosya'],'readonly',t=>istek(t.objectStore('dosya').get(id)));return x&&x.blob||null};
  o.gorselYaz=async(g,blob)=>{g={...g,pid:PID,v:1,gt:Date.now()};
    await o.islem(['gorsel','dosya'],'readwrite',t=>{t.objectStore('gorsel').put(g);if(blob)t.objectStore('dosya').put({id:g.id,blob})});bellege([g]);duyur();return g};
  o.gorselDegis=async(ids,f)=>{const y=await o.islem(['gorsel'],'readwrite',async t=>{const s=t.objectStore('gorsel'),l=[];for(const id of ids){const g=await istek(s.get(id));if(!g||g.pid!==PID)continue;f(g);g.gt=Date.now();s.put(g);l.push(g)}return l});bellege(y);duyur();return y};
  /* dosyayı siler, bilgisini bırakır. Soru kaydına, metne ve analize erişimi yoktur. olur(g,t): silmeden hemen önceki son denetim */
  o.gorselBosalt=async(ids,durum,olur)=>{const y=await o.islem(['gorsel','dosya','metin','analiz'],'readwrite',async t=>{const s=t.objectStore('gorsel'),l=[];
      for(const id of ids){const g=await istek(s.get(id));if(!g||g.pid!==PID||(g.durum!=='hazir'&&g.durum!=='ham'))continue;if(olur&&!await olur(g,t))continue;
        t.objectStore('dosya').delete(id);const n={...g,durum,silT:Date.now(),gt:Date.now()};s.put(n);l.push(n)}return l});
    bellege(y);y.forEach(g=>urlBirak(g.id));duyur();return y};
  /* kaydı iz bırakmadan siler: yalnız daha hiç kullanılmamış (iptal edilen) ya da hiçbir soruya bağlı olmayan görseller için */
  o.gorselSil=async ids=>{const k=ids.filter(id=>!(o.G.get(id)||{}).bellek);if(k.length)await o.islem(['gorsel','dosya'],'readwrite',t=>{for(const id of k){t.objectStore('gorsel').delete(id);t.objectStore('dosya').delete(id)}});ids.forEach(id=>{urlBirak(id);o.G.delete(id)});o.sira=null;duyur()};
  /* ---- metin ---- */
  o.metinYaz=async(soru,m)=>{const e=o.M.get(soru)||{},x={...m,soru,pid:PID,ct:e.ct||Date.now(),gt:Date.now(),v:1};await o.islem(['metin'],'readwrite',t=>{t.objectStore('metin').put(x)});o.M.set(soru,x);duyur();return x};
  /* ---- analiz ---- */
  o.analizYaz=async a=>{const x={...a,pid:PID,v:1};await o.islem(['analiz'],'readwrite',t=>{t.objectStore('analiz').put(x)});const{ham,...k}=x;o.A.set(k.id,k);o.sira=null;duyur();return x};
  o.kayitSil=async(ad,ids)=>{await o.islem([ad],'readwrite',t=>{for(const id of ids)t.objectStore(ad).delete(id)});ids.forEach(id=>(ad==='metin'?o.M:o.A).delete(id));o.sira=null;duyur()};
  o.analizOku=id=>o.islem(['analiz'],'readonly',t=>istek(t.objectStore('analiz').get(id)));
  /* kullanıcının sildiği soruya ait her şey; yalnız soru silme onayından sonra çağrılır */
  o.soruSil=async soru=>{await o.islem(['gorsel','dosya','metin','analiz'],'readwrite',async t=>{
      for(const k of['gorsel','analiz']){const s=t.objectStore(k);for(const x of await istek(s.index('soru').getAll(soru)))if(x.pid===PID){s.delete(x.id);if(k==='gorsel')t.objectStore('dosya').delete(x.id)}}
      const m=await istek(t.objectStore('metin').get(soru));if(m&&m.pid===PID)t.objectStore('metin').delete(soru)});
    for(const g of o.hepsi(soru))urlBirak(g.id);for(const[k,x]of o.G)if(x.soru===soru)o.G.delete(k);for(const[k,x]of o.A)if(x.soru===soru)o.A.delete(k);o.M.delete(soru);o.sira=null;duyur()};
  o.profilSil=pid=>o.islem(['gorsel','dosya','metin','analiz','ayar'],'readwrite',async t=>{t.objectStore('ayar').delete('geriYukleme@'+pid);for(const k of['gorsel','metin','analiz']){const s=t.objectStore(k);for(const x of await istek(s.getAll()))if(x.pid===pid){s.delete(x[s.keyPath]);if(k==='gorsel')t.objectStore('dosya').delete(x.id)}}});
  o.ayar=async(id,f)=>o.islem(['ayar'],f?'readwrite':'readonly',async t=>{const s=t.objectStore('ayar'),x=await istek(s.get(id));if(!f)return x;const y=f(x);if(y===null)s.delete(id);else if(y)s.put({...y,id});return y});
  /* geri yükleme ve kurtarma: bütün tablolar tek işlemde, tarayıcıdan diske indiği onayı istenerek */
  o.toplu=async f=>{const r=await o.islem(['gorsel','dosya','metin','analiz','ayar'],'readwrite',f,true);duyur();return r};
  const duyur=()=>{if(kanal)try{kanal.postMessage({ad,pid:PID,s:SEKME})}catch(e){}};
  o.kapat=()=>{if(db){db.close();db=null}};
  return o}

/* depodan yeniden okur; yalnız bellekte kalmış (yazılamamış) görseller kaybolmaz */
async function bellekKoru(dp){const b=[...dp.G.values()].filter(g=>g.bellek);await dp.yukle();for(const g of b)dp.G.set(g.id,g);if(b.length)dp.sira=null}
/* gerçek depo ile önizleme deposu ayrı veritabanlarıdır; önizleme kapanınca kendi deposu silinir */
const DEPO_AD='hayat-paragraf',DEMO_AD='hayat-paragraf-demo';
const kanal=(()=>{try{return new BroadcastChannel('hayat-paragraf')}catch(e){return null}})();
const GERCEK=depoKur(DEPO_AD);let DEMODEPO=null;
const DP=()=>DEMO&&DEMODEPO?DEMODEPO:GERCEK;
const demoDepoSil=()=>{if(DEMODEPO)DEMODEPO.kapat();DEMODEPO=null;try{indexedDB.deleteDatabase(DEMO_AD)}catch(e){}};

/* ---- Object URL'leri: en çok 8 görsel açık tutulur, ekranda olmayan en eskisi bırakılır ---- */
const URLS=new Map;
function urlBirak(id){const u=URLS.get(id);if(u){URL.revokeObjectURL(u);URLS.delete(id)}}
function urlKirp(id){for(const k of[...URLS.keys()]){if(URLS.size<=8)break;if(k!==id&&!document.querySelector(`img[data-gid="${k}"]`))urlBirak(k)}}
async function gorselUrl(id){if(URLS.has(id)){const u=URLS.get(id);URLS.delete(id);URLS.set(id,u);urlKirp(id);return u}
  const g=DP().G.get(id),b=g&&g.bellek||await DP().dosya(id);if(!b)return'';if(URLS.has(id))return URLS.get(id);
  URLS.set(id,URL.createObjectURL(b));urlKirp(id);return URLS.get(id)||''}

/* ---- cihaz ayarları: görseller cihazda kaldığı için bunlar da cihazda kalır, eşitlenmez ---- */
const TG='hayat-oyun-pl-gorsel',SURE=[[1,'1 gün'],[3,'3 gün'],[7,'7 gün'],[14,'14 gün'],[30,'30 gün'],[0,'Süresiz sakla']];
const GA={gun:7,kal:'dengeli',esM:0,esO:0};
const gaDenetle=o=>{const r={};if(o&&SURE.some(s=>s[0]===o.gun))r.gun=o.gun;if(o&&['dengeli','yuksek','alan'].includes(o.kal))r.kal=o.kal;for(const k of['esM','esO'])if(o&&(o[k]===0||o[k]===1))r[k]=o[k];return r};
try{Object.assign(GA,gaDenetle(JSON.parse(localStorage.getItem(TG)||'{}')))}catch(e){}
const gaYaz=o=>{const e={...GA};Object.assign(GA,gaDenetle(o));if(DEMO)return true;try{localStorage.setItem(TG,JSON.stringify(GA));return true}catch(x){Object.assign(GA,e);return false}};
const bitisHesap=(ct,gun)=>gun?ct+gun*GUNMS:0;

/* ===== saklama kuralları ===== */
const ROL=[['soru','Sorunun tamamı'],['metin','Paragraf metni'],['secenek','Cevap seçenekleri'],['cozum','Öğretmenin çözümü'],['diger','Diğer']];
/* metin kaydı eksiksiz mi: '' tamam, yoksa eksik olan parça */
function metinEksik(m){if(!m||!String(m.m||'').trim())return'metin';if(!String(m.k||'').trim())return'kok';if(!SIK.every(s=>String((m.s||{})[s]||'').trim()))return'secenek';return m.o?'':'onay'}
const KORUMA={
  taslak:['soru henüz deftere kaydedilmediği için','Soru henüz deftere kaydedilmedi'],
  yetim:['hangi soruya ait olduğu bulunamadığı için','Bağlı olduğu soru bulunamadı'],
  islem:['işlenmesi bitmediği için','Görselin işlenmesi bitmedi'],
  sakla:['“Görseli sakla” açık olduğu için','“Görseli sakla” açık'],
  favori:['favori olduğu için','Soru favorilerinde'],
  gerekli:['görselde metne aktarılamayan bölüm olduğu için','Görselde metne aktarılamayan bölüm var'],
  metin:['metin eksik olduğu için','Soru metni yazılmadı'],
  kok:['soru kökü eksik olduğu için','Soru kökü yazılmadı'],
  secenek:['şıklar eksik olduğu için','Şıklar yalnız görselde'],
  onay:['metin henüz kontrol edilmediği için','Metni kontrol ettiğini onaylamadın'],
  cozum:['bu görselin içeriği yazıya aktarılmadığı için','İçeriği yalnız bu görselde'],
  analiz:['analiz tamamlanmadığı için','Analiz tamamlanmadığı için görsel saklanıyor'],
  yedek:['yedekten geri geldiği ve temizlemeyi onaylamadığın için','Yedekten geldi, temizleme onayını bekliyor'],
  bilgi:['yedekte saklama süresi yazmadığı için','Yedekte saklama süresi yazmıyor'],
  saat:['cihazın tarihi doğrulanamadığı için','Cihazın tarihi doğrulanamadı']};
/* Tek karar yeri. g: görsel bilgisi; c: {w: soru kaydı, taslak, m: metin, analiz: kayıtlı analiz var mı}; t: şimdi.
   Yalnız k==='uygun' silinebilir. Emin olunamayan her durum korumaya düşer. */
function gorselKarar(g,c,t){const r=k=>({k,doldu:!!g.bitis&&t>=g.bitis,koru:k in KORUMA});
  if(g.durum!=='hazir')return r('islem');
  if(!c||!c.w)return r(c&&c.taslak?'taslak':'yetim');
  const x=sorular({wq:[c.w]})[0];if(!x)return r('yetim');
  if(g.koru)return r('sakla');if(x.fv)return r('favori');
  if(c.m&&c.m.g)return r('gerekli');
  const e=metinEksik(c.m);if(e)return r(e);
  if((g.rol==='cozum'||g.rol==='diger')&&!g.izin)return r('cozum');
  if(x.bekler||x.p.gm&&!c.analiz)return r('analiz');
  /* yedekten süresi geçmiş ya da süre bilgisi eksik gelen görsel: kullanıcı karar verene kadar silinmez */
  if(g.ony)return r(g.ony==='bilgi'?'bilgi':'yedek');
  if(!g.bitis)return r('suresiz');
  if(!Number.isFinite(g.ct)||!Number.isFinite(g.bitis)||g.ct>t+10*DKMS||g.bitis<g.ct)return r('saat');
  return r(t>=g.bitis?'uygun':'bekle')}
const gunFarkMs=ms=>Math.ceil(ms/GUNMS);
const kalanYazi=ms=>ms<=0?'süresi doldu':ms<36e5?Math.max(1,Math.round(ms/DKMS))+' dakika kaldı':ms<GUNMS?Math.round(ms/36e5)+' saat kaldı':gunFarkMs(ms)+' gün kaldı';
/* kullanıcının gördüğü tek cümle */
function kararYazi(g,k,t){const gun=g.sure?g.sure+' gün doldu':'Süresi doldu';
  if(g.durum==='temizlendi')return gun+' — görsel temizlendi, analiz korundu.';
  if(g.durum==='silindi')return'Görseli sen sildin. Soru kaydı duruyor.';
  if(k.koru)return k.doldu?(k.k==='analiz'?KORUMA.analiz[1]+'.':`${gun} — ${KORUMA[k.k][0]} korundu.`):KORUMA[k.k][1]+(k.k==='analiz'?'.':'. Otomatik silinmez.');
  if(k.k==='suresiz')return'Süresiz saklanıyor.';if(k.k==='uygun')return gun+'. İlk kontrolde temizlenecek, soru ve analiz kalacak.';
  return`Otomatik temizlemeye ${kalanYazi(g.bitis-t)}.`}
const masaTaslaklari=()=>new Set([...(DEMO?(MASA.d||{l:[]}):MASA.g).l.filter(q=>!q.id),...(DEMO?[]:kuyruk())].map(q=>q.yid));
const baglam=(dp,S,soru,tas)=>({w:(S.wq||[]).find(w=>w.id===soru)||null,taslak:tas.has(soru),m:dp.M.get(soru),analiz:dp.analizler(soru).length>0});
/* bir sorunun bütün görselleri için kararlar; W: kimlikten kayda dizin (uzun listelerde) */
function gorselKararlari(t=Date.now()){const dp=DP(),S=D(),W=new Map((S.wq||[]).map(w=>[w.id,w])),tas=masaTaslaklari();
  return[...dp.G.values()].map(g=>({g,w:W.get(g.soru)||null,k:gorselKarar(g,{w:W.get(g.soru),taslak:tas.has(g.soru),m:dp.M.get(g.soru),analiz:dp.analizler(g.soru).length>0},t)}))}

/* ===== saat denetimi =====
   Son görülen zaman saklanır. Saat geri gitmişse ya da 14 günden fazla atlamışsa otomatik silme yapılmaz:
   ileri atlamada 24 saat sonra da aynı tarih sürüyorsa ya da kullanıcı onaylarsa devam edilir. */
const SAAT_ALT=Date.UTC(2026,11,31),ATLAMA=14*GUNMS;
function saatKarar(o,t){if(t<SAAT_ALT)return{ok:false,neden:'geri',y:o};if(!o||!o.son)return{ok:true,y:{son:t}};
  if(t<o.son-10*DKMS)return{ok:false,neden:'geri',y:{son:t}};
  if(t-o.son>ATLAMA){const i=o.ileri&&o.ileri<=t?o.ileri:t;return t-i>=GUNMS?{ok:true,y:{son:t}}:{ok:false,neden:'ileri',y:{son:o.son,ileri:i}}}
  return{ok:true,y:{son:Math.max(o.son,t)}}}

/* ===== otomatik temizleme =====
   Küçük gruplar hâlinde, her grup tek işlemde. Kilit başka sekmenin aynı anda çalışmasını önler; kilit düşse bile
   her görsel silinmeden hemen önce depodan ve kayıttan yeniden denetlenir. Uygulama yarıda kapanırsa kalanlar sonraki açılışta ele alınır. */
const KILIT=1e4;/* kilit her grupta yenilenir; kapanan sekmenin kilidi 10 saniyede düşer */
let temizlikSuruyor=false,temizlikSonu={t:0,n:0,neden:''};
const KONTROL='hayat-oyun-pl-kontrol';
try{const o=JSON.parse(localStorage.getItem(KONTROL)||'{}');if(o&&Number.isFinite(o.t))temizlikSonu={t:o.t,n:o.n|0,neden:String(o.neden||'')}}catch(e){}
async function temizle(elle=false,grup=5){if(temizlikSuruyor)return null;temizlikSuruyor=true;const dp=DP(),demo=!!DEMO,t0=Date.now(),sil=[];let neden='';
  try{await dp.ac();
    if(!demo&&await yarimVar())return{n:0,neden:'yukleme'};
    const al=await dp.ayar('kilit',k=>k&&k.kim!==SEKME&&Math.abs(Date.now()-k.t)<KILIT?undefined:{kim:SEKME,t:Date.now()});
    if(!al)return{n:0,neden:'baska'};
    await bellekKoru(dp);
    if(!dp.G.size){await dp.ayar('kilit',k=>k&&k.kim===SEKME?null:undefined);return{n:0,b:0,neden:''}}
    if(!elle){let s;await dp.ayar('saat',o=>{s=saatKarar(o,t0);return s.y||undefined});if(!s.ok)neden=s.neden}else await dp.ayar('saat',()=>({son:t0}));
    if(!neden){const aday=gorselKararlari(t0).filter(x=>x.k.k==='uygun').map(x=>x.g.id);
      for(let i=0;i<aday.length;i+=grup){
        /* kayıt başka sekmede değişmiş olabilir: bellektekiyle birlikte diskteki hali de sorulur, ikisi de izin vermeli */
        const disk=demo?null:K.disk(),tas=masaTaslaklari();
        const y=await dp.gorselBosalt(aday.slice(i,i+grup),'temizlendi',async(g,t)=>{const m=await istek(t.objectStore('metin').get(g.soru)),an=(await istek(t.objectStore('analiz').index('soru').getAll(g.soru))).length>0;
          return[D(),...(disk?[disk]:[])].every(S=>gorselKarar(g,{w:(S.wq||[]).find(w=>w.id===g.soru),taslak:tas.has(g.soru),m,analiz:an},Date.now()).k==='uygun')});
        sil.push(...y);await dp.ayar('kilit',()=>({kim:SEKME,t:Date.now()}));
        await new Promise(r=>setTimeout(r,30))}}
    await dp.ayar('kilit',k=>k&&k.kim===SEKME?null:undefined);
    if(!demo){temizlikSonu={t:t0,n:sil.length,neden};try{localStorage.setItem(KONTROL,JSON.stringify(temizlikSonu))}catch(e){}izYaz()}
    return{n:sil.length,b:sil.reduce((a,g)=>a+(g.boyut||0),0),neden}}
  catch(e){return{n:sil.length,neden:'hata',hata:dp.hata||e.message}}
  finally{temizlikSuruyor=false}}

/* ===== eşitlenen iz =====
   Soru kaydına yalnız "bu cihazda kaç görsel var" yazılır: pl.gr[cihaz]={n,s,t}. s: v var, t temizlendi, s kullanıcı sildi.
   Öbür cihaz bununla "Görsel bu cihazda bulunmuyor" diyebilir; her cihaz yalnız kendi satırını yazar. */
function izHesap(dp,soru){const l=dp.hepsi(soru);if(!l.length)return null;const n=l.filter(x=>x.durum==='hazir'||x.durum==='ham').length;return{n,s:n?'v':l.some(x=>x.durum==='temizlendi')?'t':'s'}}
function izYaz(){if(DEMO||!GERCEK.hazir)return;const S=K.S(),deg=[];for(const w of S.wq||[]){const y=izHesap(GERCEK,w.id),e=((w.pl||{}).gr||{})[CIHAZ];if(y&&(!e||e.n!==y.n||e.s!==y.s))deg.push([w,y])}
  /* başka sekme kaydı değiştirdiyse üstüne yazılmaz; sayfa yenilenince tamamlanır */
  if(!deg.length||!K.taze())return;K.degistir(()=>deg.forEach(([w,y])=>{w.pl=w.pl||{v:1,ct:Date.now()};w.pl.gr={...w.pl.gr,[CIHAZ]:{...y,t:K.TK}}}))}

/* ===== isteğe bağlı metin ve özet eşitlemesi (ikisi de başta kapalı) =====
   Açıksa pl.mt ve pl.oz alanlarına kısaltılmadan, sınırlı boyutta yazılır. Ham Gemini yanıtı hiçbir ayarda eşitlenmez. */
const MT_SINIR=8000,MT_TOPLAM=600000;
const metinPaket=m=>m&&{m:m.m||'',k:m.k||'',s:m.s||{},o:m.o?1:0,g:m.g?1:0,t:m.gt};
const ozetPaket=a=>{const d=a&&a.duz||{},r={};for(const k of['ders','hatirlatma'])if(d[k])r[k]=String(d[k]).slice(0,600);return Object.keys(r).length?{...r,t:a.ct}:null};
function esitAlanlari(){if(DEMO||!GERCEK.hazir)return 0;const S=K.S(),deg=[];let top=0,disarida=0;
  for(const w of S.wq||[]){if(!paragrafMi(w))continue;const p=w.pl||{},y={};
    if(GA.esM){const m=metinPaket(GERCEK.M.get(w.id));if(m){const n=JSON.stringify(m).length;if(n>MT_SINIR||top+n>MT_TOPLAM)disarida++;else{top+=n;if(!p.mt||p.mt.t<m.t)y.mt=m}}}
    if(GA.esO){const l=GERCEK.analizler(w.id),o=ozetPaket(l[l.length-1]);if(o&&(!p.oz||p.oz.t<o.t))y.oz=o}
    if(Object.keys(y).length)deg.push([w,y])}
  if(deg.length&&K.taze())K.degistir(()=>deg.forEach(([w,y])=>{w.pl=Object.assign(w.pl||{v:1,ct:Date.now()},y)}));return disarida}
/* öbür cihazdan gelen metni depoya alır; bu cihazda yazılmış metnin üstüne yazmaz */
async function esitAl(){if(DEMO||!GERCEK.hazir)return;for(const w of K.S().wq||[]){const x=(w.pl||{}).mt;if(!x||typeof x!=='object')continue;const e=GERCEK.M.get(w.id);if(e&&(!e.es||e.gt>=x.t))continue;const r=metinDenetle({mt:x.m,mk:x.k,...Object.fromEntries(SIK.map(s=>['s'+s,(x.s||{})[s]])),mo:x.o?'1':'',mg:x.g?'1':''});if(r)try{await GERCEK.metinYaz(w.id,{...r,es:1})}catch(e){return}}}
/* formdaki metin alanlarından depo kaydı; hepsi boşsa null */
function metinDenetle(f){const r={m:uzun(f.mt,6000),k:uzun(f.mk,1000),s:{}};SIK.forEach(s=>{const v=uzun(f['s'+s],1000);if(v)r.s[s]=v});r.g=f.mg?1:0;r.o=f.mo?1:0;if(!r.m&&!r.k&&!Object.keys(r.s).length){return r.g?{...r,o:0}:null}if(metinEksik({...r,o:1}))r.o=0;return r}
