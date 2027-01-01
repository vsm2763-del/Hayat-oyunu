/* ===== veri katmanı. Ekranlar yalnız VK'yı kullanır; görsel, metin ve analizler depo.js'te =====
   Kaynak nesnesi {qs,wq,pl}: gerçekte Hayat'ın S nesnesi, tasarım önizlemesinde bellekteki örnek. Hesaplar ikisinde de aynıdır. */
const DERS='Türkçe',KONU='Paragraf';
const G=n=>K.key(K.addD(K.pk(K.TK),n));
const metin=(s,n)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n);
const uzun=(s,n)=>String(s??'').trim().slice(0,n);
const tam=(v,lo,hi)=>{const s=String(v??'').trim();if(!/^\d+$/.test(s))return null;const n=+s;return n>=lo&&n<=hi?n:null};
const gunMu=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&K.key(K.pk(s))===s;
/* --- çalışmalar: S.qs içindeki Türkçe|Paragraf kayıtları; ek alanlar aynı kaydın pl alanında --- */
function oturumlar(D){return (D.qs||[]).filter(x=>x&&x.d===DERS&&x.t===KONU).map(x=>{const p=x.pl||{},n=x.c+x.w+x.b;return{id:x.id,dk:x.dk,c:x.c,w:x.w,b:x.b,n,sn:p.sn||(x.min||0)*60,ky:p.ky||'',kt:p.kt||'',ts:p.ts||'',zr:p.zr||0,od:p.od||0,tk:p.tk||'',st:p.st||'',not:x.n||''}}).sort((a,b)=>a.dk<b.dk?-1:a.dk>b.dk?1:0)}
/* --- sorular: S.wq içindeki paragraf kayıtları (yanlış defteriyle aynı kayıt) --- */
const paragrafMi=w=>w&&w.d===DERS&&/paragraf/i.test(w.k||'');
/* dört cevap durumu: dogru, yanlis, bos, belirsiz (şık seçilmiş ama doğru cevap bilinmiyor; ekranda "Doğrulanmadı").
   Cevabı hiç yazılmamış kayıt eski Yanlış defterinden gelir ve tanımı gereği yanlıştır. pl.esk, böyle bir kayda sonradan cevap yazılsa da bu bilgiyi korur. */
function sonuc(w){const p=w.pl;if(!p||!p.ba)return'yanlis';if(p.ba==='-')return'bos';if(p.dc)return p.ba===p.dc?'dogru':'yanlis';return p.esk?'yanlis':'belirsiz'}
K.sonuc=sonuc;
const SONUC={dogru:'Doğru',yanlis:'Yanlış',bos:'Boş',belirsiz:'Doğrulanmadı'};
/* hata türü yalnız yanlış ve boş soruda etkindir; öbürlerinde kayıtta dursa da hiçbir hesaba girmez */
const hataOlur=s=>s==='yanlis'||s==='bos';
/* doğru ama emin olmadan: kendisi işaretlediyse, güveni düşükse, başka şıkla kaldıysa ya da cevabını değiştirdiyse */
const tereddut=p=>!!p.tr||(p.gv>0&&p.gv<=2)||(p.ar||[]).some(x=>x!==p.ba)||p.dg===1;
function sorular(D){return (D.wq||[]).filter(paragrafMi).map(w=>{const p=w.pl||{},v=w.rv||{st:w.st==='cozuldu'?5:0,due:w.st==='cozuldu'?'':K.TK,ok:0,fail:0,last:''},sn=sonuc(w),h=hataOlur(sn)&&p.h||{};
  const bitti=!!h.b,bekler=sn==='belirsiz'||hataOlur(sn)&&!bitti,acik=w.st!=='cozuldu',vade=acik&&(!v.due||v.due<=K.TK);
  return{id:w.id,w,p,v,src:w.src||'',dk:w.t,st:p.st||'',b:h.b||'',i:h.i||'',g:h.b==='bel'?'bel':h.b?(hataBul(h.b)||{}).g:'yok',sonuc:sn,ter:sn==='dogru'&&tereddut(p),bitti,bekler,acik,vade,gecikti:vade&&!!v.due&&v.due<K.TK,inat:acik&&(v.fail||0)>=2,fv:!!p.fv,
    sutun:!acik?'ogr':vade?'bugun':bekler?'analiz':'sira'}})}
/* --- dönem --- */
function donem(f,bas,son){if(f==='bugun')return[K.TK,K.TK];if(f==='7')return[G(-6),K.TK];if(f==='30')return[G(-29),K.TK];if(f==='ozel'&&gunMu(bas)&&gunMu(son)&&bas<=son)return[bas,son];return['','']}
const gunFark=(a,b)=>Math.round((K.pk(b)-K.pk(a))/864e5);
function onceki([a,b]){if(!a)return null;const n=gunFark(a,b)+1,x=K.pk(a);return[K.key(K.addD(x,-n)),K.key(K.addD(x,-1))]}
const arada=(l,[a,b])=>l.filter(x=>(!a||x.dk>=a)&&(!b||x.dk<=b));
function topla(l){const t={n:0,c:0,w:0,b:0,sn:0,sq:0,k:l.length};l.forEach(x=>{t.n+=x.n;t.c+=x.c;t.w+=x.w;t.b+=x.b;if(x.sn>0&&x.n){t.sn+=x.sn;t.sq+=x.n}});
  t.net=Math.round((t.c-t.w/4)*100)/100;t.dog=t.n?t.c/t.n*100:null;t.ort=t.sq?t.sn/t.sq:null;return t}
/* en büyük kalan yöntemi: yüzdeler her zaman 100 eder */
function yuzde(a){const s=a.reduce((x,y)=>x+y,0);if(!s)return a.map(()=>0);const h=a.map(x=>x/s*100),t=h.map(Math.floor);let k=100-t.reduce((x,y)=>x+y,0);h.map((x,i)=>[x-t[i],i]).sort((x,y)=>y[0]-x[0]).slice(0,k).forEach(([,i])=>t[i]++);return t}
/* yalnız doğrulanmış yanlışlar; her yanlış soru bir kez, birincil hatasıyla sayılır; ikincil hata ayrı tutulur */
function dagilim(l){const y=l.filter(x=>x.sonuc==='yanlis'),say={},iki={};y.forEach(x=>{const k=x.b||'yok';say[k]=(say[k]||0)+1;if(x.i)iki[x.i]=(iki[x.i]||0)+1});
  const sira=[...HATA.map(h=>h.id),'bel','yok'].filter(k=>say[k]),p=sira.map(k=>Math.round(say[k]/y.length*100));
  return{top:y.length,sinif:y.filter(x=>x.bitti).length,l:sira.map((k,i)=>({k,g:k==='bel'||k==='yok'?k:hataBul(k).g,ad:k==='bel'?'Belirsiz':k==='yok'?'Henüz sınıflandırılmadı':hataBul(k).ad,n:say[k],y:p[i],iki:iki[k]||0})),iki}}
/* en sık hata: en az 3 kayıt; eşitlikte en yeni olan */
function enSik(l,en=3){const y=l.filter(x=>x.sonuc==='yanlis'&&hataBul(x.b)),m={};y.forEach(x=>{const o=m[x.b]=m[x.b]||{k:x.b,n:0,son:''};o.n++;if(x.dk>o.son)o.son=x.dk});const s=Object.values(m).sort((a,b)=>b.n-a.n||(a.son<b.son?1:-1))[0];return s&&s.n>=en?s:null}
function hatirlatmalar(D){const l=arada(sorular(D),donem('30')).filter(x=>x.sonuc==='yanlis'&&hataBul(x.b)),m={};l.forEach(x=>m[x.b]=(m[x.b]||0)+1);
  const s=Object.entries(m).filter(x=>x[1]>=3).sort((a,b)=>b[1]-a[1]).slice(0,3);return s.length?{kisisel:true,l:s.map(([k,n])=>({t:hataBul(k).hk,n,k}))}:{kisisel:false,l:['H17','H06','H11'].map(k=>({t:hataBul(k).hk,k}))}}
/* --- Zirve Rotası: kayıttan hesaplanır, hiçbir şey saklanmaz, XP vermez --- */
function rota(D){const q=sorular(D),o=oturumlar(D).filter(x=>x.sn>0&&x.n>=5),ok=l=>l.filter(x=>(x.v.ok||0)>0).length,g=(ad,n,h)=>({ad,n:Math.min(n,h),h,ok:n>=h});
  const r=DURAK.map(d=>{let s;
    if(d.hiz){const son=o.slice(-3),iyi=son.filter(x=>x.c/x.n>=.8&&x.sn/x.n<=90).length;s=[g('Süresini yazdığın 5 çalışma kaydet',o.length,5),g('Son 3 çalışmada %80 doğruluk ve soru başına en çok 90 sn',iyi,3)]}
    else if(d.usta)s=null;
    else{const l=q.filter(x=>x.sonuc!=='belirsiz'&&(d.kk?x.p.kk:d.cel?x.p.nd&&x.p.ne:d.t.includes(x.st))),a=l.filter(x=>x.bitti).length,y=d.kk?'Olumsuz köklü ':d.cel?'Çeldiricisini açıkladığın ':'Bu türden ';
      s=[g(`${y}3 soruyu analiz et`,a,3),g(`${y}2 soruyu tekrarda doğru çöz`,ok(l),2)]}
    return{...d,s}});
  const u=r[9];u.s=[g('Önceki 9 durağın görevlerini bitir',r.slice(0,9).filter(d=>d.s.every(x=>x.ok)).length,9),g('Tekrar Defteri’nde 20 soruyu öğren',q.filter(x=>!x.acik&&x.sonuc!=='belirsiz').length,20)];
  r.forEach(d=>{d.biten=d.s.filter(x=>x.ok).length;d.pay=Math.round(d.s.reduce((a,x)=>a+x.n/x.h,0)/3*100);d.durum=d.biten===2?'tamam':d.s.some(x=>x.n)?'suruyor':'bos'});
  const et=r.findIndex(d=>d.durum!=='tamam');r.aktif=et<0?9:et;return r}
/* --- haftalık ve günlük diziler --- */
function gunluk(l){const m={};l.forEach(x=>(m[x.dk]=m[x.dk]||[]).push(x));return Object.keys(m).sort().map(dk=>({dk,...topla(m[dk])}))}
const haftaBas=dk=>{const d=K.pk(dk);return K.key(K.addD(d,-((d.getDay()+6)%7)))};
function haftalik(l){const m={};l.forEach(x=>{const h=haftaBas(x.dk);(m[h]=m[h]||[]).push(x)});return Object.keys(m).sort().map(dk=>({dk,...topla(m[dk])}))}
/* --- doğrulama --- */
function calismaDenetle(f){const h={},r={};
  r.dk=f.dk;if(!gunMu(f.dk))h.dk='Tarihi seç';else if(f.dk>K.TK)h.dk='Gelecek bir tarih seçilemez';else if(f.dk<G(-365))h.dk='En fazla bir yıl geriye kayıt girilebilir';
  r.n=tam(f.n,1,500);if(r.n===null)h.n='1 ile 500 arasında tam sayı yaz';
  for(const[k,a]of[['c','Doğru'],['w','Yanlış'],['b','Boş']]){r[k]=String(f[k]??'').trim()===''?0:tam(f[k],0,500);if(r[k]===null)h[k]=a+' sayısı 0 ile 500 arasında tam sayı olmalı'}
  if(!h.n&&!h.c&&!h.w&&!h.b){const s=r.c+r.w+r.b;if(s!==r.n)h.top=`Doğru + yanlış + boş = ${s}, toplam soru ${r.n}. ${s<r.n?`${r.n-s} soru eksik.`:`${s-r.n} soru fazla.`}`}
  const dd=String(f.dd??'').trim()===''?0:tam(f.dd,0,600),sn=String(f.sn??'').trim()===''?0:tam(f.sn,0,59);if(dd===null)h.dd='Dakika 0 ile 600 arasında olmalı';else if(sn===null)h.dd='Saniye 0 ile 59 arasında olmalı';else r.sn=dd*60+sn;
  r.ky=metin(f.ky,60);r.kt=metin(f.kt,80);r.ts=metin(f.ts,20);r.not=uzun(f.not,600);r.zr=tam(f.zr,1,5)||0;r.od=tam(f.od,1,5)||0;r.tk=teknikAd(f.tk)?f.tk:'';r.st=turAd(f.st)?f.st:'';
  return{ok:!Object.keys(h).length,h,r}}
const plTemiz=o=>{const r={};for(const k in o)if(o[k]!==''&&o[k]!==0&&o[k]!==null&&o[k]!==undefined&&!(Array.isArray(o[k])&&!o[k].length))r[k]=o[k];return r};
/* masadaki sorudan yanlış defteri kaydının alanları */
function soruDenetle(f){const h={},r={};
  const sec=(v,l)=>l.includes(v)?v:'';r.ba=sec(f.ba,[...SIK,'-']);r.dc=sec(f.dc,SIK);r.ko=metin(f.ko,80);r.tl=uzun(f.tl,600);r.td=gunMu(f.td)&&f.td<=K.TK&&f.td>=G(-365)?f.td:'';r.ic=sec(f.ic,SIK);r.ar=(f.ar||[]).filter(x=>SIK.includes(x));
  r.st=turAd(f.st)?f.st:'';r.ky=metin(f.ky,60);r.kt=metin(f.kt,80);r.ts=metin(f.ts,20);r.no=metin(f.no,10);r.nd=uzun(f.nd,1200);r.ne=uzun(f.ne,1200);r.not=uzun(f.not,4000);
  r.gv=tam(f.gv,1,5)||0;r.ok=tam(f.ok,1,9)||0;r.zr=tam(f.zr,1,5)||0;r.tk=teknikAd(f.tk)?f.tk:'';r.am=MOD.some(m=>m[0]===f.am)?f.am:'hizli';r.om=OGRT.some(m=>m[0]===f.om)?f.om:'sorgu';
  for(const k of['bs','dg'])r[k]=f[k]==='1'?1:f[k]==='0'?-1:0;r.kk=f.kk?1:0;r.tr=f.tr&&r.ba&&r.ba===r.dc?1:0;r.gm=f.gm?1:0;
  const s=String(f.sn??'').trim();r.sn=s===''?0:tam(s,1,3600);if(r.sn===null){h.sn='Süreyi 1 ile 3600 saniye arasında yaz';r.sn=0}
  const b=f.hb==='bel'||hataBul(f.hb)?f.hb:'',i=hataBul(f.hi)&&b&&b!=='bel'&&f.hi!==b?f.hi:'';r.h=b?(i?{b,i}:{b}):null;
  if(!r.st)h.st='Soru türünü seç';if(!r.ba)h.ba='Kendi cevabını seç';
  if(r.ba&&r.dc&&r.ba===r.dc&&b&&b!=='bel')h.hb='Cevabın doğru görünüyor. Hata türünü kaldır ya da cevapları kontrol et.';
  return{ok:!Object.keys(h).length,h,r}}
const kaynakYaz=r=>[r.ky,r.kt,r.ts&&'Test '+r.ts,r.no&&'Soru '+r.no].filter(Boolean).join(' · ');
const ayniSoru=(D,r,id)=>r.no&&(r.ky||r.kt)?sorular(D).find(x=>x.id!==id&&['ky','kt','ts','no'].every(k=>(x.p[k]||'').toLocaleLowerCase('tr')===(r[k]||'').toLocaleLowerCase('tr'))):null;
const ayniCalisma=(D,r)=>oturumlar(D).find(x=>x.dk===r.dk&&x.c===r.c&&x.w===r.w&&x.b===r.b&&['ky','kt','ts'].every(k=>(x[k]||'').toLocaleLowerCase('tr')===(r[k]||'').toLocaleLowerCase('tr')));
/* eski "neden" alanı (w.type) ikiye ayrılır: pl.et ile aynıysa 20 türden otomatik yazılmıştır ve hata değişince o da değişir;
   farklıysa kişi Yanlış defterinde kendisi seçmiştir, hiç dokunulmaz */
function etiketYaz(w){const p=w.pl,oto=!!p.et&&w.type===p.et,h=hataOlur(sonuc(w))&&hataBul((p.h||{}).b);
  if(w.type&&!oto){delete p.et;return}
  if(h)w.type=p.et=ESKI_NEDEN[h.g];else{if(oto)w.type='';delete p.et}}
/* cevap ya da hata türü değiştiyse önceki analiz pl.gec içinde durur (son 10); hesaplara girmez */
function analizSakla(o,p){const h=o.h||{},y=p.h||{};if(h.b&&(h.b!==y.b||h.i!==y.i||o.ba!==p.ba||o.dc!==p.dc))p.gec=[...(o.gec||[]),plTemiz({id:Date.now(),d:K.TK,ba:o.ba,dc:o.dc,b:h.b,i:h.i})].slice(-10);else if(o.gec)p.gec=o.gec}
function soruYaz(w,r,yeni){const o=w.pl||{},simdi=Date.now(),{not,td,...x}=r;if(td)w.t=td;w.src=kaynakYaz(r);w.note=r.not;
  w.pl={...plTemiz({...x,fv:o.fv,gm:x.gm||o.gm,et:o.et,gr:o.gr,mt:o.mt,oz:o.oz,esk:!yeni&&(o.esk||!o.ba)?1:0}),v:1,ct:o.ct||simdi,gt:simdi};analizSakla(o,w.pl);etiketYaz(w)}
/* kimlik masadaki taslakta verilir; görseller daha soru kaydedilmeden bu kimliğe bağlanır */
const yeniSoru=(r,id)=>{const w={id:id||kimlikUret('w'),d:DERS,k:KONU,src:'',type:'',cz:'',note:'',st:'acik',t:K.TK,rv:{st:0,due:G(1),n:0,ok:0,fail:0,last:''}};soruYaz(w,r,1);return w};
/* --- yazma kapısı: gerçek kayıt Hayat'ın change() yolundan, önizleme yalnız bellekten geçer --- */
let DEMO=null;
const rasgele=n=>{const a=crypto.getRandomValues(new Uint8Array(n));return [...a].map(x=>(x%36).toString(36)).join('')};
/* kimlik: zaman + 8 rastgele karakter; iki cihaz aynı milisaniyede kayıt yapsa da çakışmaz */
const kimlikUret=on=>on+Date.now()+'-'+rasgele(8);
const VK={
  D:()=>DEMO||K.S(),demo:()=>!!DEMO,
  hedef(){const h=((this.D().pl||{}).ay||{}).hd;return Number.isInteger(h)&&h>0?h:20},hedefVar(){return !!((this.D().pl||{}).ay||{}).hd},
  yap(f,m){if(DEMO){f();if(m)K.toast(m+' · demo, kaydedilmedi');ciz(1);return true}return K.degistir(f,m)},
  hedefYaz(n){return this.yap(()=>{const D=this.D(),p=D.pl=D.pl||{};p.ay={...p.ay,hd:n}},'Günlük hedef '+n+' soru')},
  calismaEkle(r){const pl=plTemiz({v:1,ky:r.ky,kt:r.kt,ts:r.ts,sn:r.sn,zr:r.zr,od:r.od,tk:r.tk,st:r.st}),dk=Math.round(r.sn/60);
    return this.yap(()=>{if(DEMO)DEMO.qs.push({id:'q'+Date.now(),dk:r.dk,d:DERS,t:KONU,c:r.c,w:r.w,b:r.b,min:dk,pl,...(r.not?{n:r.not}:{})});else K.calismaEkle(DERS,KONU,r.c,r.w,r.b,dk,r.not,r.dk,pl)},`Paragraf: ${r.c} doğru, ${r.w} yanlış, ${r.b} boş`)},
  calismaSil(id){return this.yap(()=>{if(DEMO)DEMO.qs=DEMO.qs.filter(x=>x.id!==id);else K.calismaSil(id)},'Çalışma silindi')},
  bul(id){return (this.D().wq||[]).find(w=>w.id===id)},
  soruKaydet(r,id,yid){let w=id&&this.bul(id);const yeni=!w;const o=this.yap(()=>{if(w)soruYaz(w,r);else{w=yeniSoru(r,yid&&!this.bul(yid)?yid:'');this.D().wq.push(w)}},yeni?'Tekrar Defteri’ne eklendi, yarın karşına çıkacak':'Soru güncellendi');return o?w.id:null},
  soruDegis(id,f,m){const w=this.bul(id);return w?this.yap(()=>{const o=JSON.parse(JSON.stringify(w.pl||{}));w.pl=w.pl||{v:1,ct:Date.now()};f(w);analizSakla(o,w.pl);etiketYaz(w);w.pl.gt=Date.now()},m):false},
  cevapla(id,ok){const w=this.bul(id);return w?this.yap(()=>K.cevapla(w,ok),ok?'Doğru! Sonraki tekrar daha geç gelecek':'Sorun değil, yarın tekrar karşına çıkacak'):false},
  soruSil(id){return this.yap(()=>{if(DEMO)DEMO.wq=DEMO.wq.filter(w=>w.id!==id);else K.soruSil(id)},'Soru silindi')}
};
/* --- cihaz tercihleri (eşitlenmez): son ekran, dönem, analiz ve öğretmen modu. Önizlemedeki seçimler yazılmaz --- */
const TA='hayat-oyun-pl-tercih',TS='hayat-oyun-pl-taslak';
const EKRAN=['gunluk','masa','harita','rota','defter'];
let T={e:'gunluk',f:'7',fh:'30',am:'hizli',om:'sorgu'};
try{const o=JSON.parse(localStorage.getItem(TA)||'{}');if(EKRAN.includes(o.e))T.e=o.e;for(const k of['f','fh'])if(['bugun','7','30','tum'].includes(o[k]))T[k]=o[k];if(MOD.some(m=>m[0]===o.am))T.am=o.am;if(OGRT.some(m=>m[0]===o.om))T.om=o.om}catch(e){}
const tercih=o=>{Object.assign(T,o);if(!DEMO)try{localStorage.setItem(TA,JSON.stringify(T))}catch(e){}};
