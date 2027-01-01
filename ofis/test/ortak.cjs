/* Tarayıcı testlerinin ortak parçası: sayfa açma, alan geçişi, sahte sunucu.
   Ortam: CHROME (tarayıcı yolu), PW (playwright modülü), VERI (isteğe bağlı Hayat yedeği), ESKI (isteğe bağlı eski index.html), CIKTI (ekran görüntüsü klasörü) */
const {chromium}=require(process.env.PW||'playwright'),fs=require('fs'),P=require('path'),A=require('assert');
/* Sayfalar yerel sunucudan açılır: Chromium file:// yenilemelerinin bir kısmında localStorage'ın eski halini okuyor (boş sayfada da oluyor), http'de olmuyor. */
const KAPI=21000+process.pid%20000,YEREL='http://127.0.0.1:'+KAPI+'/',DOSYA=P.resolve(process.env.SINANAN||P.join(__dirname,'../../index.html')),sayfalar={'index.html':DOSYA};
const ver=(ad,yol)=>{sayfalar[ad]=yol;return YEREL+ad};
const SAYFA=YEREL+'index.html',CIKTI=process.env.CIKTI,VERI=process.env.VERI&&fs.readFileSync(process.env.VERI,'utf8');
let b,gecen=0,kalan=0;
/* localStorage 'test-dolu' içindeki desene uyan anahtarlar yazılamaz: depolama kotası dolmuş gibi davranır */
const KOTA=()=>{const SP=Storage.prototype,o=SP.setItem;SP.setItem=function(k,v){const d=this===localStorage&&this.getItem('test-dolu');if(d&&new RegExp(d).test(k))throw new DOMException('kota','QuotaExceededError');return o.call(this,k,v)}};
const SEC=process.env.SEC&&new RegExp(process.env.SEC),isler=[];
/* testler birbirinden bağımsızdır, dördü aynı anda çalışır; SEC ile ada göre seçilir */
const test=(ad,f)=>{if(!SEC||SEC.test(ad))isler.push([ad,f])};
const kos=async(ad,f)=>{try{await f();gecen++;console.log('ok   ',ad)}catch(e){kalan++;console.log('KALDI',ad,'\n      ',String(e.message).split('\n').slice(0,6).join('\n       '))}};
async function ac({w=1366,h=900,url=SAYFA,kayit={},ag,mobil,veri=VERI,basla}={}){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:!!mobil,isMobile:!!mobil,acceptDownloads:true}),p=await c.newPage();p.hata=[];p.ag=[];p.on('pageerror',e=>p.hata.push(e.message));
  await c.route(/^https?:/,r=>{const u=r.request().url();if(u.startsWith(YEREL))return r.continue();if(!/fonts\.g/.test(u))p.ag.push(u);return ag?ag(r):r.abort()});
  await p.addInitScript(KOTA);
  await p.addInitScript(([k,v])=>{/* işaret localStorage'da: file:// yenilemesinde sessionStorage boş gelebiliyor */if(!localStorage.getItem('test-kuruldu')){localStorage.setItem('test-kuruldu',1);if(v)localStorage.setItem('hayat-oyun-v3',v);for(const a in k)localStorage.setItem(a,k[a])}},[kayit,veri]);
  await p.goto(url);await p.waitForTimeout(700);if(!basla)await basGec(p);return p}
const kapat=async p=>{A.deepEqual(p.hata,[],'sayfa hatası');await p.context().close()};
/* 11.2: yeni açılan sayfada önce başlangıç ekranı gelir; gerçek dokunuşla kayıtlı alana girilir. Eski sürümde ekran yoktur, adım atlanır */
const basVar=p=>p.evaluate(()=>document.documentElement.hasAttribute('data-basla'));
const basGec=async(p,a)=>{if(!await basVar(p))return;a=a||await p.evaluate(()=>document.documentElement.dataset.alan);await p.locator(`#baslangic [data-a=${a}]`).click();await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-basla')&&!document.querySelector('#baslangic.gidiyor'))};
const pencere=async p=>{await basGec(p);let bos=0;for(let i=0;i<20&&bos<3;i++){const m=p.locator('#modal.on #mbox [data-mb]');if(await m.count()){bos=0;await m.first().click()}else bos++;await p.waitForTimeout(150)}};
const alan=p=>p.evaluate(()=>document.documentElement.dataset.alan);
const hayatK=p=>p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('hayat-'))o[k]=localStorage.getItem(k)}return o});
const ofiseGec=async p=>{await pencere(p);await p.locator('#logo:visible, #yan .lg:visible').first().click();await p.locator('[data-alana=ofis]').click();await p.waitForTimeout(350)};
const nav=(p,s)=>p.evaluate(s=>{const r=document.getElementById('ofis').shadowRoot;r.querySelector(`nav [data-e="git:${s}"]`).click()},s);
const BOL=['bugun','arastirma','fikirler','uretim','ajanlar','raporlar','performans','ayarlar'];
const OFIS={'ofis-alan':'ofis'},DEMO={...OFIS,'ofis-v1':JSON.stringify({v:1,demo:true})},CANLI={...OFIS,'ofis-v1':JSON.stringify({v:1,adres:'http://127.0.0.1:9'})};
const metinO=p=>p.evaluate(()=>document.getElementById('ofis').shadowRoot.getElementById('kok').innerText);
const json=(r,g,s=200)=>r.fulfill({status:s,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'},contentType:'application/json',body:JSON.stringify(g)});
const API={nis_listele:{nisler:Array.from({length:60},(_,i)=>({nis_id:'nis-'+i,ad:'Niş '+i,tur:i%5?'izleme':'kesif',durum:'aktif',dil:'en',ulke:['US'],format:'short',oncelik:3,siklik:'gunluk',kanal:i})),hatali:[]},
  nis_getir:{nis_id:'nis-1',ad:'Niş 1',tur:'izleme',durum:'aktif',dil:'ru',ulke:['US'],kitle:'bilinmiyor',format:'short',oncelik:3,siklik:'gunluk',anahtar_kelimeler:['a'],haric_konular:[],konu_aileleri:{x:['y']},kanallar:[{handle:'@Abc',rol:'referans',not:'sakla'}],butce:{}},
  rakip_listele:Array.from({length:200},(_,i)=>({kanal:'@k'+i,nisler:[{nis_id:'nis-1',rol:'rakip'}],son_olcum:null,engel:null})),arastirma_listele:[{nis_id:'nis-0',donem:'2027-01-01',durum:'bekliyor',neden:null}],arastirma_gecmisi:[{kimlik:'k1',tur:'trend',tarih:'2026-12-30',konu:'<img src=x onerror=window.xss=1>'}],
  rapor_listele:[{rapor_id:'gunluk-2027-01-01',tur:'gunluk',donem:'2027-01-01',sentetik:0,gonderim:[{kanal:'telegram',durum:'belirsiz',deneme:1,son_hata:null}]}],rapor_getir:{rapor_id:'gunluk-2027-01-01',nisler:[{ad:'Niş 1',kapali:['kaynak yok'],tetikler:[{kanal:'@k1',video_id:'v',kat:4}],trend:null}],kacirilan_gorevler:[]},
  arsiv_raporlari:[],ajan_performansi:[{ajan:'trend-researcher',gorev:2,kabul:1,reddedilen:1,token:1000,token_olculemeyen_tur:1}],kota_ozeti:{kullanim:[],kaynak_kalan:{youtube_api:9000},nis_butceleri:[]},durum:{durduruldu:false,canli_gonderim:false,son_gorevler:[]},gorevler:[{is_adi:'rapor',donem:'2027-01-01',durum:'basarili',basladi:'2027-01-01T06:00:00Z',bitti:'2027-01-01T06:00:00Z'}],hatalar:[]};
const sunucu=(kayit=[])=>r=>{if(r.request().method()==='OPTIONS')return json(r,{});const f=r.request().url().split('/api/')[1];if(!f)return r.abort();kayit.push([f,r.request().postDataJSON()]);return f in API?json(r,{tamam:true,veri:API[f]}):json(r,{tamam:true,veri:{}})};

/* kimlik doğrulaması henüz yok; yazma yolunu denemek için sayfanın bir kopyasına sahte oturum konur */
const kopya=(ad,f)=>{const y=P.join(require('os').tmpdir(),`hayat-${ad}-${process.pid}.html`),h=fs.readFileSync(P.resolve(__dirname,'../../index.html'),'utf8'),n=f(h);A.notEqual(n,h,'sayfa kopyası değişmedi');fs.writeFileSync(y,n);return ver(ad+'.html',y)};
const kimlikli=()=>kopya('kimlikli',h=>h.replace('kimlik:null})',"kimlik:{hazir:()=>true,baslik:async()=>'Bearer deneme-oturumu',birak(){}}})"));
const basla=async(kur,arg=[])=>{require('http').createServer((q,y)=>{const a=sayfalar[q.url.split('?')[0].slice(1)];if(!a){y.writeHead(404);y.end();return}y.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});y.end(fs.readFileSync(a))}).listen(KAPI,'127.0.0.1');
  b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-proxy-server',...arg]});kur();
  await Promise.all([0,1,2,3].map(async()=>{let i;while(i=isler.shift())await kos(...i)}));
  await b.close();console.log(`\n${gecen} geçti, ${kalan} kaldı`);process.exit(kalan?1:0)};
/* karşılaştırma için yayındaki 8.5; ESKI verilmezse depodan alınır */
const eski=()=>{if(process.env.ESKI)return ver('eski.html',P.resolve(process.env.ESKI));const y=P.join(require('os').tmpdir(),'hayat-8.5.html');fs.writeFileSync(y,require('child_process').execFileSync('git',['show','66c4b19:index.html'],{cwd:__dirname,maxBuffer:1e8}));return ver('eski.html',y)};
const yeniBaglam=o=>b.newContext(o);
const sekme=(p,t)=>p.evaluate(t=>(document.querySelector(`#tabs [data-t=${t}]`)||document.getElementById('gear')).click(),t);
/* ---- GitHub yerine sahte depo ---- */
const depoKur=()=>{/* ozel: GET yanıtını değiştirir, {s:durum, g:gövde} döner */const d={icerik:null,sha:0,yaz:0,oku1:0,ozel:null};d.ag=r=>{const q=r.request(),u=q.url(),h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(!u.startsWith('https://api.github.com/'))return r.abort();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:h});
  const y=(s,g)=>r.fulfill({status:s,headers:h,contentType:'application/json',body:JSON.stringify(g)});if(u.includes('takvim.json'))return y(404,{message:'Not Found'});if(!u.includes('hayat-oyunu.json'))return y(200,{});if(q.method()==='GET'){d.oku1++;const z=d.ozel&&d.ozel(q);if(z)return typeof z.g==='string'?r.fulfill({status:z.s||200,headers:h,body:z.g}):y(z.s||200,z.g)}if(q.method()==='GET')return d.icerik!==null?y(200,{sha:'s'+d.sha,content:d.icerik}):y(404,{message:'Not Found'});const g=q.postDataJSON();if(d.icerik&&g.sha!=='s'+d.sha)return y(409,{});d.icerik=g.content;d.sha++;d.yaz++;y(200,{})};d.oku=()=>JSON.parse(Buffer.from(d.icerik,'base64').toString('utf8'));d.koy=x=>{d.icerik=Buffer.from(typeof x==='string'?x:JSON.stringify(x)).toString('base64');d.sha++};return d};
const ESIT={'hayat-oyun-sync':JSON.stringify({repo:'sahte/depo',token:'sahte-anahtar-sahte-anahtar'})};
const bitti=p=>p.waitForFunction(()=>{const b=document.getElementById('syncbox');return b&&b.querySelector('#syncnow')&&!/Eşitleniyor/.test(b.textContent)});
const esitle=async p=>{await sekme(p,'ayar');await bitti(p);await p.evaluate(()=>document.getElementById('syncnow').click());await bitti(p);await p.waitForTimeout(100)};
module.exports={basVar,basGec,sekme,depoKur,ESIT,esitle,DOSYA,eski,yeniBaglam,fs,P,A,SAYFA,CIKTI,VERI,test,ac,kapat,pencere,alan,hayatK,ofiseGec,nav,BOL,OFIS,DEMO,CANLI,metinO,json,API,sunucu,kopya,kimlikli,basla};
