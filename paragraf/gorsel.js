/* ===== görsel işleme: tanıma, çözme, kırpma, sıkıştırma. Hepsi bu cihazda, dış servis yok. ===== */
const SINIR={dosya:25*1048576,heic:12*1048576,piksel:36e6,kenar:16000,kuyruk:20};
const KALITE={
  dengeli:{ad:'Dengeli',q:.88,uzun:2200,kisa:1300,t:'Küçük yazılar okunaklı kalır, dosya küçülür.'},
  yuksek:{ad:'Yüksek kalite',q:.94,uzun:3400,kisa:2000,t:'Çok küçük yazılı ya da grafikli sorular için.'},
  alan:{ad:'Alan tasarrufu',q:.78,uzun:1700,kisa:1000,t:'En az yer. Çok küçük yazılar yumuşayabilir.'}};
const UZANTI={'image/webp':'webp','image/png':'png','image/jpeg':'jpg'};
const boyutYazi=b=>!b?'0 KB':b<1048576?Math.max(1,Math.round(b/1024))+' KB':ky(b/1048576)+' MB';
class GorselHata extends Error{}
const yaziO=(b,i,n)=>String.fromCharCode(...b.subarray(i,i+n));

/* uzantıya ve tarayıcının bildirdiği türe bakılmaz; ilk baytlar okunur. en, boy: çözmeden önce başlıktan */
function gorselTani(b){const d=new DataView(b.buffer,b.byteOffset,b.byteLength),n=b.length;
  if(n>24&&d.getUint32(0)===0x89504e47&&d.getUint32(4)===0x0d0a1a0a)return{tur:'image/png',en:d.getUint32(16),boy:d.getUint32(20),tam:yaziO(b,Math.max(0,n-4096),Math.min(4096,n)).includes('IEND')};
  if(n>4&&b[0]===0xff&&b[1]===0xd8&&b[2]===0xff){const r={tur:'image/jpeg',en:0,boy:0,yon:1,tam:false};
    for(let i=2;i+9<n;){if(b[i]!==0xff){i++;continue}const m=b[i+1];if(m===0xff||m===0||(m>=0xd0&&m<=0xd8)){i+=m===0xff?1:2;continue}if(m===0xda||m===0xd9)break;const l=d.getUint16(i+2);
      if(m>=0xc0&&m<=0xcf&&![0xc4,0xc8,0xcc].includes(m)){r.boy=d.getUint16(i+5);r.en=d.getUint16(i+7)}
      if(m===0xe1&&yaziO(b,i+4,4)==='Exif')r.yon=exifYon(d,i+10,i+2+l);
      i+=2+l}
    for(let i=n-2;i>=Math.max(0,n-65536);i--)if(b[i]===0xff&&b[i+1]===0xd9){r.tam=true;break}
    return r}
  if(n>30&&yaziO(b,0,4)==='RIFF'&&yaziO(b,8,4)==='WEBP'){const c=yaziO(b,12,4),r={tur:'image/webp',en:0,boy:0,tam:d.getUint32(4,true)+8<=n+1};
    if(c==='VP8X'){r.en=1+(b[24]|b[25]<<8|b[26]<<16);r.boy=1+(b[27]|b[28]<<8|b[29]<<16);r.hareketli=!!(b[20]&2)}
    else if(c==='VP8L'){const v=d.getUint32(21,true);r.en=1+(v&0x3fff);r.boy=1+(v>>14&0x3fff)}
    else if(c==='VP8 '){r.en=d.getUint16(26,true)&0x3fff;r.boy=d.getUint16(28,true)&0x3fff}return r}
  if(n>12&&yaziO(b,4,4)==='ftyp'){const m=yaziO(b,8,4);if(/^(hei[cxms]|hev[cx]|mif1|msf1)$/.test(m))return{tur:'image/heic',dene:true,tam:true};if(/^avi[fs]$/.test(m))return{tur:'image/avif',dene:true,tam:true};return{tur:'',ad:'video'}}
  if(yaziO(b,0,3)==='GIF')return{tur:'image/gif',dene:true,tam:true,en:d.getUint16(6,true),boy:d.getUint16(8,true)};
  if(yaziO(b,0,2)==='BM')return{tur:'image/bmp',dene:true,tam:true};
  if(yaziO(b,0,4)==='%PDF')return{tur:'',ad:'PDF'};
  return{tur:''}}
function exifYon(d,i,son){try{const k=d.getUint16(i)===0x4949,o=i+d.getUint32(i+4,k),n=d.getUint16(o,k);for(let j=0;j<n&&o+2+j*12+10<son;j++)if(d.getUint16(o+2+j*12,k)===0x112)return d.getUint16(o+10+j*12,k)||1}catch(e){}return 1}

/* tarayıcı bozuk PNG'yi yarım çizip hata vermeyebilir; parça sırası ve sağlama toplamı denetlenir */
function pngSaglam(b){const d=new DataView(b.buffer,b.byteOffset,b.byteLength);let v=false;for(let i=8;i+12<=b.length;){const l=d.getUint32(i),k=yaziO(b,i+4,4);if(i+12+l>b.length)return false;if(/^(IHDR|PLTE|IDAT)$/.test(k)){if(crc32(b.subarray(i+4,i+8+l))!==d.getUint32(i+8+l))return false;v=v||k==='IDAT'}if(k==='IEND')return v;i+=12+l}return false}
function gorselDenetle(b,ad=''){const a=ad?`“${ad.slice(0,40)}”`:'Bu dosya',t=gorselTani(b);
  if(!b.length)throw new GorselHata(a+' boş.');
  if(t.ad==='PDF')throw new GorselHata(a+' bir PDF. Sayfanın ekran görüntüsünü alıp onu ekle.');
  if(!t.tur)throw new GorselHata(a+' bir görsel değil ya da biçimi desteklenmiyor. PNG, JPG veya WebP seç.');
  if(!t.tam||(!t.dene&&(!t.en||!t.boy))||t.tur==='image/png'&&!pngSaglam(b))throw new GorselHata(a+' bozuk ya da eksik inmiş. Ekran görüntüsünü yeniden al.');
  if(t.tur==='image/heic'&&b.length>SINIR.heic)throw new GorselHata(a+' HEIC biçiminde ve çok büyük. JPG olarak kaydedip yeniden dene.');
  if(t.en>SINIR.kenar||t.boy>SINIR.kenar||t.en*t.boy>SINIR.piksel)throw new GorselHata(`${a} çok büyük (${t.en} × ${t.boy} piksel). Tabletin belleğini korumak için sınır ${SINIR.piksel/1e6} milyon piksel. Sorunun bulunduğu bölümün ekran görüntüsünü al.`);
  return t}
/* telefonun yan tuttuğu fotoğraf dik açılır; boyut, çözülmüş halin boyutudur */
async function gorselCoz(blob,tur='',ad=''){let r=null;
  try{r=await createImageBitmap(blob,{imageOrientation:'from-image'})}catch(e){
    /* bazı WebView'ler createImageBitmap ile açamadığını <img> ile açabilir */
    const u=URL.createObjectURL(blob);try{r=await new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u})}catch(x){}finally{setTimeout(()=>URL.revokeObjectURL(u),0)}}
  const w=r&&(r.naturalWidth||r.width),h=r&&(r.naturalHeight||r.height);
  if(!w||!h){const a=ad?`“${ad.slice(0,40)}”`:'Bu görsel';throw new GorselHata(tur==='image/heic'?a+' HEIC biçiminde ve bu cihazın tarayıcısı HEIC açamıyor. JPG ya da PNG olarak kaydedip yeniden seç.':a+' açılamadı. Dosya bozuk olabilir; PNG veya JPG olarak yeniden dene.')}
  if(w*h>SINIR.piksel){if(r.close)r.close();throw new GorselHata('Bu görsel çok büyük. Sorunun bulunduğu bölümün ekran görüntüsünü al.')}
  return{k:r,w,h,birak(){if(r.close)r.close()}}}

/* fotoğraf makinesi, konum ve tarih gibi bilgileri dosyadan çıkarır; piksellere dokunmaz */
function metaArindir(b,tur){const d=new DataView(b.buffer,b.byteOffset,b.byteLength),p=[];
  if(tur==='image/png'){p.push(b.subarray(0,8));for(let i=8;i+12<=b.length;){const l=d.getUint32(i),k=yaziO(b,i+4,4);if(!/^(tEXt|iTXt|zTXt|eXIf|tIME|caBX)$/.test(k))p.push(b.subarray(i,i+12+l));i+=12+l;if(k==='IEND')break}}
  else if(tur==='image/jpeg'){p.push(b.subarray(0,2));let i=2;while(i+4<b.length){if(b[i]!==0xff)return null;const m=b[i+1];if(m===0xff){i++;continue}if(m===0xda){let s=b.length;for(let j=b.length-2;j>i;j--)if(b[j]===0xff&&b[j+1]===0xd9){s=j+2;break}p.push(b.subarray(i,s));break}const l=d.getUint16(i+2);if(!((m>=0xe1&&m<=0xef&&m!==0xee&&!(m===0xe2&&yaziO(b,i+4,11)==='ICC_PROFILE'))||m===0xfe))p.push(b.subarray(i,i+2+l));i+=2+l}}
  else if(tur==='image/webp'){const bas=b.slice(0,12),l=[bas];for(let i=12;i+8<=b.length;){const k=yaziO(b,i,4),n=d.getUint32(i+4,true),s=i+8+n+(n&1);if(k==='VP8X'){const x=b.slice(i,s);x[8]&=~0x0c;l.push(x)}else if(k!=='EXIF'&&k!=='XMP ')l.push(b.subarray(i,Math.min(s,b.length)));i=s}
    new DataView(bas.buffer).setUint32(4,l.reduce((a,x)=>a+x.length,0)-8,true);p.push(...l)}
  else return null;
  return new Blob(p,{type:tur})}

/* ekranda görünen kırpma alanı ile kaydedilen alan aynıdır: r döndürme derecesi, x y w h döndürülmüş görselin tam çözünürlükteki pikselleri */
const tamAlan=(w,h,r=0)=>r%180?{r,x:0,y:0,w:h,h:w}:{r,x:0,y:0,w,h};
const alanDuzelt=(a,W,H)=>{const r=((a.r%360)+360)%360,[w,h]=r%180?[H,W]:[W,H],x=Math.max(0,Math.min(w-1,Math.round(a.x))),y=Math.max(0,Math.min(h-1,Math.round(a.y)));return{r,x,y,w:Math.max(1,Math.min(w-x,Math.round(a.w))),h:Math.max(1,Math.min(h-y,Math.round(a.h)))}};
/* uzun kenar sınırı yazıyı küçültecekse kısa kenar sınırı öne geçer (uzun paragraf ekran görüntüleri). Hiçbir zaman büyütmez. */
const olcekBul=(w,h,k)=>Math.min(1,Math.max(k.uzun/Math.max(w,h),Math.min(1,k.kisa/Math.min(w,h))),Math.sqrt(16e6/(w*h)));
const kodla=(c,tur,q)=>new Promise(ok=>{try{c.toBlob(ok,tur,q)}catch(e){ok(null)}});
async function gorselIsle(coz,kirp,kalite,ham){const k=KALITE[kalite]||KALITE.dengeli,a=alanDuzelt(kirp||tamAlan(coz.w,coz.h),coz.w,coz.h),s=olcekBul(a.w,a.h,k),en=Math.max(1,Math.round(a.w*s)),boy=Math.max(1,Math.round(a.h*s));
  const c=document.createElement('canvas');c.width=en;c.height=boy;const g=c.getContext('2d');if(!g)throw new GorselHata('Görseli işlemek için bellek yetmedi. Açık uygulamaları kapatıp yeniden dene.');
  g.fillStyle='#fff';g.fillRect(0,0,en,boy);g.imageSmoothingEnabled=s<1;g.imageSmoothingQuality='high';
  g.setTransform(en/a.w,0,0,boy/a.h,0,0);g.translate(-a.x,-a.y);
  if(a.r===90)g.transform(0,1,-1,0,coz.h,0);else if(a.r===180)g.transform(-1,0,0,-1,coz.w,coz.h);else if(a.r===270)g.transform(0,-1,1,0,0,coz.w);
  g.drawImage(coz.k,0,0);
  let b=await kodla(c,'image/webp',k.q);if(!b||b.type!=='image/webp')b=await kodla(c,'image/jpeg',k.q);
  const aday=[b];if(en*boy<5e6&&(!ham||ham.tur==='image/png'))aday.push(await kodla(c,'image/png'));
  c.width=c.height=0;
  let y=aday.filter(Boolean).sort((x,z)=>x.size-z.size)[0];if(!y)throw new GorselHata('Görsel sıkıştırılamadı. Yeniden dene.');
  /* hiç düzenleme yoksa ve dönüştürmek büyütüyorsa özgün dosya, bilgileri arındırılmış olarak kalır */
  const duz=a.r===0&&!a.x&&!a.y&&a.w===coz.w&&a.h===coz.h&&s===1;
  if(duz&&ham&&UZANTI[ham.tur]&&(ham.yon||1)===1&&!ham.hareketli){const o=metaArindir(ham.b,ham.tur);if(o&&o.size<=y.size)y=o}
  return{blob:y,tur:y.type,en,boy,alan:a}}

/* mükerrer kontrolü için içerik özeti */
async function icerikOzeti(b){if(window.crypto&&crypto.subtle)try{return[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){}
  let a=2166136261,c=5381;for(let i=0;i<b.length;i++){a=Math.imul(a^b[i],16777619);c=Math.imul(c,33)+b[i]|0}return'f'+(a>>>0).toString(16)+(c>>>0).toString(16)+b.length.toString(16)}

/* ===== aktarım kuyruğu: dosyalar tek tek ele alınır, aynı anda yalnız bir görsel çözülür =====
   1) dosya denetlenir ve olduğu gibi depoya konur (durum: ham)  2) sıkıştırılır ve ham hali değiştirilir (durum: hazir)
   Uygulama iki adım arasında kapanırsa ham kayıt durur ve sonraki açılışta işlenmeye devam eder. */
const HAMLAR=new Map;/* görsel kimliği → seçilen özgün dosya; yalnız bu oturumda, yeniden kırpma kalitesi için */
const sonSira=(dp,soru)=>dp.gorseller(soru).reduce((a,g)=>Math.max(a,g.sira+1),0);
async function hamKoy(dosya,soru,rol='soru',onay=null){if(dosya.size>SINIR.dosya)throw new GorselHata(`“${(dosya.name||'Görsel').slice(0,40)}” ${boyutYazi(dosya.size)}. En fazla ${boyutYazi(SINIR.dosya)} olabilir.`);
  const dp=DP();let b;try{b=new Uint8Array(await dosya.arrayBuffer())}catch(e){throw new GorselHata('Dosya okunamadı. Yeniden seç.')}
  const t=gorselDenetle(b,dosya.name),oz=await icerikOzeti(b),es=[...dp.G.values()].filter(g=>g.oz===oz&&g.durum!=='silindi').sort((a,c)=>(c.durum==='hazir')-(a.durum==='hazir'))[0];
  if(es&&!(onay&&await onay(es)))return null;
  const ct=Date.now(),g={id:kimlikUret('g'),soru,ct,bitis:bitisHesap(ct,GA.gun),sure:GA.gun,tur:t.tur,en:t.en||0,boy:t.boy||0,ilkBoyut:dosya.size,boyut:dosya.size,koru:0,izin:0,rol,sira:sonSira(dp,soru),durum:'ham',oz,silT:0};
  HAMLAR.set(g.id,dosya);const blob=new Blob([b],{type:t.tur});
  try{return await dp.gorselYaz(g,blob)}catch(e){
    /* depoya yazılamadı: görsel yalnız bu oturumda, bellekte durur ve ekranda açıkça söylenir. localStorage'a yazılmaz. */
    const x={...g,pid:PID,bellek:blob,hataT:kotaMi(e)?'kota':'depo'};dp.G.set(x.id,x);dp.sira=null;return x}}
async function hamIsle(id){const dp=DP(),g=dp.G.get(id);if(!g||g.durum!=='ham')return g;const blob=g.bellek||await dp.dosya(id);if(!blob)throw new GorselHata('Görsel depoda bulunamadı.');
  const b=new Uint8Array(await blob.arrayBuffer()),t=gorselDenetle(b),c=await gorselCoz(blob,t.tur);
  try{return await gorselYerles(id,await gorselIsle(c,null,GA.kal,{...t,b}))}finally{c.birak()}}
/* işlenmiş görüntüyü aynı kimlikle yazar; ilk kayıt zamanı ve bitiş değişmez */
async function gorselYerles(id,y){const dp=DP(),g=dp.G.get(id);if(!g)return null;const n={...g,durum:'hazir',tur:y.tur,en:y.en,boy:y.boy,boyut:y.blob.size};urlBirak(id);
  if(g.bellek){dp.G.set(id,{...n,bellek:y.blob});dp.sira=null;return dp.G.get(id)}
  return dp.gorselYaz(n,y.blob)}
/* belleğe düşmüş görselleri yeniden depoya yazmayı dener */
async function bellektenYaz(soru){const dp=DP();for(const g of dp.gorseller(soru).filter(g=>g.bellek)){const{bellek,hataT,...x}=g;await dp.gorselYaz(x,bellek)}}
