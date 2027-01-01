/* ===== Ofis ekranları ===== */
const kacis=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const YOL={ev:'M3 11l9-8 9 8v10h-7v-7h-4v7H3z',ara:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',fikir:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4',video:'M3 5h18v14H3z M9 9l6 3-6 3z',ekip:'M4 20v-2a6 6 0 0 1 12 0v2M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M18 4q5 3 0 6M19 14q3 1 3 6',ay:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11',takvim:'M3 6h18v15H3zM7 3v6M17 3v6M3 11h18',posta:'M4 5h16v14H4zM4 6l8 7 8-7',artis:'M3 19l6-7 4 3 8-10M15 5h6v6',dunya:'M3 12h18M12 3v18',metin:'M4 5h16v14H4zM8 9h8M8 13h5',oynat:'M6 5l12 7-12 7z',
  ayar:'M4 7h9M17 7h3M4 17h3M11 17h9M17 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',diger:'M5 12h.01M12 12h.01M19 12h.01',sahne:'M3 4h8v7H3zM13 4h8v7h-8zM3 14h8v6H3zM13 14h8v6h-8z',resim:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M16 9h.01',ses:'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3M5 11a7 7 0 0 0 14 0M12 18v3',kurgu:'M6 8.500 20 18M6 15.500 20 6M8 7a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0M8 17a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0',onay:'M4 12l5 6L20 6',yayin:'M12 16V4M7 9l5-5 5 5M4 20h16',ok:'M6 9l6 6 6-6',bag:'M9 15l6-6M8 11l-3 3a3.500 3.500 0 0 0 5 5l3-3M16 13l3-3a3.500 3.500 0 0 0-5-5l-3 3'};
const simge=(k,c='')=>`<svg class="${c}" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='diger'?3.4:1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${YOL[k]}"/></svg>`;
const LOGO_O='<svg class="lg" viewBox="0 0 72 40" aria-hidden="true"><circle cx="50" cy="14" r="11" fill="var(--cf58a35)"/><path d="M2 34 20 18l8 6L42 9l9 9 5-3 14 19-16-12-5 3-7-6-13 14-9-6z" fill="currentColor"/></svg>';
const DAG='<svg viewBox="0 0 320 125" aria-hidden="true"><circle cx="209" cy="63" r="39" fill="var(--cf58a35)"/><path fill="var(--cf9d3a8)" d="M0 80Q60 47 180 94T330 40V130H0"/><path fill="var(--cea9159)" d="M0 108L90 49 162 97 248 64 320 98V130H0"/><path fill="var(--ca8431a)" d="M0 125L60 95 99 117 165 78 208 98 276 83 320 106V130H0"/></svg>';
/* geniş kartta aynı dağlar iki yana aynalanarak uzar, ay ve oranlar bozulmaz */
const DAG_GENIS=(()=>{const y=DAG.slice(DAG.indexOf('<path fill="var(--cea9159)'),-6);return '<svg viewBox="-320 0 960 125" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="209" cy="63" r="39" fill="var(--cf58a35)"/><path fill="var(--cf9d3a8)" d="M-320 90Q-220 44-110 74T0 80Q60 47 180 94C240 117 290 62 345 62S470 98 530 80 620 62 640 74V130H-320z"/><g transform="scale(-1 1)">'+y+'</g><g transform="translate(640) scale(-1 1)">'+y+'</g>'+y+'</svg>'})();
const KIYI=`<svg class="art" viewBox="0 0 480 207" aria-hidden="true"><defs><linearGradient id="gok" x2="0" y2="1"><stop stop-color="var(--cef9458)"/><stop offset="1" stop-color="var(--cffdfae)"/></linearGradient></defs><path fill="url(#gok)" d="M0 0h480v110H0z"/><g class="night" fill="white" opacity=".78">${[18,65,112,159,206,253,300,347,394,441].map((x,i)=>`<circle cx="${x}" cy="${[7,34,9,36,11,38,13,40,15,42][i]}" r="${[.7,1,1.45][i%3]}"/><circle cx="${x+9}" cy="${[20,47,22,49,24,51,26,53,28,55][i]}" r="${[1,1.45,.7][i%3]}"/>`).join('')}</g><circle class="ay" fill="var(--cfff1b4)" cx="327" cy="79" r="50"/><path fill="var(--cb45d38)" d="M0 27l61 23 25 18 29-2 37 20 56 13H0"/><path fill="var(--c164f51)" d="M0 54l68 21 22 19 64 9H0"/><path fill="var(--c2a8580)" d="M0 98h480v109H0z"/><path fill="var(--cf9bd82)" d="M0 118Q240 114 480 198v10H0z"/><path fill="var(--cfcedcb)" d="M0 114q184 5 293 28t187 28v30q-74-20-200-49T0 120"/><path fill="var(--c65b4a0)" d="M0 110q240 2 480 49v22Q233 118 0 117"/><path stroke="var(--glint,#ffe2a7)" stroke-width="3" d="M287 103h77m-70 6h52m-34 7h46m-62 6h33m-9 8h23m-124-23h39m132 3h68m-88 16h40"/><path stroke="var(--c483122)" stroke-width="2" fill="none" d="M174 46q9-2 14 5 4-8 14-9m13-13q7-1 11 4 3-6 9-6"/><g fill="var(--cae5934)" transform="rotate(-16 180 175)">${[0,1,2,3,4].map(i=>`<ellipse cx="${80+i*29}" cy="${161+25*(i%2)}" rx="11" ry="5"/><circle cx="${94+i*29}" cy="${161+25*(i%2)}" r="3"/>`).join('')}</g></svg>`;

const PID=window.__PID||'p1',ALAN=ofisAnahtar('alan',PID);
const VERI=veriKur({depo:localStorage,pid:PID,getir:(...a)=>fetch(...a),demo:DEMO,kimlik:null});
const ev=document.createElement('div');ev.id='ofis';
const golge=ev.attachShadow({mode:'open'});
golge.innerHTML='<style>'+OFIS_CSS+'</style><div id="kok"></div><dialog id="kutu"></dialog><div class="bildiri" role="status"></div>';
document.body.appendChild(ev);
const kok=golge.getElementById('kok'),kutu=golge.getElementById('kutu'),bildiriE=golge.querySelector('.bildiri');
let sayfa='bugun',sira=0,bz;
const sz={nisTur:'hepsi',nisDurum:'aktif',nisAra:'',nisSon:20,arSek:'nisler',rakAra:'',rakSon:30,fDurum:'hepsi',fAra:'',fSira:'puan',raSek:'gunluk'};
const bildir=m=>{bildiriE.textContent=m;bildiriE.classList.add('on');clearTimeout(bz);bz=setTimeout(()=>bildiriE.classList.remove('on'),2600)};
/* kaydedilemeyen değişiklik varken her ekranın üstünde durur */
const depoNot=()=>VERI.bekleyen?`<div class="fark" id="depo" role="alert"><b>Son değişikliğin kaydedilemedi.</b> Tarayıcının depolama alanı dolu olabilir. Değişiklik silinmedi, ama sayfayı kapatırsan kaybolur.<div class="pills"><button class="pill" data-e="yedekAl">Yedeği indir</button><button class="pill" data-e="depoTekrar">Yeniden dene</button></div></div>`:'';
const yaz=f=>{const r=VERI.yaz(f);if(!r){ciz();bildir('Kaydedilemedi. Değişiklik bekletiliyor.')}return r};
const YAZ_HATA='Kaydedilemedi, depolama alanı dolu olabilir. Yazdıkların duruyor: yer açıp yeniden dene veya yedeği indir.';
const tarih=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}):'—'};
const sayi=n=>typeof n==='number'&&isFinite(n)?n.toLocaleString('tr-TR'):'—';
const ad=(l,k)=>(l.find(x=>x[0]===k)||[,k])[1];

/* --- ortak parçalar --- */
const satir=(s,b,alt,e,sag='')=>`<button class="entry" data-e="${kacis(e)}"><i>${simge(s)}</i><span>${kacis(b)}<small>${kacis(alt)}</small></span><b>${kacis(sag)}</b><em>›</em></button>`;
const duz=(s,b,alt,sag='')=>`<div class="entry"><i>${simge(s)}</i><span>${kacis(b)}<small>${kacis(alt)}</small></span>${sag?`<b class="sol">${kacis(sag)}</b>`:''}</div>`;
const not=(b,m,e='')=>`<div class="note"><h3>${kacis(b)}</h3><p>${kacis(m)}</p>${e}</div>`;
const haplar=(l,sec,is)=>`<div class="pills">${l.map(([k,a])=>`<button class="pill${k===sec?' sel':''}" aria-pressed="${k===sec}" data-e="${is}:${k}">${kacis(a)}</button>`).join('')}</div>`;
const bilgi=l=>`<dl class="bilgi">${l.map(([a,b])=>`<dt>${kacis(a)}</dt><dd>${kacis(b??'—')}</dd>`).join('')}</dl>`;
const baglanNot=()=>not('Kaynak bağlantısı bekleniyor','Araştırma sistemi henüz bağlı değil. Bağlanana kadar ölçüm, fikir ve rapor gösterilmez.','<button class="link" data-e="git:ayarlar">Bağlantı ayarına bak →</button>');
/* Bir bölümün dört hali (bekliyor, hata, boş, dolu) tek yerde çizilir. */
function bolum(b,ciz,bos='Henüz kayıt yok.',kisa=true){const s=VERI.bak(b);
  if(s.d==='bekle')return '<div class="bekle" role="status" aria-label="Yükleniyor"></div>';
  if(s.d==='hata'){if(s.kod==='baglanti-yok')return kisa?'<p class="mut">Bağlantı kurulunca burada görünür.</p>':baglanNot();
    if(s.kod==='desteklenmiyor')return `<p class="mut">${kacis(s.m)}</p>`;
    return not('Veri alınamadı',s.m,'<button class="link" data-e="yenile">Yeniden dene</button>')}
  try{if(Array.isArray(s.v)&&!s.v.length)return `<p class="mut">${kacis(bos)}</p>`;return ciz(s.v)}
  catch(e){return not('Veri okunamadı','Araştırma sistemi beklenmeyen bir biçimde veri gönderdi.','<button class="link" data-e="yenile">Yeniden dene</button>')}}
const say=(b,f)=>{const s=VERI.bak(b);try{return s.d==='tamam'?sayi(f(s.v)):'—'}catch(e){return '—'}};
const taslaklar=()=>VERI.tur==='demo'?[]:VERI.k.nisler;
const izgara=(l,r)=>`<div class="grid"><div>${l}</div><div class="right">${r}</div></div>`;

function kadran(){let g='';const p=(a,r)=>(180+r*Math.sin(a*Math.PI/180)).toFixed(2)+' '+(180-r*Math.cos(a*Math.PI/180)).toFixed(2);
  for(let i=0;i<60;i++)g+=`<path d="M${p(i*6,171)}L${p(i*6,i%5?167:161)}" stroke="var(--ink)" opacity=".65" stroke-width="${i%5?1:2}"/>`;
  const koyu=VERI.k.tema!=='acik';
  PLAN.forEach((o,i)=>{const a=i*120,b=a+119,x=[273,180,87][i],y=[117,280,117][i];g+=`<path fill="${['var(--cfbd6b5)','var(--c145756)','var(--cf6b078)'][i]}" d="M${p(a,154)}A154 154 0 0 1 ${p(b,154)}L${p(b,70)}A70 70 0 0 0 ${p(a,70)}Z"/><g text-anchor="middle" fill="${koyu||i===1?'#fff':'var(--c341b0e)'}"><text x="${x}" y="${y}" font-size="20" font-family="Georgia,serif" font-weight="bold">${o.saat}</text><text x="${x}" y="${y+19}" font-size="13">${o.ad}</text></g>`});
  return `<svg class="dial" viewBox="0 0 360 360" role="img" aria-label="Planlanan saatler: ${PLAN.map(o=>o.saat+' '+o.ad).join(', ')}"><circle cx="180" cy="180" r="174" fill="var(--card)" stroke="var(--ink)" stroke-width="4"/>${g}<g text-anchor="middle" fill="var(--ink)"><text x="180" y="179" font-family="Georgia,serif" font-size="30" font-weight="bold">Sabah</text><text x="180" y="199" font-size="13">İstanbul</text></g></svg>`}

/* --- satırlar --- */
const fikirSatir=f=>satir('fikir',f.baslik,[FIKIR_DURUM[f.durum]||f.durum,f.nis].filter(Boolean).join(' · '),'fikir:'+f.id,f.puan!=null?f.puan+' puan':'');
const raporAd=r=>({gunluk:'Günlük rapor',haftalik:'Haftalık rapor',aylik:'Aylık değerlendirme'})[r.tur]||r.tur;
const raporSatir=r=>satir('posta',raporAd(r),tarih(r.donem)+(r.sentetik?' · Örnek veri':''),'rapor:'+r.rapor_id);
const nisSatir=(n,yerel)=>satir({izleme:'oynat',kesif:'ara'}[n.tur]||'metin',n.ad,[ad(DILLER,n.dil),n.tur==='kesif'?'Keşif':'İzleme',n.durum!=='aktif'&&(NIS_DURUM[n.durum]||n.durum),yerel&&'Taslak, bu cihazda'].filter(Boolean).join(' · '),(yerel?'taslak:':'nis:')+n.nis_id,n.tur==='kesif'?'':(n.kanal??(n.kanallar||[]).length)+' kanal');
const gorevSatir=g=>duz('takvim',(nisAd(g.nis_id))+' · keşif',tarih(g.donem)+(g.neden?' · '+g.neden:''),GOREV_DURUM[g.durum]||g.durum);
const nisAd=id=>{const s=VERI.bak('nisler'),n=s.d==='tamam'&&Array.isArray(s.v)&&s.v.find(x=>x.nis_id===id);return n?n.ad:id};
const trendSatir=t=>duz('artis',t.baslik,[t.nis,t.not].filter(Boolean).join(' · '));
const planDurum=()=>VERI.tur==='canli'&&VERI.bak('durum').d==='tamam'?(VERI.bak('durum').v.durduruldu?'Otomasyon durduruldu':'Planlanan saatler'):'Planlanan saatler · '+(VERI.tur==='demo'?'Örnek':'Bağlantı yok');
const akis=()=>'<h2>Günün akışı</h2>'+satir('takvim','Sabah planı','08.00 – 09.00 · '+planDurum(),'plan')+satir('posta','Günlük rapor','Telegram ve e-posta','git:raporlar')+satir('ekip','Ekip durumu',AJANLAR.length+' uzman · Canlı durum bilinmiyor','git:ajanlar');
const fikirler=()=>bolum('fikirler',v=>v.slice(0,5).map(fikirSatir).join(''),'Henüz aktarılmış fikir yok.');
const bekleyen=v=>v.filter(f=>f.durum==='inceleme').sort((a,b)=>(b.puan||0)-(a.puan||0));

/* --- bölümler: {id, ad, simge, gerek: okunacak veriler, ciz} --- */
const BOLUMLER=[
{id:'bugun',ad:'Bugün',simge:'ev',gerek:['fikirler','nisler','rakipler','kesif','trendler','raporlar','durum'],ciz(){const m=VERI.k.mod,fs=VERI.bak('fikirler'),ilk=fs.d==='tamam'?bekleyen(fs.v):[];
  const ust=`<div class="tabs" role="group" aria-label="Bugün görünümü">${['1 · Plan','2 · Editör','3 · Keşif'].map((s,i)=>`<button class="${m===i?'active':''}" aria-pressed="${m===i}" data-e="mod:${i}">${s}</button>`).join('')}</div>`;
  const yok=VERI.tur==='yok'?baglanNot():fs.d==='hata'&&fs.kod!=='desteklenmiyor'?not('Veri alınamadı',fs.m,'<button class="link" data-e="yenile">Yeniden dene</button>'):not('İnceleme bekleyen fikir yok',fs.d==='hata'?fs.m:'Yeni fikir geldiğinde burada görünür.');
  const govde=[()=>izgara(`<div class="orta"><h2>Sabah planı</h2>${kadran()}<button class="pill" data-e="plan">${planDurum()}</button></div>`,(ilk.length?`<div class="note"><span class="eyebrow">SIRADA</span><h3>${ilk.length} fikir seni bekliyor</h3><p>${kacis(ilk[0].baslik)}</p><button class="cta" data-e="git:fikirler">Fikirlere git →</button></div>`:yok)+akis()),
   ()=>izgara(ilk.length?`<article class="card">${KIYI}<span class="eyebrow">EDİTÖRÜN SEÇİMİ · ${kacis(String(ilk[0].nis||'').toLocaleUpperCase('tr'))}</span><h1>${kacis(ilk[0].baslik)}</h1><p>${kacis(ilk[0].ozet)}</p><button class="cta" data-e="fikir:${kacis(ilk[0].id)}">Taslağı incele →</button></article>`:`<article class="card">${KIYI}${yok.replace('class="note"','class="note" style="margin:0"')}</article>`,'<h2>Fikir defteri</h2>'+fikirler()),
   ()=>izgara(nisKart(true),akis()+'<h3>Fikir defteri</h3>'+fikirler())][m]();
  const t=taslaklar().filter(n=>n.durum==='aktif').length;
  return ust+govde+izgara(`<h2>Günlük araştırma özeti</h2><div class="sayi"><div><b>${VERI.tur==='yok'?'—':say('nisler',v=>v.filter(n=>n.durum==='aktif').length)}</b><small>aktif niş</small></div><div><b>${say('rakipler',v=>v.length)}</b><small>rakip kanal</small></div><div><b>${say('kesif',v=>v.filter(g=>g.durum==='bekliyor').length)}</b><small>bekleyen keşif</small></div><div><b>${say('fikirler',v=>bekleyen(v).length)}</b><small>bekleyen fikir</small></div></div>
    <h3>Bekleyen görevler</h3>${t?satir('ara',t+' taslak niş sisteme aktarılmayı bekliyor','Bu cihazda kayıtlı','git:arastirma'):''}${bolum('kesif',v=>{const b=v.filter(g=>['bekliyor','calisiyor'].includes(g.durum));return b.length?b.slice(0,5).map(gorevSatir).join(''):'<p class="mut">Bekleyen görev yok.</p>'},'Bekleyen görev yok.')}
    <h3>Önemli gelişmeler</h3>${bolum('trendler',v=>v.slice(0,4).map(trendSatir).join(''),'Yeni gelişme yok.')}`,
   `<h2>Departmanlar</h2>${DEPARTMANLAR.slice(0,4).map(depSatir).join('')}<button class="link" data-e="git:uretim">Tüm departmanlar →</button><h3>Son raporlar</h3>${bolum('raporlar',v=>v.slice(0,3).map(raporSatir).join(''),'Henüz rapor yok.')}`)}},

{id:'arastirma',ad:'Araştırma',simge:'ara',gerek:['nisler','rakipler','trendler','kesif','gecmis'],ciz(){const s=sz.arSek;
  return '<h1>Araştırma merkezi</h1>'+haplar([['nisler','Nişler'],['rakipler','Rakip kanallar'],['trendler','Trendler'],['kesif','Keşif görevleri'],['gecmis','Geçmiş']],s,'arSek')+
  ({nisler:()=>nisKart(false),
    rakipler:()=>`<input class="ara" type="search" data-g="rakAra" placeholder="Kanal ara" aria-label="Kanal ara" value="${kacis(sz.rakAra)}"><div id="rakl">${rakipListe()}</div>`,
    trendler:()=>bolum('trendler',v=>v.map(trendSatir).join(''),'Son günlük raporda öne çıkan gelişme yok.',false),
    kesif:()=>bolum('kesif',v=>v.map(gorevSatir).join(''),'Keşif görevi yok.',false)+'<p class="mut">Keşif görevini buradan başlatma henüz yok. Ajanı araştırma sisteminde sen başlatırsın.</p>',
    gecmis:()=>bolum('gecmis',v=>v.map(g=>g.bozuk?duz('metin',g.kimlik,'Kayıt okunamadı'):satir('metin',g.konu||g.kimlik,[g.tur,tarih(g.tarih)].filter(Boolean).join(' · '),'gecmis:'+g.kimlik)).join(''),'Araştırma geçmişi boş.',false)})[s]()}},

{id:'fikirler',ad:'Fikirler',simge:'fikir',gerek:['fikirler'],ciz(){
  if(VERI.bak('fikirler').d!=='tamam')return '<h1>Fikir defteri</h1>'+bolum('fikirler',()=>'','',false);
  return `<h1>Fikir defteri</h1><input class="ara" type="search" data-g="fAra" placeholder="Fikir ara" aria-label="Fikir ara" value="${kacis(sz.fAra)}">`+haplar([['hepsi','Tümü'],...Object.entries(FIKIR_DURUM)],sz.fDurum,'fDurum')+`<label>Sıralama<select data-g="fSira"><option value="puan"${sz.fSira==='puan'?' selected':''}>Puana göre</option><option value="guven"${sz.fSira==='guven'?' selected':''}>Güven düzeyine göre</option></select></label><div id="fikl">${fikirListe()}</div>`}},

{id:'uretim',ad:'Üretim',simge:'video',gerek:[],ciz:()=>`<h1>Üretim</h1><article class="card"><div class="ust"><span class="eyebrow">DEPARTMANLAR</span><h2 style="margin:8px 0 6px">${DEPARTMANLAR.filter(d=>d.durum==='planlaniyor').length} departman planlanıyor</h2><small>Kurulan departman burada kendi işlerini gösterecek.</small>${DAG_GENIS}</div>${DEPARTMANLAR.filter(d=>d.id!=='arastirma').map(depSatir).join('')}</article>`},

{id:'ajanlar',ad:'Ajanlar',simge:'ekip',gerek:['ajanlar'],ciz(){const s=VERI.bak('ajanlar');
  return '<h1>Ajanlar</h1>'+(s.d==='tamam'?'':bolum('ajanlar',()=>'','',false))+ajanListe().map(a=>{const p=ajanVeri(a.id);return satir('ekip',a.ad,[a.is,'Canlı durum bilinmiyor'].filter(Boolean).join(' · '),'ajan:'+a.id,p?sayi(p.gorev)+' görev':'')}).join('')+'<p class="mut">Ajanlar buradan başlatılmaz. Çalışma durumu, araştırma sistemi bu bilgiyi vermeye başlayınca görünür.</p>'}},

{id:'raporlar',ad:'Raporlar',simge:'posta',genis:1,gerek:['raporlar','arsiv','durum'],ciz(){const s=sz.raSek;
  const gd=k=>{const d=VERI.bak('durum');if(VERI.tur==='demo')return 'Örnek görünüm · Gönderim yapılmaz';if(d.d==='bekle')return 'Yükleniyor';if(d.d!=='tamam'||!nesne(d.v))return 'Bağlantı yok · Durum bilinmiyor';const r=VERI.bak('raporlar'),g=r.d==='tamam'&&Array.isArray(r.v)?r.v.flatMap(x=>x.gonderim||[]).find(x=>x.kanal===k):null;return (d.v.canli_gonderim?'Gönderim açık':'Gönderim kapalı')+(g?' · Son: '+(GOREV_DURUM[g.durum]||g.durum):'')};
  return '<h1>Raporlar ve bildirimler</h1>'+izgara(haplar([['gunluk','Günlük'],['haftalik','Haftalık'],['arsiv','Arşiv'],['gonderim','Gönderim geçmişi']],s,'raSek')+
   (s==='arsiv'?bolum('arsiv',v=>v.map(r=>satir('metin',String(r.dosya).split('/').pop(),[r.tur,r.asama,tarih(r.eklendi)].filter(Boolean).join(' · '),'arsivr:'+r.dosya)).join(''),'Arşivde rapor yok.',false)
   :s==='gonderim'?bolum('raporlar',v=>v.flatMap(r=>(r.gonderim||[]).map(g=>duz('posta',raporAd(r)+' · '+(g.kanal==='telegram'?'Telegram':'E-posta'),tarih(r.donem)+(g.son_hata?' · '+g.son_hata:''),GOREV_DURUM[g.durum]||g.durum))).join('')||'<p class="mut">Henüz gönderim yok.</p>','Henüz gönderim yok.',false)
   :bolum('raporlar',v=>v.filter(r=>r.tur===s).map(raporSatir).join('')||'<p class="mut">Bu türde rapor yok.</p>','Henüz rapor yok.',false)),
   '<h2>Bildirim kanalları</h2>'+duz('yayin','Telegram',gd('telegram'))+duz('posta','E-posta',gd('eposta'))+'<p class="mut">Ofis mesaj göndermez. Gönderimi araştırma sistemi yapar.</p>')}},

{id:'performans',ad:'Performans',simge:'artis',genis:1,gerek:['ajanlar','kota','gorevler'],ciz(){
  const kul=(v,t)=>(v.kullanim||[]).filter(x=>x.tur===t).reduce((a,x)=>a+(+x.miktar||0),0);
  return '<h1>Performans ve maliyet</h1>'+(VERI.tur==='yok'?baglanNot():'')+izgara(`<h2>Ajan bazlı token</h2>${bolum('ajanlar',v=>{const m=Math.max(1,...v.map(a=>+a.token||0));return v.map(a=>`<div class="olcu"><p><span>${kacis(ajanAd(a.ajan))}</span><b>${sayi(a.token)}</b></p><i><u style="width:${(+a.token||0)/m*100}%"></u></i>${a.token_olculemeyen_tur?`<small>${sayi(a.token_olculemeyen_tur)} turda token ölçülemedi</small>`:''}</div>`).join('')+`<p class="mut">Toplam ${sayi(v.reduce((t,a)=>t+(+a.token||0),0))} token</p>`})}
   <h3>Görev süreleri</h3>${bolum('gorevler',v=>v.slice(0,8).map(g=>duz('takvim',String(g.is_adi).replace(/^./,c=>c.toLocaleUpperCase('tr')),tarih(g.donem)+' · '+(GOREV_DURUM[g.durum]||g.durum),sureYaz(g))).join(''),'Görev kaydı yok.')}`,
   `<h2>API kotası</h2>${bolum('kota',v=>bilgi([['Son 7 gün',sayi(kul(v,'kota'))+' birim'],...Object.entries(v.kaynak_kalan||{}).map(([k,n])=>[k+' bugün kalan',n===null?'Sınırsız':sayi(n)]),['Otomasyon tokenı',sayi(kul(v,'token'))]]))}<h3>Kredi tüketimi</h3><p class="mut">Ozillo ve Claude kredisi araştırma sisteminden ölçülemiyor.</p>`)}},

{id:'ayarlar',ad:'Ayarlar',simge:'ayar',genis:1,gerek:['durum','hatalar'],ciz(){const k=VERI.k,ot=(l,s)=>l.map(([a,b])=>`<option value="${a}"${a===s?' selected':''}>${b}</option>`).join('');
  const d=VERI.bak('durum'),h=VERI.bak('hatalar'),bag={yok:'Bağlı değil',demo:'Örnek veri açık',canli:d.d==='tamam'?'Bağlı':d.d==='bekle'?'Deneniyor':'Hata: '+d.m}[VERI.tur];
  return '<h1>Ofis ayarları</h1>'+izgara(`<article class="card"><h2>Veri bağlantısı</h2>${bilgi([['Durum',bag],['Adres',k.adres||'Yazılmadı']])}<form data-f="adres" style="margin-top:16px"><label>Araştırma sisteminin adresi<input name="adres" inputmode="url" autocomplete="off" placeholder="http://127.0.0.1:PORT" value="${kacis(k.adres)}"></label><p class="hatam" role="alert"></p><button class="cta">Kaydet ve dene</button></form><p class="mut">Araştırma sisteminin sunucusu henüz kurulmadı. Kurulunca adresi buraya yazman yeterli. Şifre veya API anahtarı yazma.</p>
    <label class="sec">Örnek veriyi göster<input type="checkbox" data-c="demo"${k.demo?' checked':''}></label></article>
   <article class="card"><h2>Araştırma tercihleri</h2><p class="mut">Yeni niş eklerken hazır gelen değerler.</p><label>Dil<select data-c="arastirma.dil">${ot(DILLER,k.arastirma.dil)}</select></label><label>Video biçimi<select data-c="arastirma.format">${ot([['short','Shorts'],['long','Uzun video']],k.arastirma.format)}</select></label><label>Takip sıklığı<select data-c="arastirma.siklik">${ot(SIKLIK,k.arastirma.siklik)}</select></label></article>`,
  `<article class="card"><h2>Ofis görünümü</h2>${haplar([['koyu','Koyu Okyanus'],['acik','Açık Okyanus']],k.tema,'tema')}<p class="mut">Yalnız Ofis değişir. Hayat'ın görünümü aynı kalır.</p></article>
   <article class="card"><h2>Bildirim tercihleri</h2>${[['gunluk_telegram','Günlük rapor · Telegram'],['gunluk_eposta','Günlük rapor · E-posta'],['haftalik_telegram','Haftalık rapor · Telegram'],['haftalik_eposta','Haftalık rapor · E-posta']].map(([a,b])=>`<label class="sec">${b}<input type="checkbox" data-c="bildirim.${a}"${k.bildirim[a]?' checked':''}></label>`).join('')}<p class="mut">Şimdilik yalnız tercihin saklanır. Gönderim bağlı olmadığı için bildirim gelmez.</p></article>
   <article class="card"><h2>Sistem sağlığı</h2>${bilgi([['Tarayıcı kaydı',kayitSaglam()&&!VERI.bekleyen?'Çalışıyor':'Yazılamıyor'],['Ofis kaydı',VERI.bozuk?'Bir kısmı okunamadı ('+VERI.sorun.length+'), özgün hali saklandı':Math.max(1,Math.round(JSON.stringify(k).length/1024))+' KB'],['Araştırma sistemi',bag],['Değişiklik gönderme',VERI.tur==='canli'?VERI.yazabilir?'Açık':'Kapalı, güvenli giriş yok':'Bağlantı yok'],['Otomasyon',VERI.tur==='canli'&&d.d==='tamam'&&nesne(d.v)?(d.v.durduruldu?'Durduruldu':'Açık'):'Bilinmiyor'],['Son hatalar',VERI.tur==='canli'&&h.d==='tamam'&&Array.isArray(h.v)?h.v.length+' kayıt':'Bilinmiyor']])}</article>
   <article class="card"><h2>Ofis yedeği</h2><p class="mut">Hayat yedeği ve eşitlemesi Ofis'i içermez. Ofis ayarların ve taslak nişlerin için ayrı yedek al.</p><div class="pills"><button class="cta iki" data-e="yedekAl">Yedeği indir</button><button class="cta iki" data-e="yedekSec">Yedekten dön</button>${VERI.onceki()?'<button class="cta iki" data-e="oncekiSec">Önceki kayda dön</button>':''}</div><input type="file" accept=".json,application/json" data-c="yedek" hidden></article>`)}}];

const depSatir=d=>duz(d.simge,d.ad,d.is,d.durum==='planlaniyor'?'Planlanıyor':VERI.tur==='canli'?(VERI.bak('durum').d==='tamam'?'Bağlı':'Bağlantı hatası'):VERI.tur==='demo'?'Örnek veri':'Bağlı değil');
const ajanListe=()=>{const s=VERI.bak('ajanlar'),v=s.d==='tamam'&&Array.isArray(s.v)?s.v:[];return [...AJANLAR,...v.filter(x=>x.ajan&&!AJANLAR.some(a=>a.id===x.ajan)).map(x=>({id:String(x.ajan),ad:String(x.ajan),is:''}))]};
const ajanVeri=id=>{const s=VERI.bak('ajanlar');return s.d==='tamam'&&Array.isArray(s.v)?s.v.find(x=>x.ajan===id):null};
const ajanAd=id=>(AJANLAR.find(a=>a.id===id)||{ad:id}).ad;
const sureYaz=g=>{const s=(Date.parse(g.bitti)-Date.parse(g.basladi))/1000;return s>0?(s>=60?Math.floor(s/60)+' dk ':'')+Math.round(s%60)+' sn':'Ölçülmedi'};
const kayitSaglam=()=>{try{const a=ofisAnahtar('deneme',PID);localStorage.setItem(a,'1');localStorage.removeItem(a);return true}catch(e){return false}};

function nisKart(kisa){const s=VERI.bak('nisler'),l=[...(s.d==='tamam'&&Array.isArray(s.v)?s.v:[]),...taslaklar()],iz=l.filter(n=>n.tur==='izleme'&&n.durum==='aktif').length,ke=l.filter(n=>n.tur==='kesif'&&n.durum==='aktif').length;
  return `<article class="card"><div class="ust"><span class="eyebrow">TAKİP VE KEŞİF</span><h1>${l.length||s.d==='tamam'?iz+ke+' araştırma alanı':'Araştırma alanları'}</h1><small>${l.length||s.d==='tamam'?`${iz} izleme alanı · ${ke} keşif alanı${VERI.tur==='yok'?' · Taslak':''}`:VERI.tur==='yok'?'Henüz niş eklenmedi':'Veri bekleniyor'}</small>${DAG_GENIS}</div>${haplar([['hepsi','Tümü'],['izleme','İzleme'],['kesif','Keşif']],sz.nisTur,'nisTur')}${kisa?'':haplar([['aktif','Aktif'],['duraklatildi','Duraklatıldı'],['arsiv','Arşiv']],sz.nisDurum,'nisDurum')+`<input class="ara" type="search" data-g="nisAra" placeholder="Niş ara" aria-label="Niş ara" value="${kacis(sz.nisAra)}">`}<div id="nisl">${nisListe(kisa)}</div><button class="cta" style="margin-top:16px" data-e="nisYeni">Niş ekle</button></article>`}
const uygun=(a,q)=>a.toLocaleLowerCase('tr').includes(q.trim().toLocaleLowerCase('tr'));
function nisListe(kisa){const f=n=>(sz.nisTur==='hepsi'||n.tur===sz.nisTur)&&(kisa?n.durum==='aktif':n.durum===sz.nisDurum&&uygun(n.ad,sz.nisAra)),s=VERI.bak('nisler');
  const a=(s.d==='tamam'&&Array.isArray(s.v)?s.v:[]).filter(f),t=taslaklar().filter(f),h=[...a.map(n=>[n,0]),...t.map(n=>[n,1])],son=kisa?5:sz.nisSon;
  return (s.d==='tamam'||s.kod==='baglanti-yok'?'':bolum('nisler',()=>''))+(h.length?h.slice(0,son).map(([n,y])=>nisSatir(n,y)).join('')+(h.length>son?`<button class="link" data-e="${kisa?'git:arastirma':'nisDaha'}">${kisa?'Tümünü gör →':h.length-son+' niş daha göster'}</button>`:''):s.d==='bekle'?'':`<p class="mut">${sz.nisAra&&!kisa?'Aramana uyan niş yok.':VERI.tur==='yok'&&!taslaklar().length?'Henüz niş yok. Ekleyeceğin niş, sistem bağlanana kadar bu cihazda taslak olarak durur.':'Bu görünümde niş yok.'}</p>`)}
function rakipListe(){const m=new Map(),s=VERI.bak('rakipler'),q=sz.rakAra;
  for(const n of taslaklar())if(n.durum!=='arsiv')for(const k of n.kanallar){const a=kanalAnahtar(k);m.set(a,[...(m.get(a)||[]),n.ad])}
  const t=[...m].filter(([a])=>uygun(a,q)).map(([a,n])=>duz('oynat',a,n.join(', ')+' · Taslak, bu cihazda'));
  const c=s.d==='tamam'&&Array.isArray(s.v)?s.v.filter(r=>uygun(String(r.kanal),q)).map(r=>duz('oynat',r.kanal,(r.nisler||[]).map(x=>nisAd(x.nis_id)).join(', ')+(r.engel?' · Engel: '+r.engel:''),r.son_olcum?'Son ölçüm '+tarih(r.son_olcum):'Ölçüm yok')):[];
  const h=[...c,...t];return (s.d==='tamam'||(s.kod==='baglanti-yok'&&h.length)?'':bolum('rakipler',()=>'','',false))+(h.length?h.slice(0,sz.rakSon).join('')+(h.length>sz.rakSon?`<button class="link" data-e="rakDaha">${h.length-sz.rakSon} kanal daha göster</button>`:''):s.d==='tamam'?`<p class="mut">${q?'Aramana uyan kanal yok.':'Rakip kanal yok. Nişi düzenleyip kanal ekleyebilirsin.'}</p>`:'')}
function fikirListe(){const g={yuksek:3,orta:2,dusuk:1};return bolum('fikirler',v=>v.filter(f=>(sz.fDurum==='hepsi'||f.durum===sz.fDurum)&&uygun([f.baslik,f.ozet,f.nis].join(' '),sz.fAra)).sort((a,b)=>sz.fSira==='guven'?(g[b.guven]||0)-(g[a.guven]||0):(b.puan||0)-(a.puan||0)).map(fikirSatir).join('')||'<p class="mut">Bu görünümde fikir yok.</p>','Henüz aktarılmış fikir yok.')}

/* --- çizim --- */
const BUGUN=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});
function etiket(){if(VERI.tur==='demo')return ['ornek','Örnek veri'];if(VERI.tur==='yok')return ['','Bağlantı yok'];const d=VERI.bak('durum').d;return d==='tamam'?['','Canlı']:d==='bekle'?['','Bağlanıyor']:['hata','Bağlantı hatası']}
function ciz(gir){const B=BOLUMLER.find(b=>b.id===sayfa)||BOLUMLER[0],[ec,ea]=etiket(),odak=golge.activeElement&&golge.activeElement.dataset&&golge.activeElement.dataset.e;
  ev.dataset.tema=VERI.k.tema;temaRengi();
  const marka=`<button class="brand" data-e="alanlar" aria-haspopup="dialog" aria-label="Çalışma alanı: Ofis. Değiştir">${LOGO_O}<span>Ofis</span>${simge('ok','ok')}</button>`,t=taslaklar().length;
  kok.innerHTML=`<aside>${marka}<nav aria-label="Ofis menüsü">${BOLUMLER.map(b=>`<button class="${[b.id===B.id&&'active',b.genis&&'genis'].filter(Boolean).join(' ')}"${b.id===B.id?' aria-current="page"':''} data-e="git:${b.id}">${simge(b.simge)}${b.ad}</button>`).join('')}</nav><div class="info"><h3>Çalışma alanı</h3><b>YouTube</b><p>${VERI.tur==='yok'?t?t+' taslak niş':'Niş yok':say('nisler',v=>v.length)+' alan'} · ${AJANLAR.length} uzman</p><button class="link" data-e="hayat">Hayat’a geç ↗</button></div><div class="scenery">${DAG}</div></aside>
  <main><section><header>${marka}<b class="date">${simge('takvim')}${BUGUN()}</b><div class="inline"><button class="tag ${ec}" data-e="kaynak">${ea}</button><button class="sym" aria-label="Ofis temasını değiştir" data-e="temaCevir">${simge('ay')}</button><button class="sym masa" aria-label="Raporlar" data-e="git:raporlar">${simge('posta')}</button><button class="sym mob" aria-label="Diğer bölümler" data-e="diger">${simge('diger')}</button></div></header>${VERI.tur==='demo'?'<p class="fark"><b>Örnek veri açık.</b> Aşağıdaki sayı, fikir ve raporlar uydurmadır.</p>':''}${depoNot()}<div${gir?' class="gir"':''}>${B.ciz()}</div><footer>${{yok:'Araştırma sistemi bağlı değil',demo:'Örnek veri · Gerçek ölçüm değildir',canli:'Araştırma sistemine bağlı adres: '+kacis(VERI.k.adres)}[VERI.tur]}</footer></section></main>`;
  if(odak){const y=[...kok.querySelectorAll('[data-e]')].find(x=>x.dataset.e===odak&&x.offsetParent);if(y)y.focus({preventScroll:true})}}
/* Çizer, eksik veriyi okur, gelince aynı sayfadaysak yeniden çizer. Yazı yazılırken sayfa yenilenmez. */
async function goster(gir,taze){if(!acik())return;const n=++sira;if(taze)VERI.yenile();ciz(gir);const B=BOLUMLER.find(b=>b.id===sayfa);
  if(VERI.tur==='yok')return;const g=[...new Set([...B.gerek,'durum','nisler'])].filter(b=>VERI.bak(b).d==='bekle');if(!g.length)return;
  await Promise.all(g.map(b=>VERI.oku(b)));if(n!==sira||!acik())return;
  const a=golge.activeElement;if(a&&kok.contains(a)&&a.matches('input,select,textarea')){a.addEventListener('blur',()=>{if(n===sira)setTimeout(()=>n===sira&&ciz())},{once:true});for(const [i,f] of [['nisl',()=>nisListe(false)],['rakl',rakipListe],['fikl',fikirListe]]){const e=golge.getElementById(i);if(e)e.innerHTML=f()}return}
  ciz()}
function git(s){if(kutu.open)kutu.close();sayfa=s;goster(true);scrollTo(0,0)}
function ac(h){kutu.innerHTML=h;if(!kutu.open)kutu.showModal();kutu.scrollTop=0}
const kapat='<button class="cta iki" data-e="kapat">Kapat</button>';
const dugme=(e,a,iki=1)=>`<button class="cta${iki?' iki':''}" data-e="${kacis(e)}">${a}</button>`;

/* --- niş penceresi ve formu --- */
async function nisAc(id,yerel){let n=yerel?VERI.k.nisler.find(x=>x.nis_id===id):null;
  if(!yerel){ac('<div class="bekle" role="status" aria-label="Yükleniyor"></div>');const s=await VERI.oku('nis',{nis_id:id});if(!kutu.open)return;if(s.d!=='tamam'){ac(`<h2>Niş açılamadı</h2><p>${kacis(s.m)}</p><div class="dug">${kapat}</div>`);return}n=s.v}
  if(!n)return;const y=yerel?'taslak':'kaynak',k=n.kanallar||[];
  ac(`<h2>${kacis(n.ad)}</h2>${yerel?'<p class="mut">Taslak. Bu cihazda durur, araştırma sistemi henüz takip etmiyor.</p>':VERI.tur==='demo'?'<p class="mut">Örnek veri</p>':''}${bilgi([['Durum',NIS_DURUM[n.durum]||n.durum],['Tür',n.tur==='kesif'?'Keşif':'İzleme'],['Dil',ad(DILLER,n.dil)],['Ülke',(n.ulke||[]).join(', ')],['Kitle',n.kitle],['Biçim',n.format==='long'?'Uzun video':'Shorts'],['Öncelik',n.oncelik],['Sıklık',ad(SIKLIK,n.siklik)],['Anahtar kelimeler',(n.anahtar_kelimeler||[]).join(', ')||'—'],['Hariç konular',(n.haric_konular||[]).join(', ')||'—'],['Rakip kanallar',k.slice(0,12).map(kanalAnahtar).join(', ')+(k.length>12?' ve '+(k.length-12)+' kanal daha':'')||'—']])}
  ${yerel||VERI.yazabilir?'':'<p class="mut">Salt okunur. Değişiklik göndermek için gereken güvenli giriş araştırma sisteminde henüz yok.</p>'}<div class="dug">${yerel&&VERI.tur==='canli'&&VERI.yazabilir&&n.durum!=='arsiv'?dugme('aktar:'+id,'Sisteme ekle',0):''}${yerel||VERI.yazabilir?dugme('nisDuz:'+y+':'+id,'Düzenle')+(n.durum==='aktif'?dugme('nisD:'+y+':duraklatildi:'+id,'Durdur'):dugme('nisD:'+y+':aktif:'+id,n.durum==='arsiv'?'Arşivden çıkar':'Sürdür'))+(n.durum!=='arsiv'?dugme('nisD:'+y+':arsiv:'+id,'Arşivle'):yerel?dugme('nisSil:'+id,'Taslağı sil'):''):''}${kapat}</div>`)}
let form=null;
function nisForm(n,yerel){const a=VERI.k.arastirma,y=!n;form={yeni:y,yerel,eski:n};n=n||{ad:'',tur:'izleme',dil:a.dil,ulke:[],kitle:'',format:a.format,oncelik:5,siklik:a.siklik,anahtar_kelimeler:[],haric_konular:[],kanallar:[]};
  const o=(l,s)=>(l.some(x=>x[0]===s)?l:[[s,s],...l]).map(([k,b])=>`<option value="${kacis(k)}"${k===s?' selected':''}>${kacis(b)}</option>`).join(''),bl=x=>x==='bilinmiyor'?'':x;
  ac(`<form data-f="nis" novalidate><h2>${y?'Yeni niş':'Nişi düzenle'}</h2>${yerel?'<p class="mut">Araştırma sistemi bağlanana kadar bu cihazda taslak olarak kaydedilir.</p>':VERI.tur==='demo'?'<p class="mut">Örnek veri açık. Yaptığın değişiklik kaydedilmez, sayfa yenilenince silinir.</p>':'<p class="mut">Kaydedince araştırma sistemindeki niş değişir.</p>'}
  <label>Ad<input name="ad" maxlength="120" value="${kacis(n.ad)}"></label><div class="iki2"><label>Tür<select name="tur">${o([['izleme','İzleme'],['kesif','Keşif']],n.tur)}</select></label><label>Dil<select name="dil">${o(DILLER,n.dil)}</select></label><label>Biçim<select name="format">${o([['short','Shorts'],['long','Uzun video']],n.format)}</select></label><label>Sıklık<select name="siklik">${o(SIKLIK,n.siklik)}</select></label><label>Öncelik (1 en yüksek)<select name="oncelik">${o([1,2,3,4,5,6,7,8,9].map(i=>[i,i]),n.oncelik)}</select></label><label>Ülke kodları<input name="ulke" placeholder="US, GB" value="${kacis((n.ulke||[]).filter(bl).join(', '))}"></label></div>
  <label>Hedef kitle<input name="kitle" value="${kacis(bl(n.kitle))}"></label><label>Anahtar kelimeler (virgülle ayır)<input name="anahtar_kelimeler" value="${kacis((n.anahtar_kelimeler||[]).join(', '))}"></label><label>Hariç konular (virgülle ayır)<input name="haric_konular" value="${kacis((n.haric_konular||[]).join(', '))}"></label>
  <label>Rakip kanallar (her satıra bir @ad veya kanal bağlantısı)<textarea name="kanallar" rows="4">${kacis((n.kanallar||[]).map(kanalAnahtar).join('\n'))}</textarea></label><p class="hatam" role="alert"></p><div class="dug"><button class="cta">Kaydet</button><button type="button" class="cta iki" data-e="kapat">Vazgeç</button></div></form>`)}
async function nisKaydet(f){const v=Object.fromEntries(new FormData(f)),hk=f.querySelector('.hatam'),b=f.querySelector('.cta'),F=form,eskiK=new Map(((F.eski||{}).kanallar||[]).map(k=>[kanalAnahtar(k),k]));
  /* değişmeyen kanalın rolü ve notu korunur */
  const s=v.kanallar.split(/[\n,]+/).map(metin).filter(Boolean),kn=[];for(const x of s){const k=eskiK.get(x)||kanalCoz(x);if(!k){hk.textContent='Kanal okunamadı: '+x+'. @ad veya youtube.com bağlantısı yaz.';return}kn.push(eskiK.get(kanalAnahtar(k))||k)}
  const n=nisTemizle({...v,nis_id:F.yeni?'':F.eski.nis_id,durum:F.yeni?'aktif':F.eski.durum});n.kanallar=kn;
  const h=nisDenetle(n);if(F.yeni&&F.yerel&&VERI.k.nisler.some(x=>x.nis_id===n.nis_id))h.push('Bu adla bir taslak zaten var.');if(h.length){hk.textContent=h[0];return}
  b.disabled=true;hk.textContent='';
  try{if(F.yerel){if(!yaz(k=>{const i=k.nisler.findIndex(x=>x.nis_id===n.nis_id);if(i<0)k.nisler.push(n);else k.nisler[i]=n}))throw new Error(YAZ_HATA)}
    else if(F.yeni)await VERI.yap('nisEkle',{icerik:n});
    else{const {nis_id,durum,...d}=n;await VERI.yap('nisGuncelle',{nis_id,degisiklik:d})}
    kutu.close();sz.nisDurum=n.durum;bildir(F.yerel?'Taslak kaydedildi':VERI.tur==='demo'?'Örnekte değişti':'Niş kaydedildi');goster()}
  catch(e){b.disabled=false;hk.textContent=e.message}}
/* İkinci basışta çalışır. */
const eminMi=(b,y)=>{if(b.dataset.emin)return true;const e=b.textContent;b.dataset.emin=1;b.textContent=y;setTimeout(()=>{if(b.isConnected){delete b.dataset.emin;b.textContent=e}},3500);return false};
const raporGovde=r=>(r.nisler||[]).map(n=>{const l=[...(n.notlar||[]),...(n.kesif?['Keşif görevi: '+(GOREV_DURUM[n.kesif.durum]||n.kesif.durum)]:[]),...(n.olculen!=null?[`Ölçülen kanal: ${n.olculen}/${n.beklenen}`]:[]),...(n.kapali||[]).map(x=>'Kapalı veya eksik: '+x),...(n.tetikler||[]).slice(0,10).map(x=>`${x.kanal}: bir video aynı yaştakilerin ${x.kat} katı`),...(n.trend&&n.trend.sonuc?['Trend: '+(n.trend.sonuc==='olculemeyen'?'ölçülemedi':n.trend.sonuc)]:[])];return `<h3>${kacis(n.ad)}</h3>${l.map(x=>`<p>${kacis(x)}</p>`).join('')||'<p class="mut">Not yok.</p>'}`}).join('')+((r.kacirilan_gorevler||[]).length?`<h3>Kaçırılan görevler</h3><p>${kacis(r.kacirilan_gorevler.join(', '))}</p>`:'');
async function okuAc(b,arg,baslik,f){ac(`<h2>${kacis(baslik)}</h2><div class="bekle" role="status" aria-label="Yükleniyor"></div>`);const s=await VERI.oku(b,arg);if(!kutu.open)return;let g;try{g=s.d==='tamam'?f(s.v):`<p>${kacis(s.m)}</p>`}catch(e){g='<p>Rapor beklenmeyen bir biçimde geldi.</p>'}ac(`<h2>${kacis(baslik)}</h2>${g}<div class="dug">${kapat}</div>`)}

/* --- düğmeler --- */
const ISLEM={
  kapat:()=>kutu.close(),git:s=>git(s),hayat:()=>alanSec('hayat'),basla:()=>basaDon(),yenile:()=>goster(false,true),
  alanlar:()=>ac(`<h2>Çalışma alanı</h2>${satir('ev','Hayat','YKS, kişisel gelişim ve günlük yaşam','hayat')}${satir('video','Ofis','YouTube araştırma ve içerik ekibi','kapat','Açık')}${satir('sahne','Başlangıç ekranı','Bölüm seçimine dön','basla')}`),
  diger:()=>ac(`<h2>Diğer bölümler</h2>${BOLUMLER.filter(b=>b.genis).map(b=>satir(b.simge,b.ad,{raporlar:'Günlük, haftalık ve gönderim',performans:'Token, kota ve süreler',ayarlar:'Görünüm, bağlantı ve yedek'}[b.id]||'','git:'+b.id)).join('')}<div class="dug">${kapat}</div>`),
  kaynak:()=>ac(`<h2>Veri kaynağı</h2><p>${{yok:'Araştırma sistemi bağlı değil. Bu yüzden ölçüm ve fikir görünmüyor.',demo:'Örnek veri açık. Gördüklerin gerçek ölçüm değil.',canli:'Adres: '+kacis(VERI.k.adres)}[VERI.tur]}</p>${VERI.tur==='canli'&&VERI.bak('durum').d==='hata'?`<p class="hatam">${kacis(VERI.bak('durum').m)}</p>`:''}<div class="dug">${dugme('demo:'+(VERI.tur==='demo'?0:1),VERI.tur==='demo'?'Örnek veriyi kapat':'Örnek veriyi göster',0)}${VERI.tur==='canli'?dugme('tekrar','Yeniden dene'):''}${dugme('git:ayarlar','Bağlantı ayarı')}${kapat}</div>`),
  tekrar:()=>{kutu.close();goster(false,true)},
  demo:a=>{if(!VERI.demoSec(a==='1'))bildir('Seçim kaydedilemedi, depolama alanı dolu olabilir');if(kutu.open)kutu.close();goster(true)},
  temaCevir:()=>{yaz(k=>{k.tema=k.tema==='acik'?'koyu':'acik'});ciz()},tema:t=>{yaz(k=>{k.tema=t==='acik'?'acik':'koyu'});ciz()},
  mod:i=>{yaz(k=>{k.mod=+i});ciz(true)},
  plan:()=>ac(`<h2>Sabah planı</h2>${PLAN.map(p=>`<p>${p.saat} · ${p.uzun}</p>`).join('')}<small>${VERI.tur==='canli'?'Araştırma sisteminin planladığı saatler. Başlatma ve durdurma oradan yapılır.':'Planlanan saatler. Ofis araştırma sistemine bağlı olmadığı için çalışıp çalışmadığını bilmiyor.'}</small><div class="dug">${kapat}</div>`),
  nisYeni:()=>nisForm(null,!VERI.yazabilir),nis:id=>nisAc(id,false),taslak:id=>nisAc(id,true),nisDaha:()=>{sz.nisSon+=20;ciz()},rakDaha:()=>{sz.rakSon+=30;ciz()},
  nisDuz:async a=>{const i=a.indexOf(':'),y=a.slice(0,i)==='taslak',id=a.slice(i+1);if(y)nisForm(VERI.k.nisler.find(x=>x.nis_id===id),true);else{const s=await VERI.oku('nis',{nis_id:id});if(s.d==='tamam')nisForm(s.v,false);else bildir(s.m)}},
  nisD:async(a,b)=>{const [y,d,id]=a.split(':');b.disabled=true;try{if(y==='taslak'){if(!yaz(k=>{k.nisler.find(x=>x.nis_id===id).durum=d}))throw new Error('Kaydedilemedi. Değişiklik bekletiliyor.')}else await VERI.yap('nisDurum',{nis_id:id,durum:d});kutu.close();bildir({aktif:'Niş aktif',duraklatildi:'Niş durduruldu',arsiv:'Niş arşivlendi'}[d]);goster()}catch(e){b.disabled=false;bildir(e.message)}},
  nisSil:(id,b)=>{if(!eminMi(b,'Silinsin mi?'))return;const o=yaz(k=>{k.nisler=k.nisler.filter(x=>x.nis_id!==id)});kutu.close();if(!o)return;bildir('Taslak silindi');goster()},
  aktar:async(id,b)=>{b.disabled=true;try{await VERI.yap('nisEkle',{icerik:VERI.k.nisler.find(x=>x.nis_id===id)});const o=yaz(k=>{k.nisler=k.nisler.filter(x=>x.nis_id!==id)});kutu.close();bildir(o?'Niş sisteme eklendi':'Niş sisteme eklendi, ama bu cihazdaki taslak silinemedi');goster()}catch(e){b.disabled=false;bildir(e.message)}},
  fikir:id=>{const s=VERI.bak('fikirler'),f=s.d==='tamam'&&s.v.find(x=>String(x.id)===id);if(!f)return;const kb=k=>{const u=/^https:\/\//i.test(k.url||'');return `<p>${u?`<a class="link" href="${kacis(k.url)}" target="_blank" rel="noopener noreferrer">${kacis(k.ad)}</a>`:kacis(k.ad)}</p>`};
    ac(`<h2>${kacis(f.baslik)}</h2><p>${kacis(f.ayrinti||f.ozet)}</p>${bilgi([['Durum',FIKIR_DURUM[f.durum]||f.durum],['Puan',f.puan!=null?f.puan+' / 100':'—'],['Güven',GUVEN[f.guven]||'—'],['Niş',f.nis],['Dil',f.dil],['Biçim',f.bicim]])}<h3>Kaynaklar</h3>${(f.kaynaklar||[]).map(kb).join('')||'<p class="mut">Kaynak eklenmemiş.</p>'}<div class="dug">${VERI.tur==='demo'?[['kabul','Kabul et'],['bekletildi','Beklet'],['red','Reddet']].filter(x=>x[0]!==f.durum).map(([d,a],i)=>dugme('karar:'+d+':'+f.id,a,i)).join(''):''}${kapat}</div>${VERI.tur==='demo'?'<p class="mut">Örnek veri. Kararın kaydedilmez.</p>':''}`)},
  karar:async a=>{const [d,id]=a.split(':');try{await VERI.yap('fikirKarar',{id,durum:d});kutu.close();bildir(FIKIR_DURUM[d]);goster()}catch(e){bildir(e.message)}},
  ajan:id=>{const a=ajanListe().find(x=>x.id===id),p=ajanVeri(id);if(!a)return;ac(`<h2>${kacis(a.ad)}</h2><p class="mut">${kacis([a.id,a.is].filter(Boolean).join(' · '))}</p>${bilgi([['Sürüm','Bilinmiyor'],['Çalışma durumu',VERI.tur==='yok'?'Bağlantı yok':'Bilinmiyor'],['Son çalışma','Bilinmiyor'],['Görev',p?`${sayi(p.gorev)} görev, ${sayi(p.kabul)} kabul, ${sayi(p.reddedilen)} ret`:'Bilinmiyor'],['Token',p?sayi(p.token):'Bilinmiyor'],['Hata kayıtları','Bilinmiyor'],['Raporları','Bilinmiyor']])}<p class="mut">${VERI.tur==='yok'?'Bilgiler araştırma sistemi bağlanınca gelir.':'Bilinmiyor yazan alanları araştırma sistemi henüz vermiyor.'}</p><div class="dug">${kapat}</div>`)},
  rapor:id=>{const s=VERI.bak('raporlar'),r=s.d==='tamam'&&s.v.find(x=>x.rapor_id===id);return okuAc('rapor',{rapor_id:id},r?raporAd(r)+' · '+tarih(r.donem):'Rapor',raporGovde)},
  arsivr:d=>okuAc('arsivRapor',{dosya:d},d.split('/').pop(),v=>`<div class="metin">${kacis(v.metin)}</div>`),
  gecmis:id=>{const s=VERI.bak('gecmis'),g=s.d==='tamam'&&s.v.find(x=>x.kimlik===id);if(!g)return;ac(`<h2>${kacis(g.konu||g.kimlik)}</h2><p>${kacis(typeof g.ozet==='string'?g.ozet:'')}</p>${bilgi([['Tür',g.tur],['Tarih',tarih(g.tarih)],['Kanal',g.kanal],['Dil',g.dil],['Güven',typeof g.guven==='string'?GUVEN[g.guven]||g.guven:null]])}<div class="dug">${kapat}</div>`)},
  arSek:s=>{sz.arSek=s;ciz()},raSek:s=>{sz.raSek=s;ciz()},nisTur:s=>{sz.nisTur=s;ciz()},nisDurum:s=>{sz.nisDurum=s;sz.nisSon=20;ciz()},fDurum:s=>{sz.fDurum=s;ciz()},
  yedekAl:()=>{const j=VERI.yedek(),n='ofis-yedek-'+new Date().toISOString().slice(0,10)+'.json',A=window.AndroidApp;
    if(A){let r='';try{r=A.saveFile?A.saveFile(n,j):''}catch(e){}bildir(r?'Kaydedildi: '+r:'Bu telefonda dosyaya kaydedilemedi');return}
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([j],{type:'application/json'}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);bildir('Yedek indirildi')},
  depoTekrar:()=>{const o=VERI.tekrarDene();ciz();bildir(o?'Bekleyen değişiklik kaydedildi':'Hâlâ kaydedilemiyor')},
  yedekSec:()=>kok.querySelector('[data-c=yedek]').click(),oncekiSec:()=>yedekSor(VERI.onceki(),'Önceki kayda dön'),
  yedekUygula:()=>{const h=VERI.yedekYukle(gelenYedek);if(h){yedekRet(h);return}gelenYedek=null;kutu.close();bildir('Ofis kaydı geri yüklendi');goster(true)}};
/* Geri yükleme: önce denetle, sayıları göster, onay gelmeden hiçbir şey yazma. */
let gelenYedek=null;
const yedekRet=h=>ac(`<h2>Geri yüklenmedi</h2><p class="hatam">${kacis(h)}</p><p>Ofis kaydın değiştirilmedi.</p><div class="dug">${kapat}</div>`);
function yedekSor(s,baslik){const r=VERI.yedekDenetle(s);if(r.hata){yedekRet(r.hata);return}gelenYedek=s;const az=r.gelen.nis<r.simdi.nis;
  ac(`<h2>${baslik}</h2><p class="mut">Soldaki sayı şimdiki kayıt, sağdaki geri gelecek kayıt.</p>${bilgi([['Niş',r.simdi.nis+' → '+r.gelen.nis],['Rakip kanal',r.simdi.kanal+' → '+r.gelen.kanal],['Yedeğin tarihi',r.t?new Date(r.t).toLocaleString('tr-TR',{dateStyle:'medium',timeStyle:'short'}):'Bilinmiyor'],['Bağlantı adresi',r.kayit.adres||'Yok']])}${az?'<p class="hatam">Yedekte şimdikinden daha az niş var.</p>':''}<p class="mut">Şimdiki kaydın saklanır, sonra “Önceki kayda dön” ile geri alabilirsin.</p><div class="dug">${dugme('yedekUygula','Geri yükle',0)}${dugme('kapat','Vazgeç')}</div>`)}
golge.addEventListener('click',e=>{if(e.target===kutu){const r=kutu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)kutu.close();return}
  const b=e.target.closest('[data-e]');if(!b||b.disabled)return;const s=b.dataset.e,i=s.indexOf(':'),f=ISLEM[i<0?s:s.slice(0,i)];if(f)f(i<0?'':s.slice(i+1),b)});
golge.addEventListener('input',e=>{const g=e.target.dataset.g;if(!g)return;sz[g]=e.target.value;const l={nisAra:['nisl',()=>nisListe(false)],rakAra:['rakl',rakipListe],fAra:['fikl',fikirListe],fSira:['fikl',fikirListe]}[g];golge.getElementById(l[0]).innerHTML=l[1]()});
golge.addEventListener('change',e=>{const c=e.target.dataset.c;if(!c)return;
  if(c==='yedek'){const d=e.target.files[0];if(!d)return;if(d.size>5e6)yedekRet('Dosya bir Ofis yedeği için çok büyük.');else d.text().then(t=>yedekSor(t,'Yedekten dön'),()=>yedekRet('Dosya okunamadı.'));e.target.value='';return}
  if(c==='demo'){ISLEM.demo(e.target.checked?'1':'0');return}
  const [a,b]=c.split('.'),v=e.target.type==='checkbox'?e.target.checked:e.target.value;if(yaz(k=>{k[a][b]=v}))bildir('Tercih kaydedildi')});
golge.addEventListener('submit',e=>{e.preventDefault();const f=e.target;if(f.dataset.f==='nis'){nisKaydet(f);return}
  const r=VERI.adresSec(f.adres.value);if(r.hata){f.querySelector('.hatam').textContent=r.hata;return}
  f.querySelector('button').focus();goster();bildir(r.adres?'Adres kaydedildi, bağlantı deneniyor':'Adres silindi')});
/* Hayat'ın aşağı çekip yenilemesi pencere açıkken veya yazı alanında çalışmasın */
golge.addEventListener('touchstart',e=>{if(kutu.open||e.target.closest('input,textarea,select'))e.stopPropagation()},{passive:true});

/* ===== çalışma alanı geçişi ===== */
const H=document.documentElement,acik=()=>H.dataset.alan==='ofis',baslada=()=>H.hasAttribute('data-basla'),BAS_RENK='#e7edf2',meta=document.querySelector('meta[name=theme-color]');
let hayatRenk=meta?meta.content:'',yer={hayat:0,ofis:0};
function temaRengi(){if(!meta||!acik()||baslada())return;const r=VERI.k.tema==='acik'?'#f2f7ff':'#04070d';if(meta.content!==r)meta.content=r}
if(meta)new MutationObserver(()=>{if(baslada()){if(meta.content!==BAS_RENK){if(!['#f2f7ff','#04070d'].includes(meta.content))hayatRenk=meta.content;meta.content=BAS_RENK}}else if(!acik())hayatRenk=meta.content;else if(!['#f2f7ff','#04070d'].includes(meta.content)){hayatRenk=meta.content;temaRengi()}}).observe(meta,{attributes:true,attributeFilter:['content']});
/* Telefonun geri tuşu #tabs içindeki seçili düğmeye bakar; Ofis açıkken bu gizli düğme onu buraya yönlendirir. */
const geriB=document.createElement('button');geriB.hidden=true;geriB.tabIndex=-1;geriB.dataset.t='ofis';geriB.className='on';
function geriKur(){const t=document.getElementById('tabs');if(!t)return;if(acik()){geriB.classList.add('on');if(t.firstChild!==geriB)t.prepend(geriB)}else geriB.remove()}
new MutationObserver(()=>{if(acik()&&!geriB.classList.contains('on'))geriB.classList.add('on')}).observe(geriB,{attributes:true,attributeFilter:['class']});
addEventListener('click',e=>{if(!acik()||!e.target.closest||!e.target.closest('#tabs'))return;e.stopImmediatePropagation();e.preventDefault();if(kutu.open)kutu.close();else if(sayfa!=='bugun')git('bugun');else alanSec('hayat')},true);
/* bastan: başlangıç ekranından giriliyor; alan aynı kalsa da yeniden çizilir */
function alanSec(a,bastan){const ayniAlan=a===(acik()?'ofis':'hayat');if(ayniAlan&&!bastan)return;if(!bastan)yer[acik()?'ofis':'hayat']=scrollY;if(kutu.open)kutu.close();menu.hidden=true;
  H.dataset.alan=a;let hatirla=true;if(!ayniAlan)try{localStorage.setItem(ALAN,a)}catch(e){hatirla=false}geriKur();
  if(a==='ofis'){document.title='HAYAT · Ofis';goster(true);if(!hatirla)bildir('Alan seçimi kaydedilemedi, depolama alanı dolu olabilir')}
  else{document.title='HAYAT';if(meta)meta.content=hayatRenk;try{if(window.__hayatGoster)window.__hayatGoster()}catch(e){console.error(e)}}
  scrollTo(0,yer[a]);if(a==='ofis')bozukSoyle()}
/* iki bölümden de başlangıç ekranına dönüş */
function basaDon(){if(!window.__baslangic)return;yer[acik()?'ofis':'hayat']=scrollY;if(kutu.open)kutu.close();menuKapat();window.__baslangic.ac();if(meta)meta.content=BAS_RENK}
window.__ofisAlan=a=>alanSec(a,true);
/* Hayat tarafındaki seçici: mevcut logo ve ad, yanına küçük bir ok */
const menu=document.createElement('div');menu.id='alansec';menu.hidden=true;menu.setAttribute('role','menu');
menu.innerHTML='<button role="menuitemradio" aria-checked="true" data-alana="hayat">Hayat<small>YKS, kişisel gelişim ve günlük yaşam</small></button><button role="menuitemradio" aria-checked="false" data-alana="ofis">Ofis<small>YouTube araştırma ve içerik ekibi</small></button><button role="menuitem" data-basla-ac>Başlangıç ekranı<small>Bölüm seçimine dön</small></button>';
document.body.appendChild(menu);
const OK_H='<svg class="alanok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
let acan=null;
function seciciKur(){for(const e of [document.getElementById('logo'),document.querySelector('#yan .lg')]){if(!e||e.dataset.alanlar)continue;e.dataset.alanlar=1;e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-haspopup','menu');e.setAttribute('aria-expanded','false');e.setAttribute('aria-label','Çalışma alanı: Hayat. Değiştir');e.insertAdjacentHTML('beforeend',OK_H)}}
function menuAc(e){acan=e;const r=e.getBoundingClientRect();menu.hidden=false;e.setAttribute('aria-expanded','true');menu.style.left=Math.max(12,Math.min(r.left,innerWidth-menu.offsetWidth-12))+'px';menu.style.top=r.bottom+6+'px';menu.querySelector('button').focus()}
function menuKapat(o){if(menu.hidden)return;menu.hidden=true;if(acan){acan.setAttribute('aria-expanded','false');if(o)acan.focus()}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#logo,#yan .lg'),m=e.target.closest&&e.target.closest('[data-alana]');
  if(e.target.closest&&e.target.closest('[data-basla-ac]'))basaDon();else if(m){menuKapat(true);alanSec(m.dataset.alana)}else if(t)menu.hidden?menuAc(t):menuKapat(true);else menuKapat()});
document.addEventListener('keydown',e=>{if(!menu.hidden){if(e.key==='Escape')menuKapat(true);else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const b=[...menu.querySelectorAll('button')];b[(b.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:b.length-1))%b.length].focus()}}
  else if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('#logo,#yan .lg')){e.preventDefault();menuAc(e.target)}});
seciciKur();geriKur();
if(baslada()){if(meta)meta.content=BAS_RENK}else if(acik()){document.title='HAYAT · Ofis';goster(true)}
/* kaydedilemeyen Ofis değişikliği varken sayfa sessizce kapanmaz; Hayat'ın kendiliğinden yenilemesi de buna bakar */
window.__ofisBekleyen=()=>VERI.bekleyen&&!VERI.tekrarDene();
addEventListener('beforeunload',e=>{if(VERI.bekleyen&&!VERI.tekrarDene()){e.preventDefault();e.returnValue=''}});
let bozukDe=!!VERI.bozuk&&acik();
function bozukSoyle(){if(bozukDe&&acik()&&!baslada()){bozukDe=false;bildir('Ofis kaydının bir kısmı okunamadı, özgün hali saklandı')}}
bozukSoyle();
window.__ofisHazir=true;
