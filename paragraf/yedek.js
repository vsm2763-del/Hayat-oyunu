/* ===== laboratuvar yedeği =====
   standart: yedek.json, görsel yok. tam: ZIP içinde yedek.json ve gorseller/<kimlik>.<uzantı>.
   Yalnız Paragraf kayıtları alınır; takvim, günlük, eşitleme anahtarı, iCal adresi ve PIN gibi bilgiler yedeğe hiç girmez. */
const YB='hayat-paragraf-yedek',YS=1,APK_SINIR=20*1048576;
const kopyaO=o=>JSON.parse(JSON.stringify(o));
async function yedekKur(tur,ids){const S=D(),dp=DP(),ham=[];if(!dp.hazir&&!VK.demo())await dp.yukle();for(const a of dp.A.values())ham.push(await dp.analizOku(a.id)||a);
  const wq=(S.wq||[]).filter(paragrafMi).map(w=>{const x=kopyaO(w);if(x.pl)delete x.pl.gr;return x}),gl=tur==='standart'?[]:[...dp.G.values()].filter(g=>g.durum==='hazir'&&!g.bellek&&(!ids||ids.has(g.id)));
  const o={bicim:YB,surum:YS,tur,uygulama:K.uyg,t:new Date().toISOString(),not:'Bu dosya kişisel öğrenci verisi içerir.',veri:{wq,qs:(S.qs||[]).filter(x=>x&&x.d===DERS&&x.t===KONU),hedef:VK.hedefVar()?VK.hedef():0},metin:[...dp.M.values()].map(({pid,...x})=>x),analiz:ham.map(({pid,...x})=>x),ayar:{gun:GA.gun,kal:GA.kal},
    taslak:[...M().l,...(VK.demo()?[]:kuyruk())].filter(q=>!q.id&&(dolu(q)||gl.some(g=>g.soru===q.yid))).map(q=>({f:q.f,yid:q.yid,tp:q.tp||''})),gorsel:gl.map(({pid,...g})=>({...g,dosya:`gorseller/${g.id}.${UZANTI[g.tur]||'jpg'}`}))};
  return{o,gl}}
async function yedekAl(tur){const ids=tur==='secili'?new Set(DE.sec):null;notYaz('Yedek hazırlanıyor…');
  try{const{o,gl}=await yedekKur(tur==='standart'?'standart':'tam',ids),ad=`hayat-paragraf-${tur==='standart'?'yedek':'gorselli-yedek'}-${K.TK}`,dp=DP();
    const dos=[],eks=[];let yer='';for(const[i,g]of o.gorsel.entries()){const b=await dp.dosya(gl[i].id);if(!b){eks.push(g.id);continue}dos.push({ad:g.dosya,blob:b});g.boyut=b.size}o.gorsel=o.gorsel.filter(g=>!eks.includes(g.id));
    if(APK()){/* telefon uygulaması yalnız metin dosyası kaydedebilir: görseller metne çevrilip aynı dosyaya konur */
      const top=dos.reduce((a,x)=>a+x.blob.size,0);if(top*1.34>APK_SINIR)return notYaz(`Telefon uygulamasında görselli yedek en fazla ${boyutYazi(APK_SINIR)} olabilir, seninki yaklaşık ${boyutYazi(top*1.34)}. Görseller listesinden daha az görsel seçip yedekle ya da Standart yedek al.`);
      o.dosyalar={};for(const x of dos)o.dosyalar[x.ad]=await new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(x.blob)});/* boş yanıt: dosya yazılamadı */yer=APK().saveFile(ad+'.json',JSON.stringify(o));if(!yer)throw new Error('yazılamadı')}
    else if(tur==='standart')blobIndir(ad+'.json',new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));
    else blobIndir(ad+'.zip',await zipYap([{ad:'yedek.json',blob:new Blob([JSON.stringify(o,null,1)])},...dos],(i,n)=>{if(n>5)notYaz(`Yedek hazırlanıyor… ${i} / ${n}`)}));
    notYaz(`${yer?'Yedek kaydedildi':'Yedek indirildi'}: ${o.veri.wq.length} soru, ${o.veri.qs.length} çalışma, ${o.analiz.length} analiz${tur==='standart'?'':', '+dos.length+' görsel'}.${yer?' Yeri: '+yer+'.':''}${eks.length?` ${eks.length} görselin dosyası okunamadığı için eklenmedi.`:''}`)}
  catch(e){notYaz('Yedek hazırlanamadı. Hiçbir kayıt değişmedi.')}}

/* ---- okuma ve denetim: dosyadaki hiçbir değere güvenilmez; her kayıt alan alan yeniden kurulur ---- */
const KIM=/^[a-zA-Z][\w-]{2,48}$/,sayi=(v,lo,hi,y=0)=>Number.isFinite(v)&&v>=lo&&v<=hi?v:y,tamS=(v,lo,hi)=>Math.round(sayi(v,lo,hi)),dizi=v=>Array.isArray(v)?v:[];
function temizSoru(w){if(!w||typeof w!=='object'||!KIM.test(w.id||'')||!paragrafMi(w)||!gunMu(w.t))return null;const p=w.pl&&typeof w.pl==='object'?w.pl:null,v=w.rv&&typeof w.rv==='object'?w.rv:{},y={id:w.id,d:DERS,k:metin(w.k,50),src:metin(w.src,300),type:metin(w.type,40),cz:uzun(w.cz,4000),note:uzun(w.note,4000),st:w.st==='cozuldu'?'cozuldu':'acik',t:w.t,rv:{st:tamS(v.st,0,5),due:gunMu(v.due)?v.due:w.st==='cozuldu'?'':G(1),n:tamS(v.n,0,1e4),ok:tamS(v.ok,0,1e4),fail:tamS(v.fail,0,1e4),last:gunMu(v.last)?v.last:''}};
  if(gunMu(w.sol))y.sol=w.sol;const gc=dizi(v.gc).filter(z=>z&&gunMu(z.d)).slice(-60).map(z=>({id:sayi(z.id,0,9e15),d:z.d,ok:!!z.ok}));if(gc.length)y.rv.gc=gc;
  if(p){const{td,not,...r}=soruDenetle({...pToF({...y,pl:{...p,ar:dizi(p.ar)}}),td:''}).r;y.pl={...plTemiz({...r,fv:p.fv?1:0,gm:p.gm?1:0,esk:p.esk?1:0,et:metin(p.et,40)}),v:1,ct:sayi(p.ct,1,9e15),gt:sayi(p.gt,1,9e15)};const gec=dizi(p.gec).filter(g=>g&&gunMu(g.d)).slice(-10).map(g=>plTemiz({id:sayi(g.id,0,9e15),d:g.d,ba:[...SIK,'-'].includes(g.ba)?g.ba:'',dc:SIK.includes(g.dc)?g.dc:'',b:g.b==='bel'||hataBul(g.b)?g.b:'',i:hataBul(g.i)?g.i:''}));if(gec.length)y.pl.gec=gec}
  return y}
function temizCalisma(x){if(!x||!KIM.test(x.id||'')||x.d!==DERS||x.t!==KONU||!gunMu(x.dk)||x.dk>K.TK||![x.c,x.w,x.b].every(n=>Number.isInteger(n)&&n>=0&&n<=500)||!(x.c+x.w+x.b))return null;const p=x.pl||{};return{id:x.id,dk:x.dk,c:x.c,w:x.w,b:x.b,min:tamS(x.min,0,600),n:uzun(x.n,600),pl:x.pl?plTemiz({v:1,ky:metin(p.ky,60),kt:metin(p.kt,80),ts:metin(p.ts,20),sn:tamS(p.sn,0,36059),zr:tamS(p.zr,0,5),od:tamS(p.od,0,5),tk:teknikAd(p.tk)?p.tk:'',st:turAd(p.st)?p.st:''}):undefined}}
function temizMetin(m){if(!m||!KIM.test(m.soru||''))return null;const s=m.s&&typeof m.s==='object'?m.s:{},r=metinDenetle({mt:m.m,mk:m.k,...Object.fromEntries(SIK.map(k=>['s'+k,s[k]])),mg:m.g,mo:m.o});return r&&{...r,soru:m.soru}}
/* saklama bilgisi yedekteki gibi kalır, bu cihazın varsayılan süresi uygulanmaz. Bilgi eksik ya da tutarsızsa görsel korunur (ony 'bilgi'),
   süresi geçmişse kullanıcı onaylayana kadar silinmez (ony 'gecmis') */
function sureOku(g,t=Date.now()){const s=g.sure,b=g.bitis,ctv=Number.isFinite(g.ct)&&g.ct>0&&g.ct<=t+10*DKMS,ok=ctv&&g.ony!=='bilgi'&&[0,1].includes(g.koru)&&Number.isInteger(s)&&s>=0&&s<=36500&&Number.isFinite(b)&&b>=0&&b<9e15&&(s===0)===(b===0)&&(!b||b>=g.ct);
  return ok?{ct:g.ct,sure:s,bitis:b,ony:b&&(b<=t||g.ony==='gecmis')?'gecmis':''}:{ct:ctv?g.ct:t,sure:0,bitis:0,ony:'bilgi'}}
function temizGorsel(g){if(!g||!KIM.test(g.id||'')||!KIM.test(g.soru||'')||!UZANTI[g.tur]||!/^gorseller\/[\w-]+\.(webp|png|jpg)$/.test(g.dosya||''))return null;return{id:g.id,soru:g.soru,...sureOku(g),tur:g.tur,en:tamS(g.en,0,SINIR.kenar),boy:tamS(g.boy,0,SINIR.kenar),ilkBoyut:tamS(g.ilkBoyut,0,1e9),boyut:tamS(g.boyut,0,1e9),koru:g.koru?1:0,izin:g.izin?1:0,rol:ROL.some(r=>r[0]===g.rol)?g.rol:'soru',sira:tamS(g.sira,0,1e4),durum:'hazir',oz:/^[a-f0-9]{16,80}$/.test(g.oz||'')?g.oz:'',silT:0,dosya:g.dosya}}
class YedekHata extends Error{}
const TASLAK_SINIR=500;
async function yedekOku(f){if(f.size>600*1048576)throw new YedekHata('Dosya çok büyük (en fazla 600 MB).');const bas=new Uint8Array(await f.slice(0,4).arrayBuffer());let o,al=null,zip=null;
  const json=t=>{try{return JSON.parse(t.replace(/^\uFEFF/,''))}catch(e){throw new YedekHata('Yedek dosyası bozuk ya da eksik inmiş; okunamadı.')}};
  if(bas[0]===0x50&&bas[1]===0x4b){try{zip=await zipOku(f);const j=await zip.al('yedek.json',60*1048576);if(!j)throw new YedekHata('Bu ZIP bir Paragraf yedeği değil: içinde yedek.json yok.');o=json(new TextDecoder().decode(j))}catch(e){throw e instanceof YedekHata?e:new YedekHata(e.message)}al=g=>zip.al(g.dosya,SINIR.dosya)}
  else{if(f.size>60*1048576)throw new YedekHata('Dosya çok büyük.');o=json(await f.text());const d=o&&o.dosyalar;al=async g=>d&&typeof d[g.dosya]==='string'?Uint8Array.from(atob(d[g.dosya]),c=>c.charCodeAt(0)):null}
  if(!o||typeof o!=='object')throw new YedekHata('Bu dosya bir yedek değil.');
  /* Hayat’ın kendi yedeği (10.1 ve öncesi dahil): yalnız Paragraf kayıtları okunur */
  if(o.__app==='Hayat Oyunu')o={bicim:YB,surum:1,tur:'hayat',uygulama:metin(o.__v,10),t:o.__t,veri:{wq:o.wq,qs:o.qs}};
  if(o.bicim!==YB)throw new YedekHata('Bu dosya bir Paragraf yedeği değil.');if(!Number.isInteger(o.surum)||o.surum<1)throw new YedekHata('Yedeğin sürümü okunamadı.');if(o.surum>YS)throw new YedekHata('Bu yedek daha yeni bir uygulama sürümüyle alınmış. Önce uygulamayı güncelle.');
  const v=o.veri&&typeof o.veri==='object'?o.veri:{},y={tur:o.tur,uyg:metin(o.uygulama,10),t:metin(o.t,30),bozuk:0,wq:[],qs:[],metin:[],analiz:[],gorsel:[],taslak:[],al};const el=(l,f,a,an)=>{const g=new Set;for(const x of dizi(l)){const z=f(x);if(!z){y.bozuk++;continue}const k=an(z);if(g.has(k))continue;g.add(k);y[a].push(z)}};
  el(dizi(v.wq).filter(w=>o.tur!=='hayat'||paragrafMi(w)),temizSoru,'wq',x=>x.id);el(dizi(v.qs).filter(x=>o.tur!=='hayat'||x&&x.d===DERS&&x.t===KONU),temizCalisma,'qs',x=>x.id);el(o.metin,temizMetin,'metin',x=>x.soru);el(o.analiz,temizAnaliz,'analiz',x=>x.id);el(o.gorsel,temizGorsel,'gorsel',x=>x.id);
  const tl=dizi(o.taslak);if(tl.length>TASLAK_SINIR)throw new YedekHata(`Yedekte ${tl.length} taslak var; bir seferde en fazla ${TASLAK_SINIR} taslak geri yüklenebilir.`);
  el(tl,q=>{if(!q||!TKIM.test(q.yid||'')||!q.f||typeof q.f!=='object')return null;const f={};for(const k in bosDolu)if(typeof q.f[k]==='string')f[k]=q.f[k].slice(0,6000);f.ar=dizi(q.f.ar).filter(x=>SIK.includes(x));return{f,yid:q.yid}},'taslak',x=>x.yid);
  if(v.hedef)y.hedef=tam(v.hedef,1,300);return y}
const bosDolu=Object.fromEntries('ba dc nd st hb ne dg ic gv sn bs ok kk tr zr tk hi ky kt ts no not tl ko td mt mk sA sB sC sD sE mg mo'.split(' ').map(k=>[k,1]));
const ozKayit=w=>{const{gt,gr,mt,oz,...p}=w.pl||{};return JSON.stringify([w.src,w.note,w.cz,w.st,w.rv&&[w.rv.st,w.rv.ok,w.rv.fail,w.rv.due,w.rv.last],Object.keys(p).sort().map(k=>[k,p[k]])])};
/* neyin ekleneceği, neyin zaten olduğu; hiçbir şey yazmaz */
async function yedekPlan(y){const S=D(),dp=DP(),W=new Map((S.wq||[]).map(w=>[w.id,w])),QS=new Map((S.qs||[]).map(x=>[x.id,x])),P={yeni:[],ayni:0,farkli:[],kimlik:new Map,qs:[],qsAyni:0,qsSup:0,metin:[],metinFark:[],analiz:[],gorsel:[],gorselAyni:0,eksik:[],yetim:0,taslak:[],taslakAyni:0,taslakFark:0,taslakDefter:0,taslakBos:0,bozuk:y.bozuk,y};
  for(const w of y.wq){const e=W.get(w.id);if(!e){P.yeni.push(w);continue}const t=temizSoru(e);
    /* aynı kimlik, başka kayıt: ikisi de korunur, yedektekine yeni kimlik verilir */
    if(!paragrafMi(e)||e.pl&&w.pl&&e.pl.ct!==w.pl.ct||e.t!==w.t&&!(e.pl&&w.pl)){const id=kimlikUret('w');P.kimlik.set(w.id,id);P.yeni.push({...w,id});continue}
    if(t&&ozKayit(t)===ozKayit(w))P.ayni++;else P.farkli.push(w)}
  for(const x of y.qs){const e=QS.get(x.id);if(e){const ay=['dk','c','w','b'].every(k=>e[k]===x[k])&&e.d===DERS&&e.t===KONU;if(ay){P.qsAyni++;continue}if(ayniCalisma(S,{...x,...x.pl})){P.qsSup++;continue}P.qs.push({...x,id:kimlikUret('q')});continue}if(ayniCalisma(S,{ky:'',kt:'',ts:'',...x,...x.pl}))P.qsSup++;else P.qs.push(x)}
  const kid=s=>P.kimlik.get(s)||s,var2=new Set([...W.keys(),...P.yeni.map(w=>w.id),...masaTaslaklari()]);
  /* eklenmeyen her taslağın nedeni sayılır ve ekranda yazılır */
  const cihaz=new Map([...kuyruk(),...MASA.g.l].map(q=>[q.yid,q]));
  for(const q of y.taslak){const e=cihaz.get(q.yid);if(e&&!e.id)imza(e.f)===imza(q.f)?P.taslakAyni++:P.taslakFark++;else if(e||var2.has(q.yid))P.taslakDefter++;else{P.taslak.push(q);var2.add(q.yid)}}
  for(const m of y.metin){const s=kid(m.soru),e=dp.M.get(s);if(!var2.has(s)){P.yetim++;continue}if(!e)P.metin.push({...m,soru:s});else if(JSON.stringify(metinOz(e))!==JSON.stringify(metinOz(m)))P.metinFark.push({...m,soru:s})}
  for(const a of y.analiz){const s=kid(a.soru);if(!var2.has(s)){P.yetim++;continue}const e=dp.A.get(a.id);if(!e)P.analiz.push({...a,soru:s});else if(e.soru!==s||e.ct!==a.ct)P.analiz.push({...a,id:kimlikUret('a'),soru:s})}
  for(const g of y.gorsel){const s=kid(g.soru),e=dp.G.get(g.id);if(!var2.has(s)){P.yetim++;continue}if(e&&e.soru===s&&(e.durum==='hazir'||e.durum==='ham')||g.oz&&dp.gorseller(s).some(x=>x.oz===g.oz)){P.gorselAyni++;continue}
    let b=null;try{b=await y.al(g);if(b){const t=gorselDenetle(b);if(t.tur!==g.tur)b=null}}catch(x){b=null}if(!b){P.eksik.push(g);continue}P.gorsel.push({...g,soru:s,id:e&&e.soru!==s?kimlikUret('g'):g.id})}
  /* yazısı olmayan ve görselinin dosyası da yedekte bulunmayan taslaktan geriye bir şey kalmaz */
  P.taslak=P.taslak.filter(q=>{const v=dolu(q)||P.gorsel.some(g=>g.soru===q.yid)||dp.gorseller(q.yid).length;if(!v)P.taslakBos++;return v});
  return P}
let YP=null;
const depYedek=()=>`<p>Yedek dosyasında düşüncelerin, notların ve cevapların açık biçimde durur; kişisel bir dosya gibi sakla. Eşitleme anahtarı, takvim adresi ve PIN yedeğe girmez. İndirdiğin yedekler otomatik temizlemeden etkilenmez.</p>
<div class="pl-dpy"><div><b>Standart yedek</b><p>Sorular, metinler, çalışmalar, analizler, tekrar durumları. Görsel yok, küçük dosya.</p>${dg('yedekal:standart',sim('indir')+'Standart yedek al')}</div><div><b>Görseller dahil tam yedek</b><p>Hepsi ve ${depVeri().v.filter(x=>x.g.durum==='hazir').length} görsel, soru bağlantılarıyla birlikte. ${APK()?'Telefon uygulamasında en fazla 20 MB.':'ZIP dosyası iner.'}</p>${dg('yedekal:tam',sim('indir')+'Tam yedek al','ana')}</div></div><p class="pl-mut" data-gmn role="status"></p>
<h4>Yedekten geri yükle</h4><p class="pl-mut">Önce neyin ekleneceği gösterilir. Sen onaylamadan hiçbir kayıt değişmez, mevcut kayıtların üzerine yazılmaz. Hayat’ın kendi yedeğindeki Paragraf kayıtları da okunur.${APK()?' Telefon uygulamasının dosya seçicisi yalnız görsel gösterebiliyor; geri yüklemeyi tarayıcı sürümünden yap.':''}</p>
${VK.demo()?'<p class="pl-mut">Önizlemede geri yükleme kapalı.</p>':`<label class="pl-b">${sim('yukle')}Yedek dosyası seç<input type="file" accept=".zip,.json,application/zip,application/json" data-dg="yedekdosya"></label>`}`;
function planCiz(){const P=YP,tm=Math.min(P.taslak.length,bosYer()),tb=P.taslak.length-tm,gc=P.gorsel.filter(g=>g.ony==='gecmis').length,bl=P.gorsel.filter(g=>g.ony==='bilgi').length,s=(n,t,c='ok')=>n?`<li class="${c}">${sim(c==='ok'?'artik':c==='eks'?'carpi':'eksi')}<span>${t}</span><em>${n}</em></li>`:'',ek=P.yeni.length+P.qs.length+P.metin.length+P.analiz.length+P.gorsel.length+P.taslak.length,fr=P.farkli.length+P.metinFark.length;
  ac(`<h3>Yedekte bulunanlar</h3><p class="pl-mut">${esc([P.y.tur==='hayat'?'Hayat yedeği':P.y.tur==='tam'?'Görselli tam yedek':'Standart yedek',P.y.uyg&&'sürüm '+P.y.uyg,gunMu(P.y.t.slice(0,10))?gu(P.y.t.slice(0,10)):''].filter(Boolean).join(' · '))}</p><ul class="pl-go">${s(P.yeni.length,'Eklenecek soru')}${s(P.qs.length,'Eklenecek çalışma')}${s(P.metin.length,'Eklenecek soru metni')}${s(P.analiz.length,'Eklenecek analiz')}${s(P.gorsel.length,'Eklenecek görsel')}${s(tm,'Masaya dönecek taslak')}${s(tb,'Masaya sığmayan, sırada bekleyecek taslak')}${s(gc,'Süresi geçmiş görsel; sen onaylamadan silinmeyecek','atla')}${s(bl,'Saklama süresi yazmayan görsel; korunacak','atla')}${s(P.taslakFark,'Masadaki hali farklı taslak; masadaki kalacak','atla')}${s(P.taslakDefter,'Zaten deftere kaydedilmiş taslak','atla')}${s(P.taslakBos,'Görselinin dosyası eksik, içi boş taslak','eks')}${s(P.ayni+P.qsAyni+P.gorselAyni+P.taslakAyni,'Zaten var, atlanacak','atla')}${s(P.qsSup,'Aynı sayılı çalışma var, ikinci kez eklenmeyecek','atla')}${s(P.kimlik.size,'Kimliği çakışan soru; ikisi de kalacak','atla')}${s(P.eksik.length,'Dosyası eksik ya da bozuk görsel, eklenemeyecek','eks')}${s(P.bozuk,'Okunamayan bozuk kayıt, atlanacak','eks')}${s(P.yetim,'Sorusu yedekte olmayan metin, analiz ya da görsel','eks')}</ul>
${tb?`<p class="pl-uy">${sim('saat')}<span>Masada en fazla 20 soru durur, şu an ${bosYer()} boş yer var. ${tm?`${tm} taslak masaya, kalan`:'Gelen'} ${tb} taslak görselleriyle birlikte sıraya alınacak. Masada yer açınca “Masaya al” ile getirirsin.</span></p>`:''}
${fr?`<label class="pl-tik"><input type="checkbox" id="plustune"><span>${fr} kayıt cihazdakinden farklı. İşaretlersen yedekteki hali yazılır; işaretlemezsen cihazdaki hali kalır (önerilen).</span></label>`:''}
<p class="pl-mut">${ek||fr?'Başlamadan önce şimdiki kayıtlarının otomatik kopyası alınır. Yarıda kesilirse sonraki açılışta kendiliğinden toparlanır, eski kayıtların kaybolmaz. Görseller yedekteki saklama süresiyle gelir.':'Eklenecek yeni bir şey yok.'}</p><p class="pl-ht" data-yh hidden></p><div class="pl-dz son">${dg('depo:yedek','Vazgeç')}${ek||fr?dg('geriyukle',sim('yukle')+(ek?'Eksikleri ekle':'Uygula'),'ana'):''}</div>`)}
/* ===== kapanmaya dayanıklı geri yükleme =====
   İki depo var ve tek işlemde yazılamazlar: IndexedDB (görsel, metin, analiz) ve localStorage (soru, çalışma, taslak).
   1. hazirlik: değişecek her kaydın eski hali ve yapılacak işin tamamı GUNLUK kaydına yazılır. Hiçbir şey değişmeden önce diske iner.
   2. IndexedDB yazılır: görseller tek tek, metin ve analizler son işlemde; aynı işlem günlüğü 'uygula' aşamasına geçirir.
   3. localStorage yazılır, en son GERI anahtarına günlüğün kimliği konur.
   Açılışta: 'hazirlik' görülürse eski haller geri yazılır ve günlük aynı işlemde silinir. 'uygula' görülürse 3. adım günlükten tamamlanır.
   Günlük, başarıdan sonra da durur: tarayıcı localStorage'ı diske gecikmeli indirir, uygulama o arada öldürülürse iş günlükten yeniden yapılır.
   Sonraki açılışta GERI anahtarı günlükle eşleşirse yazılanların diske indiği anlaşılır ve günlük silinir. */
const GUNLUK='geriYukleme@'+PID,ESKI_GUNLUK='geriYukleme',GERI='hayat-oyun-pl-geri',MESGUL='mesgul';
const izsiz=w=>{if(!w)return'';const{pl,...x}=w,{gr,...p}=pl||{};return JSON.stringify([x,p])};
const geriIz=()=>{try{return localStorage.getItem(GERI)||''}catch(e){return''}};
const yarimMi=j=>!!j&&!(j.faz==='uygula'&&geriIz()===j.kimlik);
const yarimVar=async()=>yarimMi(await GERCEK.ayar(GUNLUK))||!!await GERCEK.ayar(ESKI_GUNLUK);
/* aynı anda tek geri yükleme ya da kurtarma. Kilit, sekme kapanınca tarayıcı tarafından hemen bırakılır; f(false): tarayıcıda kilit yok */
async function geriKilit(f){let girdi=false;if(navigator.locks&&navigator.locks.request)try{return await navigator.locks.request('hayat-paragraf-geri@'+PID,{ifAvailable:true},l=>{girdi=true;return l?f(true):MESGUL})}catch(e){if(girdi)throw e}return f(false)}
/* her yazma, günlüğün hâlâ bu sekmenin olduğunu aynı işlemde denetler */
const gunlukle=f=>GERCEK.toplu(async t=>{const s=t.objectStore('ayar'),j=await istek(s.get(GUNLUK));if(!j||j.kim!==SEKME)throw new YedekHata('İşlem başka bir sekmede sonlandırıldı.');return f(t,j,s)});
/* eski halleri geri yazar; eklenenleri siler; günlük aynı işlemde gider. Biri olmazsa hiçbiri olmaz ve günlük durur */
async function geriAl(kimlik){await GERCEK.toplu(async t=>{const s=t.objectStore('ayar'),j=await istek(s.get(GUNLUK));if(!j||j.kimlik!==kimlik)return;
    for(const k of['gorsel','metin','analiz'])for(const[id,e]of j.eski[k])e?t.objectStore(k).put(e):t.objectStore(k).delete(id);
    for(const[id]of j.eski.gorsel){t.objectStore('dosya').delete(id);urlBirak(id)}s.delete(GUNLUK)});
  await bellekKoru(GERCEK)}
/* localStorage adımı; tek solukta çalışır. Tekrarlanabilir: var olan kimlik yeniden eklenmez. Yazılamazsa S ve masa eski haline döner */
function kayitUygula(j,kurtarma){const S=K.S(),S0=JSON.stringify(S),ts0=localStorage.getItem(TS),tb0=localStorage.getItem(TB),m=MASA.g,l0=m.l.slice(),i0=m.i;let y={ok:true,masa:0,sira:0},ok=true;
  const W=new Map((S.wq||[]).map(w=>[w.id,w]));if(!kurtarma)for(const[e]of j.wqF)if(izsiz(W.get(e.id))!==izsiz(e))throw new YedekHata('Kayıtlar bu sırada değişti. Dosyayı yeniden seç.');
  const q=new Set((S.qs||[]).map(x=>x.id)),wy=j.wq.filter(w=>!W.has(w.id)),qy=j.qs.filter(x=>!q.has(x.id)),wf=j.wqF.filter(([e])=>izsiz(W.get(e.id))===izsiz(e)),hd=j.hedef&&!((S.pl||{}).ay||{}).hd;
  if(wy.length||qy.length||wf.length||hd)ok=K.degistir(()=>{S.wq=S.wq||[];for(const w of wy)S.wq.push(kopyaO(w));for(const x of qy){K.calismaEkle(DERS,KONU,x.c,x.w,x.b,x.min,x.n,x.dk,x.pl);S.qs[S.qs.length-1].id=x.id}
    for(const[e,w]of wf){const i=S.wq.findIndex(x=>x.id===e.id),g=(S.wq[i].pl||{}).gr;S.wq[i]=kopyaO(w);if(g&&S.wq[i].pl)S.wq[i].pl.gr=g}if(hd){const p=S.pl=S.pl||{};p.ay={...p.ay,hd:j.hedef}}});
  if(ok&&j.taslak.length){const t=new Set(S.wq.map(w=>w.id));y=taslakYerles(j.taslak.filter(x=>!t.has(x.yid)))}
  if(ok&&y.ok)try{localStorage.setItem(GERI,j.kimlik);if(geriIz()===j.kimlik)return y}catch(e){}
  const koy=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};m.l=l0;m.i=i0;koy(TB,tb0);koy(TS,ts0);const o=JSON.parse(S0);K.degistir(()=>{for(const k of Object.keys(S))delete S[k];Object.assign(S,o)});
  throw new YedekHata('Kayıtlar cihaza yazılamadı; yer dolu olabilir.')}
/* tamamlanamayan kurtarmada, önceki oturumdan kalmış olabilecek kayıtlar çıkarılır: yalnız yedekten gelen haliyle aynı duranlar */
function kayitGeri(j){const S=K.S(),y=new Map(j.wq.map(w=>[w.id,izsiz(w)])),f=new Map(j.wqF.map(([e,w])=>[w.id,[e,izsiz(w)]])),q=new Set(j.qs.map(x=>x.id)),t=new Map(j.taslak.map(x=>[x.yid,imza(x.f)])),kal=x=>!!x.id||t.get(x.yid)!==imza(x.f);
  const ok=K.degistir(()=>{S.wq=(S.wq||[]).filter(w=>y.get(w.id)!==izsiz(w)).map(w=>{const e=f.get(w.id);return e&&e[1]===izsiz(w)?kopyaO(e[0]):w});(S.qs||[]).filter(x=>q.has(x.id)).forEach(x=>K.calismaSil(x.id))});
  const m=MASA.g;m.l=m.l.filter(kal);if(!m.l.length)m.l=[yeniQ()];m.i=Math.min(m.i,m.l.length-1);taslak();kuyrukYaz(kuyruk().filter(kal));return ok}
/* açılışta: yarım iş varsa toparlar. true: toparlanamadı ya da başka sekmede sürüyor; günlük durur, sonra yeniden denenir */
async function yarimYukleme(){if(VK.demo())return true;const r=await geriKilit(async kilitli=>{const j=await GERCEK.ayar(GUNLUK);if(!j)return eskiGunluk();
    if(!yarimMi(j)){await GERCEK.ayar(GUNLUK,()=>null);return eskiGunluk()}
    if(!kilitli&&j.kim!==SEKME&&Date.now()-j.t<6e4)return MESGUL;
    if(j.faz==='uygula')try{kayitUygula(j,true);await bellekKoru(GERCEK);masaDuyur();K.toast('Yarım kalan geri yükleme tamamlandı');return eskiGunluk()}catch(e){/* yer yoksa eski hale dönülür */if(!kayitGeri(j))return MESGUL}
    await geriAl(j.kimlik);K.toast('Yarım kalan geri yükleme geri alındı, eski kayıtların duruyor');return eskiGunluk()});return r===MESGUL}
/* 11.0 sürümünün günlüğünde yalnız eklenen kimlikler vardır; bu profilin kayıtlarıyla sınırlı geri alınır */
async function eskiGunluk(){const j=await GERCEK.ayar(ESKI_GUNLUK);if(!j)return;if(j.kim!==SEKME&&Date.now()-j.t<6e4)return MESGUL;const S=K.S(),w=new Set((S.wq||[]).map(x=>x.id)),q=new Set((S.qs||[]).map(x=>x.id)),n=dizi(j.wq).length+dizi(j.qs).length,dp=GERCEK;
  if(n&&dizi(j.wq).every(x=>w.has(x))&&dizi(j.qs).every(x=>q.has(x)))return void await dp.ayar(ESKI_GUNLUK,()=>null);
  const l={gorsel:dizi(j.gorsel).filter(x=>dp.G.has(x)),metin:dizi(j.metin).filter(x=>dp.M.has(x)),analiz:dizi(j.analiz).filter(x=>dp.A.has(x))};
  await dp.toplu(t=>{for(const k in l)for(const id of l[k]){t.objectStore(k).delete(id);if(k==='gorsel')t.objectStore('dosya').delete(id)}t.objectStore('ayar').delete(ESKI_GUNLUK)});await bellekKoru(dp);K.toast('Yarım kalan geri yükleme geri alındı')}
/* öteki açık sekmeler masaya yeni gelen taslakları kendi belleğine katar; yoksa eski masayı yazıp bunları silebilirler */
const masaDuyur=()=>{if(kanal)try{kanal.postMessage({masa:1,pid:PID})}catch(e){}};
function masaKat(){let t=null;try{t=JSON.parse(localStorage.getItem(TS)||'null')}catch(e){}const l=dizi(t&&t.l).filter(x=>x&&!x.id).map(taslakOku).filter(q=>q&&dolu(q)||q&&GERCEK.hazir&&GERCEK.gorseller(q.yid).length);if(l.length)taslakYerles(l.filter(q=>!(K.S().wq||[]).some(w=>w.id===q.yid)));if(!VK.demo()&&!pen.open)depoTazele()}
/* yer denetimi: iş başlamadan. Tarayıcı tahmin vermiyorsa yazma sırasındaki hata günlükle geri alınır */
async function yerDenetle(j,P){const n=P.gorsel.reduce((a,g)=>a+(g.boyut||0),0)+JSON.stringify(j).length*3+1048576;let e=null;try{e=navigator.storage&&navigator.storage.estimate&&await navigator.storage.estimate()}catch(x){}
  if(e&&e.quota&&e.quota-(e.usage||0)<n)throw new YedekHata(`Cihazda yeterli yer yok: yaklaşık ${boyutYazi(n)} gerekiyor. İşlem başlatılmadı.`);
  const d='hayat-oyun-pl-deneme',b=JSON.stringify([j.wq,j.qs,j.wqF.map(x=>x[1]),j.taslak]).length+4000;let ok=false;try{localStorage.setItem(d,'x'.repeat(b));ok=true}catch(x){}try{localStorage.removeItem(d)}catch(x){}if(!ok)throw new YedekHata('Uygulamanın kayıt alanında yeterli yer yok. İşlem başlatılmadı.')}
const geriYukle=async(P,ustune)=>{const r=await geriKilit(()=>geriYukleK(P,ustune));if(r===MESGUL)throw new YedekHata('Başka bir sekmede geri yükleme sürüyor. İşlem başlatılmadı.');return r};
async function geriYukleK(P,ustune){const dp=GERCEK,S=K.S(),W=new Map((S.wq||[]).map(w=>[w.id,w])),mt=ustune?[...P.metin,...P.metinFark]:P.metin;let basladi=false;
  const j={id:GUNLUK,v:2,kimlik:kimlikUret('y'),kim:SEKME,t:Date.now(),faz:'hazirlik',wq:P.yeni,qs:P.qs,wqF:ustune?P.farkli.map(w=>[kopyaO(W.get(w.id)),w]):[],taslak:P.taslak,hedef:P.y.hedef||0,eski:null};
  if(yarimMi(await dp.ayar(GUNLUK)))throw new YedekHata('Önceki geri yükleme henüz toparlanamadı. İşlem başlatılmadı.');
  if(!K.kopyaAl('Paragraf yedeği geri yüklenmeden önce'))throw new YedekHata('Önce güvenlik kopyası alınamadı; yer yok. İşlem başlatılmadı.');
  await yerDenetle(j,P);
  try{/* 1. eski haller diskten okunur ve günlükle aynı işlemde yazılır */
    await dp.toplu(async t=>{const al=async(k,l)=>{const r=[];for(const id of l)r.push([id,await istek(t.objectStore(k).get(id))||null]);return r};
      const eski={gorsel:await al('gorsel',P.gorsel.map(g=>g.id)),metin:await al('metin',mt.map(m=>m.soru)),analiz:await al('analiz',P.analiz.map(a=>a.id))},yeniM=new Set(P.metin.map(m=>m.soru));
      if(eski.gorsel.some(([,e])=>e&&(e.pid!==PID||e.durum==='hazir'||e.durum==='ham'))||eski.metin.some(([id,e])=>e&&(e.pid!==PID||yeniM.has(id)))||eski.analiz.some(([,e])=>e))throw new YedekHata('Kayıtlar bu sırada değişti. Dosyayı yeniden seç.');
      j.eski=eski;t.objectStore('ayar').put(j)});basladi=true;
    /* 2. */
    for(const g of P.gorsel){const{dosya,...m}=g,b=await P.y.al(g);if(!b)throw new YedekHata('Yedekteki bir görsel okunamadı.');const blob=new Blob([b],{type:g.tur});await gunlukle(t=>{t.objectStore('gorsel').put({...m,pid:PID,v:1,gt:Date.now()});t.objectStore('dosya').put({id:g.id,blob})})}
    await gunlukle((t,x,s)=>{const n=Date.now(),e=new Map(x.eski.metin);for(const m of mt)t.objectStore('metin').put({...m,pid:PID,ct:(e.get(m.soru)||{}).ct||n,gt:n,v:1});for(const a of P.analiz)t.objectStore('analiz').put({...a,pid:PID,v:1});s.put({...x,faz:'uygula',t:n})});
    await bellekKoru(dp);
    /* 3. */
    const y=kayitUygula(j);masaDuyur();try{izYaz();esitAlanlari()}catch(e){}return y}
  catch(e){if(basladi)try{await geriAl(j.kimlik)}catch(x){e.yarim=true}e.baslamadi=!basladi;throw e}}
Object.assign(EY,{yedekal:yedekAl,async geriyukle(a,b){const u=pen.querySelector('#plustune'),P=YP;if(!P||b.disabled||penKilit)return;b.disabled=true;b.textContent='Geri yükleniyor…';penKilit=true;let y,h;
  try{y=await geriYukle(P,!!(u&&u.checked))}catch(e){h=e}finally{penKilit=false}
  if(h){const n=pen.querySelector('[data-yh]');b.disabled=false;b.textContent='Yeniden dene';if(n){n.hidden=false;n.textContent=`Geri yükleme tamamlanamadı: ${h instanceof YedekHata?h.message:hataYaz(h)} ${h.baslamadi?'Hiçbir kayıt değişmedi.':h.yarim?'Geri alma da tamamlanamadı; eski kayıtların kurtarma günlüğünde duruyor ve uygulama bunu kendiliğinden yeniden deneyecek.':'Eklenenler geri alındı, eski kayıtların duruyor.'}`}if(h.yarim){hazirlik=null;setTimeout(hazirla,15e3)}ciz(1);return}
  YP=null;const gc=P.gorsel.filter(g=>g.ony==='gecmis').length;depMesaj=`Geri yükleme bitti: ${P.yeni.length} soru, ${P.qs.length} çalışma, ${P.analiz.length} analiz, ${P.gorsel.length} görsel eklendi.${y.masa?` ${y.masa} taslak masaya döndü.`:''}${y.sira?` ${y.sira} taslak masada yer olmadığı için sırada bekliyor.`:''}${P.eksik.length?` ${P.eksik.length} görselin dosyası yedekte eksik ya da bozuktu.`:''}${gc?` ${gc} görselin süresi geçmişti; sen onaylamadan silinmeyecek.`:''}`;DE.s='yedek';ciz(1);depCiz()}});
addEventListener('beforeunload',e=>{if(penKilit){e.preventDefault();e.returnValue=''}});
DEG.yedekdosya=async t=>{const f=t.files[0];t.value='';if(!f)return;notYaz('Yedek inceleniyor…');try{const y=await yedekOku(f);if(!GERCEK.hazir)await GERCEK.yukle();if(await yarimYukleme())throw new YedekHata('Yarım kalan bir geri yükleme var ve henüz toparlanamadı. Biraz sonra yeniden dene.');await bellekKoru(GERCEK);YP=await yedekPlan(y);planCiz()}catch(e){uyari('Yedek okunamadı',(e instanceof YedekHata||e instanceof GorselHata?e.message:'Dosya okunamadı ya da görsel deposu açılamadı.')+' Hiçbir kayıt değişmedi.',dg('depo:yedek','Geri dön'))}};
