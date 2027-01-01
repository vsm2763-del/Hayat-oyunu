/* Android kabuğu: ready() sayfanın başında gelir; başlamayan sayfa gömülü sürüme yalnız o seferlik döner.
   Kullanım: CHROME=... PW=... node baslangic/test/kabuk.test.cjs */
const {chromium}=require(process.env.PW||'playwright'),fs=require('fs'),P=require('path'),A=require('assert'),os=require('os');
const ASIL=P.resolve(__dirname,'../../index.html'),d=fs.mkdtempSync(P.join(os.tmpdir(),'kabuk-')),h=fs.readFileSync(ASIL,'utf8');
const BOZUK=P.join(d,'bozuk.html');{const n=h.replace("const APPV=","throw new Error('deneme');const APPV=");A.notEqual(n,h);fs.writeFileSync(BOZUK,n)}
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||undefined});
  const ac=async(f,{gizli,hiz=1,kopru=true}={})=>{const c=await b.newContext(),p=await c.newPage();p.hata=[];p.git=[];p.on('pageerror',e=>p.hata.push(e.message));p.on('request',r=>{if(r.url().includes('android_asset'))p.git.push(r.url())});
    await p.clock.install();await p.addInitScript(([g,k])=>{window.__n=0;if(g)Object.defineProperty(document,'hidden',{get:()=>true});
      if(k)window.AndroidApp=new Proxy({ready(){if(!window.__n++)window.__ilk={basta:!document.body,t:performance.now()}}},{get:(o,k)=>o[k]||(()=>'')})},[gizli,kopru]);
    if(hiz>1)await(await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate',{rate:hiz});await p.goto('file://'+f);return p};
  const t=async(ad,f)=>{try{await f();console.log('ok   ',ad)}catch(e){process.exitCode=1;console.log('KALDI',ad,e.message)}};
  await t('ready ilk betikte, gövdeden önce gelir',async()=>{const p=await ac(ASIL,{hiz:15}),i=await p.evaluate(()=>window.__ilk);console.log('       ilk haber',Math.round(i.t),'ms (x15 yavaş)');A(i.basta)});
  await t('sağlam sayfa 60 sn sonra da yerinde',async()=>{const p=await ac(ASIL);await p.clock.runFor(60000);A.deepEqual(p.git,[]);A.deepEqual(p.hata,[])});
  await t('başlamayan sayfa 20 sn sonra gömülü sürüme gider',async()=>{const p=await ac(BOZUK);A(p.hata.length);await p.clock.runFor(18000);A.equal(p.git.length,0);await p.clock.runFor(4000).catch(()=>{});await new Promise(r=>setTimeout(r,500));A.equal(p.git[0],'file:///android_asset/index.html')});
  await t('arka planda süre sayılmaz',async()=>{const p=await ac(BOZUK,{gizli:true});await p.clock.runFor(60000);A.equal(p.git.length,0)});
  await t('tarayıcıda (kabuk yokken) hiçbir şey değişmez',async()=>{const p=await ac(ASIL,{kopru:false});await p.clock.runFor(60000);A.deepEqual(p.git,[]);A.deepEqual(p.hata,[])});
  await b.close();fs.rmSync(d,{recursive:true})})();
