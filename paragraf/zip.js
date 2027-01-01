/* ===== küçük ZIP yazıcı ve okuyucu =====
   Kütüphane eklememek için. Görseller zaten sıkıştırılmış olduğundan dosyalar sıkıştırılmadan (yöntem 0) konur.
   Okurken yöntem 8'i de açar: kullanıcı ZIP'i açıp yeniden paketlemiş olabilir. */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^c>>>1:c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xffffffff;for(let i=0;i<b.length;i++)c=CRCT[(c^b[i])&255]^c>>>8;return(c^0xffffffff)>>>0};
/* l: [{ad, blob}]. Dosyalar tek tek okunur; hepsi birden belleğe alınmaz. */
async function zipYap(l,ilerle){const p=[],m=[];let y=0;const d=new Date,sa=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,gn=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
  for(const[i,x]of l.entries()){const ad=new TextEncoder().encode(x.ad),b=new Uint8Array(await x.blob.arrayBuffer()),c=crc32(b),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(10,sa,true);h.setUint16(12,gn,true);h.setUint32(14,c,true);h.setUint32(18,b.length,true);h.setUint32(22,b.length,true);h.setUint16(26,ad.length,true);
    const k=new DataView(new ArrayBuffer(46));k.setUint32(0,0x02014b50,true);k.setUint16(4,20,true);k.setUint16(6,20,true);k.setUint16(8,0x800,true);k.setUint16(12,sa,true);k.setUint16(14,gn,true);k.setUint32(16,c,true);k.setUint32(20,b.length,true);k.setUint32(24,b.length,true);k.setUint16(28,ad.length,true);k.setUint32(42,y,true);
    p.push(h.buffer,ad,x.blob);m.push(k.buffer,ad);y+=30+ad.length+b.length;if(ilerle)ilerle(i+1,l.length)}
  const mb=m.reduce((a,x)=>a+x.byteLength,0),s=new DataView(new ArrayBuffer(22));s.setUint32(0,0x06054b50,true);s.setUint16(8,l.length,true);s.setUint16(10,l.length,true);s.setUint32(12,mb,true);s.setUint32(16,y,true);
  return new Blob([...p,...m,s.buffer],{type:'application/zip'})}
async function zipOku(f){const bayt=async(a,b)=>new Uint8Array(await f.slice(a,b).arrayBuffer()),n=f.size,ku=await bayt(Math.max(0,n-65557),n),dv=new DataView(ku.buffer);let i=ku.length-22;while(i>=0&&dv.getUint32(i,true)!==0x06054b50)i--;
  if(i<0)throw new Error('ZIP dosyası eksik ya da bozuk.');const say=dv.getUint16(i+10,true),mb=dv.getUint32(i+12,true),my=dv.getUint32(i+16,true);if(my+mb>n||say>20000)throw new Error('ZIP dosyası eksik ya da bozuk.');
  const m=await bayt(my,my+mb),v=new DataView(m.buffer),D=new Map;let j=0;
  for(let k=0;k<say;k++){if(j+46>m.length||v.getUint32(j,true)!==0x02014b50)throw new Error('ZIP dosyasının içindekiler listesi bozuk.');const al=v.getUint16(j+28,true),ad=new TextDecoder().decode(m.subarray(j+46,j+46+al));D.set(ad,{yon:v.getUint16(j+10,true),crc:v.getUint32(j+16,true),kb:v.getUint32(j+20,true),b:v.getUint32(j+24,true),y:v.getUint32(j+42,true)});j+=46+al+v.getUint16(j+30,true)+v.getUint16(j+32,true)}
  return{adlar:[...D.keys()],async al(ad,enFazla){const e=D.get(ad);if(!e)return null;if(e.b>enFazla)throw new Error(ad+' beklenenden büyük.');const h=await bayt(e.y,e.y+30),hv=new DataView(h.buffer);if(h.length<30||hv.getUint32(0,true)!==0x04034b50)throw new Error(ad+' okunamadı.');
    const b0=e.y+30+hv.getUint16(26,true)+hv.getUint16(28,true);let b=await bayt(b0,b0+e.kb);
    if(e.yon===8){if(!window.DecompressionStream)throw new Error('Bu tarayıcı sıkıştırılmış ZIP açamıyor. Yedeğin indirdiğin özgün halini kullan.');b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}else if(e.yon!==0)throw new Error('ZIP sıkıştırma yöntemi desteklenmiyor.');
    if(b.length!==e.b||crc32(b)!==e.crc)throw new Error(ad+' bozuk.');return b}}}
