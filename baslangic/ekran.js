/* ===== başlangıç ekranı ===== */
const H=document.documentElement,AD='hayat-oturum',acikMi=()=>H.hasAttribute('data-basla'),az=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const AYLAR='Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' '),GUNLER='Pazar Pazartesi Salı Çarşamba Perşembe Cuma Cumartesi'.split(' ');
const selam=s=>s<5?'İyi geceler':s<12?'Günaydın':s<18?'İyi günler':s<22?'İyi akşamlar':'İyi geceler',tarih=d=>d.getDate()+' '+AYLAR[d.getMonth()]+' '+GUNLER[d.getDay()];
const ev=document.createElement('div');ev.id='baslangic';const golge=ev.attachShadow({mode:'open'}),$=id=>golge.getElementById(id);document.body.prepend(ev);
const OK='<span class="ok"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="3.800" aria-hidden="true" focusable="false"><path d="M2 20h35M21 4l16 16-16 16"/></svg></span>';
let hazir=false,secim=null,gecis=false,sayac=0,uyku=0,kapandi=false;

function zaman(){const d=new Date(),y=(id,t)=>{const e=$(id);if(e&&e.textContent!==t)e.textContent=t};y('sel',selam(d.getHours()));y('tar',tarih(d))}
/* bir dakika dokunulmazsa manzara durur, pil harcamaz; dokununca sürer */
function uyan(){clearTimeout(uyku);const i=$('ic');if(!i)return;i.classList.remove('dur');uyku=setTimeout(()=>{const i=$('ic');if(i)i.classList.add('dur')},6e4)}
function ciz(){golge.innerHTML=`<style>${CSS_B}</style><div id="ic"><header><div class="logo"><svg viewBox="0 0 101 47" aria-hidden="true" focusable="false"><circle cx="71" cy="17" r="16" fill="#f7ae50"/><path d="M0 46 27 22l12 9L59 9l14 14 7-4 21 27-24-18-7 5-10-8-21 20-13-8Z" fill="#16233b"/></svg>Hayat</div><p class="sel" id="sel"></p><h1><span>Bugün nereye </span><span>gitmek istiyorsun?</span></h1></header>
<div id="kart"><button type="button" data-a="hayat"><span class="sahne">${sahne('gun')}</span><span class="yaz"><b>YKS &amp; Hayat</b><small>Dersler ve günlük yaşam</small></span>${OK}</button><button type="button" data-a="ofis"><span class="sahne">${sahne('gece')}</span><span class="yaz"><b>Ofis</b><small>YouTube ve içerik ekibi</small></span>${OK}</button></div><p class="tarih" id="tar"></p><p class="hata" id="hata" role="alert"></p></div><div id="perde"></div>`;
  zaman();clearInterval(sayac);sayac=setInterval(zaman,2e4);uyan()}
function birak(){clearInterval(sayac);clearTimeout(uyku);golge.innerHTML='';ev.classList.remove('gidiyor');gecis=false;secim=null}

/* Telefonun geri tuşu önce #modal'a, sonra #tabs içindeki seçili düğmeye bakar. Bu ekran açıkken ikisi de arkadaki sayfaya dokunmamalı, uygulama kapanmalı. */
const geriB=document.createElement('button');geriB.hidden=true;geriB.tabIndex=-1;geriB.dataset.t='ana';geriB.className='on';
new MutationObserver(()=>{if(acikMi()&&!geriB.classList.contains('on'))geriB.classList.add('on')}).observe(geriB,{attributes:true,attributeFilter:['class']});
let modalGoz=null;
function arka(ac){const t=document.getElementById('tabs'),m=document.getElementById('modal');
  if(ac){if(t)t.prepend(geriB);if(m&&!modalGoz){const g=()=>{if(acikMi()&&m.classList.contains('on'))m.classList.remove('on')};g();modalGoz=new MutationObserver(g);modalGoz.observe(m,{attributes:true,attributeFilter:['class']})}}
  else{geriB.remove();if(modalGoz){modalGoz.disconnect();modalGoz=null}/* bekleyen pencere varsa bölüm açılınca görünür */if(m&&window.__hayatPencere&&window.__hayatPencere())m.classList.add('on')}}

/* ---- oturum izi: oturum.js okur ---- */
function iz(k){const v=JSON.stringify({t:Date.now(),k});try{sessionStorage.setItem(AD,v)}catch(e){}try{window.name=AD+':'+v}catch(e){}}
function izSil(){try{sessionStorage.removeItem(AD)}catch(e){}try{if(window.name.indexOf(AD)===0)window.name=''}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)kapandi=false;if(acikMi()){if(!document.hidden){zaman();uyan()}}else if(!kapandi)iz(0)});
addEventListener('pagehide',()=>{kapandi=true;if(!acikMi())iz(1)});
addEventListener('pageshow',e=>{if(e.persisted){kapandi=false;if(!acikMi())iz(0)}});
addEventListener('appresume',()=>{if(acikMi()){zaman();uyan()}});

/* ---- seçim ---- */
function gir(a){if(gecis)return;const b=golge.querySelector(`[data-a=${a}]`);if(!b)return;
  golge.querySelectorAll('.sec').forEach(x=>x.classList.remove('sec'));b.classList.add('sec');
  if(!hazir){secim=a;return}
  if(a==='ofis'&&!window.__ofisAlan){b.classList.remove('sec');$('hata').textContent='Ofis şu an açılamadı. YKS & Hayat bölümü çalışıyor.';return}
  gecis=true;if(az()){uygula(a);birak();return}
  const r=b.getBoundingClientRect(),p=$('perde'),o=document.getElementById('ofis');
  p.style.background=a==='ofis'?(o&&o.dataset.tema==='acik'?'#f2f7ff':'#04070d'):getComputedStyle(H).getPropertyValue('--bg')||'#fef8f0';
  p.style.clipPath=`inset(${r.top}px ${innerWidth-r.right}px ${Math.max(0,innerHeight-r.bottom)}px ${r.left}px round 20px)`;void p.offsetWidth;p.classList.add('ac');
  setTimeout(()=>{ev.classList.add('gidiyor');uygula(a);setTimeout(birak,320)},390)}
function uygula(a){H.removeAttribute('data-basla');arka(false);iz(0);
  try{if(window.__ofisAlan)window.__ofisAlan(a);else if(window.__hayatGoster)window.__hayatGoster()}catch(e){console.error(e)}}
golge.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)gir(b.dataset.a)});
golge.addEventListener('pointerdown',uyan,{passive:true});
/* aşağı çekip yenileme bu ekranda çalışmaz */
ev.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});

window.__baslangic={
  ac(){if(acikMi()||gecis)return;izSil();H.setAttribute('data-basla','');ciz();arka(true);ev.scrollTop=0;document.title='HAYAT';const b=golge.querySelector('button');if(b)b.focus({preventScroll:true})},
  hazir(){if(hazir)return;hazir=true;if(!acikMi()){iz(0);return}arka(true);document.title='HAYAT';if(secim){const a=secim;secim=null;gir(a)}}};
if(acikMi())ciz();
