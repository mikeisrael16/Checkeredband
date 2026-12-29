/* ===== ЗАСТАВКА: ночной Нижневартовск, ни одного человека. Фон рисуется раз, огонь, качалка и снег живые ===== */
let TB=null,TW=0,TKK=1;
/* бетонные буквы: ломаные в клетке 4 на 6 */
const GL={'Н':[[0,0,0,6],[4,0,4,6],[0,3,4,3]],'И':[[0,0,0,6,4,0,4,6]],'Ж':[[2,0,2,6],[0,0,2,3,0,6],[4,0,2,3,4,6]],'Е':[[4,0,0,0,0,6,4,6],[0,3,3.4,3]],'В':[[0,3,3.2,3,3.2,0,0,0,0,6,4,6,4,3,3,3]],'А':[[0,6,0,1.4,1.2,0,2.8,0,4,1.4,4,6],[0,3.8,4,3.8]],'Р':[[0,6,0,0,4,0,4,3.4,0,3.4]],'Т':[[0,0,4,0],[2,0,2,6]],'О':[[0,0,4,0,4,6,0,6,0,0,4,0]],'С':[[4,0,0,0,0,6,4,6]],'К':[[0,0,0,6],[4,0,.4,3,4,6]]};
function concrete(c,word,x,y,w){const n=word.length,s=w/(n*5.9-1.9),V=s*1.34,t=s*1.18,run_=(dx,dy,l,q)=>{c.strokeStyle=q;c.lineWidth=l;c.lineJoin='miter';c.lineCap='square';c.miterLimit=3;[...word].forEach((g,i)=>{const X_=x+i*s*5.9+dx,Y=y-V*6+dy+(i%5==3?s*.22:0);for(const p of GL[g]){c.beginPath();for(let k=0;k<p.length;k+=2)k?c.lineTo(X_+p[k]*s,Y+p[k+1]*V):c.moveTo(X_+p[k]*s,Y+p[k+1]*V);c.stroke()}})};
 for(let i=5;i>0;i--)run_(i*s*.15,i*s*.09,t+3,'#070a1c');for(let i=5;i>0;i--)run_(i*s*.15,i*s*.09,t-1,'#343c6e');run_(0,0,t+4,'#070a1c');run_(0,0,t,'#cdd5ee');
 // щербины, ржавые потёки, дырки от пуль, снег сверху
 c.lineCap='round';seed(23);for(let i=0;i<n;i++){const X_=x+i*s*5.9,Y=y-V*6;for(let k=0;k<3;k++){const a=X_+(R()<.5?0:4)*s+J(t*.3),b=Y+s*(1+R()*4);ln(c,a,b,a+J(4),b+s*(.4+R()*.5),1.1,'#56608f',1)}if(i%3==1){c.globalAlpha=.55;ln(c,X_+J(3),Y+s*.8,X_+J(3),Y+s*3.4,2.6,'#a8553c',1);c.globalAlpha=1}
  c.strokeStyle='#f4f7ff';c.lineWidth=s*.42;for(const p of GL[word[i]])for(let k=0;k<p.length-2;k+=2)if(p[k+1]==0&&p[k+3]==0){c.beginPath();c.moveTo(X_+p[k]*s-t*.4,Y-t*.52);c.lineTo(X_+p[k+2]*s+t*.4,Y-t*.52);c.stroke()}}
 for(const [i,a,b] of [[2,2,1.6],[2,2.2,4.4],[5,3.9,2.4],[8,.1,4.6],[8,4,1.7],[11,1,5.9],[4,4,1.1]]){const X_=x+i*s*5.9+a*s,Y=y-V*6+b*V;c.fillStyle='#0b0f24';c.beginPath();c.arc(X_,Y,s*.2,0,7);c.fill();for(let k=0;k<5;k++)ln(c,X_,Y,X_+Math.cos(k*1.3)*s*.48,Y+Math.sin(k*1.3)*s*.48,.9,'#3a4272',1)}}
/* станок-качалка: a угол балансира */
function pumpjack(c,x,y,s,a){c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.lineJoin='round';const L_=(p,w,q='#0a0e24')=>{c.strokeStyle=q;c.lineWidth=w;c.beginPath();p.forEach((z,i)=>i?c.lineTo(...z):c.moveTo(...z));c.stroke()},hd=q=>[Math.cos(a)*q,-118+Math.sin(a)*q],hot='#d9713a';
 c.fillStyle='#0a0e24';c.fillRect(-74,-7,150,9);L_([[-30,-4],[0,-118],[28,-4]],8);L_([[-19,-44],[18,-44]],5);L_([[-10,-80],[9,-80]],5);const f=hd(-84),b=hd(72);L_([f,b],12);
 const r=Math.asin(Math.max(-1,Math.min(1,a/.24))),cr=[62+Math.cos(r)*18,-34+Math.sin(r)*18];L_([b,cr],5);c.beginPath();c.arc(62,-34,13,0,7);c.fill();c.fillRect(42,-32,42,32);c.save();c.translate(cr[0],cr[1]);c.rotate(r);c.fillRect(-6,-12,24,24);c.restore();
 c.save();c.translate(...f);c.rotate(a);c.beginPath();c.moveTo(8,-22);c.quadraticCurveTo(-24,-14,-20,28);c.lineTo(-4,30);c.lineTo(10,8);c.closePath();c.fill();c.restore();L_([[f[0]-17,f[1]+20],[-101,-6]],2.4);c.fillStyle='#0a0e24';c.fillRect(-108,-24,14,26);
 L_([[f[0]+4,f[1]-7],[b[0],b[1]-7]],1.8,hot);L_([[4,-112],[31,-6]],1.8,hot);c.restore()}
function titleArt(){if(!AH||$('title').hidden)return;const t=$('tc');t.width=AW*dpr;t.height=AH*dpr;TKK=AH/500;TW=AW/TKK;TB=document.createElement('canvas');TB.width=t.width;TB.height=t.height;const c=TB.getContext('2d'),w=TW,H=322;c.setTransform(TKK*dpr,0,0,TKK*dpr,0,0);c.lineJoin=c.lineCap='round';seed(94);
 let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#090d22');g.addColorStop(.5,'#1c1f4d');g.addColorStop(.82,'#54305c');g.addColorStop(1,'#b04a3a');c.fillStyle=g;c.fillRect(0,0,w,500);
 for(let i=0;i<60;i++){c.globalAlpha=.2+R()*.6;c.fillStyle='#fff';c.fillRect(R()*w,R()*170,1.5,1.5)}c.globalAlpha=1;
 // облака штрихами
 for(let i=0;i<16;i++){const x=R()*w,y=60+R()*170;c.globalAlpha=.16;for(let k=0;k<5;k++)ln(c,x+J(20),y+k*6,x+90+R()*130,y+k*6-5,3,y>150?'#ff9a6b':'#7f8fe0',1)}c.globalAlpha=1;
 // дальний лес и вышки
 c.fillStyle='#1a1a44';c.beginPath();c.moveTo(0,H);for(let x=0;x<=w;x+=9)c.lineTo(x,H-24-(x/9%2)*13-R()*9);c.lineTo(w,H);c.fill();
 const mast=(x,h,s)=>{const q='#10142f';ln(c,x-s,H,x-2,H-h,2.6,q);ln(c,x+s,H,x+2,H-h,2.6,q);for(let i=0;i<7;i++){const a=i/7,b=(i+1)/7,A=s*(1-a),B=s*(1-b);ln(c,x-A,H-h*a,x+B,H-h*b,1.4,q,1);ln(c,x+A,H-h*a,x-B,H-h*b,1.4,q,1)}};mast(w*.955,190,20);
 // линия электропередачи
 const py=(x,h)=>{mast(x,h,9);for(const k of [.84,.68])ln(c,x-19,H-h*k,x+19,H-h*k,2.4,'#10142f')};py(w*.41,128);py(w*.68,118);for(const [k,d] of [[.84,-17],[.84,17],[.68,-17],[.68,17]]){c.strokeStyle='#10142f';c.lineWidth=1.1;c.beginPath();c.moveTo(w*.12+d,H-140*k);c.quadraticCurveTo(w*.27+d,H-128*k+34,w*.41+d,H-128*k);c.quadraticCurveTo(w*.55+d,H-120*k+32,w*.68+d,H-118*k);c.quadraticCurveTo(w*.86+d,H-118*k+40,w*1.02,H-150*k);c.stroke()}
 // панельки: чёрные, горит несколько окон
 let x=-24,n=0;const RF=[];while(x<w*.63){const W=74+R()*62,h=(n%3==1?118:88)+R()*64;pg(c,[[x,H+8],[x,H-h],[x+W,H-h],[x+W,H+8]],n%2?'#171d45':'#1d2452',{w:2.2,s:'#090d22',a:1,mg:8,mw:2});for(let i=1;i<W/15-1;i++)ln(c,x+i*15,H-h,x+i*15,H,.7,'#0c1130',1);for(let r=0;r<h/15-1;r++)for(let i=0;i<(W-9)/15;i++){const on=R()<.15;c.fillStyle=on?['#ffd36b','#ffb84f','#9fd0ff'][R()*3|0]:'#0c1130';if(on){c.save();c.shadowColor='#ffb347';c.shadowBlur=9*TKK*dpr;c.fillRect(x+5+i*15,H-h+7+r*15,7.5,8);c.restore()}else c.fillRect(x+5+i*15,H-h+7+r*15,7.5,8)}ln(c,x-2,H-h,x+W+2,H-h,3,'#c9d4f7',1);for(let i=0;i<3;i++){const a=x+12+R()*(W-24);ln(c,a,H-h,a,H-h-13,1.3,'#090d22',1);ln(c,a-6,H-h-10,a+6,H-h-10,1.2,'#090d22',1)}RF.push([x+W/2,H-h]);x+=W+8+R()*22;n++}
 // лозунг на крыше
 {const [a,b]=RF.sort((p,q)=>Math.abs(p[0]-w*.52)-Math.abs(q[0]-w*.52))[0];for(const d of [-50,-18,18,50])ln(c,a+d,b,a+d,b-14,1.6,'#090d22',1);c.save();c.shadowColor='#ff3b2a';c.shadowBlur=16*TKK*dpr;tx(c,'СЛАВА ТРУДУ',a,b-13,24,'#ff6a52');c.restore()}
 // снег, колея, сугробы
 g=c.createLinearGradient(0,H,0,500);g.addColorStop(0,'#8f7fae');g.addColorStop(.3,'#5b68ac');g.addColorStop(1,'#151b40');c.fillStyle=g;c.beginPath();c.moveTo(0,500);c.lineTo(0,H);for(let a=0;a<=w+40;a+=40)c.lineTo(a,H+Math.sin(a*.02)*5);c.lineTo(w,500);c.fill();c.strokeStyle='#090d22';c.lineWidth=2;c.beginPath();for(let a=0;a<=w+40;a+=40)a?c.lineTo(a,H+Math.sin(a*.02)*5):c.moveTo(a,H+Math.sin(0));c.stroke();
 for(let i=0;i<46;i++){const a=R()*w,y=H+20+R()*150;c.globalAlpha=.5;ln(c,a,y,a+24+R()*50,y+J(4),1.4,R()<.5?'#c9d4f7':'#2b3570',1)}c.globalAlpha=1;for(const d of [0,26]){c.strokeStyle='#1c2350';c.globalAlpha=.6;c.lineWidth=8;c.beginPath();c.moveTo(w*.98,470+d);c.bezierCurveTo(w*.7,486+d*.7,w*.6,430+d*.3,w*.72,H+6);c.stroke()}c.globalAlpha=1;
 // клетка: вся ночь нарисована на тетрадном листе
 c.strokeStyle='#9db4ff';c.globalAlpha=.11;c.lineWidth=1;c.beginPath();for(let a=0;a<w;a+=25){c.moveTo(a,0);c.lineTo(a,500)}for(let y=0;y<500;y+=25){c.moveTo(0,y);c.lineTo(w,y)}c.stroke();c.globalAlpha=1;
 // свет фар и буквы города
 const bt=document.querySelector('#title .tb'),LX=Math.max(w*.36,(bt.offsetLeft+bt.offsetParent.offsetLeft+bt.offsetWidth+18)/TKK),LW_=Math.min(w-LX-34,760),LY=418,cs=Math.min(1.15,LW_/560);TB.car=[w-24,488,cs];
 c.save();c.globalCompositeOperation='lighter';g=c.createLinearGradient(w-190*cs,460,LX-30,430);g.addColorStop(0,'rgba(255,214,130,.6)');g.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=g;path(c,[[w-200*cs,452],[LX-60,372],[LX-60,500],[w-200*cs,466]]);c.fill();c.restore();
 c.save();c.globalAlpha=.4;c.fillStyle='#0b0f2c';c.beginPath();c.ellipse(LX+LW_/2,LY+5,LW_/2+16,9,0,0,7);c.fill();c.restore();concrete(c,'НИЖНЕВАРТОВСК',LX,LY,LW_*.725);for(let i=0;i<13;i++){c.fillStyle='#dfe6ff';c.beginPath();c.ellipse(LX+10+i*LW_*.74/13,LY+9,17+R()*12,3+R()*2,0,3.14,6.29);c.fill()}
 // 90-е краской поверх
 {const z=LW_*.108,a=LX+LW_*.875,b=LY-12;c.save();c.translate(a,b);c.rotate(-.07);c.font=`${z}px "Rubik Wet Paint",Neucha,cursive`;c.textAlign='center';c.lineJoin='round';c.strokeStyle='#0b0f24';c.lineWidth=9;for(const k of [0,1]){c.fillStyle='#e8352b';const o=(t,x)=>k?c.fillText(t,x,0):c.strokeText(t,x,0);o('90',-z*.42);o('е',z*.98);if(k)c.fillRect(z*.36,-z*.36,z*.3,z*.17);else c.strokeRect(z*.36,-z*.36,z*.3,z*.17)}c.restore();c.lineCap='round';for(const [d,l] of [[-.7,30],[-.1,38],[1,26]]){ln(c,a+z*d,b-8-z*d*.1,a+z*d+1,b+l*.6,3.6,'#e8352b',1)}}
 // машина и железо в снегу
 c.save();c.translate(w-24,488);c.scale(-cs,cs);c.translate(-4,0);CARC='#10163a';seed(4);OBJ.A(c);CARC='#e9dcc0';c.restore();
 {const a=LX+LW_*.3,b=488;c.fillStyle='#8c1712';for(const [d,e,r] of [[0,6,17],[24,10,7],[-22,12,6],[38,2,4],[-34,3,3.4],[12,-3,5]]){c.globalAlpha=.85;c.beginPath();c.ellipse(a+44+d,b+e,r*1.6,r*.5,0,0,7);c.fill()}c.globalAlpha=1;const K=cs*.62;for(const [d,ang,k,t] of [[0,205,'bat',1],[44,150,'crow',0]]){c.save();c.translate(a+d,b-74*K);c.scale(K,K);weapon(c,[0,0],ang-180,k,t);c.restore()}for(const d of [0,50]){c.fillStyle='#c9d4f7';c.beginPath();c.ellipse(a+d,b+5,20,8,0,3.14,6.29);c.fill()}}
 // виньетка
 g=c.createRadialGradient(w*.6,280,170,w*.55,270,w*.72);g.addColorStop(0,'rgba(6,8,24,0)');g.addColorStop(1,'rgba(6,8,24,.7)');c.fillStyle=g;c.fillRect(0,0,w,500);titleDraw()}
function titleDraw(){if(!TB)return;const c=$('tc').getContext('2d'),w=TW,H=322;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(TB,0,0);c.setTransform(TKK*dpr,0,0,TKK*dpr,0,0);c.lineJoin=c.lineCap='round';
 // факел: труба, пламя, зарево на полнеба
 const fx_=w*.845,fy_=112,q=1+Math.sin(T*9)*.05+Math.sin(T*23)*.04;c.save();c.globalCompositeOperation='lighter';let g=c.createRadialGradient(fx_,fy_-20,6,fx_,fy_-20,270*q);g.addColorStop(0,'rgba(255,170,70,.8)');g.addColorStop(.2,'rgba(255,110,40,.34)');g.addColorStop(1,'rgba(255,70,30,0)');c.fillStyle=g;c.fillRect(fx_-300,0,600,420);c.restore();
 c.fillStyle='#0a0e24';c.fillRect(fx_-5,fy_,10,H-fy_+2);c.fillRect(fx_-9,fy_-3,18,8);for(const s of [-1,1]){c.strokeStyle='#0a0e24';c.lineWidth=1.5;c.beginPath();c.moveTo(fx_,fy_+50);c.lineTo(fx_+s*50,H);c.stroke()}
 for(const [k,f] of [[1,'#f0522e'],[.68,'#ff9a3d'],[.36,'#ffe9a0']]){const a=i=>Math.sin(T*(7+i*3)+i*2)*7*k;c.fillStyle=f;sm(c,[[fx_-7*k,fy_],[fx_-19*k+a(1),fy_-26*k],[fx_-9*k+a(2)+14*k,fy_-62*k],[fx_+34*k+a(3)*1.6,fy_-104*k],[fx_+25*k+a(4),fy_-54*k],[fx_+20*k,fy_-22*k],[fx_+7*k,fy_]]);c.fill()}
 pumpjack(c,w*.735,H+12,.92,Math.sin(T*1.5)*.24);
 // дым над домами
 for(let i=0;i<7;i++){const t=(T*.07+i/7)%1;c.globalAlpha=.2*(1-t);c.fillStyle='#b9a3cf';c.beginPath();c.arc(w*.2+t*90+Math.sin(t*7)*6,190-t*120,8+t*28,0,7);c.fill()}c.globalAlpha=1;
 // фары подмигивают, снег метёт
 const [X_,Y,s]=TB.car,hx=X_-172*s,hy=Y-34*s;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.sin(T*2.3)>.985?.2:1;g=c.createRadialGradient(hx,hy,2,hx,hy,46*s);g.addColorStop(0,'rgba(255,240,190,.95)');g.addColorStop(1,'rgba(255,200,100,0)');c.fillStyle=g;c.fillRect(hx-60,hy-60,120,120);c.restore();
 c.fillStyle='#fff';for(let i=0;i<110;i++){const z=1+i%4,a=((i*97.3-T*(18+z*16))%(w+20)+w+20)%(w+20)-10,b=(i*61.7+T*(20+z*13)+Math.sin(T+i)*6)%510-5;c.globalAlpha=.25+z*.16;c.beginPath();c.arc(a,b,.6+z*.55,0,7);c.fill()}c.globalAlpha=1}
