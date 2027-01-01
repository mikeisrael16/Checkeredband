/* ===== КАЧАЛКА ИЗНУТРИ: каждый занят своим делом. Стены рисуются один раз, люди живут ===== */
let LBG=null,GK=null,GF=0;
/* x, y ног, куда смотрит, чем занят */
const GYM={max:[58,404,1,'pull'],top:[160,404,1,'aim'],rnd:[270,404,1,'bag'],kuv:[62,524,1,'press'],shn:[166,524,1,'rope'],bur:[258,524,-1,'curl'],dim:[348,524,-1,'clean']},GS=.47,BAR=236;
/* новеньким места тех, кого нет, потом середина зала */
const gymAt=()=>{const r={},l=Object.keys(P.crew),fr=['dim','top','rnd','shn','bur','kuv'].filter(i=>!P.crew[i]).map(i=>GYM[i]);fr.push([112,466,1,'aim'],[214,466,-1,'aim'],[308,466,-1,'squat']);for(const i of l)r[i]=GYM[i]||fr.shift()||[200,466,1,'squat'];return r};let GAT={};
const tw=(a,b,k)=>mix(PZ[a],PZ[b],k),wave=(t,s)=>.5-.5*Math.cos(t*s);
/* точка тела на экране */
const joint=(p,i,k,x,y,f)=>{const j=fk(p,L[lkP(i)]);return[x+j[k][0]*GS*f,y+(j[k][1]-j.low-(p[10]||0))*GS]};
const crate=(c,x,y)=>{bx(c,x-24,y-40,48,40,'#a9743f',{w:2,m:0,a:.95});ln(c,x-24,y-26,x+24,y-27,1.6);ln(c,x-24,y-13,x+24,y-12,1.6)};
const dumb=(c,q,r=8)=>{ln(c,q[0]-13,q[1],q[0]+13,q[1],3.4,INK,1);for(const s of [-1,1]){c.fillStyle='#4a5168';c.strokeStyle=INK;c.lineWidth=1.6;c.beginPath();c.roundRect(q[0]+s*13-4,q[1]-r,8,r*2,2);c.fill();c.stroke()}};
function gymMan(c,i,t){const m=P.crew[i],[x,y0,f,job0]=GAT[i],V_=wVis(m),gun=GUNS.includes(V_[0]);let y=y0,p,o={wp:'none',wt:0},after=null;const ph=t+i.charCodeAt(0)*.7;let job=m.hurt?'hurt':m.lrn?'learn':job0;if(job=='aim'&&!gun)job='squat';
 if(job=='pull'){const k=wave(ph,2.1)**1.4,a=PZ.lift.slice();a[2]=164-60*k;a[4]=168-60*k;a[3]=184+8*k;a[5]=186+8*k;a[6]=16+26*k;a[7]=-8-46*k;a[8]=2+20*k;a[9]=-30-40*k;p=a;const j=fk(p,L[lkP(i)]);y=BAR-(j.nh[1]-j.low)*GS}
 if(job=='press'){const k=Math.min(1,wave(ph,1.7)*1.5);p=PZ.lift.slice();p[2]=60+104*k;p[4]=50+118*k;p[3]=176+8*k;p[5]=176+10*k;const a=joint(p,i,'nh',x,y,f),b=joint(p,i,'fh',x,y,f),Y=(a[1]+b[1])/2-4,X_=(a[0]+b[0])/2;after=()=>{ln(c,X_-52,Y,X_+52,Y,4,INK,1);for(const s of [-1,1])for(const [d,r] of [[43,19],[50,14]]){c.fillStyle='#4a5168';c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.ellipse(X_+s*d,Y,5,r,0,0,7);c.fill();c.stroke()}}}
 if(job=='bag'){const k=(ph*1.5)%1,h=k>.3&&k<.55;p=k<.3?PZ.punW:h?PZ.pun:PZ.box;GK=GK||{a:0,v:0};if(h&&!GK.h)GK.v+=1.5;GK.h=h}
 if(job=='rope'){const q=ph*7.5,h=Math.max(0,Math.sin(q))*20;p=PZ.gun.slice();p[2]=40;p[3]=96;p[4]=-30;p[5]=30;p[10]=h;if(h>4){p[7]-=24;p[9]-=24}const a=joint(p,i,'nh',x,y,f),b=joint(p,i,'fh',x,y,f),cy=Math.cos(q+1.57);after=()=>{c.lineCap='round';for(const [w,k] of [[4.6,INK],[2.2,'#ee5a4e']]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(...a);c.bezierCurveTo(a[0]-34,a[1]+cy*98,b[0]+34,b[1]+cy*98,...b);c.stroke()}}}
 if(job=='curl'){const k=wave(ph,2.3),q=wave(ph+1.4,2.3);p=PZ.gun.slice();p[2]=14;p[3]=24+120*q;p[4]=-6;p[5]=16+126*k;const a=joint(p,i,'nh',x,y,f),b=joint(p,i,'fh',x,y,f);after=()=>{dumb(c,b,9);dumb(c,a,9)}}
 if(job=='clean'||job=='hurt'){crate(c,x-f*4,y);p=PZ.sit.slice();p[8]=80;p[6]=88;const s=Math.sin(ph*5);if(job=='clean'){p[0]=10+s;p[1]=26;p[2]=30;p[3]=76;p[4]=16+s*13;p[5]=86+s*7;const a=joint(p,i,'nh',x,y,f),b=joint(p,i,'fh',x,y,f);after=()=>{c.save();if(V_[0]!='none'){c.translate(b[0]-f*26,b[1]-5);c.scale(.62*f,.62);LK=1.6;weapon(c,[0,0],96,V_[0],V_[1],V_[2])}c.restore();c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=1.6;sm(c,[[a[0]-9,a[1]-7],[a[0]+8,a[1]-8],[a[0]+11,a[1]+5],[a[0]-5,a[1]+8]]);c.fill();c.stroke()}}else{p[0]=22;p[1]=44;p[2]=40;p[3]=70;p[4]=30;p[5]=80;o.eye='ouch';o.hurt=.8}}
 if(job=='aim'){const k=(ph*.4)%1,b=Math.sin(ph*1.6)*1.6;p=(V_[0]=='gun'?PZ.aim:PZ.rif).slice();if(k>.86)p=mix(p,PZ.duck,.18);p[4]+=b;p[2]+=b;p[11]+=b;o={wp:V_[0],wt:V_[1],wm:V_[2]}}
 if(job=='squat'){const k=wave(ph,2);p=tw('gun','duck',k*.8);p[2]=80;p[3]=88;p[4]=78;p[5]=88}
 if(job=='learn'){const k=(ph*.8)%2;p=k<.35?PZ.punW:k<.7?PZ.pun:k<1?PZ.box:k<1.35?PZ.kicW:k<1.7?PZ.kic:PZ.box}
 const g=(GF[i]=GF[i]||p.slice()),kk=job=='bag'||job=='learn'?.42:.8;for(let q=0;q<12;q++)g[q]+=(p[q]-g[q])*kk;
 if(i==MAN&&TAB!='raid'){c.globalAlpha=.85;c.fillStyle='#ffd34d';c.beginPath();c.ellipse(x,y0-2,40,9,0,0,7);c.fill();c.globalAlpha=1}
 seed(i.charCodeAt(0)+3+(Math.floor(t*3)%3));fighter(c,x,y,GS,f,g,L[lkP(i)],o);if(after)after();HIT.push([x,y0,i]);
 const s=job=='learn'?'учит: '+tecN(m.lrn.a):job=='hurt'?'травма':i==MAN&&TAB!='raid'?CREW[i].n:'';if(s){c.font='17px Neucha,cursive';const w=c.measureText(s).width+14,X_=Math.max(w/2+2,Math.min(398-w/2,x)),Y=y0<450?y0-(job=='learn'||job=='hurt'?140:-9):y0+9;c.fillStyle=job=='hurt'?'#d8342b':job=='learn'?'#3a6fc4':'#141a38';c.beginPath();c.roundRect(X_-w/2,Y-9,w,20,5);c.fill();tx(c,s,X_,Y+6,16,'#fff')}}
function gymDraw(dt){if(!LBG||(FN&1))return;const e=$('lc'),c=e.getContext('2d'),K=LBG.k;c.setTransform(1,0,0,1,0,0);c.drawImage(LBG.b,0,0);c.setTransform(...K);c.lineJoin=c.lineCap='round';HIT=[];if(!GF)GF={};
 // груша качается от ударов
 GK=GK||{a:0,v:0};GK.v+=(-GK.a*22-GK.v*2.4)*.066;GK.a+=GK.v*.066;c.save();c.translate(324,150);c.rotate(-GK.a*.22);ln(c,0,0,0,112,2.6,INK,1);pg(c,[[-17,112],[17,112],[19,226],[-19,226]],'#a8463a',{w:2.2,m:0,a:.95});for(const y of [132,204])ln(c,-18,y,18,y,2.4,'#e8b04a',1);c.restore();
 // турник
 for(const x of [14,108])ln(c,x,BAR-26,x,BAR,4,INK,1);ln(c,8,BAR,114,BAR,5,INK,1);
 GAT=gymAt();const l=Object.keys(P.crew).sort((a,b)=>GAT[a][1]-GAT[b][1]);for(const i of l){seed(9);gymMan(c,i,T)}}
