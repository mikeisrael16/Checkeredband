/* ===== НОВЫЕ ЛИЦА: шапки и причёски, боссы, бандиты районов, пёс ===== */
const HS2={
 /* зачёсано назад, у старших с сединой */
 slk(c,l,W){sm(c,[[-19,2],[-22,-14],[-15,-29],[0,-35],[15,-32],[19,-22],[8,-24],[-3,-20],[-8,-9],[-11,3]]);c.fill();c.stroke();W(1);c.beginPath();for(let i=0;i<5;i++){c.moveTo(14-i*3,-29+i*.6);c.quadraticCurveTo(-4-i*2,-32+i*4,-16-i*.6,-12+i*3)}c.stroke();if(l.sed){c.strokeStyle='#fff';W(2.2);sm(c,[[10,-28],[-6,-29],[-16,-14]],false);c.stroke()}},
 /* хвост */
 tail(c,l,W){sm(c,[[-15,-18],[-30,-20],[-37,-4],[-33,14],[-28,4],[-24,-6],[-16,-6]]);c.fill();c.stroke();sm(c,[[-18,2],[-21,-14],[-14,-29],[2,-35],[17,-31],[20,-19],[8,-22],[-3,-16],[-8,-6],[-11,3]]);c.fill();c.stroke();c.fillStyle='#d8342b';c.fillRect(-21,-19,6,9);if(l.lip){c.strokeStyle='#d8342b';W(2.8);sm(c,[[9,15],[13,14.4],[17,15]],false);c.stroke()}},
 /* пышная укладка, 90-е */
 puf(c,l,W){sm(c,[[-24,16],[-33,0],[-31,-22],[-18,-38],[2,-43],[19,-36],[25,-20],[12,-21],[-1,-16],[-8,-4],[-8,12],[-15,22]]);c.fill();c.stroke();W(1.1);c.beginPath();for(const [x,y] of [[-24,-6],[-18,-24],[-4,-33],[10,-30],[-20,8]]){c.moveTo(x-5,y);c.quadraticCurveTo(x,y-7,x+6,y-1)}c.stroke();c.strokeStyle='#d8342b';W(3);sm(c,[[8,15],[13,14],[18,15]],false);c.stroke();c.fillStyle='#ffc21f';c.beginPath();c.arc(-7,11,3.4,0,7);c.fill();W(1.1);c.strokeStyle=INK;c.stroke()},
 moh(c,l,W){sm(c,[[-15,-14],[-24,-34],[-13,-33],[-11,-48],[0,-37],[7,-50],[12,-35],[23,-42],[17,-23],[4,-25],[-7,-20]]);c.fill();c.stroke();c.strokeStyle=INK;W(3.4);sm(c,[[-9,-16],[-3,-34],[12,-31]],false);c.stroke();c.fillStyle='#33384f';c.beginPath();c.ellipse(-7,0,7.5,9.5,0,0,7);c.fill();W(1.6);c.stroke();c.fillStyle='#ffd34d';c.beginPath();c.arc(-7,0,3,0,7);c.fill()},
 /* капитанская фуражка */
 fur(c,l,W){c.fillStyle='#f4f7fb';sm(c,[[-21,-15],[-29,-30],[-9,-41],[15,-39],[29,-29],[21,-17]]);c.fill();c.stroke();c.fillStyle=l.hat;sm(c,[[-20,-9],[-21,-19],[0,-22],[20,-21],[20,-12],[0,-12]]);c.fill();c.stroke();c.fillStyle='#141a38';sm(c,[[10,-14],[25,-14],[31,-7],[18,-8],[8,-10]]);c.fill();c.stroke();c.fillStyle='#ffc21f';c.beginPath();c.arc(12,-25,5,0,7);c.fill();W(1.2);c.stroke()},
 /* бескозырка */
 bes(c,l,W){c.fillStyle='#f4f7fb';sm(c,[[-20,-15],[-23,-30],[-5,-37],[17,-35],[22,-21],[18,-15]]);c.fill();c.stroke();c.fillStyle='#1d2750';sm(c,[[-20,-9],[-20,-20],[0,-22],[20,-20],[19,-11],[0,-11]]);c.fill();c.stroke();for(const d of [0,5]){c.beginPath();c.moveTo(-18,-12+d);c.quadraticCurveTo(-31,-4+d,-34,9+d);W(2.4);c.stroke()}},
 hel(c,l,W){c.fillStyle=l.hat;sm(c,[[-21,-10],[-22,-26],[-9,-39],[10,-38],[21,-25],[21,-13]]);c.fill();c.stroke();sm(c,[[12,-15],[31,-13],[33,-9],[14,-9]]);c.fill();c.stroke();W(1.2);c.beginPath();c.moveTo(-3,-39);c.quadraticCurveTo(-9,-25,-6,-11);c.moveTo(6,-39);c.quadraticCurveTo(7,-26,6,-12);c.stroke()},
 /* берет */
 ber(c,l,W){c.fillStyle=l.hat;sm(c,[[-21,-13],[-29,-23],[-15,-36],[8,-35],[20,-25],[19,-16],[0,-15]]);c.fill();c.stroke();c.fillStyle='#ffc21f';c.beginPath();c.arc(11,-23,3.6,0,7);c.fill();W(1.1);c.stroke()}};
/* ушанка из «Выжить в Нижневартовске 2030»: стёганый верх, мех, уши с завязками */
HS2.usv=(c,l,W)=>{const F=(p,f,w=1.8)=>{c.fillStyle=f;sm(c,p);c.fill();c.strokeStyle=INK;W(w);c.stroke()};F([[-20,-12],[-20,-27],[-10,-39],[6,-40],[18,-32],[21,-15],[0,-14]],'#55564f');c.strokeStyle='#8a8b80';W(1.5);c.beginPath();for(const x of [-13,-6,1,8,15]){c.moveTo(x,-19);c.quadraticCurveTo(x-1,-29,x*.8,-36)}c.stroke();F([[-18,-10],[-5,-12],[-3,6],[-6,18],[-13,20],[-19,9]],'#8d7763');F([[-23,-7],[-23,-19],[-4,-22],[18,-22],[25,-16],[24,-8],[4,-10]],'#a8927a',2);c.fillStyle='#c9b69e';for(const [x,y] of [[-17,-13],[-9,-16],[-1,-15],[7,-17],[15,-15],[20,-12],[-12,0],[-9,10]]){c.beginPath();c.arc(x,y,2.5,0,7);c.fill()}c.strokeStyle=INK;W(1.5);c.beginPath();c.moveTo(-11,19);c.quadraticCurveTo(-14,26,-10,31);c.stroke()};
/* волосы собраны в пучок */
HS2.bun=(c,l,W)=>{const s=oh(l.hair,.72);el(c,-25,-16,9.5,9,l.hair,{a:1,w:2.2});c.strokeStyle=s;W(1.2);c.beginPath();c.arc(-25,-16,5,.4,4.6);c.stroke();c.fillStyle=l.hair;c.strokeStyle=INK;W(1.9);sm(c,[[-17,2],[-21,-10],[-17,-25],[-3,-33],[12,-31],[20,-21],[18,-14],[11,-20],[2,-19],[-6,-13],[-9,-5],[-11,3]]);c.fill();c.stroke();c.strokeStyle=s;W(1.1);c.beginPath();for(const [a,b] of [[14,-27],[11,-23],[6,-20]]){c.moveTo(a,b);c.quadraticCurveTo(-6,b-4,-18,-15+(b+27)*.6)}c.stroke();c.strokeStyle='#ffffff66';W(2.2);sm(c,[[-9,-25],[-1,-29],[8,-29]],false);c.stroke();c.strokeStyle='#c2453a';W(2.4);sm(c,[[9,14.6],[13,13.8],[16.8,14.6]],false);c.stroke()};
/* милицейская фуражка и маска ОМОНа */
HS2.mil=(c,l,W)=>{c.fillStyle='#6d7a96';sm(c,[[-21,-15],[-29,-30],[-9,-40],[15,-38],[29,-28],[21,-17]]);c.fill();c.stroke();c.fillStyle='#c8323a';sm(c,[[-20,-9],[-21,-18],[0,-21],[20,-20],[20,-12],[0,-12]]);c.fill();c.stroke();c.fillStyle='#141a38';sm(c,[[10,-14],[25,-14],[31,-7],[18,-8],[8,-10]]);c.fill();c.stroke();c.fillStyle='#ffc21f';c.beginPath();c.arc(12,-25,4.4,0,7);c.fill();W(1.2);c.stroke()};
HS2.omo=(c,l,W)=>{c.fillStyle='#1b2140';c.beginPath();for(const p of [[[-18,-8],[-3,-10],[0,-4],[0,5],[8,8],[20,8],[19,15],[14,22],[6,26],[-4,23],[-14,14],[-19,4]]]){c.save();sm(c,p);c.fill();W(1.8);c.stroke();c.restore()}c.fillStyle='#46527a';sm(c,[[-22,-6],[-23,-24],[-10,-39],[9,-39],[22,-26],[22,-12],[0,-10]]);c.fill();W(2);c.stroke();c.strokeStyle='#ffffff66';W(2.2);sm(c,[[-14,-24],[-6,-33],[5,-35]],false);c.stroke();c.strokeStyle=INK;W(2.4);c.beginPath();c.moveTo(-9,-8);c.lineTo(-6,16);c.stroke()};
/* как боец выглядит с учётом надетого: шапка видна везде */
const lkOf=(id,m)=>{if(!m||!m.eq||!m.eq.h||!L[id])return id;const k=id+'_u';if(!L[k]||L[k].of!=L[id])L[k]={...L[id],hs:'usv',sh:null,of:L[id]};return k},lkP=id=>typeof P=='object'&&P&&P.crew&&P.crew[id]?lkOf(id,P.crew[id]):id;
const mut=(k,o)=>({...L[k],sh:null,...o});
Object.assign(L,{
 /* центр */
 sek:{skin:'#e8b690',hair:'#26262c',hs:'bald',shades:1,beard:1,hw:1.06,g:'pid',top:'#2c2f45',top2:'#f4f7fb',legs:'#26283a',boot:'#20222e',bt:'tuf',big:1.3,S:1.16,W:1.02,L:1.02},
 mal:{skin:'#f0c6a6',hair:'#2f2624',hs:'slk',mus:1,g:'pid',top:'#b8234f',top2:'#ffd34d',chain:1,legs:'#2c2f45',boot:'#26262c',bt:'tuf',W:1.02,B:6},
 mod:{skin:'#f3cfb0',hair:'#7a3fa0',hs:'short',g:'koz',top:'#c6418a',top2:'#ffd34d',legs:'#2f9a86',tr:'tre',boot:'#eef1f7',sole:'#c6418a',big:.9,W:.88,L:1.06,lw:.84},
 bar:{skin:'#f1ccb0',hair:'#3a2c24',hs:'slk',mus:1,g:'svi',top:'#a8324f',top2:'#f4f7fb',legs:'#26283a',boot:'#20222e',bt:'tuf'},
 kru:{skin:'#f3d0b3',hair:'#1f1c1c',hs:'slk',mus:1,g:'pid',top:'#2f7a52',top2:'#f4f7fb',chain:1,legs:'#26283a',boot:'#20222e',bt:'tuf',L:1.12,W:.86,H:1.06},
 kan:{skin:'#e3a987',hair:'#d8622a',hs:'rep',hat:'#2f7a52',beard:2,cig:1,scar:1,g:'vat',top:'#4f8a68',top2:'#d8342b',legs:'#3d4256',boot:'#30303a',bt:'ber',big:1.3,W:1.1,B:12,S:1.1},
 dj:{skin:'#f0c6a6',hair:'#3f9a55',hs:'moh',shades:1,g:'puh',top:'#8a2f9c',top2:'#ffd34d',chain:1,legs:'#ffb400',tr:'tre',boot:'#eef1f7',sole:'#8a2f9c',L:1.12,W:.9,H:1.04},
 sed:{skin:'#e9c0a0',hair:'#c9cfdb',hs:'slk',sed:1,brow:'#8f949e',mus:1,scar:1,g:'pla',top:'#3b3f52',top2:'#f4f7fb',scf:'#7a2140',legs:'#26283a',boot:'#20222e',bt:'tuf',big:1.18,S:1.12,W:1.06,B:9,L:1.06,H:1.06},
 zoyk:{skin:'#f1ccb0',hair:'#8d6a4a',hs:'bald',beard:1,shades:0,g:'hal',top:'#f4f7fb',top2:'#7fb0e6',bag:1,legs:'#7d86a5',boot:'#3d4256',bt:'tuf',W:1.02,B:7},
 prd:{skin:'#f1ccb0',hair:'#4c3a2c',hs:'slk',fix:1,g:'den',top:'#46587f',top2:'#ffd34d',chain:1,legs:'#33384f',boot:'#26262c',bt:'tuf',B:9,W:1.06},
 /* порт */
 grz:{skin:'#e3a987',hair:'#3a2c24',hs:'hel',hat:'#f08a1c',beard:1,g:'vat',top:'#d9772e',top2:'#ffd34d',legs:'#3d4256',boot:'#30303a',bt:'ber',big:1.28,S:1.12,W:1.04,B:7},
 mor:{skin:'#eec3a0',hair:'#6b4a2e',hs:'bes',g:'bus',top:'#1d2750',legs:'#1d2750',boot:'#20222e',bt:'ber',S:1.06,W:.94},
 svr:{skin:'#e8b891',hair:'#4c3a2c',hs:'knit',hat:'#d8342b',beard:2,g:'svi',top:'#4f8a68',top2:'#ffd34d',legs:'#5a4a3c',boot:'#3d3630',bt:'ber',big:1.12,W:1.02,S:1.05},
 kla:{skin:'#f0c39f',hair:'#8f949e',hs:'cap',hat:'#46507a',mus:1,g:'hal',top:'#5f7aa8',top2:'#f4f7fb',legs:'#3d4256',boot:'#30303a',bt:'tuf',big:1.12,B:16,W:1.12,L:.92},
 suc:{skin:'#dca07c',hair:'#b5562c',hs:'fade',beard:2,scar:1,brk:1,g:'may',top:'#a9643a',tat:1,band:'#d8342b',legs:'#5a4a3c',boot:'#3d3630',bt:'ber',big:1.5,S:1.2,W:1.02,B:6,A:1.06},
 shk:{skin:'#f3d8c4',hair:'#d8c48a',hs:'tail',lip:1,scar:1,g:'svi',top:'#2f7fc0',top2:'#f4f7fb',legs:'#33384f',boot:'#4a5a94',bt:'val',big:1.06,S:1.02,W:.94,L:1.04},
 adm:{skin:'#e8b690',hair:'#dfe3ea',hs:'fur',hat:'#1d2750',beard:2,mus:1,brow:'#c9cfdb',g:'pla',top:'#1d2750',top2:'#f4f7fb',chain:1,legs:'#1d2750',boot:'#20222e',bt:'ber',big:1.42,S:1.18,W:1.12,B:16,H:1.06},
 /* аэропорт */
 kam:{skin:'#e8b891',hair:'#3a2c24',hs:'ber',hat:'#3f63b4',beard:1,g:'bus',top:'#6b7a4a',legs:'#6b7a4a',tr:'cam',boot:'#26262c',bt:'ber',big:1.2,S:1.12,W:.96},
 tur:{skin:'#f0c6a6',hair:'#4c3a2c',hs:'pet',hat:'#8a2f9c',hat2:'#ffd34d',beard:1,g:'puh',top:'#3a6fc4',top2:'#d8342b',bag:1,legs:'#5a4a3c',tr:'tre',boot:'#eef1f7',W:1.06},
 dis:{skin:'#f1ccb0',hair:'#6d7180',hs:'slk',shades:1,mus:1,g:'pid',top:'#3a6fc4',top2:'#f4f7fb',legs:'#26283a',boot:'#20222e',bt:'tuf',L:1.08,W:.94},
 roz:{skin:'#f6cdb0',hair:'#c0442f',hs:'puf',g:'hal',top:'#c6418a',top2:'#ffd34d',chain:1,legs:'#4a4658',boot:'#7a2140',bt:'tuf',big:1.2,B:12,W:1.12,S:1.02,L:.94},
 plo:{skin:'#e3a987',hair:'#2f2a2a',hs:'fur',hat:'#2f7a52',beard:1,g:'pid',top:'#3f6a4a',top2:'#f4f7fb',bag:1,legs:'#2f4a3a',boot:'#20222e',bt:'tuf',big:1.5,S:1.16,W:1.16,B:22,L:.9},
 dimz:{skin:'#f6cfae',hair:'#d2a04a',hs:'short',scar:0,g:'pla',top:'#2c3350',top2:'#6b7a4a',scf:'#d8342b',legs:'#6b7a4a',tr:'cam',boot:'#26262c',bt:'ber',L:1.06,W:.92,S:1.02,H:1.04},
 /* посёлок */
 chp:{skin:'#eec3a0',hair:'#26262c',hs:'cap',hat:'#20222e',beard:1,g:'oli',top:'#26283a',top2:'#7d86a5',legs:'#26283a',tr:'tre',boot:'#20222e',bt:'ber',big:1.2,S:1.1,W:1},
 vah:{skin:'#e8b891',hair:'#aab2c4',hs:'ush',hat:'#46507a',mus:1,beard:2,cig:1,g:'vat',top:'#3f6a5a',legs:'#3d4256',boot:'#6f7686',bt:'val',big:1.24,B:14,W:1.1,L:.92},
 bnk:{skin:'#e79a7a',hair:'#5d3a2a',hs:'pet',hat:'#dfe3ea',hat2:'#d8342b',beard:2,g:'may',top:'#f4f7fb',towel:1,cross:1,legs:'#c9a06a',tr:'sho',boot:'#6f7686',bt:'val',big:1.56,S:1.2,W:1.18,B:24},
 mex:{skin:'#e0a884',hair:'#2f2a2a',hs:'rep',hat:'#26262c',scar:1,beard:1,g:'vat',top:'#2f5fb0',top2:'#33384f',spot:1,legs:'#2f5fb0',boot:'#30303a',bt:'ber',big:1.3,S:1.14,W:1},
 art:{skin:'#f3d0b3',hair:'#1f1c1c',hs:'slk',brow:'#1f1c1c',g:'pla',top:'#141a38',top2:'#a8324f',scf:'#f4f7fb',legs:'#20222e',boot:'#141826',bt:'tuf',L:1.1,W:.9,S:1.04,H:1.04},
 /* новые свои и мать */
 lis:{skin:'#f6d6bd',hair:'#d8622a',hs:'tail',lip:1,g:'koz',top:'#7a2140',top2:'#f4f7fb',legs:'#26283a',boot:'#26262c',bt:'ber',big:.88,S:.94,W:.86,L:1.06,lw:.9},
 bot:{skin:'#dca07c',hair:'#c9cfdb',hs:'cap',hat:'#1d2750',beard:2,mus:1,g:'bus',top:'#1d2750',legs:'#3d4256',boot:'#30303a',bt:'ber',big:1.46,S:1.18,W:1.1,B:14,L:.94},
 mam:{skin:'#f3d0b3',hair:'#8a6a4c',hs:'bun',g:'pla',top:'#7d6a8c',top2:'#e9dcc0',scf:'#c9a06a',legs:'#4a4658',boot:'#4a4038',W:1.04,L:.92},
 kas_:{skin:'#f6cdb0',hair:'#d8c48a',hs:'puf',g:'pid',top:'#3a6fc4',top2:'#f4f7fb',legs:'#3a6fc4',boot:'#26262c',bt:'tuf',W:.96},
 ppsh:{skin:'#eec3a0',hair:'#4c3a2c',hs:'mil',mus:1,g:'oli',top:'#5d6b8c',top2:'#c9cfdb',legs:'#3d4866',boot:'#20222e',bt:'ber',big:1.1,S:1.05,W:1},
 ltn:{skin:'#f1ccb0',hair:'#6d4a2e',hs:'mil',g:'pla',top:'#5d6b8c',top2:'#f4f7fb',legs:'#3d4866',boot:'#20222e',bt:'tuf',big:1.05,L:1.04,W:.94},
 omn:{skin:'#e8b891',hair:'#26262c',hs:'omo',g:'oli',top:'#34426e',top2:'#20263f',legs:'#34426e',boot:'#20222e',bt:'ber',big:1.34,S:1.18,W:1.04},
 mamd:{skin:'#f3d0b3',hair:'#8a6a4c',hs:'bun',g:'hal',top:'#b0708f',top2:'#f6ecd8',legs:'#c9a58a',boot:'#7a4a5a',sole:'#4a3040',W:1.02,L:.92},
 kuvm:{skin:'#f0c39f',hair:'#9aa0ab',hs:'bun',g:'svi',top:'#3f8a5a',top2:'#ffd34d',scf:'#d8342b',legs:'#46507a',boot:'#4a4038',W:1.1,B:8},
 otc:{skin:'#eec3a0',hair:'#8a8f9c',hs:'short',beard:1,mus:1,g:'svi',top:'#5a6a8a',top2:'#e9dcc0',legs:'#3d4256',boot:'#4a4038',W:.94,S:1.02,L:1.02},
 pes:{skin:'#8a6a4a',L:.6,H:.5}});
/* пёс: бежит, когда его фигуре дали позу бега, в покое стоит и скалится */
function dogA(c,x,y,s,f,p,l,o={}){LK=2.1;const run=o.mv||p[10]>2,t=(typeof T=='number'?T:0)*(run?16:3),a=q=>run?Math.sin(t+q)*20:Math.sin(q)*1.5,col='#6b4a34',dk='#3f2a20',ko=p[0]<-60;c.save();c.translate(x,y-(ko?0:run?Math.abs(Math.sin(t))*8*s:0));c.scale(s*f*1.05,s*1.05);if(ko){c.globalAlpha*=.8}c.lineJoin=c.lineCap='round';c.strokeStyle=INK;
 const leg=(X_,q,k)=>{for(const [w,u] of [[15,INK],[9,k]]){c.strokeStyle=u;c.lineWidth=w;c.beginPath();c.moveTo(X_,-46);c.lineTo(X_+a(q)*.6,-24);c.lineTo(X_+a(q)*1.1-3,-5);c.lineTo(X_+a(q)*1.1+5,-4);c.stroke()}};leg(-36,1.4,dk);leg(34,2.6,dk);
 c.fillStyle=col;c.strokeStyle=INK;lw(c,2);sm(c,[[-52,-68],[-30,-80],[10,-78],[40,-86],[54,-70],[46,-42],[18,-38],[-20,-44],[-46,-42],[-56,-54]]);c.fill();c.stroke();c.fillStyle=dk;sm(c,[[-50,-68],[-26,-79],[14,-77],[38,-84],[30,-66],[-10,-64],[-40,-60]]);c.fill();
 leg(-44,0,col);leg(42,4,col);for(const [w,u] of [[13,INK],[7,dk]]){c.strokeStyle=u;c.lineWidth=w;c.beginPath();c.moveTo(-52,-66);c.quadraticCurveTo(-72,-72,-76,-90+Math.sin(t*1.3)*6);c.stroke()}
 c.fillStyle=col;c.strokeStyle=INK;lw(c,2);sm(c,[[36,-72],[40,-96],[52,-108],[68,-104],[92,-94],[96,-84],[88,-76],[66,-74],[54,-62]]);c.fill();c.stroke();c.fillStyle=dk;sm(c,[[44,-100],[40,-122],[54,-110]]);c.fill();c.stroke();sm(c,[[56,-105],[58,-124],[67,-106]]);c.fill();c.stroke();sm(c,[[78,-98],[95,-94],[97,-86],[80,-86]]);c.fill();
 c.fillStyle='#fff';for(const X_ of [74,82,90]){path(c,[[X_-3,-82],[X_+3,-82],[X_,-75]]);c.fill();lw(c,.8);c.stroke()}c.fillStyle='#ffd34d';c.beginPath();c.arc(70,-95,4,0,7);c.fill();lw(c,1.1);c.stroke();c.fillStyle=INK;c.beginPath();c.arc(71,-95,1.8,0,7);c.fill();c.beginPath();c.arc(96,-91,4.4,0,7);c.fill();
 c.strokeStyle='#d8342b';c.lineWidth=7;c.beginPath();c.moveTo(38,-84);c.lineTo(54,-66);c.stroke();c.fillStyle='#ffc21f';c.beginPath();c.arc(50,-64,4,0,7);c.fill();c.restore();return{}}
/* голова пса для карточек */
function dogHead(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=2.4;const F=(p,f)=>{c.fillStyle=f;sm(c,p);c.fill();c.stroke()};F([[-14,-14],[-20,-38],[-2,-24]],'#3f2a20');F([[-22,24],[-20,-8],[-6,-22],[10,-18],[32,-6],[34,6],[24,14],[4,16],[-6,28]],'#6b4a34');F([[4,-18],[4,-38],[16,-20]],'#3f2a20');F([[20,-8],[34,-4],[35,5],[20,5]],'#3f2a20');c.fillStyle='#fff';c.lineWidth=1.2;for(const X_ of [12,20,28]){path(c,[[X_-3,8],[X_+3,8],[X_,15]]);c.fill();c.stroke()}c.fillStyle='#ffd34d';c.beginPath();c.arc(8,-7,4.4,0,7);c.fill();c.stroke();c.fillStyle=INK;c.beginPath();c.arc(9,-7,2,0,7);c.fill();c.restore()}
/* --- оружие новых районов в руках --- */
const W2={
 dub(c,P_,F_){F_([[-16,-4.4],[66,-4.4],[70,0],[66,4.4],[-16,4.4]],'#23283f',2);P_([[8,-4],[15,-4],[15,-19],[8,-19]],'#23283f',1.7);c.strokeStyle='#ffffff55';lw(c,1.6);c.beginPath();c.moveTo(22,-1.6);c.lineTo(62,-1.6);c.stroke()},
 axe(c,P_,F_,t){F_([[-16,-4],[62,-4],[62,4],[-16,4]],t?'#5d3a2a':'#b98247');t?P_([[56,-16],[92,-13],[99,0],[92,13],[56,16]],'#5f6985',2):(P_([[54,-6],[76,-6],[82,-28],[54,-22]],'#aeb7cf',2),P_([[54,-6],[76,-6],[76,7],[54,7]],'#d8342b',1.6))},
 revo(c,P_,F_,t){const m=t?'#e0a53a':'#6b7590';F_([[-6,-6],[6,-6],[2,16],[-9,14]],t?'#f4f7fb':'#7a4a30');P_([[-4,-15],[14,-15],[14,-3],[-4,-3]],m,1.7);P_([[14,-13],[46,-13],[46,-7],[14,-7]],m,1.7);P_([[1,-17],[13,-17],[13,-2],[1,-2]],t?'#ffd34d':'#8f9ab6',1.4)},
 uzi(c,P_){P_([[-14,-15],[34,-15],[34,-3],[-14,-3]],'#33384f',1.8);P_([[4,-3],[14,-3],[14,24],[4,24]],'#454d66',1.6);P_([[34,-12],[46,-12],[46,-7],[34,-7]],'#5f6985',1.4);P_([[-30,-13],[-14,-13],[-14,-9],[-30,-9]],'#454d66',1.3)},
 pump(c,P_){P_([[-38,-3],[-8,-10],[-4,1],[-36,10]],'#8a5a35');P_([[-8,-13],[76,-13],[76,-7],[-8,-5]],'#454d66');P_([[22,-6],[50,-6],[50,2],[22,2]],'#a9643a',1.5)},
 lmg(c,P_){P_([[-36,-10],[-8,-13],[-8,1],[-36,7]],'#454d66');P_([[-8,-17],[42,-17],[42,1],[-8,1]],'#33384f');P_([[42,-13],[88,-12],[88,-6],[42,-5]],'#5f6985');P_([[8,1],[28,1],[30,19],[6,19]],'#5b7a52');P_([[66,-6],[70,-6],[62,16],[58,16]],'#454d66',1.3)},
 harp(c,P_){P_([[-34,-4],[-8,-10],[-4,2],[-32,9]],'#7a4a30');P_([[-8,-13],[50,-11],[50,-4],[-8,-3]],'#2f7fc0');P_([[50,-9],[88,-9],[88,-6],[50,-6]],'#c9cfdb',1.3);P_([[84,-14],[102,-7],[84,-1]],'#dfe3ea',1.5)},
 wren(c,P_,F_){F_([[-16,-4],[58,-5],[58,5],[-16,4]],'#d8342b');P_([[54,-15],[84,-17],[86,-6],[70,-4],[70,5],[86,7],[82,17],[54,13]],'#8f9ab6',2)},
 hook(c,P_,F_){F_([[-20,-3.5],[82,-3.5],[82,3.5],[-20,3.5]],'#c78c4c');c.lineCap='round';for(const [w,q] of [[8,INK],[4,'#aeb7cf']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(80,0);c.lineTo(104,-2);c.moveTo(88,0);c.quadraticCurveTo(108,14,90,24);c.stroke()}}};
/* --- машина сбоку, как «шестёрка» в бою: поле 0..190, земля на −14 --- */
function carSide(c,k){el(c,96,-8,92,8,'#1d2750',{a:.16,w:0});const w=(l,r=16)=>{for(const x of l){el(c,x,-14,r,r-1,'#33384f',{a:.95});el(c,x,-14,r*.5,r*.47,'#dfe3ea',{w:1.4})}},gl=(...p)=>p.forEach(q=>pg(c,q,'#bcd6f2',{w:1.5})),lt=(y=-39)=>{bx(c,171,y,9,8,'#ffd34d',{w:1.4,m:0});bx(c,6,y+1,6,10,'#d8342b',{w:1.4,m:0})};
 const col={dev:'#a8324f',niv:'#5b8a5e',vol:'#dfe6f2',bum:'#33384f',mer:'#8f9ab6',dzh:'#46507a',buh:'#8a9a72'}[k]||'#e9dcc0';
 if(k=='buh'){pg(c,[[8,-16],[6,-78],[16,-88],[150,-88],[168,-62],[182,-52],[182,-16]],col,{mg:13});gl([[20,-78],[52,-78],[52,-54],[20,-54]],[[60,-78],[92,-78],[92,-54],[60,-54]],[[104,-78],[142,-78],[156,-54],[104,-54]]);ln(c,8,-44,182,-44,2.4);ln(c,98,-84,98,-18,1.4);lt(-42);w([42,146]);c.fillStyle='#d8342b';c.fillRect(72,-38,5,16);c.fillRect(66,-32,16,5);return}
 if(k=='niv'||k=='dzh'){const h=k=='dzh'?8:0;pg(c,[[8,-20],[6,-44],[14,-50],[22,-74-h],[104,-76-h],[126,-50],[176,-47],[183,-38],[183,-20]],col,{mg:13});gl([[28,-52],[33,-68-h],[60,-69-h],[60,-52]],[[66,-52],[66,-69-h],[100,-70-h],[116,-52]]);ln(c,63,-72-h,63,-24,1.4);ln(c,8,-34,182,-33,1.3);if(h){ln(c,26,-86,104,-88,3);bx(c,176,-34,10,12,'#c9cfdb',{w:1.4,m:0});el(c,8,-46,6,14,'#33384f',{a:1})}lt(-42);w([42,148],18);return}
 if(k=='dev'){pg(c,[[6,-14],[5,-38],[12,-46],[36,-68],[106,-70],[134,-45],[178,-39],[183,-30],[182,-14]],col,{mg:13});gl([[26,-46],[42,-63],[66,-64],[66,-46]],[[72,-46],[72,-64],[103,-64],[124,-46]]);ln(c,69,-66,69,-16,1.4);ln(c,8,-28,182,-27,3,'#33384f');lt(-38);w([42,146]);return}
 const lo=k=='vol'?4:0;pg(c,[[4,-14],[3,-36],[10,-43],[42,-46],[60,-68-lo],[118,-69-lo],[140,-46],[180,-41],[187,-32],[186,-14]],col,{mg:13});gl([[50,-46],[64,-63-lo],[88,-64-lo],[88,-46]],[[93,-46],[93,-64-lo],[115,-64-lo],[131,-46]]);ln(c,90,-66,90,-16,1.4);ln(c,6,-29,186,-28,k=='bum'?1.2:2.4,k=='bum'?INK:'#f4f7ff');if(k=='mer'){ln(c,184,-42,184,-50,1.8);el(c,184,-52,4,4,'#fff',{a:1,w:1.3})}if(k=='vol')bx(c,176,-34,11,14,'#c9cfdb',{w:1.4,m:0});if(k=='bum')for(const x of [174,180])el(c,x,-34,4,4,'#ffd34d',{a:1,w:1.2});else lt(-39);w([42,148],17)}
/* --- кто носится по дороге: нос справа, как у маршрутки --- */
const wh=(c,l,r=17)=>{for(const x of l){el(c,x,-12,r,r-1,'#33384f',{a:1});el(c,x,-12,r*.5,r*.46,'#dfe3ea',{w:1.4})}},cabT=(c,q)=>{pg(c,[[92,-14],[92,-84],[136,-84],[154,-54],[164,-46],[164,-14]],q,{mg:14});pg(c,[[104,-76],[132,-76],[145,-52],[104,-52]],'#bcd6f2',{w:1.6,m:0});bx(c,156,-36,10,9,'#ffd34d',{w:1.4,m:0})};
const HZA={
 gruz(c){el(c,0,-4,168,10,'#1d2750',{a:.2,w:0});bx(c,-160,-30,250,12,'#33384f',{});pg(c,[[-160,-54],[-150,-84],[60,-84],[78,-54],[60,-30],[-150,-30]],'#f08a1c',{mg:15});tx(c,'ОГНЕОПАСНО',-44,-50,24,'#fff');cabT(c,'#3a6fc4');wh(c,[-120,-78,20,128])},
 logs(c){el(c,0,-4,168,10,'#1d2750',{a:.2,w:0});bx(c,-160,-30,250,10,'#33384f',{});for(let r=0;r<3;r++)for(let i=0;i<1;i++)pg(c,[[-164+r*6,-32-r*17],[80-r*4,-32-r*17],[80-r*4,-48-r*17],[-164+r*6,-48-r*17]],r%2?'#c78c4c':'#a9743f',{w:1.8});for(let r=0;r<3;r++)el(c,80-r*4,-40-r*17,7,8,'#e9c98a',{a:1});for(const x of [-150,66])ln(c,x,-28,x,-94,4);cabT(c,'#4f8a68');wh(c,[-120,-78,20,128])},
 lift(c){el(c,20,-4,120,9,'#1d2750',{a:.2,w:0});pg(c,[[-70,-16],[-76,-52],[-30,-58],[60,-50],[64,-16]],'#ffc21f',{mg:14});for(const x of [-40,40])ln(c,x,-54,x,-108,4);ln(c,-46,-108,48,-108,4.4);bx(c,-22,-70,30,16,'#33384f',{});bx(c,64,-104,9,96,'#4a5168',{});ln(c,72,-12,142,-12,6,'#4a5168');for(let i=0;i<2;i++){bx(c,82,-46-i*32,54,32,'#c9a06a',{});ln(c,82,-46-i*32,136,-14-i*32,1.4)}wh(c,[-46,36],16)},
 bag(c){el(c,0,-4,168,9,'#1d2750',{a:.2,w:0});for(const x of [-168,-62]){bx(c,x,-30,92,10,'#33384f',{});seed(5);for(let i=0;i<5;i++)bx(c,x+4+(i%3)*28,-52-(i/3|0)*20,26,20,['#a8324f','#3a6fc4','#8a5a35','#3f8a5a','#ffb400'][i],{w:1.6,m:0});wh(c,[x+18,x+76],11);ln(c,x+92,-24,x+106,-24,3)}pg(c,[[44,-14],[44,-50],[84,-50],[90,-78],[128,-78],[128,-44],[158,-40],[160,-14]],'#ffd34d',{mg:14});ln(c,92,-76,84,-50,2);wh(c,[72,136],15)},
 dzhip(c){c.save();c.translate(-150,0);c.scale(1.6,1.5);CARC='#e9dcc0';carSide(c,'dzh');c.restore()}};
