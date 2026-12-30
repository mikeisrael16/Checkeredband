/* ===== ЛЮДИ: скелет, оружие, головы, одежда =====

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
 kic:[-24,-8,60,130,-30,70,-14,-16,112,96,0,60],kicW:[10,8,50,140,20,120,20,-10,30,-70,0,100],slam:[44,24,60,64,66,58,56,-4,-46,-78,0,30],slamW:[-22,-6,150,190,176,206,30,-6,-26,-46,3,226],thw:[-14,2,70,120,196,176,30,-6,-24,-44,0,176],stmp:[8,14,120,60,-110,-70,60,-20,-30,-60,0,60],rif:[6,8,78,80,30,96,26,-4,-28,-42,0,88],rifI:[4,4,46,70,-14,74,12,-4,-14,-20,0,58],
 guard:[16,12,44,150,52,150,40,-20,-20,-58,0,100],duck:[26,-6,60,130,30,110,92,-14,-4,-92,0,110],
 hit:[-22,-30,30,110,4,90,24,-8,-30,-44,0,60],stun:[30,40,14,10,6,8,24,-14,-14,-44,0,10],ko:[-90,-92,-96,-60,-128,-100,86,84,96,72,0,-90],
 win:[-4,-10,150,170,196,186,14,2,-12,-16,0,190],rel:[12,30,40,110,20,100,14,-6,-14,-20,0,120],fall:[-10,-20,130,160,220,190,40,0,-30,-20,0,190]};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
let LK=1.7;const HK=1.34; /* толще линия и крупнее голова: фигурки маленькие, на телефоне должны читаться */
const lw=(c,w)=>{c.lineWidth=w*LK};
/* пропорции у каждого свои: L ноги, A руки, S плечи, H рост корпуса */
function fk(p,l={}){const kl=l.L||1,ka=l.A||1,ks=l.S||1,kh=l.H||1,d=(o,a,q)=>[o[0]+Math.sin(a*D)*q,o[1]+Math.cos(a*D)*q],t=p[0]*D+(l.st||0)*D,ux=Math.sin(t),uy=-Math.cos(t),fx=-uy,fy=ux,at=(f,u)=>[f*fx+u*kh*ux,f*fy+u*kh*uy],j={at,pel:[0,0],che:at(0,84),neck:at(2,94)};
 j.fs=at(13*ks,78);j.ns=at(-11*ks,79);j.fe=d(j.fs,p[2],46*ka);j.fh=d(j.fe,p[3],41*ka);j.ne=d(j.ns,p[4],46*ka);j.nh=d(j.ne,p[5],41*ka);
 j.fp=at(6,0);j.np=at(-6,0);j.fk=d(j.fp,p[6],58*kl);j.fa=d(j.fk,p[7],56*kl);j.nk=d(j.np,p[8],58*kl);j.na=d(j.nk,p[9],56*kl);
 const h=p[1]*D;j.hd=[j.neck[0]+Math.sin(h)*26,j.neck[1]-Math.cos(h)*26];
 j.low=Math.max(j.fa[1]+11,j.na[1]+11,j.fk[1]+12,j.nk[1]+12,j.pel[1]+17,j.che[1]+21,j.hd[1]+27);return j}
/* высота головы над ногами в мире: для значков и попаданий пальцем */
const TALL={},tall=k=>TALL[k]||(TALL[k]=(()=>{const j=fk(PZ.gun,L[k]);return(j.low-j.hd[1]+38)*.47})());
function limb(c,a,b,w1,wm,w2,col,sh,det=1){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,q=(t,w)=>[a[0]+dx*t+nx*w,a[1]+dy*t+ny*w];
 const o=[q(-.04,w1*.7),q(.12,w1),q(.38,wm*1.05),q(.75,(wm+w2)/2*.95),q(1.02,w2),q(1.04,-w2*.7),q(.75,-(wm+w2)/2*.9),q(.38,-wm),q(.1,-w1),q(-.06,-w1*.5)].map(z=>[z[0]+J(.45),z[1]+J(.45)]);
 c.fillStyle=col;sm(c,o);c.fill();c.fillStyle=sh;c.beginPath();const A=q(.05,w1*.95),B=q(.4,wm*1.02),C=q(1,w2*.95),E=q(.45,wm*.35);c.moveTo(...A);c.quadraticCurveTo(...B,...C);c.quadraticCurveTo(...E,...A);c.fill();
 c.strokeStyle=INK;lw(c,2);sm(c,o);c.stroke();
 if(det){lw(c,.7);c.beginPath();for(let i=0;i<4;i++){const t=.2+i*.14;c.moveTo(...q(t,wm*.95));c.lineTo(...q(t+.07,wm*.45))}c.stroke()}}
const T_=()=>typeof T=='number'?T:0;
/* навески на стволе видны и в руках */
const GUNS=['gun','ak','rifle','revo','uzi','pump','lmg','harp'];
function weapon(c,h,a,k,t=0,m=''){weapon0(c,h,a,k,t);if(!m||!GUNS.includes(k))return;c.save();c.translate(...h);c.rotate((90-a)*D);c.strokeStyle=INK;lw(c,1.5);const y=k=='gun'||k=='revo'?-13:k=='ak'||k=='uzi'?-14:k=='lmg'?-17:-11,X={gun:37,ak:70,revo:46,uzi:46,lmg:88,pump:76}[k]||84;if(m.includes('0')){c.fillStyle='#2b3148';c.fillRect(2,y-9,24,7);c.strokeRect(2,y-9,24,7);c.fillStyle='#7fd0ff';c.fillRect(25,y-8,3,5)}if(m.includes('2')){c.fillStyle='#33384f';c.fillRect(X,y+1,17,8);c.strokeRect(X,y+1,17,8)}c.restore()}
function weapon0(c,h,a,k,t=0){if(k=='none')return;c.save();c.translate(...h);c.rotate((90-a)*D);c.strokeStyle=INK;const P_=(p,f,w=1.8)=>{c.fillStyle=f;path(c,p);c.fill();lw(c,w);c.stroke()},F_=(p,f,w=1.8)=>{c.fillStyle=f;sm(c,p);c.fill();lw(c,w);c.stroke()};
 if(W2[k]){W2[k](c,P_,F_,t);c.restore();return}
 if(k=='crow'){c.lineCap='round';for(const [w,q] of [[8.5,INK],[4.6,'#c8452f']]){lw(c,w/LK*1.05);c.strokeStyle=q;c.beginPath();c.moveTo(-14,2);c.lineTo(66,0);c.quadraticCurveTo(84,-2,82,-18);c.stroke()}c.restore();return}
 if(k=='sledge'){F_([[-16,-3.5],[60,-4],[60,4],[-16,3.5]],'#b98247');P_([[58,-23],[82,-23],[84,-18],[84,18],[82,23],[58,23],[56,18],[56,-18]],'#6b7590',2.1);c.fillStyle='#8f9ab6';c.fillRect(60,-19,7,38);c.restore();return}
 if(k=='clubs'){F_([[-10,-3],[44,-5],[52,0],[44,5],[-10,3]],'#a9743f');c.fillStyle='#33384f';c.fillRect(-9,-4,14,8);c.restore();return}
 if(k=='molo'){F_([[-10,-7],[8,-8],[14,-3],[26,-3],[26,4],[14,4],[8,8],[-10,8]],'#5fae74');c.fillStyle='#fff';c.fillRect(24,-3,6,7);c.strokeRect(24,-3,6,7);const q=Math.sin(T_()*17)*3;F_([[28,-6],[40,-9+q],[52,-1+q],[40,7],[29,6]],'#f0702e',1.5);F_([[30,-3],[38,-4+q],[44,0],[37,3]],'#ffd34d',0.8);c.restore();return}
 if(k=='ak'){P_([[-34,-6],[-8,-11],[-8,0],[-32,6]],'#a9643a');P_([[-10,-13],[34,-13],[34,-2],[-10,-1]],'#4a5168');P_([[14,-2],[26,-2],[34,24],[22,28]],'#c56a35');P_([[-4,-1],[4,-1],[1,13],[-8,12]],'#a9643a');P_([[34,-11],[70,-10],[70,-6],[34,-4]],'#5f6985');P_([[36,-14],[54,-14],[54,-4],[36,-4]],'#a9643a',1.5);P_([[62,-18],[66,-18],[66,-9],[62,-9]],'#4a5168',1.3);c.restore();return}
 if(k=='rifle'){P_([[-40,-3],[-10,-10],[-4,2],[-14,4],[-40,10]],t==1||t==2?'#c58a4c':t>2?'#454d66':'#7a4a30');P_([[-10,-11],[84,-9],[84,-5],[20,-2],[-8,1]],'#4a5168');P_([[6,-4],[44,-5],[44,1],[8,3]],t==1||t==2?'#c58a4c':t>2?'#454d66':'#7a4a30',1.5);if(!t||t>2){P_([[4,-21],[34,-21],[36,-14],[2,-14]],'#2b3148',1.6);c.fillStyle='#7fd0ff';c.fillRect(33,-20,3,5)}c.restore();return}
 if(k=='bat'&&t>1){c.fillStyle='#7d86a5';sm(c,[[-14,-3],[70,-3.5],[84,-9],[92,-7],[80,3],[-14,3.5]]);c.fill();lw(c,1.9);c.stroke();c.restore();return}
 if(k=='chain'){const n=t>1?9:8,g=t>2?1.6:t?1.25:1;for(let i=0;i<n;i++){const x=8+i*9,y=Math.sin(i*.8)*5+i*i*.35;c.lineWidth=2.6*LK*g;c.strokeStyle=INK;c.beginPath();c.ellipse(x,y,5.5*g,3.4*g,i%2,0,7);c.stroke();c.lineWidth=1.1*LK*g;c.strokeStyle='#b9c2d6';c.stroke()}if(t==3||t==6){c.strokeStyle=INK;c.lineCap='round';for(const [w,q] of [[7,INK],[3.6,t==6?'#ffc21f':'#8f9ab6']]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.moveTo(88,24);c.lineTo(106,32);c.moveTo(92,44);c.quadraticCurveTo(112,44,110,20);c.stroke()}}else if(t==2){c.fillStyle='#ffc21f';c.strokeStyle=INK;lw(c,1.8);c.fillRect(82,18,17,15);c.strokeRect(82,18,17,15)}c.restore();return}
 if(k=='bat'){c.fillStyle='#d9a45c';sm(c,[[-14,-3.5],[10,-4],[50,-8],[84,-9],[91,0],[84,9],[50,8],[10,4],[-14,3.5],[-17,0]]);c.fill();lw(c,1.9);c.stroke();lw(c,.8);c.beginPath();c.moveTo(38,-1);c.lineTo(80,-3);c.moveTo(46,4);c.lineTo(76,3);c.stroke();c.fillStyle='#3b3f52';c.fillRect(-12,-4.5,20,9);if(t){c.strokeStyle=INK;lw(c,1.3);c.beginPath();for(let i=0;i<5;i++){c.moveTo(52+i*8,-8);c.lineTo(50+i*8,-16);c.moveTo(54+i*8,8);c.lineTo(56+i*8,16)}c.stroke()}}
 if(k=='gun'){c.fillStyle=t==2?'#8a5a35':t==3?'#c9cfdb':t?'#2f344a':'#596079';if(t==2){c.fillRect(-8,-6,24,14);c.strokeStyle=INK;lw(c,1.6);c.strokeRect(-8,-6,24,14);c.fillStyle='#596079';for(const y of [-14,-7]){c.fillRect(6,y,46,7);c.strokeRect(6,y,46,7)}c.restore();return}sm(c,[[-6,-12],[4,-14],[36,-13],[38,-5],[14,-3],[10,2],[4,14],[-6,13],[-3,0]]);c.fill();lw(c,1.9);c.stroke();lw(c,.8);c.beginPath();c.moveTo(4,-9);c.lineTo(34,-9);c.stroke()}
 if(k=='kas'){c.fillStyle=t==1||t==4||t==5?'#9aa3b8':t==6?'#7fd0ff':'#ffd34d';lw(c,1.6);for(let i=0;i<3;i++){c.beginPath();c.arc(13,-7+i*7,4.6,0,7);c.fill();c.stroke()}if(t==3||t==5){c.fillStyle='#dfe3ea';for(let i=0;i<3;i++){path(c,[[17,-10+i*7],[29,-7+i*7],[17,-4+i*7]]);c.fill();lw(c,1.3);c.stroke()}}}c.restore()}
function hand(c,e,h,l){const a=Math.atan2(h[1]-e[1],h[0]-e[0]);c.save();c.translate(...h);c.rotate(a);c.fillStyle=l.mitt||l.skin;sm(c,[[-4,-7],[6,-10],[14,-6],[15,4],[9,10],[-4,7]]);c.fill();c.strokeStyle=INK;lw(c,1.7);c.stroke();c.restore()}
function foot(c,a,s,l){let r=s<-30?s+78:s>35?s+45:90-(s>0?s*.28:0);r=90-r;const k=l.bt||'snk',G_=(p,f,w=1.8)=>{c.fillStyle=f;sm(c,p);c.fill();c.strokeStyle=INK;lw(c,w);c.stroke()};c.save();c.translate(...a);c.rotate(r*D);
 if(k=='val'){G_([[-15,-20],[13,-20],[14,-6],[30,-3],[35,6],[30,13],[-8,13],[-17,8]],l.boot);c.strokeStyle='#fff';lw(c,1.6);c.beginPath();c.moveTo(-14,-15);c.lineTo(12,-15);c.stroke()}
 else if(k=='ber'){G_([[-12,-22],[10,-22],[13,-7],[30,1],[33,10],[18,12],[-6,12],[-14,8]],l.boot);c.strokeStyle='#8d97b5';lw(c,.9);c.beginPath();for(let i=0;i<3;i++){c.moveTo(4,-18+i*6);c.lineTo(12,-16+i*6)}c.stroke();c.strokeStyle=INK;lw(c,2.6);c.beginPath();c.moveTo(-10,12);c.lineTo(31,12);c.stroke()}
 else if(k=='tuf'){G_([[-11,-7],[5,-9],[16,0],[36,6],[41,11],[18,12],[-6,12],[-13,8]],l.boot);c.strokeStyle='#fff';lw(c,1.3);c.beginPath();c.moveTo(12,2);c.quadraticCurveTo(20,4,27,7);c.stroke()}
 else{G_([[-12,-9],[5,-13],[14,-3],[31,2],[34,10],[18,13],[-6,13],[-15,8]],l.boot);c.fillStyle=l.sole||'#3a6fc4';path(c,[[-13,7],[33,8],[32,13],[-10,13]]);c.fill();c.strokeStyle=INK;lw(c,.9);c.beginPath();c.moveTo(-13,7);c.lineTo(33,8);c.moveTo(8,-7);c.lineTo(14,-9);c.moveTo(12,-4);c.lineTo(18,-6);c.stroke()}c.restore()}
function head(c,x,y,ang,l,o={}){c.save();c.translate(x,y);c.rotate(ang*D);c.scale((o.k||HK)*(l.hw||1),o.k||HK);const LW=w=>{c.lineWidth=w*(o.lk||1.5)},s=INK,q=(p,k=false)=>{sm(c,p,k);c.stroke()};c.strokeStyle=s;l.sh=l.sh||oh(l.skin,.84);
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
 if(l.mus){c.fillStyle=l.hair;LW(1.2);sm(c,[[6,9],[13,7],[20,10],[21,14],[13,12],[7,14]]);c.fill();c.stroke()}
 if(l.cig&&e!='ko'&&e!='ouch'){c.fillStyle='#fff';LW(1);path(c,[[16,13.5],[29,15],[29,18],[16,16.5]]);c.fill();c.stroke();c.fillStyle='#f0702e';c.fillRect(28,14.6,3,3.6)}
 if(l.plas){c.fillStyle='#fff';LW(1.1);path(c,[[13,-4],[21,-1],[20,4],[12,1]]);c.fill();c.stroke()}
 if(l.brk){c.strokeStyle=l.skin;LW(2.4);q([[6,-13],[8,-6]]);c.strokeStyle=s}
 if(l.fix){c.fillStyle='#ffc21f';c.fillRect(12,13.5,3.4,3.4)}
 if(l.beard){c.strokeStyle=l.hair;LW(1.1);c.beginPath();for(let i=0;i<34;i++){const a=.25+i/34*2.3,r=17+R()*5,X=Math.cos(a)*r*.8+1,Y=Math.sin(a)*r+2;if(Y>7&&!(Y<18&&X>7&&X<17)){c.moveTo(X,Y);c.lineTo(X-1+J(1),Y+(l.beard>1?5:2))}}c.stroke()}
 if(l.scar){c.strokeStyle='#b4483e';LW(1.5);q([[0,2],[4,8],[3,14]]);LW(1);c.beginPath();c.moveTo(0,7);c.lineTo(6,6);c.moveTo(1,11);c.lineTo(7,10);c.stroke()}
 c.fillStyle=l.hair;c.strokeStyle=s;LW(1.8);const H=l.hs;
 if(H=='short'||H=='fade'){sm(c,H=='fade'?[[-15,-14],[-13,-24],[-3,-32],[9,-33],[19,-27],[18,-19],[9,-20],[-2,-19],[-8,-13]]:[[-18,0],[-20,-14],[-13,-28],[2,-34],[17,-32],[20,-19],[10,-20],[0,-18],[-7,-10],[-10,0]]);c.fill();c.stroke();LW(1);c.beginPath();for(let i=0;i<9;i++){const X=-12+i*3.3;c.moveTo(X,-20);c.lineTo(X+4,-29+Math.abs(i-4)*.6)}c.stroke();if(H=='fade'){c.beginPath();for(let i=0;i<14;i++){c.moveTo(-16+R()*8,-13+R()*13);c.lineTo(-15+R()*8,-11+R()*13)}c.stroke()}}
 if(H=='bob'){sm(c,[[-22,14],[-24,-12],[-16,-30],[2,-36],[17,-31],[21,-17],[10,-20],[-2,-16],[-8,-4],[-7,14],[-13,22]]);c.fill();c.stroke();LW(1.2);c.beginPath();c.moveTo(-17,-18);c.quadraticCurveTo(-20,0,-15,16);c.moveTo(-4,-31);c.quadraticCurveTo(-14,-22,-14,-6);c.stroke();c.strokeStyle='#d8342b';LW(2.6);q([[9,15],[13,14.4],[17,15]]);c.strokeStyle=s}
 if(H=='bald'){LW(.9);c.beginPath();for(let i=0;i<22;i++){const a=3+R()*2.6,r=17+R()*7;c.moveTo(Math.cos(a)*r*.75-1,Math.sin(a)*r);c.lineTo(Math.cos(a)*r*.75,Math.sin(a)*r-1.6)}c.stroke();c.strokeStyle='#fff';LW(2.4);q([[3,-22],[8,-22],[12,-19]])}
 if(H=='knit'){c.fillStyle=l.hat;sm(c,[[-20,-9],[-20,-24],[-10,-36],[6,-37],[18,-28],[20,-13],[0,-11]]);c.fill();c.stroke();c.fillStyle=oh(l.hat,.78);sm(c,[[-22,-6],[-21,-16],[0,-18],[20,-19],[22,-11],[0,-8]]);c.fill();c.stroke();LW(.9);c.beginPath();for(let i=0;i<10;i++){c.moveTo(-17+i*3.8,-8);c.lineTo(-17+i*3.8,-16)}c.stroke()}
 if(H=='pet'){c.fillStyle=l.hat;sm(c,[[-21,-7],[-20,-22],[-13,-38],[-2,-47],[4,-37],[16,-30],[20,-12],[0,-10]]);c.fill();c.stroke();c.save();sm(c,[[-21,-7],[-20,-22],[-13,-38],[-2,-47],[4,-37],[16,-30],[20,-12],[0,-10]]);c.clip();c.fillStyle=l.hat2||'#fff';c.fillRect(-26,-25,52,5);c.fillStyle='#d8342b';c.fillRect(-26,-19,52,3);c.restore();sm(c,[[-22,-5],[-21,-13],[0,-15],[21,-16],[22,-9],[0,-6]]);c.fillStyle=oh(l.hat,.82);c.fill();c.stroke();LW(.8);c.beginPath();for(let i=0;i<9;i++){c.moveTo(-17+i*4.2,-7);c.lineTo(-17+i*4.2,-13)}c.stroke()}
 if(H=='kep'){c.fillStyle=l.hat;sm(c,[[-22,-10],[-24,-22],[-8,-31],[14,-32],[27,-22],[33,-13],[18,-12],[0,-12]]);c.fill();c.stroke();c.fillStyle=oh(l.hat,.7);sm(c,[[14,-14],[34,-15],[37,-10],[16,-9]]);c.fill();c.stroke();LW(.9);c.beginPath();c.moveTo(2,-31);c.quadraticCurveTo(-4,-20,-8,-12);c.moveTo(4,-31);c.quadraticCurveTo(14,-22,17,-14);c.stroke()}
 if(H=='rep'){c.fillStyle=l.hat;sm(c,[[-20,-10],[-19,-28],[-4,-37],[13,-33],[20,-20],[18,-12]]);c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(-19,-20,38,6);c.fillStyle='#d8342b';c.fillRect(-19,-18,38,2.4);LW(1);c.beginPath();c.moveTo(-19,-20);c.lineTo(19,-20);c.moveTo(-19,-14);c.lineTo(19,-14);c.stroke()}
 if(H=='ush'){c.fillStyle=l.hat;sm(c,[[-20,-10],[-19,-28],[-4,-35],[12,-33],[20,-20],[18,-12]]);c.fill();c.stroke();c.fillStyle='#8d7763';sm(c,[[-3,-14],[-1,-27],[15,-28],[22,-20],[20,-12]]);c.fill();c.stroke();sm(c,[[-18,-12],[-6,-13],[-4,4],[-9,16],[-17,9]]);c.fill();c.stroke();LW(.9);c.beginPath();for(let i=0;i<18;i++){const X=-16+R()*10,Y=-8+R()*18;c.moveTo(X,Y);c.lineTo(X+1,Y+4)}c.stroke()}
 if(H=='cap'){c.fillStyle=l.hat;sm(c,[[-19,-8],[-21,-24],[-6,-34],[14,-31],[20,-18],[4,-13]]);c.fill();c.stroke();sm(c,[[10,-20],[22,-21],[34,-14],[29,-11],[12,-13]]);c.fill();c.stroke();LW(1);c.beginPath();c.moveTo(-6,-33);c.lineTo(2,-14);c.moveTo(6,-33);c.lineTo(10,-16);c.stroke()}
 if(HS2[H])HS2[H](c,l,LW);
 if(hurt>.3){c.globalAlpha=.4;c.fillStyle='#7a3fa0';c.beginPath();c.ellipse(8,2,6,4,0,0,7);c.fill();c.globalAlpha=1}
 if(hurt>.55){c.strokeStyle='#d8342b';LW(2);q([[20,8],[19,13],[20,18]]);q([[3,-11],[4,-7],[2,-2]])}
 c.restore()}
/* ткань на руке или ноге: пятна, стёжка, блики. Вдоль кости линий нет нарочно */
function cloth(c,a,b,w,k,l){const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,nx=-dy/n,ny=dx/n,q=(t,s)=>[a[0]+dx*t+nx*s*w,a[1]+dy*t+ny*s*w];c.lineCap='round';
 if(k=='camo')for(const [t,s,f,r] of [[.2,.3,'#3d4a2c',.5],[.5,-.35,'#95a068',.45],[.78,.25,'#3d4a2c',.42]]){c.fillStyle=f;const o=q(t,s);c.beginPath();c.ellipse(o[0],o[1],w*r,w*r*.6,Math.atan2(dy,dx)+.5,0,7);c.fill()}
 if(k=='puf'){c.strokeStyle=INK;lw(c,1.1);c.beginPath();for(const t of [.22,.5,.78]){c.moveTo(...q(t,1));c.quadraticCurveTo(...q(t+.09,0),...q(t,-.95))}c.stroke();c.strokeStyle='#ffffff99';lw(c,1.6);c.beginPath();for(const t of [.1,.37,.64]){c.moveTo(...q(t,-.55));c.lineTo(...q(t+.09,-.6))}c.stroke()}
 if(k=='lea'){c.strokeStyle='#8f9bbd';lw(c,1.7);c.beginPath();c.moveTo(...q(.18,-.5));c.quadraticCurveTo(...q(.34,-.72),...q(.52,-.5));c.stroke();c.strokeStyle=INK;lw(c,.8);c.beginPath();for(const t of [.74,.86]){c.moveTo(...q(t,.8));c.lineTo(...q(t+.06,-.3))}c.stroke()}
 if(k=='den'){c.fillStyle='#ffffff55';const o=q(.45,-.1);c.beginPath();c.ellipse(o[0],o[1],w*.95,w*.45,Math.atan2(dy,dx),0,7);c.fill()}
 if(k=='vat'){c.strokeStyle=INK;lw(c,.8);c.beginPath();for(const t of [.2,.42,.64,.86]){c.moveTo(...q(t,.9));c.lineTo(...q(t,-.9))}c.stroke()}
 if(k=='tat'){c.strokeStyle='#28406f';lw(c,1.3);c.beginPath();for(let i=0;i<3;i++){c.moveTo(...q(.28+i*.16,.6));c.lineTo(...q(.4+i*.16,0));c.lineTo(...q(.28+i*.16,-.6))}c.stroke()}}
const cuff=(c,a,b,w,f)=>{const n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/n,uy=(b[1]-a[1])/n,nx=-uy,ny=ux;c.fillStyle=f;path(c,[[b[0]-ux*7+nx*w,b[1]-uy*7+ny*w],[b[0]+ux*3+nx*w,b[1]+uy*3+ny*w],[b[0]+ux*3-nx*w,b[1]+uy*3-ny*w],[b[0]-ux*7-nx*w,b[1]-uy*7-ny*w]]);c.fill();c.strokeStyle=INK;lw(c,1.3);c.stroke()};
/* g одежда сверху, tr штаны, bt обувь; big толщина рук, S плечи, W талия, B живот, lw толщина ног */
function fighter(c,x,y,sc,face,p,l,o={}){LK=sc<.6?2.1:1.6;const j=fk(p,l);l.sh=l.sh||oh(l.skin,.84);c.save();c.translate(x,y);c.scale(sc*face,sc);
 c.translate(0,-j.low-(p[10]||0));c.lineJoin=c.lineCap='round';const A=j.at,b=l.big||1,S_=l.S||1,W_=l.W||1,B_=l.B||0,lg_=l.lw||1,tp=l.top,ts=oh(tp,.78),lg=l.legs,ls=oh(lg,.78),sk=l.skin,g=l.g||'oli',bare=g=='may';
 const SL={koz:'lea',den:'den',bus:'camo',puh:'puf',vat:'vat'}[g],CF={koz:'#1d2030',den:'#f1e6d2',dub:'#f1e6d2',oli:l.top2||'#fff',svi:oh(tp,.7),puh:oh(tp,.7),pid:'#fff',vat:oh(tp,.7)}[g];
 const arm=(s,e,h,near)=>{const t=near?tp:oh(tp,.86);if(bare){const f=near?sk:oh(sk,.93);limb(c,e,h,12*b,13*b,8,f,l.sh,0);limb(c,s,e,15*b,16*b,11*b,f,l.sh,near);if(l.tat&&near)cloth(c,s,e,13*b,'tat',l);if(l.band)cuff(c,e,h,9,l.band)}
  else{const w=g=='puh'?1.2:g=='koz'?1.06:1;limb(c,e,h,13*b*w,14*b*w,10.5*w,t,ts,0);limb(c,s,e,15*b*w,16*b*w,13*b*w,t,ts,near&&!SL);if(SL){cloth(c,s,e,14*b*w,SL,l);cloth(c,e,h,12*b*w,SL,l)}if(CF)cuff(c,e,h,g=='dub'?12:10.5*w,CF)}
  if(near&&o.wp&&o.wp!='kas')weapon(c,h,p[11],o.wp,o.wt,o.wm);hand(c,e,h,l);if(near&&o.wp=='kas')weapon(c,h,p[5],'kas',o.wt)};
 const leg=(h,k,a,s,near)=>{const q=near?lg:oh(lg,.86),bag=l.tr=='tre',hi=l.bt=='ber'||l.bt=='val';if(!hi)foot(c,a,s,l);limb(c,k,a,14*lg_*(bag?1.12:1),(bag?16.5:13.5)*lg_,(bag?10:l.tr=='sho'?9:12.5)*lg_,l.tr=='sho'?sk:q,l.tr=='sho'?l.sh:ls,0);limb(c,h,k,19*lg_,18.5*lg_,(bag?16.5:14)*lg_,q,ls,0);if(l.tr=='cam'){cloth(c,h,k,17*lg_,'camo',l);cloth(c,k,a,12*lg_,'camo',l)}if(l.tr=='jea'){c.fillStyle='#ffffff4d';c.beginPath();c.ellipse((h[0]+k[0]*2)/3+3,(h[1]+k[1]*2)/3,8*lg_,14,-.2,0,7);c.fill()}
  if(near){c.strokeStyle=INK;lw(c,.8);const d=[k[0]-h[0],k[1]-h[1]];c.beginPath();c.moveTo(k[0]+11*lg_,k[1]-5);c.lineTo(k[0]+2,k[1]-1);c.moveTo(k[0]+10*lg_,k[1]+5);c.lineTo(k[0]+3,k[1]+5);c.moveTo(h[0]+d[0]*.3+13*lg_,h[1]+d[1]*.3);c.lineTo(h[0]+d[0]*.24+5,h[1]+d[1]*.24);c.stroke()}
  if(hi)foot(c,a,s,l);else if(l.tr=='jea')cuff(c,k,a,12.5*lg_,'#a9c0de');else if(bag)cuff(c,k,a,10.5*lg_,oh(lg,.7))};
 const Q=a=>a.map(z=>A(...z)),ink=(w,...a)=>{c.strokeStyle=INK;lw(c,w);for(const q of a){sm(c,Q(q),false);c.stroke()}},pf=(a,f,w=1.5)=>{c.fillStyle=f;path(c,Q(a));c.fill();if(w){c.strokeStyle=INK;lw(c,w);c.stroke()}},ov=(f,u,r,q,k)=>{const z=A(f,u);c.fillStyle=k;c.beginPath();c.ellipse(z[0],z[1],r,q,p[0]*D,0,7);c.fill()};
 arm(j.fs,j.fe,j.fh,0);leg(j.fp,j.fk,j.fa,p[7],0);limb(c,A(0,80),[j.hd[0]*.6+j.neck[0]*.4,j.hd[1]*.6+j.neck[1]*.4],12*b,11*b,11*b,sk,l.sh,0);leg(j.np,j.nk,j.na,p[9],1);
 const v=b*W_,z=b*S_,T=Q([[-18*v,-4],[-19*v,18],[-23*b*(W_+S_)/2,48],[-25*z,70],[-15*S_,88],[-2,93],[12*S_,89],[24*z,76],[25*z+B_*.35,58],[20*v+B_,36],[18*v+B_*.95,14],[18*v+B_*.4,-4]]).map(q=>[q[0]+J(.5),q[1]+J(.5)]);
 const skirt=(len,f,w=1)=>{const h=A(0,0);c.fillStyle=f;sm(c,[[-22*v,16],[20*v+B_,16],[(26*v+B_)*w,-len*.6],[(23*v+B_*.8)*w,-len],[-25*v*w,-len],[-26*v*w,-len*.6]].map(q=>[h[0]+q[0]+(q[1]<0?p[0]*-.05*-q[1]*.1:0),h[1]-q[1]]));c.fill();c.strokeStyle=INK;lw(c,2);c.stroke();return h};
 if(g=='pla'||g=='dub'||g=='hal'){const n=g=='pla'?62:g=='hal'?52:40,h=skirt(n,tp,g=='pla'?1.08:1);if(g=='dub'){c.fillStyle='#f1e6d2';sm(c,[[-26*v,-n+3],[24*v+B_*.8,-n+3],[24*v+B_*.8,-n-8],[-26*v,-n-8]].map(q=>[h[0]+q[0],h[1]-q[1]]));c.fill();lw(c,1.5);c.stroke()}c.strokeStyle=INK;lw(c,1.1);c.beginPath();c.moveTo(h[0]+12*v,h[1]);c.lineTo(h[0]+15*v,h[1]+n-4);c.moveTo(h[0]-8*v,h[1]+14);c.lineTo(h[0]-10*v,h[1]+n-6);c.stroke()}
 c.fillStyle=tp;sm(c,T);c.fill();
 // всё, что на груди, рисуется внутри контура
 c.save();sm(c,T);c.clip();c.fillStyle=ts;sm(c,Q([[-24*v,-6],[-24*v,18],[-30*z,48],[-32*z,74],[-15*z,80],[-13,50],[-10,20],[-11,-6]]));c.fill();const X1=30*z+B_;
 if(g=='bus'){for(const [f,u,r,q,k] of [[-14,66,12,7,'#3d4a2c'],[-2,30,11,7,'#95a068'],[-18,34,9,6,'#3d4a2c'],[-6,8,12,5,'#3d4a2c'],[-6,80,9,5,'#95a068']])ov(f*b,u,r*b,q,k);pf([[4,94],[X1,90],[X1,-6],[13,-6],[9,40]],'#fff',0);c.strokeStyle='#2f5fb0';c.lineCap='butt';lw(c,3.4);c.beginPath();for(let u=2;u<92;u+=10){c.moveTo(...A(5,u));c.lineTo(...A(X1,u+1))}c.stroke();c.lineCap='round';ink(1.8,[[4,93],[9,50],[13,-4]])}
 if(g=='koz'){pf([[8,94],[17,88],[15,50],[11,62]],l.top2||'#fff',1.2);ink(1.7,[[13,60],[15,30],[14,-4]]);c.strokeStyle='#cfd6e6';c.setLineDash([2.5,2.5]);lw(c,1);c.beginPath();c.moveTo(...A(16,56));c.lineTo(...A(16,2));c.stroke();c.setLineDash([]);pf([[2,92],[9,90],[14,56],[5,64],[-3,78]],oh(tp,1.35),1.4);pf([[20,88],[24*z,80],[18,58],[15,60]],oh(tp,1.35),1.2);c.strokeStyle='#8f9bbd';lw(c,2);c.beginPath();c.moveTo(...A(-12*b,66));c.quadraticCurveTo(...A(-8*b,54),...A(-12*b,44));c.stroke();pf([[-14*b,26],[-1,30],[0,27],[-13*b,23]],INK,0);pf([[-34*z,8],[X1,8],[X1,-6],[-34*z,-6]],oh(tp,.8),1.4)}
 if(g=='den'){for(const [f,u,r,q] of [[-6,58,13,9],[-10,22,12,8],[19,40,7,14]])ov(f*b,u,r*b,q,'#ffffff4d');pf([[7,94],[18,88],[15,58]],l.top2||'#d8342b',1.2);ink(1.6,[[14,62],[16,30],[15,-4]]);c.strokeStyle='#e8b04a';c.setLineDash([3.5,3]);lw(c,1);c.beginPath();c.moveTo(...A(11,58));c.lineTo(...A(12,0));c.moveTo(...A(-22*b,70));c.lineTo(...A(8,66));c.stroke();c.setLineDash([]);pf([[-9*b,62],[5*b,61],[5*b,46],[-2*b,42],[-9*b,46]],oh(tp,1.08),1.2);for(const [f,u] of [[-13,90],[-7,93],[0,92],[6,87],[9,80],[11,72],[13,64],[19,86],[20,78]])ov(f*S_,u,6.5,6,'#f6ecd8');ink(1,[[-18*S_,83],[-4,86],[5,76],[10,60]]);for(const u of [48,30,12])ov(18,u,1.8,1.8,'#e8b04a')}
 if(g=='puh'){pf([[-34*z,96],[X1,96],[X1,60],[-34*z,60]],l.top2||'#ffd34d',0);for(const u of [76,60,43,26,9]){c.strokeStyle=INK;lw(c,1.4);sm(c,Q([[-34*z,u],[-8,u-6],[X1,u+1]]),false);c.stroke();c.strokeStyle='#ffffff88';lw(c,2.2);sm(c,Q([[-16*b,u+9],[-8*b,u+7],[0,u+8]]),false);c.stroke()}ink(1.9,[[14,92],[17,50],[14,-4]]);pf([[-9,96],[18,96],[20,84],[-10,82]],oh(l.top2||'#ffd34d',.86),1.4)}
 if(g=='vat'){c.strokeStyle=INK;lw(c,.9);c.beginPath();for(let f=-28;f<30;f+=9){c.moveTo(...A(f*b,96));c.lineTo(...A(f*b*.96,-6))}c.stroke();ink(1.9,[[13,92],[17+B_*.6,46],[15+B_*.4,-4]]);for(const u of [72,50,28,8])ov(9+B_*.4,u,2.6,2.6,'#e9dcc0');pf([[-12,98],[16,96],[18,82],[-13,82]],l.top2||'#7d5a3c',1.4)}
 if(g=='dub'){pf([[7,96],[17,96],[20,-6],[10,-6]],'#f1e6d2',1.4);for(const [f,u] of [[-14,88],[-8,94],[0,95],[7,90],[12,82],[18,88]])ov(f*S_,u,8,7.5,'#f1e6d2');ink(1.1,[[-20*S_,82],[-6,82],[6,78],[12,70]]);pf([[-14*b,30],[0,33],[0,29],[-14*b,26]],INK,0);for(const u of [56,34,12])ov(4,u,2.6,3.4,'#6b4a30')}
 if(g=='oli'){pf([[-34*z,98],[X1,98],[X1,66],[4,58],[-34*z,70]],l.top2||'#fff',1.3);pf([[-10,100],[16,98],[18,86],[-11,84]],oh(tp,.85),1.4);ink(1.6,[[14,90],[18+B_*.4,50],[15,-4]]);ov(17,56,2.4,4,'#c9cfdb');pf([[-34*z,5],[X1,5],[X1,-6],[-34*z,-6]],l.top2||'#fff',1.2)}
 if(g=='svi'){for(const [u,k] of [[62,'#fff'],[40,'#d8342b']]){c.strokeStyle=l.top2&&k=='#fff'?l.top2:k;lw(c,3);c.beginPath();for(let i=0;i<13;i++){const q=A((-30+i*5.4)*z,u+(i%2?6:-4));i?c.lineTo(...q):c.moveTo(...q)}c.stroke()}c.strokeStyle=INK;lw(c,.7);c.beginPath();for(const u of [72,51,30]){c.moveTo(...A(-34*z,u));c.lineTo(...A(X1,u))}c.stroke();pf([[-10,98],[14,97],[16,86],[-11,84]],oh(tp,.8),1.4);pf([[-34*z,6],[X1,6],[X1,-6],[-34*z,-6]],oh(tp,.8),1.3)}
 if(g=='may'){pf([[-2,96],[X1,96],[X1,82],[16,64],[4,76]],sk,1.3);pf([[-34*z,96],[-13*S_,96],[-16*S_,60],[-34*z,56]],sk,1.3);if(l.cross){c.strokeStyle='#e0a100';lw(c,1.6);c.beginPath();c.moveTo(...A(4,88));c.lineTo(...A(14,66));c.lineTo(...A(22,86));c.moveTo(...A(14,66));c.lineTo(...A(14,54));c.moveTo(...A(10,61));c.lineTo(...A(18,61));c.stroke()}ink(1.1,[[-8,40],[4,34],[16+B_*.7,38]],[[-6,20],[6,14],[16+B_*.6,18]]);if(l.spot){ov(9,28,5,3.4,'#c9b98a');ov(15,16,3,2.4,'#c9b98a')}}
 if(g=='pid'){pf([[5,96],[20,94],[17,44]],l.top2||'#fff',1.2);pf([[-4,94],[6,94],[17,46],[6,58],[2,70],[-7,76]],oh(tp,.82),1.5);pf([[19,92],[24*z,82],[21,62],[17,48]],oh(tp,.82),1.3);ink(1.6,[[17+B_*.5,46],[16+B_*.6,20],[12,-4]]);ov(13+B_*.4,34,2.6,2.6,'#ffc21f');ov(13+B_*.4,20,2.6,2.6,'#ffc21f');pf([[-13*b,24],[0,27],[0,20],[-13*b,17]],oh(tp,.82),1.1)}
 if(g=='pla'||g=='hal'){pf([[6,96],[18,92],[15,60]],l.top2||'#3b3f52',1.1);pf([[-6,95],[5,95],[15,60],[4,66],[-9,76]],oh(tp,g=='hal'?.94:1.3),1.4);pf([[19,92],[24*z,84],[19,64],[15,62]],oh(tp,g=='hal'?.94:1.3),1.2);ink(1.6,[[15,60],[16,28],[13,-4]]);for(const u of [46,26])for(const f of [4,11])ov(f,u,2,2,INK);if(g=='pla')pf([[-34*z,16],[X1,16],[X1,8],[-34*z,8]],oh(tp,.62),1.3)}
 c.restore();
 c.strokeStyle=INK;lw(c,2.2);sm(c,T);c.stroke();
 if(l.chain){for(const [w,k] of [[4.4,INK],[2.6,'#ffc21f']]){c.strokeStyle=k;lw(c,w);sm(c,Q([[0,88],[11+B_*.3,64],[21,86]]),false);c.stroke()}}
 if(g=='pid')pf([[-19*v,3],[18*v+B_*.4,3],[18*v+B_*.4,-5],[-19*v,-5]],'#33384f',1.3);
 if(bare)pf([[-19*v,3],[18*v+B_*.4,3],[18*v+B_*.4,-5],[-19*v,-5]],'#33384f',1.3);
 head(c,j.hd[0],j.hd[1],p[1],l,o);
 if(l.scf){const n=j.neck,m=[(n[0]*1.6+j.hd[0]*.4)/2,(n[1]*1.6+j.hd[1]*.4)/2+3];c.fillStyle=l.scf;sm(c,[[m[0]-19,m[1]-4],[m[0]-4,m[1]+2],[m[0]+18,m[1]-5],[m[0]+20,m[1]+5],[m[0],m[1]+13],[m[0]-20,m[1]+6]]);c.fill();c.strokeStyle=INK;lw(c,1.6);c.stroke();sm(c,[[m[0]-14,m[1]+6],[m[0]-6,m[1]+8],[m[0]-9,m[1]+40],[m[0]-20,m[1]+39]]);c.fillStyle=l.scf;c.fill();c.stroke()}
 if(l.towel){pf([[-15,92],[-6,95],[-7,46],[-17,46]],'#fff',1.5);pf([[13,92],[20,88],[23,52],[15,50]],'#fff',1.4);pf([[-7,56],[-17,56],[-17,51],[-7,51]],'#d8342b',0)}
 if(o.lid)lid(c,j.fh,o.lid>1);arm(j.ns,j.ne,j.nh,1);
 if(l.bag){const h=A(-20*v,2);c.strokeStyle=INK;lw(c,1.8);c.fillStyle='#4a2f22';c.beginPath();c.roundRect(h[0]-13,h[1]-2,24,17,3);c.fill();c.stroke();c.fillStyle='#ffc21f';c.fillRect(h[0]-4,h[1]+3,6,4)}
 c.restore();return j}
/* кто как одет и сложен */
const L={
 max:{skin:'#f3cfb0',hair:'#6b4a2e',hs:'short',g:'den',top:'#6f93c4',top2:'#d8342b',legs:'#46587f',tr:'jea',boot:'#eef1f7',sole:'#d8342b',L:1.03,W:.92,S:1.02},
 kuv:{skin:'#f0c39f',hair:'#3a2c24',hs:'fade',beard:1,brk:1,hw:1.07,g:'koz',top:'#343a52',top2:'#eef1f7',chain:1,legs:'#3f63b4',tr:'tre',boot:'#eef1f7',big:1.3,S:1.14,W:.96,L:.94,A:1.03,lw:1.04},
 dim:{skin:'#f6cfae',hair:'#d2a04a',hs:'short',g:'bus',top:'#6b7a4a',legs:'#6b7a4a',tr:'cam',boot:'#26262c',bt:'ber',L:1.06,W:.88,S:1,H:1.02},
 shn:{skin:'#f4d3b6',hair:'#b5562c',hs:'pet',hat:'#ffb400',hat2:'#3a6fc4',g:'puh',top:'#2f9a86',top2:'#c6418a',legs:'#4a4658',tr:'tre',boot:'#eef1f7',sole:'#d8342b',big:.86,S:.98,W:1.08,L:.9,lw:.78,A:.95,H:.95},
 rnd:{skin:'#e8b891',hair:'#1f1c1c',hs:'fade',plas:1,g:'may',top:'#eef2fb',towel:1,legs:'#22283f',tr:'tre',boot:'#d8342b',sole:'#fff',big:1.16,S:1.1,W:.84,L:1,mitt:'#d8342b'},
 bur:{skin:'#eebd97',hair:'#4c3a2c',hs:'ush',hat:'#7d5a3c',beard:2,hw:1.1,g:'vat',top:'#69735a',legs:'#3d4256',boot:'#6f7686',bt:'val',big:1.45,S:1.12,W:1.12,B:17,L:.9,lw:1.2,H:1.06},
 top:{skin:'#f8d8c0',hair:'#e2d3a0',hs:'knit',hat:'#dfe6f2',shades:1,g:'dub',top:'#b07a45',scf:'#3a6fc4',legs:'#3d4a6a',tr:'jea',boot:'#3d3630',bt:'ber',big:.94,S:.95,W:.92,L:1.16,A:1.08,H:1.05,lw:.9},
 lys:{skin:'#efbf9c',hair:'#3a3030',hs:'bald',beard:1,g:'may',top:'#eef2fb',spot:1,cross:1,tat:1,legs:'#5b6250',boot:'#3a3a3a',bt:'ber',big:1.16,S:1.02,W:1.06,B:12,L:.94,lw:1},
 kep:{skin:'#f3d0b3',hair:'#3a3028',hs:'kep',hat:'#6d6a72',cig:1,g:'oli',top:'#3f8a5a',top2:'#eef1f7',legs:'#33384f',tr:'tre',boot:'#30303a',bt:'tuf',big:.92,S:.94,W:.9,L:.97,A:1.06,lw:.86,st:7},
 kos:{skin:'#eec3a0',hair:'#4c3a2c',hs:'knit',hat:'#5b4f8c',scar:1,beard:1,g:'svi',top:'#46507a',top2:'#fff',legs:'#5a4a3c',tr:'tre',boot:'#3d3630',bt:'ber',big:1.08,S:1.05,W:1},
 sht:{skin:'#f1ccb0',hair:'#26262c',hs:'short',shades:1,g:'pla',top:'#5a4335',legs:'#26283a',boot:'#26262c',bt:'tuf',L:1.1,W:.92,H:1.04},
 fik:{skin:'#efc6a4',hair:'#4c3a2c',hs:'short',fix:1,beard:1,hw:1.05,g:'pid',top:'#b8234f',top2:'#2a2d40',chain:1,legs:'#2c2f45',boot:'#26262c',bt:'tuf',big:1.18,S:1.06,W:1.08,B:12},
 ryz:{skin:'#f3cbb0',hair:'#d8622a',hs:'rep',hat:'#2f5fb0',beard:1,cig:1,g:'puh',top:'#d9772e',top2:'#4a4658',legs:'#5a4a3c',tr:'tre',boot:'#2c2f45',big:.98,W:1.05,L:.96},
 zub:{skin:'#e9b48e',hair:'#2f2a2a',hs:'fade',scar:1,beard:1,g:'bus',top:'#6b7a4a',legs:'#3b3f52',tr:'cam',boot:'#30303a',bt:'ber',big:1.18,S:1.1,W:.96},
 gor:{skin:'#efc6a4',hair:'#b0402a',hs:'short',mus:1,g:'koz',top:'#6b3a2c',top2:'#ffd34d',legs:'#2c2f45',boot:'#26262c',bt:'tuf',bag:1,L:1.05,W:.95},
 bor:{skin:'#e8b690',hair:'#8f949e',hs:'bald',brow:'#5a5a60',beard:2,hw:1.12,g:'dub',top:'#8a4a2c',chain:1,bag:1,legs:'#22263a',boot:'#26262c',bt:'tuf',big:1.42,S:1.14,W:1.12,B:20,L:.92,lw:1.12},
 ohr:{skin:'#eec3a0',hair:'#3a3028',hs:'knit',hat:'#26262c',beard:1,g:'vat',top:'#2c3350',legs:'#3d4256',tr:'cam',boot:'#26262c',bt:'ber',big:1.15,S:1.06},
 mih:{skin:'#eec3a0',hair:'#9aa0ab',hs:'ush',hat:'#6b5442',beard:2,mus:1,g:'svi',top:'#6f7a4a',top2:'#e9dcc0',legs:'#3d4256',boot:'#3d3630',big:1.15,B:8},
 lub:{skin:'#f6cdb0',hair:'#c0442f',hs:'bob',g:'svi',top:'#c6418a',top2:'#ffd34d',chain:1,legs:'#46507a',boot:'#4a4038',big:1.1,B:8},
 zoy:{skin:'#f3d0b3',hair:'#d8c48a',hs:'bob',g:'hal',top:'#f4f7fb',top2:'#7fb0e6',legs:'#7fb0e6',boot:'#eef1f7'},
 ped:{skin:'#eabf9b',hair:'#6d7180',hs:'kep',hat:'#46507a',beard:1,mus:1,g:'vat',top:'#8a4a3a',legs:'#3d4256',boot:'#30303a',big:1.05}};
