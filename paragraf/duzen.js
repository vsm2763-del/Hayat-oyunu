/* ===== görsel düzenleyici: kırpma, döndürme, yakınlaştırma, tam ekran inceleme =====
   Kırpma alanı döndürülmüş görselin tam çözünürlükteki pikselleriyle tutulur; ekrandaki çerçeve yalnız onun izdüşümüdür.
   Bu yüzden görünen alan ile kaydedilen alan aynıdır. Kaynak, aynı oturumda seçilen özgün dosyadır; onay verilince yalnız sonuç kalır. */
const duz=document.createElement('dialog');duz.className='pl pl-duz';duz.setAttribute('aria-label','Görsel düzenleyici');document.body.append(duz);
let E=null;const AYARL=new Map;
const TUTAC=['kb','k','kd','d','gd','g','gb','b'],TUTAD=['Sol üst köşe','Üst kenar','Sağ üst köşe','Sağ kenar','Sağ alt köşe','Alt kenar','Sol alt köşe','Sol kenar'];
const dzBoy=()=>E.a.r%180?[E.coz.h,E.coz.w]:[E.coz.w,E.coz.h];
async function duzenAc(id,{yeni=false,incele=false}={}){const dp=DP(),g=dp.G.get(id);if(!g||E)return;kapa();
  E={dp,id,yeni,incele,yukleniyor:true};
  duz.innerHTML='<p class="pl-dzb" role="status">Görsel açılıyor…</p>';duz.showModal();
  try{const oz=!incele&&HAMLAR.get(id),blob=oz||g.bellek||await dp.dosya(id);if(!blob)throw new GorselHata('Görsel bu cihazın deposunda bulunamadı.');
    const b=new Uint8Array(await blob.arrayBuffer()),t=gorselDenetle(b,oz&&oz.name),coz=await gorselCoz(blob,t.tur,oz&&oz.name),on=oz&&AYARL.get(id);
    E={dp,id,yeni,incele,coz,ham:{...t,b},ilk:g.ilkBoyut,a:on?{...on.a}:tamAlan(coz.w,coz.h),ge:[],mod:incele?'gez':'kirp',z:1,ox:0,oy:0,kal:on?on.kal:GA.kal,y:null}}
  catch(e){const yeniG=E&&E.yeni;E=null;duz.close();if(yeniG&&dp.G.get(id)&&dp.G.get(id).durum==='ham')await dp.gorselSil([id]).catch(()=>{});ciz(1);return ac(`<h3>Görsel açılamadı</h3><p>${esc(e instanceof GorselHata?e.message:'Beklenmeyen bir sorun oldu. Yeniden dene.')}</p><div class="pl-dz son">${dg('kapat','Tamam','ana')}</div>`)}
  const ik=(k,s,a)=>dg('dz:'+k,sim(s),'ikon',` aria-label="${a}" title="${a}"`);
  duz.innerHTML=`<header class="pl-dzu">${incele?`<b>Tam ekran inceleme</b>${dg('dz:duzenle',sim('kirpma')+'Kırp')}${dg('dz:vazgec',sim('carpi')+'Kapat','ana')}`:`<b>Kırp ve düzenle</b>${dg('dz:vazgec',yeni?'Kırpmadan kullan':'Vazgeç')}${dg('dz:uygula',sim('ok')+'Uygula','ana')}`}</header>
<div class="pl-dzs" tabindex="0" role="application" aria-label="Görsel alanı. Ok tuşları çerçeveyi taşır, Shift ile boyutlandırır, artı ve eksi yakınlaştırır."><canvas></canvas>${incele?'':`<div class="pl-kr">${TUTAC.map((k,i)=>`<i data-k="${k}" title="${TUTAD[i]}"></i>`).join('')}</div>`}</div>
<footer class="pl-dza">${incele?'':`<div class="pl-md" role="group" aria-label="Parmak ya da kalem ne yapsın?">${[['kirp','Kırp'],['gez','Gezin']].map(([k,t])=>`<label><input type="radio" name="dzm" value="${k}"${k==='kirp'?' checked':''}><span>${t}</span></label>`).join('')}</div>`}
<div class="pl-dz">${incele?'':ik('sola','dol','Sola döndür')+ik('saga','don','Sağa döndür')}${ik('uzak','eksi','Uzaklaştır')}${ik('yakin','artik','Yakınlaştır')}${ik('sig','sigdir','Ekrana sığdır')}${incele?ik('en','genis','Genişliğe sığdır'):ik('geri','geri','Son değişikliği geri al')+dg('dz:sifir','Sıfırla','hafif')+`<label class="pl-kls">Kalite<select data-dz="kal">${Object.entries(KALITE).map(([k,v])=>`<option value="${k}"${E.kal===k?' selected':''}>${v.ad}</option>`).join('')}</select></label>`}</div>${incele?'':'<p class="pl-dzi" role="status" aria-live="polite">Boyut hesaplanıyor…</p>'}</footer>`;
  dzBagla();dzCiz();if(!incele)dzOlc();duz.querySelector('.pl-dzs').focus({preventScroll:true})}
/* görünüm: s ölçek, X Y görselin sol üst köşesi (ekran pikseli) */
function dzGor(){const k=duz.querySelector('.pl-dzs'),W=k.clientWidth,H=k.clientHeight,[w,h]=dzBoy(),p=E.incele?8:30,t=Math.min((W-2*p)/w,(H-2*p)/h);E.z=Math.min(Math.max(8,3/t),Math.max(1,E.z));const s=t*E.z,mx=Math.max(0,(w*s-W)/2+p),my=Math.max(0,(h*s-H)/2+p);E.ox=Math.min(mx,Math.max(-mx,E.ox));E.oy=Math.min(my,Math.max(-my,E.oy));return{s,X:(W-w*s)/2+E.ox,Y:(H-h*s)/2+E.oy,W,H,t}}
let dzK=0;
function dzCiz(){cancelAnimationFrame(dzK);dzK=requestAnimationFrame(()=>{if(!E||!E.coz)return;const v=dzGor(),c=duz.querySelector('canvas'),o=Math.min(3,devicePixelRatio||1);if(c.width!==Math.round(v.W*o)||c.height!==Math.round(v.H*o)){c.width=Math.round(v.W*o);c.height=Math.round(v.H*o)}
  const g=c.getContext('2d'),{coz:{k,w,h},a}=E;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.setTransform(v.s*o,0,0,v.s*o,v.X*o,v.Y*o);
  if(a.r===90)g.transform(0,1,-1,0,h,0);else if(a.r===180)g.transform(-1,0,0,-1,w,h);else if(a.r===270)g.transform(0,-1,1,0,0,w);g.drawImage(k,0,0);
  const e=duz.querySelector('.pl-kr');if(e)e.style.cssText=`left:${v.X+a.x*v.s}px;top:${v.Y+a.y*v.s}px;width:${a.w*v.s}px;height:${a.h*v.s}px`})}
/* kaydedilecek boyut gerçekten sıkıştırılarak ölçülür, tahmin edilmez; Uygula aynı sonucu kullanır */
const dzAnah=()=>JSON.stringify([E.a,E.kal]);
function dzOlc(){clearTimeout(dzOlc.t);const n=duz.querySelector('.pl-dzi');if(n)n.textContent='Boyut hesaplanıyor…';dzOlc.t=setTimeout(()=>{if(E&&E.coz)dzIsle().catch(()=>{})},350)}
async function dzIsle(){const e=E,k=dzAnah();if(e.y&&e.y.k===k)return e.y;if(e.is){await e.is.catch(()=>{});if(E!==e)return null;return dzIsle()}
  e.is=gorselIsle(e.coz,e.a,e.kal,e.ham);let y;try{y=await e.is}finally{e.is=null}y.k=k;e.y=y;if(E===e&&dzAnah()===k){const n=duz.querySelector('.pl-dzi');if(n)n.textContent=`Özgün ${boyutYazi(e.ilk)}, ${e.coz.w} × ${e.coz.h}. Kaydedilecek ${boyutYazi(y.blob.size)}, ${y.en} × ${y.boy}${y.blob.size<e.ilk?`. %${Math.round((1-y.blob.size/e.ilk)*100)} daha küçük`:''}.`}return y}
function dzIt(){E.ge.push({...E.a});if(E.ge.length>40)E.ge.shift()}
function dzDon(yon){const{a}=E,[W,H]=dzBoy();dzIt();E.a=yon>0?{r:(a.r+90)%360,x:H-a.y-a.h,y:a.x,w:a.h,h:a.w}:{r:(a.r+270)%360,x:a.y,y:W-a.x-a.w,w:a.h,h:a.w};E.z=1;E.ox=E.oy=0;dzCiz();dzOlc()}
function dzBoyla(b,k,dx,dy){const[W,H]=dzBoy(),en=Math.min(16,W,H);let x1=b.x,y1=b.y,x2=b.x+b.w,y2=b.y+b.h;if(/b$/.test(k))x1=Math.min(x2-en,Math.max(0,x1+dx));if(/d$/.test(k))x2=Math.max(x1+en,Math.min(W,x2+dx));if(/^k/.test(k))y1=Math.min(y2-en,Math.max(0,y1+dy));if(/^g/.test(k))y2=Math.max(y1+en,Math.min(H,y2+dy));return alanDuzelt({r:b.r,x:x1,y:y1,w:x2-x1,h:y2-y1},E.coz.w,E.coz.h)}
function dzTasi(b,dx,dy){const[W,H]=dzBoy();return{...b,x:Math.round(Math.max(0,Math.min(W-b.w,b.x+dx))),y:Math.round(Math.max(0,Math.min(H-b.h,b.y+dy)))}}
function dzYakin(k,cx,cy){const v=dzGor(),x=(cx-v.X)/v.s,y=(cy-v.Y)/v.s,[w,h]=dzBoy();E.z*=k;E.z=Math.min(Math.max(8,3/v.t),Math.max(1,E.z));const s=v.t*E.z;E.ox=cx-x*s-(v.W-w*s)/2;E.oy=cy-y*s-(v.H-h*s)/2;dzCiz()}
function dzBagla(){const k=duz.querySelector('.pl-dzs'),P=new Map;let is=null,u=0;const yer=e=>{const r=k.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  k.addEventListener('pointerdown',e=>{if(e.button>0||P.size>1)return;e.preventDefault();k.focus({preventScroll:true});try{k.setPointerCapture(e.pointerId)}catch(x){}const p=yer(e);P.set(e.pointerId,p);
    if(P.size===2){/* ikinci parmak: kırpma bırakılır, başladığı hale döner, yakınlaştırma başlar */if(is&&is.b){E.a=is.b;E.ge.pop();dzCiz()}is=null;u=0;return}
    const v=dzGor(),x=(p[0]-v.X)/v.s,y=(p[1]-v.Y)/v.s,a=E.a,[W,H]=dzBoy(),t=e.target.dataset&&e.target.dataset.k,ic=x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h,tam=a.w===W&&a.h===H;
    if(E.mod==='kirp'&&(t||ic)){dzIt();is={t:t||(tam?'yeni':'tasi'),b:{...a},p,x,y}}else is={t:'gez',p,ox:E.ox,oy:E.oy}});
  k.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=yer(e);P.set(e.pointerId,p);if(P.size===2){const[a,b]=[...P.values()],m=Math.hypot(a[0]-b[0],a[1]-b[1]),o=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(u){E.ox+=o[0]-u[1];E.oy+=o[1]-u[2];dzYakin(m/u[0],o[0],o[1])}u=[m,...o];return}
    if(!is)return;const v=dzGor(),dx=(p[0]-is.p[0])/v.s,dy=(p[1]-is.p[1])/v.s;
    if(is.t==='gez'){E.ox=is.ox+p[0]-is.p[0];E.oy=is.oy+p[1]-is.p[1]}
    else if(is.t==='tasi')E.a=dzTasi(is.b,dx,dy);
    else if(is.t==='yeni'){if(Math.hypot(p[0]-is.p[0],p[1]-is.p[1])<12)return;const[W,H]=dzBoy(),s=(n,m)=>Math.max(0,Math.min(m,n)),x2=s(is.x+dx,W),y2=s(is.y+dy,H),x1=s(is.x,W),y1=s(is.y,H);E.a=alanDuzelt({r:is.b.r,x:Math.min(x1,x2),y:Math.min(y1,y2),w:Math.max(1,Math.abs(x2-x1)),h:Math.max(1,Math.abs(y2-y1))},E.coz.w,E.coz.h)}
    else E.a=dzBoyla(is.b,is.t,dx,dy);dzCiz()});
  const bit=e=>{if(!P.delete(e.pointerId))return;u=0;if(is&&is.b){const a=E.a,b=is.b;if(is.t==='yeni'&&(a.w<24||a.h<24))E.a=b;if(JSON.stringify(E.a)===JSON.stringify(b))E.ge.pop();else dzOlc();dzCiz()}is=null};
  for(const t of['pointerup','pointercancel'])k.addEventListener(t,bit);
  k.addEventListener('wheel',e=>{e.preventDefault();dzYakin(Math.exp(-e.deltaY/(e.ctrlKey?120:400)),...yer(e))},{passive:false});
  k.addEventListener('dblclick',e=>{if(E.mod==='gez')dzYakin(E.z>1.5?1/E.z:2.5,...yer(e))});
  k.addEventListener('keydown',e=>{const y={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],z={'+':1.4,'=':1.4,'-':1/1.4}[e.key],v=dzGor();if(z){e.preventDefault();return dzYakin(z,v.W/2,v.H/2)}if(!y)return;e.preventDefault();
    if(E.mod==='gez'){E.ox-=y[0]*60;E.oy-=y[1]*60;return dzCiz()}const n=Math.max(1,Math.round(10/v.s));dzIt();E.a=e.shiftKey?dzBoyla(E.a,'gd',y[0]*n,y[1]*n):dzTasi(E.a,y[0]*n,y[1]*n);dzCiz();dzOlc()})}
new ResizeObserver(()=>{if(E&&E.coz)dzCiz()}).observe(duz);
const dzKapat=()=>{const e=E;E=null;clearTimeout(dzOlc.t);if(e&&e.coz)(e.is||Promise.resolve()).catch(()=>{}).finally(()=>e.coz.birak());if(duz.open)duz.close();duz.innerHTML=''};
async function dzEy(k,b){if(!E||!E.coz||E.kilit)return;const v=dzGor();
  if(k==='sola')return dzDon(-1);if(k==='saga')return dzDon(1);if(k==='yakin')return dzYakin(1.4,v.W/2,v.H/2);if(k==='uzak')return dzYakin(1/1.4,v.W/2,v.H/2);
  if(k==='sig'){E.z=1;E.ox=E.oy=0;return dzCiz()}if(k==='en'){const[w]=dzBoy();E.z=Math.max(1,(v.W-16)/w/v.t);E.ox=0;E.oy=1e6;return dzCiz()}
  if(k==='geri'){if(E.ge.length){E.a=E.ge.pop();dzCiz();dzOlc()}return}
  if(k==='sifir'){dzIt();E.a=tamAlan(E.coz.w,E.coz.h);E.z=1;E.ox=E.oy=0;dzCiz();return dzOlc()}
  const e=E,g=e.dp.G.get(e.id);
  if(k==='duzenle'){dzKapat();return duzenAc(e.id)}
  if(k==='vazgec'&&!(e.yeni&&g&&g.durum==='ham')){dzKapat();return ciz(1)}
  /* uygula ya da “kırpmadan kullan” */
  e.kilit=true;duz.querySelectorAll('button').forEach(x=>x.disabled=true);const n=duz.querySelector('.pl-dzi');if(n)n.textContent='Kaydediliyor…';
  try{if(k==='vazgec')e.a=tamAlan(e.coz.w,e.coz.h);const y=await dzIsle();await gorselYerles(e.id,y);AYARL.set(e.id,{a:{...e.a},kal:e.kal});dzKapat();ciz(1);if(g&&g.ilkBoyut>y.blob.size)K.toast(`Görsel hazır: ${boyutYazi(g.ilkBoyut)} yerine ${boyutYazi(y.blob.size)}`)}
  catch(x){e.kilit=false;duz.querySelectorAll('button').forEach(x=>x.disabled=false);if(n)n.textContent=x instanceof GorselHata?x.message:kotaMi(x)?'Cihazda yer kalmadı, kaydedilemedi. Önceki hali duruyor.':'Kaydedilemedi, önceki hali duruyor. Yeniden dene.'}}
duz.addEventListener('cancel',e=>{e.preventDefault();if(E&&E.coz)dzEy('vazgec')});
duz.addEventListener('click',e=>{const b=e.target.closest('[data-pl^="dz:"]');if(b&&!b.disabled)dzEy(b.dataset.pl.slice(3),b)});
duz.addEventListener('change',e=>{if(!E)return;if(e.target.name==='dzm'){E.mod=e.target.value;duz.querySelector('.pl-dzs').classList.toggle('gez',E.mod==='gez')}if(e.target.dataset.dz==='kal'){E.kal=e.target.value;dzOlc()}});
