/* ===== ОБУЧЕНИЕ: идёт внутри первого боя во дворе. Живёт в самом бою, поэтому «Бой заново» начинает и его заново ===== */
let TUT=null;
const TUC=[2,3],tuF=()=>G.u.find(u=>u.side&&u.name=='Мелкий'),tuU=i=>()=>[V[i].x,V[i].y-46,62,64],tuC=(x,y)=>()=>[cx(x),Y0+(y+.5)*CH,60,36],tuE=()=>{const f=tuF();return[V[f.id].x,V[f.id].y-46,58,64]},onC=(a,x,y)=>a&&a[0]==x&&a[1]==y;
/* t текст, at куда светить (клетка или кнопка), ok что можно нажать, end когда шаг пройден. Без end шаг листают кнопкой */
const TUS=[
 {t:'Это Макс, он в жёлтом круге. За ход у каждого бойца есть один шаг и один удар.',at:tuU(0)},
 {t:'Тапни эту клетку: Макс покажет, куда встанет.',at:tuC(...TUC),ok:(k,x,y)=>k=='tap'&&onC([x,y],...TUC),end:()=>onC(GO,...TUC)},
 {t:'Тапни её ещё раз, и он пойдёт.',at:tuC(...TUC),ok:(k,x,y)=>k=='go'||k=='tap'&&onC([x,y],...TUC),end:()=>G.u[0].moved&&!busy},
 {t:'Враг вплотную. Тапни его, и увидишь, что сделает удар.',at:tuE,ok:(k,x,y,b)=>k=='tap'&&b==tuF().id,end:()=>mode&&tg},
 {t:'За ним лёд и открытый люк. Тапни ещё раз и смотри!',at:tuE,ok:(k,x,y,b)=>k=='tap'&&b==tuF().id,end:()=>G.u[0].acted&&!busy},
 {t:'Улетел прямо в люк! Толкай чужих в люки, в машины и друг в друга: это выгоднее, чем просто бить.'},
 {t:'Голубые клетки безопасны. На красных достанут, и чем они краснее, тем больнее.'},
 {t:'Теперь подвинь Кувалду и Димона. Бойца выбирают тапом по нему или по карточке внизу.',at:()=>$(G.u[1].moved?'h2':'h1'),ok:k=>k!='end',end:()=>[1,2].every(i=>G.u[i].moved||G.u[i].acted||G.u[i].hp<=0)&&!busy},
 {t:'Все на местах. Жми «Конец хода», и пойдут чужие.',at:()=>$('end'),ok:k=>k!='end'||(warn=1),end:()=>G.turn>1&&!busy},
 {t:'Красная цифра над бойцом: столько он потеряет, если останется стоять. Отойди или пригнись.'},
 {t:'Кирпич и бутылку подбирают с земли: пока вещь в руке, она вместо второго оружия. Бак и машину в оранжевой рамке можно толкнуть на врага.'},
 {t:'Дальше сам. Выбей всех, и двор снова ваш!',b:'В бой'}];
const tutNo=()=>{beep('no');const e=$('tut');e.classList.remove('no');void e.offsetWidth;e.classList.add('no');return false};
/* можно ли сейчас это нажать. Пока идёт показ, решает шаг */
function tutOk(k,x,y,b){if(!TUT||busy)return true;const s=TUS[TUT.i];if(s.ok&&s.ok(k,x,y,b))return true;if(!s.ok&&!s.end){tutNext();return false}return tutNo()}
const tutTap=(px,py)=>{const u=body(px,py,G.u.filter(u=>u.hp>0),48);return tutOk('tap',Math.floor((px-X0)/CW),Math.floor((py-Y0)/CH),u&&u.id)};
function tutStart(){if(MCUR.id=='dvor'&&!MCUR.def&&P&&!P.help&&tuF()){TUT={i:0,r:run};tutShow()}}
function tutStop(ok){if(TUT&&ok&&P){P.help=1;save()}TUT=null;$('tut').hidden=true;tutLit(null)}
function tutNext(){if(!TUT)return;beep('tap');if(++TUT.i>=TUS.length){tutStop(1);return ui()}tutShow();ui()}
function tutShow(){const s=TUS[TUT.i],e=$('tut');e.hidden=false;e.className='';void e.offsetWidth;e.className='in';e.innerHTML=`<p>${s.t}</p><div>${s.end?'':`<button class="go" data-u="n">${s.b||'Дальше'}</button>`}<button data-u="s">Пропустить</button><i>${TUT.i+1} из ${TUS.length}</i></div>`}
ptr($('tut'),b=>{if(!TUT)return;if(b.dataset.u=='n')tutNext();else{beep('back');tutStop(1);ui()}});
function tutLit(e){document.querySelectorAll('.lit_').forEach(q=>q!=e&&q.classList.remove('lit_'));if(e)e.classList.add('lit_')}
/* каждый кадр: пройден ли шаг, и куда светить */
function tutDraw(){if(TUT.r!=run||over(G))return tutStop(over(G)=="win");const s=TUS[TUT.i];if(s.end&&s.end())return tutNext();$('tip').hidden=true;$('inf').hidden=true;$('tut').classList.toggle('dim',busy);const a=!busy&&s.at?s.at():null;tutLit(a&&a.nodeType?a:null);if(!a||a.nodeType)return;
 const [x,y,rx,ry]=a,k=1+.05*Math.sin(T*5);X.fillStyle='rgba(20,26,60,.42)';X.beginPath();X.rect(-ox,-oy,AW/sc,AH/sc);X.moveTo(x+rx*k,y);X.ellipse(x,y,rx*k,ry*k,0,0,Math.PI*2,true);X.closePath();X.fill();X.strokeStyle='#ffd34d';X.lineWidth=5;X.beginPath();X.ellipse(x,y,rx*k,ry*k,0,0,7);X.stroke();
 if(s.end){const d=Math.abs(Math.sin(T*3.4))*12,q=x+rx*.35+d*.5,w=y+ry*.4+d;X.save();X.translate(q,w);X.rotate(-.35);X.fillStyle='#fff';X.strokeStyle=INK;X.lineWidth=3;X.lineJoin='round';X.beginPath();X.moveTo(-6,2);X.quadraticCurveTo(0,-8,6,2);X.lineTo(7,24);X.quadraticCurveTo(14,18,17,26);X.quadraticCurveTo(24,22,26,30);X.quadraticCurveTo(34,28,34,38);X.lineTo(31,58);X.lineTo(5,58);X.lineTo(-12,38);X.quadraticCurveTo(-16,28,-6,32);X.closePath();X.fill();X.stroke();X.fillStyle='#3a6fc4';X.fillRect(4,58,28,9);X.strokeRect(4,58,28,9);X.restore()}}
