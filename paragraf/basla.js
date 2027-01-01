/* ===== başlatma: depo açılışı, temizleme zamanları, sekmeler arası haber. Her zaman en son yüklenir ===== */
let hazirlik=null;
const mesgul=()=>{const a=document.activeElement;return !!a&&a.matches('textarea,select,input:not([type=radio],[type=checkbox],[type=file])')&&(ic.contains(a)||pen.contains(a))};
/* ekranda yazı yazılıyorsa form yeniden çizilmez; yalnız görsel alanı tazelenir */
function depoTazele(){if(!gorunur()||E)return;if(T.e==='masa'&&mesgul()){const q=Q(),s=ic.querySelector('[data-sakla]'),g=gorA(q);if(s&&g)s.innerHTML=saklaYazi(g);ertele=true;return}ciz(1)}
function hazirla(){return hazirlik=hazirlik||GERCEK.yukle().then(async()=>{if(await yarimYukleme().catch(()=>1)){/* toparlanma bitmeden depo ve kayıt üstünde başka iş yapılmaz */hazirlik=null;setTimeout(hazirla,15e3);if(!VK.demo())depoTazele();return}await esitAl();izYaz();esitAlanlari();if(!VK.demo())depoTazele();hamSurdur()},()=>{hazirlik=null;if(!VK.demo())depoTazele()})}
let sonDenet=0;
async function denetle(zorla){if(VK.demo()||document.hidden||akisSur()||E||!zorla&&Date.now()-sonDenet<6e4)return;sonDenet=Date.now();await hazirla();if(!GERCEK.hazir)return;const r=await temizle();if(r&&r.neden==='baska')setTimeout(()=>denetle(1),KILIT+2e3);if(r&&r.n){K.toast(`Süresi dolan ${r.n} görsel temizlendi, sorular duruyor`);depoTazele()}}
/* uygulama açılışı; laboratuvar açılmasa da çalışır */
setTimeout(()=>denetle(1),4000);
/* yarım kalmış geri yükleme varsa beklemeden toparlanır */
yarimVar().then(v=>{if(v)hazirla()},()=>{});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(denetle,1500)});
addEventListener('appresume',()=>setTimeout(denetle,1500));setInterval(()=>denetle(1),30*DKMS);
/* başka sekme depoyu değiştirdi: dizin yeniden okunur */
let kn=0;if(kanal)kanal.onmessage=e=>{const m=e.data;if(m&&m.masa&&m.pid===PID){masaKat();return}if(!m||m.ad!==DEPO_AD||m.pid!==PID||!GERCEK.hazir)return;clearTimeout(kn);kn=setTimeout(()=>bellekKoru(GERCEK).then(()=>{for(const id of[...URLS.keys()]){const g=GERCEK.G.get(id);if(!VK.demo()&&(!g||g.durum!=='hazir'&&g.durum!=='ham'))urlBirak(id)}if(!VK.demo()&&!pen.open)depoTazele()}).catch(()=>{}),150)};
/* Hayat’ın geri kalanından gelen haberler */
K.soruSilindi=id=>{GERCEK.soruSil(id).catch(()=>{})};K.profilSil=id=>{GERCEK.profilSil(id).catch(()=>{})};K.depolama=()=>{hazirla().finally?.(()=>depolamaAc('ozet'))};
/* demo: gerçek depodan ayrı, kapanınca silinen küçük bir veritabanı; görseller bu cihazda çizilir */
demoDepoSil();
/* masaya alınırken kesilmiş taslak kuyrukta ikinci kez durmasın */
{const k=kuyruk();if(k.length!==kyL.length)kuyrukYaz(k)}
async function demoGorsel(){const dp=DEMODEPO=depoKur(DEMO_AD),d=DEMO,t=Date.now(),gorev=(demoPlan(d));
  await dp.yukle().catch(()=>{dp.hazir=true});
  for(const[soru,no,o]of gorev){if(DEMO!==d)return;const c=ornekSayfa(no),png=await kodla(c,'image/png'),b=await kodla(c,'image/webp',.88)||png;const ct=t-(o.gun||0)*GUNMS,g={id:'demo-g'+soru+(o.rol||''),soru,ct,bitis:o.suresiz?0:ct+7*GUNMS+(o.ek||0),sure:o.suresiz?0:7,tur:b.type,en:c.width,boy:c.height,ilkBoyut:png.size,boyut:b.size,koru:o.koru||0,izin:0,rol:o.rol||'soru',sira:o.rol?1:0,durum:o.sil||'hazir',oz:'',silT:o.sil?t-GUNMS:0};c.width=c.height=0;
    const met=o.metin?{m:ORNEKS[no].p,k:ORNEKS[no].s,s:Object.fromEntries(SIK.map((s,i)=>[s,ORNEKS[no].k[i]])),g:0,o:1}:null;
    try{await dp.gorselYaz(g,o.sil?null:b);if(met)await dp.metinYaz(soru,met);if(o.analiz)await dp.analizYaz(ornekAnaliz(soru,t-GUNMS))}catch(e){if(!o.sil)dp.G.set(g.id,{...g,pid:PID,bellek:b});dp.sira=null}}
  if(DEMO===d)ciz(1)}
/* laboratuvar her göründüğünde depo hazır olsun, süresi dolanlar denetlensin */
let gorunduMu=false;
K.modul=z=>{const g=gorunur();if(g&&!gorunduMu){hazirla();setTimeout(denetle,800)}gorunduMu=g;ciz(z)};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-pldepo]'))K.depolama()});
/* Android geri tuşu sayfada Ana Sayfa sekmesine basar. Pencere açıkken sekme değişmez, yalnız üstteki pencere kapanır */
document.addEventListener('click',e=>{const d=duz.open?duz:pen.open?pen:null;if(!d||!e.target.closest||!e.target.closest('#tabs [data-t=ana]'))return;e.preventDefault();e.stopImmediatePropagation();if(d===pen)return kapa();if(E&&E.coz)dzEy('vazgec')},true);
/* uygulama doğrudan bu sayfada yenilenirse ekran boş kalmasın */
try{if(gorunur())K.modul()}catch(e){console.error('paragraf',e)}
