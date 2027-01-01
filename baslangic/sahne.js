/* ===== manzara: iki sahne aynı çizimden, iki ayrı renk takımıyla üretilir. Hazır görsel kullanılmaz ===== */
const RENK={
  gun:{gok:['#f79956 0','#f9a560 .09','#fbb36b .2','#e8af6e .31','#d3a76f .42','#b0966f .56'],isik:['#f9f0c8 0','#ebe2b9 .45','#b8ac8d 1'],hale:'#ffdf9f',x:1113,uzak:['#c68550','#82533d'],dag:['#ab5837','#70392c'],kar:['#ece0b2','#c9bb91'],yakin:['#7b3528','#592723'],su:['#927152 0','#8b6a4f .04','#62483e .47','#4c3434 .71','#301e28 1'],kiyi:['#461f2f','#331826'],on:['#301b2a','#261422'],agac:['#33202e','#291723'],kus:'#56243a',pirilti:'#a08b74'},
  gece:{gok:['#05122c 0','#0b1f41 .09','#173158 .2','#1f4070 .33','#2a4c77 .42','#3c5871 .54'],isik:['#d3e7f8 0','#bccfdf .5','#8f9eab 1'],hale:'#a9c3dd',x:473,uzak:['#4a6c9c','#2b4367'],dag:['#234474','#15294c'],kar:['#82a7bb','#64869a'],yakin:['#0e2547','#09182f'],su:['#182e52 0','#122442 .2','#0a152d .67','#040b1e 1'],kiyi:['#061229','#040c20'],on:['#050b1f','#030717'],agac:['#050b1f','#03081a'],kus:'#071531',pirilti:'#8496ab'}};
const YILDIZ=[[30,201,4],[19,308,3],[147,121,2],[189,73,2.4],[158,177,3],[168,187,4],[179,153,1.5],[209,149,4],[327,100,2.4],[338,94,3],[348,42,4],[389,125,4],[369,173,2],[517,38,3],[559,52,3],[538,135,1.5],[569,128,4],[580,160,1.5],[697,11,3],[728,87,2.4],[770,52,2],[739,146,3.2],[749,160,4],[760,128,1.6],[707,204,4],[718,353,1.5],[887,142,4],[939,125,1.6],[929,218,4],[898,229,1.6],[908,270,2.5],[919,266,3],[950,357,2],[1067,107,4],[1088,111,2],[1078,131,1.5],[1098,45,3.2],[1140,73,3],[1119,149,1.5],[1109,305,3.6],[1130,318,2.2],[1258,63,1.6],[1289,49,4],[1278,222,3],[1299,201,1.6],[1438,21,1.6],[1458,56,3],[1469,191,4],[1448,246,2.4]];
/* ışığın suya düşen çizgileri: [merkezden uzaklık, y, uzunluk] */
const PIRILTI=[[-104,535,42],[-68,545,88],[-168,555,132],[-20,566,178],[-189,576,52],[-28,587,97],[-151,597,142],[-89,607,118],[-80,618,62],[-158,629,90],[-189,649,148],[-23,660,76],[-163,670,118],[-74,681,163],[-95,691,208],[-144,702,82],[-32,712,126],[-187,722,172],[-17,733,48],[-172,743,92],[-61,754,140]];
const agac=(x,y,h)=>{const g=h*.27,k=(a,b)=>`${(x+a*g).toFixed(1)} ${(y+b*h).toFixed(1)}`;return`M${k(0,0)}L${k(.62,.42)} ${k(.36,.41)} ${k(.84,.72)} ${k(.5,.71)} ${k(1,1)} ${k(-1,1)} ${k(-.5,.71)} ${k(-.84,.72)} ${k(-.36,.41)} ${k(-.62,.42)}Z`};
const kat=(ic,c='')=>`<svg class="kat ${c}" viewBox="0 0 1575 840" preserveAspectRatio="none" aria-hidden="true" focusable="false">${ic}</svg>`;
const kus=(x,y,g,c,r)=>`<span class="kus ${c}" style="left:${x/15.75}%;top:${y/8.4}%;width:${g/15.75}%"><svg viewBox="0 0 94 34" aria-hidden="true" focusable="false"><path d="M2 16C17 9 36 12 49 30C58 15 75 5 92 3" fill="none" stroke="${r}" stroke-width="6.500"/></svg></span>`;
function sahne(ad){const R=RENK[ad],gece=ad==='gece',u='b-'+ad+'-',
  gr=(id,d,y2=1)=>`<linearGradient id="${u+id}" x1="0" y1="0" x2="0" y2="${y2}">${d.map((s,i)=>{const[r,o]=s.split(' ');return`<stop offset="${o||i/(d.length-1)}" stop-color="${r}"/>`}).join('')}</linearGradient>`,f=id=>`fill="url(#${u+id})"`;
  const yildiz=n=>kat(YILDIZ.filter((_,i)=>i%3===n).map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join(''),'yildiz y'+n);
  const pir=n=>kat(PIRILTI.filter((_,i)=>i%2===n).map(([a,y,w])=>`<path d="M${R.x+a} ${y}h${w}" opacity="${(.62-(y-535)/480).toFixed(2)}"/>`).join(''),'pir p'+n).replace('<svg',`<svg stroke="${R.pirilti}" stroke-width="5.500"`);
  return kat(`<defs>${gr('gok',R.gok)}${gr('isik',R.isik)}${gr('su',R.su)}</defs><rect width="1575" height="840" ${f('gok')}/>${gece?'':`<g fill="${R.hale}"><circle cx="${R.x}" cy="298" r="218" opacity=".17"/><circle cx="${R.x}" cy="298" r="169" opacity=".2"/></g>`}`)
  +(gece?yildiz(0)+yildiz(1)+yildiz(2):'')
  +kat(`<defs>${gr('uzak',R.uzak)}${gr('dag',R.dag)}${gr('kar',R.kar)}${gr('yakin',R.yakin)}</defs>${gece?`<g fill="${R.hale}"><circle cx="${R.x}" cy="302" r="218" opacity=".2"/><circle cx="${R.x}" cy="302" r="169" opacity=".19"/></g>`:''}<circle cx="${R.x}" cy="${gece?302:298}" r="121" ${f('isik')}/>
<path d="M0 338 165 295 300 366 440 420 565 372 711 417 833 354 976 434 1257 254 1387 312 1575 390V540H0Z" ${f('uzak')}/>
<path d="M90 437 242 378 270 347 389 224 492 323 616 444 767 514 1030 424 1118 437 1445 285 1575 267V540H90Z" ${f('dag')}/>
<path d="M389 224 492 323 422 295 402 320 374 281 339 326 332 309 268 348Z" ${f('kar')}/>
<path d="M0 349C160 458 350 522 720 522L1060 511 1575 359V540H0Z" ${f('yakin')}/><rect y="524" width="1575" height="316" ${f('su')}/>`)
  +pir(0)+pir(1)
  +kat(`<defs>${gr('kiyi',R.kiyi)}${gr('on',R.on)}${gr('agac',R.agac)}</defs><path d="M0 424C190 512 400 566 705 591L340 656 0 700Z" ${f('kiyi')}/><path d="M1005 636C1250 612 1430 540 1575 441V720L1360 681Z" ${f('kiyi')}/>
<path d="${agac(120,448,152)}${agac(-2,372,212)}${agac(1393,506,150)}${agac(1518,389,232)}${agac(1268,624,96)}" ${f('agac')}/>
<path d="M0 572C130 580 270 602 372 652 560 718 590 790 720 818 860 846 1010 822 1150 782 1290 740 1400 690 1575 590V840H0Z" ${f('on')}/>`)
  +(gece?kus(268,238,94,'k0',R.kus)+kus(358,196,66,'k1',R.kus)+kus(1150,200,88,'k2',R.kus):kus(265,236,95,'k0',R.kus)+kus(356,193,67,'k1',R.kus)+kus(1152,196,88,'k2',R.kus))}
