/* ===== КАРАНДАШ (как в «Пути в Клетку»): всё рисуется дрожащей линией ===== */
const INK='#1d2750',PAP='#fbfcfe',D=Math.PI/180;
let S=7;const R=()=>(S=S*16807%2147483647)/2147483647,J=a=>(R()-.5)*2*a,seed=n=>{S=(n*7919+13)%2147483646+1};
function ln(c,x1,y1,x2,y2,w=1.6,col=INK,n=2){const L=Math.hypot(x2-x1,y2-y1),a=Math.min(2.2,.4+L*.012);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();
 for(let i=0;i<n;i++){c.moveTo(x1+J(a),y1+J(a));c.quadraticCurveTo((x1+x2)/2+J(a*1.4),(y1+y2)/2+J(a*1.4),x2+J(a),y2+J(a))}c.stroke()}
function path(c,p){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()}
function hatch(c,p,ang=45,gap=7,col=INK,w=.8){const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),r=Math.hypot(x1-x0,y1-y0)/2+4,cx=(x0+x1)/2,cy=(y0+y1)/2,s=Math.sin(ang*D),k=Math.cos(ang*D);
 c.save();path(c,p);c.clip();c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let t=-r;t<r;t+=gap*(.8+R()*.4)){c.moveTo(cx-s*t-k*r+J(1),cy+k*t-s*r+J(1));c.lineTo(cx-s*t+k*r+J(1),cy+k*t+s*r+J(1))}c.stroke();c.restore()}
function pg(c,p,f,o={}){if(f){c.fillStyle=PAP;path(c,p);c.fill();c.globalAlpha=o.a??.62;c.fillStyle=f;path(c,p);c.fill();c.globalAlpha=1;if(o.m!==0)hatch(c,p,o.ma??-62,o.mg??9,f,o.mw??4)}
 if(o.h)hatch(c,p,o.h,o.g??7,o.hc??INK,o.hw??.7);if(o.w!==0)p.forEach((q,i)=>{const r=p[(i+1)%p.length];ln(c,q[0],q[1],r[0],r[1],o.w??1.8,o.s??INK)})}
const bx=(c,x,y,w,h,f,o)=>pg(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,o);
function el(c,x,y,rx,ry,f,o={}){const n=22,p=[];for(let i=0;i<n;i++){const a=i/n*6.283;p.push([x+Math.cos(a)*rx+J(.5),y+Math.sin(a)*ry+J(.5)])}if(f){c.fillStyle=PAP;path(c,p);c.fill();c.globalAlpha=o.a??.65;c.fillStyle=f;path(c,p);c.fill();c.globalAlpha=1}if(o.h)hatch(c,p,o.h,o.g??6,o.hc??INK,.7);
 if(o.w!==0){c.strokeStyle=o.s??INK;c.lineWidth=o.w??1.7;c.beginPath();for(let i=0;i<=n*1.12;i++){const a=i/n*6.283-.6,e=i>n?1.03:1,X=x+Math.cos(a)*(rx+J(.5))*e,Y=y+Math.sin(a)*(ry+J(.5))*e;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()}}
function sm(c,p,close=true){const n=p.length;c.beginPath();if(close){c.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);for(let i=0;i<n;i++){const q=p[(i+1)%n];c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+q[0])/2,(p[i][1]+q[1])/2)}}
 else{c.moveTo(p[0][0],p[0][1]);for(let i=1;i<n-1;i++)c.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);c.lineTo(p[n-1][0],p[n-1][1])}}
function tx(c,s,x,y,z=18,col=INK,al='center',rot=0,halo=0){c.save();c.translate(x,y);c.rotate(rot);c.font=z+'px Neucha,"Comic Sans MS",cursive';c.textAlign=al;if(halo){c.lineJoin='round';c.lineWidth=halo;c.strokeStyle='#fff';c.strokeText(s,0,0)}c.fillStyle=col;c.fillText(s,0,0);c.restore()}
const oh=(h,k)=>{const n=parseInt(h.slice(1),16);return'rgb('+[n>>16,n>>8&255,n&255].map(v=>v*k|0)+')'};

/* ===== БОЕЦ =====
 поза: [торс, голова, дальн.плечо, дальн.предпл, ближн.плечо, ближн.предпл, дальн.бедро, дальн.голень, ближн.бедро, ближн.голень, высота, оружие]
 углы: 0 вниз, 90 вперёд, 180 вверх */
const PZ={
 bat:[5,4,26,70,-42,128,16,-8,-16,-22,0,212],batW:[-16,2,60,150,150,205,34,-4,-30,-46,0,250],batH:[34,14,70,80,84,74,52,0,-40,-66,0,62],
 gun:[2,2,8,24,-4,34,12,-4,-12,-16,0,34],aim:[2,2,86,92,84,91,24,-2,-26,-38,0,90],rec:[-6,-4,96,112,94,118,24,-2,-26,-38,0,122],
 punW:[-4,4,60,140,-34,110,26,-6,-22,-40,0,100],pun:[24,8,40,142,92,90,44,0,-36,-60,0,90],
 ramW:[-6,4,40,130,20,120,22,-10,-20,-44,0,200],ram:[50,30,60,120,40,128,64,-10,-40,-74,0,215],
 run1:[18,8,50,110,-40,40,58,-6,-34,-88,4,150],run2:[18,8,-34,50,46,120,-30,-86,54,-4,4,190],gr1:[18,8,54,110,-34,30,58,-6,-34,-88,4,30],gr2:[18,8,-30,50,40,80,-30,-86,54,-4,4,80],
 box:[8,6,60,150,46,140,26,-6,-22,-40,0,140],chn:[6,4,40,96,-20,30,16,-6,-16,-26,0,20],chW:[-12,2,60,140,150,200,30,-4,-28,-44,0,230],chH:[26,12,60,90,86,88,48,0,-38,-62,0,88],
 lift:[4,4,164,184,168,186,16,-8,-16,-22,0,90],sit:[4,6,30,66,24,62,86,0,82,-4,0,60],
 kic:[-24,-8,60,130,-30,70,-14,-16,112,96,0,60],kicW:[10,8,50,140,20,120,20,-10,30,-70,0,100],slam:[44,24,60,64,66,58,56,-4,-46,-78,0,30],slamW:[-22,-6,150,190,176,206,30,-6,-26,-46,3,226],thw:[-14,2,70,120,-150,-190,30,-6,-24,-44,0,-190],stmp:[8,14,120,60,-110,-70,60,-20,-30,-60,0,60],rif:[6,8,78,80,30,96,26,-4,-28,-42,0,88],rifI:[4,4,46,70,-14,74,12,-4,-14,-20,0,58],
 guard:[16,12,44,150,52,150,40,-20,-20,-58,0,100],duck:[26,-6,60,130,30,110,92,-14,-4,-92,0,110],
 hit:[-22,-30,30,110,4,90,24,-8,-30,-44,0,60],stun:[30,40,14,10,6,8,24,-14,-14,-44,0,10],ko:[-90,-92,-96,-60,-128,-100,86,84,96,72,0,-90],
 win:[-4,-10,150,170,196,186,14,2,-12,-16,0,190],rel:[12,30,40,110,20,100,14,-6,-14,-20,0,120],fall:[-10,-20,130,160,220,190,40,0,-30,-20,0,190]};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const LK=1.7,HK=1.34; /* толще линия и крупнее голова: фигурки маленькие, на телефоне должны читаться */
const lw=(c,w)=>{c.lineWidth=w*LK};
function fk(p){const d=(o,a,l)=>[o[0]+Math.sin(a*D)*l,o[1]+Math.cos(a*D)*l],t=p[0]*D,ux=Math.sin(t),uy=-Math.cos(t),fx=-uy,fy=ux,at=(f,u)=>[f*fx+u*ux,f*fy+u*uy],j={at,pel:[0,0],che:at(0,84),neck:at(2,94)};
 j.fs=at(13,78);j.ns=at(-11,79);j.fe=d(j.fs,p[2],46);j.fh=d(j.fe,p[3],41);j.ne=d(j.ns,p[4],46);j.nh=d(j.ne,p[5],41);
 j.fp=at(6,0);j.np=at(-6,0);j.fk=d(j.fp,p[6],58);j.fa=d(j.fk,p[7],56);j.nk=d(j.np,p[8],58);j.na=d(j.nk,p[9],56);
 const h=p[1]*D;j.hd=[j.neck[0]+Math.sin(h)*26,j.neck[1]-Math.cos(h)*26];
 j.low=Math.max(j.fa[1]+11,j.na[1]+11,j.fk[1]+12,j.nk[1]+12,j.pel[1]+17,j.che[1]+21,j.hd[1]+27);return j}
function limb(c,a,b,w1,wm,w2,col,sh,det=1){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,q=(t,w)=>[a[0]+dx*t+nx*w,a[1]+dy*t+ny*w];
 const o=[q(-.04,w1*.7),q(.12,w1),q(.38,wm*1.05),q(.75,(wm+w2)/2*.95),q(1.02,w2),q(1.04,-w2*.7),q(.75,-(wm+w2)/2*.9),q(.38,-wm),q(.1,-w1),q(-.06,-w1*.5)].map(z=>[z[0]+J(.45),z[1]+J(.45)]);
 c.fillStyle=col;sm(c,o);c.fill();c.fillStyle=sh;c.beginPath();const A=q(.05,w1*.95),B=q(.4,wm*1.02),C=q(1,w2*.95),E=q(.45,wm*.35);c.moveTo(...A);c.quadraticCurveTo(...B,...C);c.quadraticCurveTo(...E,...A);c.fill();
 c.strokeStyle=INK;lw(c,2);sm(c,o);c.stroke();
 if(det){lw(c,.7);c.beginPath();for(let i=0;i<4;i++){const t=.2+i*.14;c.moveTo(...q(t,wm*.95));c.lineTo(...q(t+.07,wm*.45))}c.stroke()}}
const T_=()=>typeof T=='number'?T:0;
function weapon(c,h,a,k,t=0){if(k=='none')return;c.save();c.translate(...h);c.rotate((90-a)*D);c.strokeStyle=INK;const P_=(p,f,w=1.8)=>{c.fillStyle=f;path(c,p);c.fill();lw(c,w);c.stroke()},F_=(p,f,w=1.8)=>{c.fillStyle=f;sm(c,p);c.fill();lw(c,w);c.stroke()};
 if(k=='crow'){c.lineCap='round';for(const [w,q] of [[8.5,INK],[4.6,'#c8452f']]){lw(c,w/LK*1.05);c.strokeStyle=q;c.beginPath();c.moveTo(-14,2);c.lineTo(66,0);c.quadraticCurveTo(84,-2,82,-18);c.stroke()}c.restore();return}
 if(k=='sledge'){F_([[-16,-3.5],[60,-4],[60,4],[-16,3.5]],'#b98247');P_([[58,-23],[82,-23],[84,-18],[84,18],[82,23],[58,23],[56,18],[56,-18]],'#6b7590',2.1);c.fillStyle='#8f9ab6';c.fillRect(60,-19,7,38);c.restore();return}
 if(k=='clubs'){F_([[-10,-3],[44,-5],[52,0],[44,5],[-10,3]],'#a9743f');c.fillStyle='#33384f';c.fillRect(-9,-4,14,8);c.restore();return}
 if(k=='molo'){F_([[-10,-7],[8,-8],[14,-3],[26,-3],[26,4],[14,4],[8,8],[-10,8]],'#5fae74');c.fillStyle='#fff';c.fillRect(24,-3,6,7);c.strokeRect(24,-3,6,7);const q=Math.sin(T_()*17)*3;F_([[28,-6],[40,-9+q],[52,-1+q],[40,7],[29,6]],'#f0702e',1.5);F_([[30,-3],[38,-4+q],[44,0],[37,3]],'#ffd34d',0.8);c.restore();return}
 if(k=='ak'){P_([[-34,-6],[-8,-11],[-8,0],[-32,6]],'#a9643a');P_([[-10,-13],[34,-13],[34,-2],[-10,-1]],'#4a5168');P_([[14,-2],[26,-2],[34,24],[22,28]],'#c56a35');P_([[-4,-1],[4,-1],[1,13],[-8,12]],'#a9643a');P_([[34,-11],[70,-10],[70,-6],[34,-4]],'#5f6985');P_([[36,-14],[54,-14],[54,-4],[36,-4]],'#a9643a',1.5);P_([[62,-18],[66,-18],[66,-9],[62,-9]],'#4a5168',1.3);c.restore();return}
 if(k=='rifle'){P_([[-40,-3],[-10,-10],[-4,2],[-14,4],[-40,10]],t?'#c58a4c':'#7a4a30');P_([[-10,-11],[84,-9],[84,-5],[20,-2],[-8,1]],'#4a5168');P_([[6,-4],[44,-5],[44,1],[8,3]],t?'#c58a4c':'#7a4a30',1.5);if(!t){P_([[4,-21],[34,-21],[36,-14],[2,-14]],'#2b3148',1.6);c.fillStyle='#7fd0ff';c.fillRect(33,-20,3,5)}c.restore();return}
 if(k=='bat'&&t>1){c.fillStyle='#7d86a5';sm(c,[[-14,-3],[70,-3.5],[84,-9],[92,-7],[80,3],[-14,3.5]]);c.fill();lw(c,1.9);c.stroke();c.restore();return}
 if(k=='chain'){const n=t>1?9:8,g=t>2?1.6:t?1.25:1;for(let i=0;i<n;i++){const x=8+i*9,y=Math.sin(i*.8)*5+i*i*.35;c.lineWidth=2.6*LK*g;c.strokeStyle=INK;c.beginPath();c.ellipse(x,y,5.5*g,3.4*g,i%2,0,7);c.stroke();c.lineWidth=1.1*LK*g;c.strokeStyle='#b9c2d6';c.stroke()}if(t>2){c.strokeStyle=INK;c.lineCap='round';for(const [w,q] of [[7,INK],[3.6,'#8f9ab6']]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.moveTo(88,24);c.lineTo(106,32);c.moveTo(92,44);c.quadraticCurveTo(112,44,110,20);c.stroke()}}else if(t>1){c.fillStyle='#ffc21f';c.strokeStyle=INK;lw(c,1.8);c.fillRect(82,18,17,15);c.strokeRect(82,18,17,15)}c.restore();return}
 if(k=='bat'){c.fillStyle='#d9a45c';sm(c,[[-14,-3.5],[10,-4],[50,-8],[84,-9],[91,0],[84,9],[50,8],[10,4],[-14,3.5],[-17,0]]);c.fill();lw(c,1.9);c.stroke();lw(c,.8);c.beginPath();c.moveTo(38,-1);c.lineTo(80,-3);c.moveTo(46,4);c.lineTo(76,3);c.stroke();c.fillStyle='#3b3f52';c.fillRect(-12,-4.5,20,9);if(t){c.strokeStyle=INK;lw(c,1.3);c.beginPath();for(let i=0;i<5;i++){c.moveTo(52+i*8,-8);c.lineTo(50+i*8,-16);c.moveTo(54+i*8,8);c.lineTo(56+i*8,16)}c.stroke()}}
 if(k=='gun'){c.fillStyle=t>1?'#8a5a35':t?'#2f344a':'#596079';if(t>1){c.fillRect(-8,-6,24,14);c.strokeStyle=INK;lw(c,1.6);c.strokeRect(-8,-6,24,14);c.fillStyle='#596079';for(const y of [-14,-7]){c.fillRect(6,y,46,7);c.strokeRect(6,y,46,7)}c.restore();return}sm(c,[[-6,-12],[4,-14],[36,-13],[38,-5],[14,-3],[10,2],[4,14],[-6,13],[-3,0]]);c.fill();lw(c,1.9);c.stroke();lw(c,.8);c.beginPath();c.moveTo(4,-9);c.lineTo(34,-9);c.stroke()}
 if(k=='kas'){c.fillStyle=t==1?'#9aa3b8':'#ffd34d';lw(c,1.6);for(let i=0;i<3;i++){c.beginPath();c.arc(13,-7+i*7,4.6,0,7);c.fill();c.stroke()}if(t>2){c.fillStyle='#dfe3ea';for(let i=0;i<3;i++){path(c,[[17,-10+i*7],[29,-7+i*7],[17,-4+i*7]]);c.fill();lw(c,1.3);c.stroke()}}}c.restore()}
function hand(c,e,h,l){const a=Math.atan2(h[1]-e[1],h[0]-e[0]);c.save();c.translate(...h);c.rotate(a);c.fillStyle=l.mitt||l.skin;sm(c,[[-4,-7],[6,-10],[14,-6],[15,4],[9,10],[-4,7]]);c.fill();c.strokeStyle=INK;lw(c,1.7);c.stroke();c.restore()}
function foot(c,a,s,l){let r=s<-30?s+78:s>35?s+45:90-(s>0?s*.28:0);r=90-r;c.save();c.translate(...a);c.rotate(r*D);c.fillStyle=l.boot;sm(c,[[-11,-7],[5,-11],[14,-2],[31,3],[33,10],[18,12],[-6,12],[-14,8]]);c.fill();c.strokeStyle=INK;lw(c,1.8);c.stroke();lw(c,.9);c.beginPath();c.moveTo(-11,8);c.lineTo(30,8);c.stroke();c.restore()}
function head(c,x,y,ang,l,o={}){c.save();c.translate(x,y);c.rotate(ang*D);c.scale(o.k||HK,o.k||HK);const LW=w=>{c.lineWidth=w*(o.lk||1.35)},s=INK,q=(p,k=false)=>{sm(c,p,k);c.stroke()};c.strokeStyle=s;l.sh=l.sh||oh(l.skin,.84);
 c.fillStyle=l.skin;sm(c,[[-17,-14],[-10,-25],[5,-27],[16,-20],[18,-8],[19,3],[17,13],[12,23],[3,25],[-7,17],[-14,8],[-19,-3]].map(z=>[z[0]+J(.35),z[1]+J(.35)]));c.fill();LW(2.2);c.stroke();
 c.fillStyle=l.sh;c.beginPath();c.moveTo(-14,2);c.quadraticCurveTo(-6,20,6,24);c.quadraticCurveTo(-8,10,-8,-2);c.fill();
 c.fillStyle=l.skin;LW(1.7);sm(c,[[-9,-5],[-4,-7],[-3,0],[-5,7],[-9,4]]);c.fill();c.stroke();
 LW(1.9);sm(c,[[15,-7],[20,0],[24,4],[20,8],[15,7]],false);c.fill();c.stroke();
 const hurt=o.hurt||0,e=o.eye||'';
 LW(2.6);c.strokeStyle=l.brow||l.hair;q(e=='ko'?[[2,-7],[7,-9],[11,-7]]:[[1,-10],[7,-9],[13,-5]]);if(e!='ko')q([[15,-6],[18,-7],[19,-6]]);c.strokeStyle=s;
 if(e=='ko'){LW(1.8);c.beginPath();c.moveTo(4,-4);c.lineTo(10,2);c.moveTo(10,-4);c.lineTo(4,2);c.stroke()}
 else if(l.shades){c.fillStyle='#222a44';sm(c,[[1,-6],[14,-6],[13,1],[6,3],[2,0]]);c.fill();LW(1.4);c.stroke();q([[1,-5],[-5,-5],[-8,-4]])}
 else{c.fillStyle='#fff';LW(1.4);c.beginPath();c.ellipse(8,-2,4.4,hurt>.7?1.4:3,0,0,7);c.fill();c.stroke();c.fillStyle=s;c.beginPath();c.arc(9.8,-2,hurt>.7?1.2:1.9,0,7);c.fill()}
 LW(1.8);if(e=='ouch'||e=='ko'){c.fillStyle='#7c2230';c.beginPath();c.ellipse(13,15,4,3.4,0,0,7);c.fill();c.stroke()}else if(e=='happy')q([[7,12],[12,17],[18,12]]);else q([[8,15],[12,14],[17,15]]);
 if(l.fix){c.fillStyle='#ffc21f';c.fillRect(12,13.5,3.4,3.4)}
 if(l.beard){c.strokeStyle=l.hair;LW(1.1);c.beginPath();for(let i=0;i<34;i++){const a=.25+i/34*2.3,r=17+R()*5,X=Math.cos(a)*r*.8+1,Y=Math.sin(a)*r+2;if(Y>7&&!(Y<18&&X>7&&X<17)){c.moveTo(X,Y);c.lineTo(X-1+J(1),Y+(l.beard>1?5:2))}}c.stroke()}
 if(l.scar){c.strokeStyle='#b4483e';LW(1.5);q([[0,2],[4,8],[3,14]]);LW(1);c.beginPath();c.moveTo(0,7);c.lineTo(6,6);c.moveTo(1,11);c.lineTo(7,10);c.stroke()}
 c.fillStyle=l.hair;c.strokeStyle=s;LW(1.8);const H=l.hs;
 if(H=='short'||H=='fade'){sm(c,H=='fade'?[[-15,-14],[-13,-24],[-3,-32],[9,-33],[19,-27],[18,-19],[9,-20],[-2,-19],[-8,-13]]:[[-18,0],[-20,-14],[-13,-28],[2,-34],[17,-32],[20,-19],[10,-20],[0,-18],[-7,-10],[-10,0]]);c.fill();c.stroke();LW(1);c.beginPath();for(let i=0;i<9;i++){const X=-12+i*3.3;c.moveTo(X,-20);c.lineTo(X+4,-29+Math.abs(i-4)*.6)}c.stroke();if(H=='fade'){c.beginPath();for(let i=0;i<14;i++){c.moveTo(-16+R()*8,-13+R()*13);c.lineTo(-15+R()*8,-11+R()*13)}c.stroke()}}
 if(H=='bob'){sm(c,[[-22,14],[-24,-12],[-16,-30],[2,-36],[17,-31],[21,-17],[10,-20],[-2,-16],[-8,-4],[-7,14],[-13,22]]);c.fill();c.stroke();LW(1.2);c.beginPath();c.moveTo(-17,-18);c.quadraticCurveTo(-20,0,-15,16);c.moveTo(-4,-31);c.quadraticCurveTo(-14,-22,-14,-6);c.stroke();c.strokeStyle='#d8342b';LW(2.6);q([[9,15],[13,14.4],[17,15]]);c.strokeStyle=s}
 if(H=='bald'){LW(.9);c.beginPath();for(let i=0;i<22;i++){const a=3+R()*2.6,r=17+R()*7;c.moveTo(Math.cos(a)*r*.75-1,Math.sin(a)*r);c.lineTo(Math.cos(a)*r*.75,Math.sin(a)*r-1.6)}c.stroke();c.strokeStyle='#fff';LW(2.4);q([[3,-22],[8,-22],[12,-19]])}
 if(H=='knit'){c.fillStyle=l.hat;sm(c,[[-20,-9],[-20,-24],[-10,-36],[6,-37],[18,-28],[20,-13],[0,-11]]);c.fill();c.stroke();c.fillStyle=oh(l.hat,.78);sm(c,[[-22,-6],[-21,-16],[0,-18],[20,-19],[22,-11],[0,-8]]);c.fill();c.stroke();LW(.9);c.beginPath();for(let i=0;i<10;i++){c.moveTo(-17+i*3.8,-8);c.lineTo(-17+i*3.8,-16)}c.stroke()}
 if(H=='ush'){c.fillStyle=l.hat;sm(c,[[-20,-10],[-19,-28],[-4,-35],[12,-33],[20,-20],[18,-12]]);c.fill();c.stroke();c.fillStyle='#8d7763';sm(c,[[-3,-14],[-1,-27],[15,-28],[22,-20],[20,-12]]);c.fill();c.stroke();sm(c,[[-18,-12],[-6,-13],[-4,4],[-9,16],[-17,9]]);c.fill();c.stroke();LW(.9);c.beginPath();for(let i=0;i<18;i++){const X=-16+R()*10,Y=-8+R()*18;c.moveTo(X,Y);c.lineTo(X+1,Y+4)}c.stroke()}
 if(H=='cap'){c.fillStyle=l.hat;sm(c,[[-19,-8],[-21,-24],[-6,-34],[14,-31],[20,-18],[4,-13]]);c.fill();c.stroke();sm(c,[[10,-20],[22,-21],[34,-14],[29,-11],[12,-13]]);c.fill();c.stroke();LW(1);c.beginPath();c.moveTo(-6,-33);c.lineTo(2,-14);c.moveTo(6,-33);c.lineTo(10,-16);c.stroke()}
 if(hurt>.3){c.globalAlpha=.4;c.fillStyle='#7a3fa0';c.beginPath();c.ellipse(8,2,6,4,0,0,7);c.fill();c.globalAlpha=1}
 if(hurt>.55){c.strokeStyle='#d8342b';LW(2);q([[20,8],[19,13],[20,18]]);q([[3,-11],[4,-7],[2,-2]])}
 c.restore()}
function fighter(c,x,y,sc,face,p,l,o={}){const j=fk(p);l.sh=l.sh||oh(l.skin,.84);c.save();c.translate(x,y);c.scale(sc*face,sc);
 c.translate(0,-j.low-(p[10]||0));c.lineJoin=c.lineCap='round';const A=j.at,b=l.big||1,tp=l.top,ts=oh(tp,.8),lg=l.legs,ls=oh(lg,.78),sk=l.skin;
 const arm=(s,e,h,near)=>{const t=near?tp:oh(tp,.88);if(l.tee){limb(c,e,h,11*b,12*b,8,near?sk:oh(sk,.94),l.sh);limb(c,s,e,14*b,14*b,10*b,near?sk:oh(sk,.94),l.sh,0);if(near&&l.tat){c.strokeStyle='#28406f';lw(c,1.4);const m=[(s[0]+e[0])/2,(s[1]+e[1])/2];for(let i=-1;i<2;i++){c.beginPath();c.moveTo(m[0]-7,m[1]+i*6-2);c.lineTo(m[0],m[1]+i*6+3);c.lineTo(m[0]+7,m[1]+i*6-2);c.stroke()}}}
  else{limb(c,e,h,13*b,13*b,10,t,ts,0);limb(c,s,e,15*b,15*b,13*b,t,ts,near);if(l.str){c.strokeStyle=l.str;lw(c,2.4);c.beginPath();c.moveTo(...s);c.lineTo(...e);c.lineTo(...h);c.stroke()}}
  if(near&&o.wp&&o.wp!='kas')weapon(c,h,p[11],o.wp,o.wt);hand(c,e,h,l);if(near&&o.wp=='kas')weapon(c,h,p[5],'kas',o.wt)};
 const leg=(h,k,a,s,near)=>{foot(c,a,s,l);const q=near?lg:oh(lg,.88);limb(c,k,a,14,14,12,q,ls,0);limb(c,h,k,19*b,18*b,14,q,ls,near);if(l.lstr){c.strokeStyle=l.lstr;lw(c,2.2);c.beginPath();c.moveTo(...h);c.lineTo(...k);c.lineTo(...a);c.stroke()}};
 const ink=(w,...a)=>{c.strokeStyle=INK;lw(c,w);for(const q of a){sm(c,q.map(z=>A(...z)),false);c.stroke()}};
 arm(j.fs,j.fe,j.fh,0);leg(j.fp,j.fk,j.fa,p[7],0);limb(c,A(0,80),[j.hd[0]*.6+j.neck[0]*.4,j.hd[1]*.6+j.neck[1]*.4],12*b,11*b,11*b,sk,l.sh,0);leg(j.np,j.nk,j.na,p[9],1);
 const T=[[-18*b,-4],[-19*b,18],[-24*b,48],[-25*b,70],[-15,88],[-2,93],[12,89],[24*b,76],[25*b,58],[20*b,34],[18*b,14],[18*b,-4]].map(q=>{const z=A(...q);return[z[0]+J(.5),z[1]+J(.5)]});
 c.fillStyle=tp;sm(c,T);c.fill();c.fillStyle=ts;sm(c,[[-17*b,0],[-18*b,18],[-23*b,48],[-24*b,72],[-14,80],[-12,50],[-9,20],[-10,0]].map(q=>A(...q)));c.fill();c.strokeStyle=INK;lw(c,2.2);sm(c,T);c.stroke();
 if(l.coat){const h=j.at(0,0);c.fillStyle=tp;sm(c,[[-23*b,14],[21*b,14],[25*b,-30],[23*b,-48],[-25*b,-48],[-26*b,-30]].map(q=>[h[0]+q[0],h[1]-q[1]]));c.fill();lw(c,2);c.stroke();ink(1,[[14,4],[16,-24],[15,-46]])}
 if(l.tee){ink(1.2,[[-8,70],[4,60],[18,64]],[[-6,40],[4,36],[14,40]])}else{ink(1.7,[[12,88],[17,50],[14,-2]]);ink(1,[[-15,34],[-4,28],[6,30]],[[-14,62],[-6,56],[-10,48]])}
 if(l.jac){c.fillStyle='#fff';path(c,[A(6,90),A(15,86),A(14,56)]);c.fill();lw(c,1.4);c.strokeStyle=INK;c.stroke();ink(1.4,[[2,92],[6,70],[15,54]])}
 if(l.chain){c.strokeStyle='#e0a100';lw(c,3);sm(c,[[2,88],[12,70],[20,86]].map(z=>A(...z)),false);c.stroke()}
 if(l.str){c.strokeStyle=l.str;lw(c,2);c.beginPath();c.moveTo(...A(-22*b,60));c.lineTo(...A(24*b,62));c.stroke()}
 if(!l.coat){const w=[A(-19*b,6),A(19*b,6),A(19.5*b,-4),A(-19.5*b,-4)];c.fillStyle='#33384f';path(c,w);c.fill();lw(c,1.5);c.strokeStyle=INK;c.stroke()}
 head(c,j.hd[0],j.hd[1],p[1],l,o);arm(j.ns,j.ne,j.nh,1);c.restore();return j}
const L={
 kuv:{skin:'#f0c39f',hair:'#3a2c24',hs:'fade',beard:1,top:'#4a4658',legs:'#3f63b4',lstr:'#fff',boot:'#eef1f7',big:1.24,chain:1,jac:1},
 dim:{skin:'#f6cfae',hair:'#d2a04a',hs:'short',top:'#d8342b',str:'#fff',legs:'#d8342b',lstr:'#fff',boot:'#eef1f7'},
 lys:{skin:'#efbf9c',hair:'#3a3030',hs:'bald',beard:1,top:'#dfe4ee',tee:1,tat:1,legs:'#5b6250',boot:'#3a3a3a',big:1.14},
 kep:{skin:'#f3d0b3',hair:'#3a3028',hs:'cap',hat:'#8c8171',top:'#3f8a5a',str:'#fff',legs:'#3f8a5a',lstr:'#fff',boot:'#30303a'},
 kos:{skin:'#eec3a0',hair:'#4c3a2c',hs:'knit',hat:'#5b4f8c',scar:1,beard:1,top:'#a9743f',legs:'#46507a',boot:'#3d3630',big:1.06},
 sht:{skin:'#f1ccb0',hair:'#26262c',hs:'short',shades:1,top:'#7a5a40',coat:1,legs:'#3a3f52',boot:'#26262c'},
 fik:{skin:'#efc6a4',hair:'#4c3a2c',hs:'short',fix:1,beard:1,top:'#b02a55',jac:1,chain:1,legs:'#2c2f45',boot:'#26262c',big:1.2},
 max:{skin:'#f3cfb0',hair:'#6b4a2e',hs:'short',top:'#2f3f66',jac:1,legs:'#6f93c4',boot:'#eef1f7'},
 rnd:{skin:'#e8b891',hair:'#1f1c1c',hs:'fade',top:'#3a6fc4',tee:1,legs:'#22283f',lstr:'#ffd34d',boot:'#eef1f7',big:1.12,mitt:'#d8342b'},
 shn:{skin:'#f4d3b6',hair:'#b5562c',hs:'knit',hat:'#ffb400',top:'#3f9a7a',legs:'#6a5a48',boot:'#d8342b',big:.94},
 bur:{skin:'#eebd97',hair:'#4c3a2c',hs:'ush',hat:'#7d5a3c',beard:2,top:'#6b7a4a',coat:0,legs:'#3d4256',boot:'#3d3630',big:1.36},
 top:{skin:'#f8d8c0',hair:'#e2d3a0',hs:'knit',hat:'#dfe6f2',shades:1,top:'#5f7fa8',str:'#fff',legs:'#5f7fa8',boot:'#2c3350'},
 ryz:{skin:'#f3cbb0',hair:'#d8622a',hs:'knit',hat:'#3b3f52',beard:1,top:'#c8b13a',legs:'#5a4a3c',boot:'#2c2f45',big:.98},
 zub:{skin:'#e9b48e',hair:'#2f2a2a',hs:'fade',scar:1,beard:1,top:'#7a8a3f',legs:'#3b3f52',boot:'#30303a',big:1.15},
 gor:{skin:'#efc6a4',hair:'#b0402a',hs:'short',top:'#3d3d48',coat:1,legs:'#2c2f45',boot:'#26262c'},
 bor:{skin:'#e8b690',hair:'#8f949e',hs:'bald',brow:'#5a5a60',beard:2,top:'#2f5a4a',jac:1,chain:1,legs:'#22263a',boot:'#26262c',big:1.38},
 mih:{skin:'#eec3a0',hair:'#9aa0ab',hs:'ush',hat:'#6b5442',beard:2,top:'#6f7a4a',legs:'#3d4256',boot:'#3d3630',big:1.15},
 lub:{skin:'#f6cdb0',hair:'#c0442f',hs:'bob',top:'#c6418a',chain:1,legs:'#46507a',boot:'#4a4038',big:1.1},
 zoy:{skin:'#f3d0b3',hair:'#d8c48a',hs:'bob',top:'#f4f7fb',coat:1,legs:'#7fb0e6',boot:'#eef1f7'},
 ped:{skin:'#eabf9b',hair:'#6d7180',hs:'cap',hat:'#46507a',beard:1,top:'#8a4a3a',legs:'#3d4256',boot:'#30303a',big:1.05}};

/* ===== ДВОР ===== */
function win(c,x,y,w,h,k){bx(c,x,y,w,h,k?'#ffe08a':'#bcd6f2',{w:1.5,mg:12});ln(c,x+w/2,y,x+w/2,y+h,1.2);ln(c,x,y+h*.33,x+w/2,y+h*.33,.9);if(R()<.55)pg(c,[[x+2,y+2],[x+w*.32,y+2],[x+w*.14,y+h-3],[x+2,y+h-3]],['#ee9999','#99cc99','#9999dd','#ddcc88'][R()*4|0],{w:.9,m:0});bx(c,x-3,y+h,w+6,3,'#fff',{w:1.1,m:0})}
function birch(c,x,y,h){pg(c,[[x-7,y],[x-4,y-h*.6],[x-1,y-h],[x+3,y-h*.6],[x+8,y]],'#fff',{m:0,a:1});for(let i=0;i<h/11;i++){const Y=y-8-i*10+J(3),s=R()<.5?-1:1;ln(c,x+s*5,Y,x+s*(R()*3),Y+1,2.2,INK,1)}const br=(X,Y,a,l,n)=>{const X2=X+Math.sin(a)*l,Y2=Y-Math.cos(a)*l;ln(c,X,Y,X2,Y2,n*.7,INK,1);if(n>1){br(X2,Y2,a+.4+J(.2),l*.66,n-1);br(X2,Y2,a-.4+J(.2),l*.66,n-1)}};for(let i=0;i<8;i++)br(x,y-h*(.38+i*.08),(i%2?1:-1)*(.65+R()*.4),h*(.24-i*.012),3)}
function garage(c,x,y,w,h,col,s){bx(c,x,y-h,w,h,'#c9cfdb',{});pg(c,[[x-5,y-h],[x+w+5,y-h],[x+w,y-h-9],[x,y-h-9]],'#fff',{m:0,a:1});bx(c,x+9,y-h+13,w-18,h-13,col,{h:0});ln(c,x+w/2,y-h+13,x+w/2,y,2);for(let i=0;i<3;i++)ln(c,x+10,y-h+24+i*h*.24,x+w-10,y-h+24+i*h*.24,.9,INK,1);bx(c,x+w/2-6,y-h*.42,12,9,'#ffd34d',{w:1.3,m:0});if(s)tx(c,s,x+w/2,y-h*.52,19,'#fff','center',-.08,0)}
const CW=124,CH=62,X0=15,Y0=160,WW=X0*2+10*CW,BX=(WW-960)/2;
let SC='yard';
const MOOD={yard:['#ffd9b8','#e7ecfb',.55],stop:['#ff9f6b','#d9d3f2',.62],wash:['#8fc4ff','#e2effc',.6],mark:['#ffcf7a','#fbeedd',.5],pust:['#6f7fd0','#cfd6f3',.72]};
function mood(c,x0,x1,y0,y1){const [a,b,k]=MOOD[SC],g=c.createLinearGradient(0,y0,0,300);g.addColorStop(0,a);g.addColorStop(1,b);c.save();c.globalCompositeOperation='multiply';c.globalAlpha=k;c.fillStyle=g;c.fillRect(x0,y0,x1-x0,y1-y0);c.restore();
 c.save();c.globalCompositeOperation='screen';for(const x of SC=='pust'?[WW*.25,WW*.75]:[WW*.12,WW*.55,WW*.9]){const r=c.createRadialGradient(x,150,10,x,150,330);r.addColorStop(0,'rgba(255,226,150,.42)');r.addColorStop(1,'rgba(255,226,150,0)');c.fillStyle=r;c.fillRect(x-340,y0,680,y1-y0)}c.restore()}
const panel=(c,bX,n,f,y0,g)=>{const w=n*52+20,top=Math.min(y0-10,-60);bx(c,bX,top,w,g-top,f,{mg:15,mw:3,a:.5});for(let i=1;i<n;i++)ln(c,bX+10+i*52,top,bX+10+i*52,g,.8,'#8d97b5',1);for(let y=g-52;y>top;y-=50){ln(c,bX,y+42,bX+w,y+42,.8,'#8d97b5',1);for(let i=0;i<n;i++){if(y>g-60&&i==(n>>1)){bx(c,bX+22+i*52,g-42,30,42,'#8a5a35',{});pg(c,[[bX+14+i*52,g-44],[bX+60+i*52,g-44],[bX+56+i*52,g-52],[bX+18+i*52,g-52]],'#c9cfdb',{});continue}win(c,bX+21+i*52,y,30,27,R()<.3)}}};
function pine(c,x,y,h){bx(c,x-4,y-14,8,14,'#8a5a35',{w:1.4,m:0});for(let i=0;i<5;i++){const w=h*.3*(1-i*.17),Y=y-12-i*h*.17;pg(c,[[x-w,Y],[x-w*.4,Y-4],[x,Y+3],[x+w*.45,Y-4],[x+w,Y],[x,Y-h*.32]],'#3f8a5e',{w:1.5,h:70,g:5,hw:.6});ln(c,x-w*.8,Y-5,x-w*.2,Y-h*.2,4,'#eaf2fb',1)}}
function kiosk(c,x,g,s,col){bx(c,x,g-68,130,76,'#ffd34d',{});bx(c,x+10,g-46,84,30,'#bcd6f2',{mg:14});for(let i=0;i<8;i++)bx(c,x+14+i*10,g-34+(i%3)*3,6,17-(i%3)*3,['#d8342b','#3f9a55','#e8913a','#3a6fc4'][i%4],{w:1,m:0});for(let i=0;i<5;i++)ln(c,x+18+i*18,g-46,x+18+i*18,g-16,1,INK,1);bx(c,x+100,g-46,22,54,'#8a5a35',{w:1.5});pg(c,[[x-10,g-66],[x+140,g-66],[x+128,g-84],[x+2,g-84]],col||'#d8342b',{});tx(c,s,x+65,g-69,15,'#fff')}
function stall(c,x,g,col,goods){for(const a of [0,92])ln(c,x+a,g+6,x+a,g-62,3);bx(c,x-4,g-24,100,28,'#c9a06a',{});for(let i=0;i<4;i++)pg(c,[[x-10+i*28,g-60],[x+18+i*28,g-60],[x+14+i*26,g-84],[x-4+i*26,g-84]],i%2?'#ffffff':col,{w:1.4,m:0});for(let i=0;i<7;i++)goods?bx(c,x+2+i*13,g-56,11,24,['#d8342b','#3a6fc4','#4a4658','#3f9a55'][(i*3)%4],{w:1.1,m:0}):el(c,x+6+i*13,g-29,6,6,['#e8913a','#d8342b','#7fb84f'][i%3],{w:1.1})}
function chimney(c,x,g,h){pg(c,[[x-11,g],[x-7,g-h],[x+7,g-h],[x+11,g]],'#dfe3ea',{});for(let i=0;i<3;i++)bx(c,x-8,g-h+6+i*24,16,9,'#d8342b',{w:1,m:0})}
const BD={
 yard(c,x0,x1,y0,g){
 // панельки
 for(const [bX,n,f] of [[-330,5,'#dfe3ea'],[196,8,'#e9dfcf'],[840,6,'#dbe5e0']]){const w=n*52+20,top=Math.min(y0-10,-60);bx(c,bX,top,w,g-top,f,{mg:15,mw:3,a:.5});for(let i=1;i<n;i++)ln(c,bX+10+i*52,top,bX+10+i*52,g,.8,'#8d97b5',1);for(let y=g-52;y>top;y-=50){ln(c,bX,y+42,bX+w,y+42,.8,'#8d97b5',1);for(let i=0;i<n;i++){if(y>g-60&&i==(n>>1)){bx(c,bX+22+i*52,g-42,30,42,'#8a5a35',{});pg(c,[[bX+14+i*52,g-44],[bX+60+i*52,g-44],[bX+56+i*52,g-52],[bX+18+i*52,g-52]],'#c9cfdb',{});continue}win(c,bX+21+i*52,y,30,27,R()<.3)}}}
 // верёвка с бельём, берёзы, ларёк, гаражи
 garage(c,-196,g+8,92,70,'#6d7ea3');garage(c,-98,g+8,92,70,'#a8584c');garage(c,2,g+8,88,72,'#4f8a68','ЦОЙ ЖИВ');garage(c,94,g+8,84,72,'#7b6aa0');
 birch(c,190,g+6,150);birch(c,606,g+4,130);
 bx(c,648,g-68,130,76,'#ffd34d',{});bx(c,658,g-46,84,30,'#bcd6f2',{mg:14});for(let i=0;i<8;i++)bx(c,662+i*10,g-34+(i%3)*3,6,17-(i%3)*3,['#d8342b','#3f9a55','#e8913a','#3a6fc4'][i%4],{w:1,m:0});for(let i=0;i<5;i++)ln(c,666+i*18,g-46,666+i*18,g-16,1,INK,1);bx(c,748,g-46,22,54,'#8a5a35',{w:1.5});pg(c,[[638,g-66],[788,g-66],[776,g-84],[650,g-84]],'#d8342b',{});tx(c,'КОМОК 24 ч',713,g-69,15,'#fff');
 ln(c,796,g+4,796,g-46,3);ln(c,926,g+4,926,g-46,3);ln(c,796,g-44,926,g-44,1);[['#ffffff',26,30],['#e07a6a',20,24],['#7fb0e6',26,34],['#ffffff',18,22]].forEach(([f,w,h],i)=>bx(c,804+i*30,g-44,w,h,f,{w:1.3,m:0}));
 birch(c,985,g+6,160);garage(c,1010,g+8,94,72,'#a8584c');garage(c,1108,g+8,94,72,'#6d7ea3');
 },
 stop(c,x0,x1,y0,g){panel(c,-420,6,'#dbe5e0',y0,g-30);panel(c,20,5,'#e9dfcf',y0,g-30);panel(c,720,9,'#dfe3ea',y0,g-30);bx(c,x0,g-30,x1-x0,34,'#aab2c4',{m:0,w:0});ln(c,x0,g-30,x1,g-30,1.6);for(let x=x0;x<x1;x+=52)ln(c,x,g-13,x+26,g-13,3,'#fff',1);
  bx(c,120,g-92,150,8,'#3a6fc4',{});for(const x of [126,262])ln(c,x,g-84,x,g+8,3.5);bx(c,130,g-80,128,52,'#bcd6f2',{mg:16});bx(c,136,g-22,116,8,'#d98a4a',{m:0});bx(c,282,g-104,34,30,'#ffd34d',{});tx(c,'А',299,g-81,24);ln(c,299,g-74,299,g+8,3);
  kiosk(c,440,g,'ПРОДУКТЫ 24 ч');kiosk(c,590,g,'ПРЕССА','#3a6fc4');birch(c,390,g+6,140);birch(c,900,g+6,150);birch(c,-60,g+6,130);
  bx(c,775,g-74,230,62,'#e07a3a',{});for(let i=0;i<6;i++)bx(c,787+i*30,g-64,24,24,'#bcd6f2',{w:1.4,m:0});for(const x of [815,960])el(c,x,g-10,14,14,'#33384f',{a:.95})},
 wash(c,x0,x1,y0,g){bx(c,x0,-60+Math.min(0,y0),0,0);chimney(c,60,g,210);chimney(c,120,g,190);bx(c,10,g-86,170,90,'#c9cfdb',{});for(let i=0;i<4;i++)win(c,24+i*38,g-72,26,24,i%2);chimney(c,1080,g,220);pine(c,230,g+6,110);pine(c,-60,g+6,130);
  bx(c,290,g-104,330,112,'#7fb0e6',{mg:14});pg(c,[[280,g-104],[630,g-104],[622,g-118],[288,g-118]],'#fff',{m:0,a:1});tx(c,'АВТОМОЙКА',455,g-80,26,'#fff','center',0,0);for(let i=0;i<3;i++){bx(c,306+i*104,g-66,88,72,['#dfe3ea','#1d2750','#dfe3ea'][i],{a:i==1?.85:.6});if(i!=1)for(let k=1;k<5;k++)ln(c,308+i*104,g-66+k*14,392+i*104,g-66+k*14,1,INK,1)}for(let i=0;i<9;i++){const x=300+i*37;pg(c,[[x-4,g-104],[x+4,g-104],[x,g-88-R()*10]],'#dff0fb',{w:1.1,m:0})}
  garage(c,660,g+8,92,72,'#a8584c');garage(c,756,g+8,92,72,'#6d7ea3','ШИНЫ');garage(c,852,g+8,92,72,'#4f8a68');garage(c,948,g+8,92,72,'#7b6aa0');for(let i=0;i<4;i++)el(c,1070+i%2*30,g-4-(i>>1)*16,17,9,'#4a5068',{h:60,g:5})},
 mark(c,x0,x1,y0,g){panel(c,-430,6,'#dfe3ea',y0,g-20);panel(c,860,7,'#e9dfcf',y0,g-20);bx(c,190,g-140,560,60,'#b9c4d8',{});for(let i=0;i<14;i++)ln(c,204+i*40,g-138,204+i*40,g-82,1,INK,1);bx(c,330,g-178,280,42,'#d8342b',{});tx(c,'ВЕЩЕВОЙ РЫНОК',470,g-149,30,'#fff');
  for(let i=0;i<9;i++)stall(c,-20+i*112,g,['#d8342b','#3a6fc4','#3f9a55','#e8913a'][i%4],i%3!=1)},
 pust(c,x0,x1,y0,g){for(let x=x0-20;x<x1+40;x+=34+R()*20)pine(c,x,g-26+R()*8,90+R()*70);for(const x of [140,700]){for(const s of [-1,1])ln(c,x+s*26,g-6,x+s*4,g-190,3);for(let i=0;i<6;i++)ln(c,x-24+i*3.4,g-20-i*28,x+24-i*3.4,g-46-i*28,1.4);for(const y of [150,180])ln(c,x-44,g-y,x+44,g-y,3)}for(const y of [150,180])for(let x=140-1120;x<x1;x+=560)for(const s of [-42,42]){c.strokeStyle=INK;c.lineWidth=1;c.beginPath();c.moveTo(x+s,g-y);c.quadraticCurveTo(x+280+s,g-y+46,x+560+s,g-y);c.stroke()}
  for(let x=x0-((x0%74)+74);x<x1;x+=74){bx(c,x,g-46,72,54,'#d3d8e2',{});for(let i=0;i<3;i++)pg(c,[[x+8+i*20,g-20],[x+18+i*20,g-34],[x+28+i*20,g-20],[x+18+i*20,g-6]],'#bcc4d4',{w:1,m:0})}tx(c,'СПАРТАК',330,g-14,26,'#d8342b','center',-.05);tx(c,'КИНО',640,g-12,28,'#3a6fc4','center',.04)}};
/* задник от x0 до x1 в координатах мира, верх листа y0 */
function yard(c,x0,x1,y0,y1){seed(42);c.fillStyle=PAP;c.fillRect(x0,y0,x1-x0,y1-y0);c.strokeStyle='#a9c6ea';c.lineWidth=.8;c.globalAlpha=.62;c.beginPath();for(let x=X0-31*40;x<x1;x+=31){c.moveTo(x,y0);c.lineTo(x,y1)}for(let y=Y0-31*30;y<y1;y+=31){c.moveTo(x0,y);c.lineTo(x1,y)}c.stroke();c.globalAlpha=1;
 const g=128;hatch(c,[[x0,y0],[x1,y0],[x1,g-40],[x0,g-40]],-14,17,'#bfd3ee',1.3);
 {const d=BX;c.save();c.translate(d,0);BD[SC](c,x0-d,x1-d,y0,g);c.restore();}
 // сугробы вдоль края двора
 for(let x=x0-20;x<x1;x+=70+R()*50){const w=90+R()*60,h=10+R()*9,p=[[x,g+16]];for(let i=1;i<9;i++)p.push([x+w*i/9,g+13-h*Math.sin(i/9*3.14)*(.8+R()*.3)]);p.push([x+w,g+16]);c.fillStyle='#fff';sm(c,p);c.fill();c.strokeStyle=INK;c.lineWidth=1.4;sm(c,p,false);c.stroke()}
 mood(c,x0,x1,y0,y1);
 // клетки поля, лёд, люк, следы
 for(let i=0;i<46;i++){const x=x0+R()*(x1-x0),y=Y0-6+R()*(y1-Y0);ln(c,x,y,x+6+R()*8,y-2,1,'#9db9de',1)}
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const a=X0+x*CW,b=Y0+y*CH,k=gnd(x,y);if(k=='i'){c.globalAlpha=.6;c.fillStyle='#9fd0ef';c.fillRect(a,b,CW,CH);c.globalAlpha=1;for(let i=0;i<4;i++){const X=a+8+R()*60,Y=b+12+R()*40;ln(c,X,Y,X+18+R()*10,Y-12,1.6,'#fff',2);ln(c,X+6,Y+3,X+20,Y-6,.9,'#5a93bf',1)}}}
 const cr=MAP.findIndex(r=>r.includes('A'));if(cr>=0){const a=X0+MAP[cr].indexOf('A')*CW,b=Y0+(cr+1)*CH;pg(c,[[a+14,b-4],[a+34,b-26],[a+230,b-26],[a+410,b-4]],'#dbe8f7',{m:0,a:1,w:1.5});for(let i=0;i<9;i++)ln(c,a+230+i*17,b-22+i*2,a+248+i*17,b-6,1,'#8fb3dd',1);tx(c,'горка',a+326,b-22,15,'#2f6d9c')}
 c.globalAlpha=.55;for(let y=0;y<=GH;y++)ln(c,X0,Y0+y*CH,X0+GW*CW,Y0+y*CH,1.2,'#5672a8',1);for(let x=0;x<=GW;x++)ln(c,X0+x*CW,Y0,X0+x*CW,Y0+GH*CH,1.2,'#5672a8',1);c.globalAlpha=1;

 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(gnd(x,y)=='o'){const a=X0+(x+.5)*CW,b=Y0+(y+.5)*CH;el(c,a+3,b+1,37,23,'#aeb6c8',{w:2});el(c,a,b,30,17,'#141a33',{a:1,h:20,g:5,hc:'#4a5680'});ln(c,a-10,b-13,a-10,b+14,2,'#7c86a0');ln(c,a+8,b-14,a+8,b+14,2,'#7c86a0');for(let i=0;i<4;i++)ln(c,a-10,b-9+i*6,a+8,b-9+i*6,1.6,'#7c86a0',1);el(c,a+40,b+20,20,9,'#7c86a0',{h:45,g:4})}}
/* мелочь на земле */
function item(c,k,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);if(k=='brick'){pg(c,[[-15,-3],[9,-9],[17,-3],[-7,4]],'#e0785c',{w:1.6,m:0});pg(c,[[-15,-3],[-7,4],[-7,12],[-15,5]],'#b4503a',{w:1.6,m:0});pg(c,[[-7,4],[17,-3],[17,5],[-7,12]],'#cc6248',{w:1.6,m:0})}
 if(k=='bottle')pg(c,[[-17,-5],[3,-6],[8,-2],[18,-2],[18,3],[8,3],[3,7],[-17,6]],'#4f9a62',{w:1.7,m:0,a:.85}),bx(c,-11,-5,10,11,'#fff',{w:1,m:0});
 if(k=='med'){bx(c,-15,-9,30,18,'#ffffff',{w:1.7,m:0,a:1});c.fillStyle='#d8342b';c.fillRect(-3,-7,6,14);c.fillRect(-8,-3,16,6)}if(k=='bat'){c.scale(.5,.5);weapon(c,[-36,6],100,'bat')}if(k=='gun'){c.scale(.8,.8);weapon(c,[-12,0],90,'gun')}c.restore()}
function rubbish(c,x,y,burnt){for(let i=0;i<11;i++){const a=x+(R()-.5)*76,b=y+(R()-.5)*40,s=5+R()*6;pg(c,[[a-s,b],[a-s*.2,b-s*.8],[a+s,b-s*.1],[a+s*.4,b+s*.7]],burnt?'#4a5068':['#8a7a5c','#d8342b','#dfe3ea','#6f9a62','#e8b04a','#7d86a5'][i%6],{w:1.2,m:0,a:.9})}}
function flame(c,x,y,t,id){for(let i=0;i<4;i++){const X=x-30+i*20,h=30+12*Math.sin(t*9+i*2+id)+(i%2?10:0),w=12,s=4*Math.sin(t*7+i+id);for(const [k,f] of [[1,'#f0702e'],[.58,'#ffd34d']]){c.fillStyle=f;sm(c,[[X-w*k,y],[X-w*.9*k,y-h*.35*k],[X-w*.2*k+s,y-h*.62*k],[X+s*1.6,y-h*k],[X+w*.5*k,y-h*.5*k],[X+w*k,y-h*.2*k],[X+w*.7*k,y+3]]);c.fill();if(k==1){c.strokeStyle=INK;c.lineWidth=1.7;c.stroke()}}}}
/* предметы: рисуются от нижнего левого угла клетки */
let CARC='#e9dcc0';
const OBJ={
 s:c=>{el(c,48,-9,38,7,'#1d2750',{a:.14,w:0});pg(c,[[12,-56],[82,-56],[76,-8],[18,-8]],'#4f8a68',{h:0});pg(c,[[12,-56],[82,-56],[74,-70],[22,-70]],'#5d4a3a',{h:30,g:5});for(let i=0;i<4;i++)ln(c,26+i*15,-54,28+i*13,-10,1.2,INK,1);el(c,38,-70,12,9,'#2c3350',{});el(c,58,-72,11,8,'#dfe3ea',{});tx(c,'ЖЭУ-3',47,-26,14,'#fff');for(const x of [24,70])el(c,x,-6,5,5,'#33384f',{w:1.4})},
 b:c=>{el(c,47,-11,42,7,'#1d2750',{a:.14,w:0});for(const x of [14,74]){ln(c,x,-9,x,-28,4);ln(c,x+5,-28,x+2,-54,3)}for(let i=0;i<3;i++)pg(c,[[6,-54+i*9],[88,-54+i*9],[88,-47+i*9],[6,-47+i*9]],'#d98a4a',{w:1.5,m:0,a:.9});pg(c,[[3,-27],[91,-27],[86,-18],[8,-18]],'#c97a3c',{w:1.7});ln(c,8,-22,86,-22,1)},
 d:c=>{el(c,47,-11,42,7,'#1d2750',{a:.14,w:0});for(const x of [14,74]){ln(c,x,-9,x,-28,4);ln(c,x+5,-28,x+2,-54,3)}for(let i=0;i<3;i++)pg(c,[[6,-54+i*9],[88,-54+i*9],[88,-47+i*9],[6,-47+i*9]],i==1?'#fff':'#d98a4a',{w:1.5,m:0,a:.9});pg(c,[[3,-27],[91,-27],[86,-18],[8,-18]],'#c97a3c',{w:1.7});ln(c,8,-22,86,-22,1);ln(c,40,-58,52,-34,2.6);ln(c,52,-34,44,-18,2.2);ln(c,62,-55,56,-40,1.8)},
 l:c=>{el(c,48,-9,42,7,'#1d2750',{a:.14,w:0});pg(c,[[10,-40],[70,-48],[70,-6],[10,-12]],'#4f8a68',{});el(c,71,-27,11,21,'#3a2f28',{a:.95});for(let i=0;i<3;i++)ln(c,24+i*14,-41-i*2,24+i*14,-11+i*1.5,1.2,INK,1);el(c,10,-36,4,5,'#33384f',{w:1.4});el(c,10,-15,4,5,'#33384f',{w:1.4})},
 t:c=>{el(c,48,-12,38,8,'#1d2750',{a:.14,w:0});for(const [x,y] of [[34,-17],[62,-17],[47,-36]]){el(c,x,y,24,14,'#4a5068',{h:60,g:5});el(c,x,y-3,12,6,'#1d2750',{a:.9,w:1.4})}},
 A:c=>{el(c,96,-8,92,8,'#1d2750',{a:.16,w:0});const p=[[6,-14],[5,-36],[14,-42],[44,-45],[62,-70],[124,-70],[142,-46],[176,-42],[182,-32],[181,-14]];pg(c,p,CARC,{mg:13});pg(c,[[52,-46],[66,-65],[88,-65],[88,-46]],'#bcd6f2',{w:1.5});pg(c,[[93,-46],[93,-65],[120,-65],[133,-46]],'#bcd6f2',{w:1.5});ln(c,90,-68,90,-16,1.4);ln(c,8,-30,180,-29,1.2);ln(c,98,-38,108,-38,2.4);ln(c,54,-38,64,-38,2.4);for(const x of [42,146]){el(c,x,-14,16,15,'#33384f',{a:.95});el(c,x,-14,8,7.5,'#dfe3ea',{w:1.4})}bx(c,170,-39,9,9,'#ffd34d',{w:1.4,m:0});bx(c,6,-37,6,11,'#d8342b',{w:1.4,m:0});bx(c,177,-22,9,6,'#c9cfdb',{w:1.3,m:0});c.fillStyle='#fff';sm(c,[[64,-70],[80,-77],[108,-76],[124,-70]]);c.fill();c.strokeStyle=INK;c.lineWidth=1.4;c.stroke()}};
