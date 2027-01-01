/* ===== ПРАВИЛА БОЯ: чистая логика без графики. Случайности нет, поэтому прогноз всегда точный ===== */
const GW=10,GH=6;
/* AB машина; s бак; b лавка, t шины (низкое укрытие); o открытый люк; i лёд. Ещё бывают: l лежащий бак, r мусор */
let MAP=[];
const inF=(x,y)=>x>=0&&y>=0&&x<GW&&y<GH,gnd=(x,y)=>'io'.includes(MAP[y][x])?MAP[y][x]:'.';
const cell=(G,x,y)=>inF(x,y)?G.ob[x+','+y]||gnd(x,y):'#',HIGH='#ABsg',LOW='btl',solid=k=>HIGH.includes(k)||LOW.includes(k),hot=(G,x,y)=>!!G.fire[x+','+y];
const COST=6,KMAX=7;
const ACT={
 /* Макс */
 kic:{n:'С ноги',d:3,push:1,base:1,tip:'3 урона, отбрасывает на клетку. Об стену или другого врага ещё 2.'},
 swp:{n:'Подсечка',d:2,tip:'2 урона вплотную, и враг один ход не сойдёт с места.'},
 duck:{n:'Защита',self:1,tip:'До твоего хода урон меньше на 2.'},
 led:{n:'Вперёд!',d:0,rng:4,cd:4,ally:1,tip:'Поднять своего до 4 клеток: кто уже ударил, бьёт ещё раз.'},
 cov:{n:'Прикрою',self:1,tip:'Сам и все свои рядом получают на 2 меньше до твоего хода.'},
 nav:{n:'Навал',d:4,self:1,pw:1,tip:'Все разом: 4 урона каждому чужому, рядом с которым стоит кто-то из ваших.'},
 /* Кувалда */
 bat:{n:'Удар',d:4,push:1,base:1,tip:'4 урона, отбрасывает на клетку. Об стену, предмет или другого врага ещё 2.'},
 ram:{n:'Плечом',d:1,push:3,tip:'1 урон, но враг летит на 3 клетки. Спихни в люк или в огонь.'},
 grd:{n:'Стойка',self:1,tip:'Урон меньше на 2, а кто полез вплотную, получит 2 в ответ.'},
 spin:{n:'Размах',d:3,self:1,cd:3,tip:'3 урона всем врагам вокруг.'},
 crs:{n:'Вмазать',d:7,cd:3,tip:'7 урона одним ударом, и враг хромает.'},
 thr:{n:'Бросок',d:4,pw:1,tip:'Схватить врага рядом и швырнуть в другого, не дальше 3 клеток: по 4 обоим. Или прямо в люк.'},
 /* Димон */
 gun:{n:'Выстрел',d:4,rng:6,base:1,tip:'4 урона до 6 клеток. Если не ходил, ещё +1. Низкое укрытие спасает от 2.'},
 kas:{n:'Рукояткой',d:3,tip:'3 урона вплотную и оглушает: враг пропустит ход.'},
 leg:{n:'По ногам',d:2,rng:6,tip:'2 урона, и враг один ход не может идти.'},
 ovr:{n:'На мушке',d:4,self:1,cd:2,tip:'Первый, кто побежит на ваших, получит пулю раньше, чем ударит.'},
 dup:{n:'Дуплет',d:4,rng:6,pw:1,tip:'Два выстрела подряд без патронов. Если первый вырубил, второй летит в соседа.'},
 rel:{n:'Зарядить',self:1,tip:'Полный магазин.'},
 /* Шнурок */
 chn:{n:'Цепь',d:3,rng:2,base:1,tip:'3 урона на 2 клетки. Дальнего подтянет к себе.'},
 dsh:{n:'Наскок',d:2,tip:'2 урона вплотную, и можно снова идти: ударил и ушёл.'},
 snd:{n:'Песок',d:0,rng:2,cd:3,stun:1,tip:'Песок в глаза до 2 клеток: враг пропустит ход.'},
 hok:{n:'Крюк',d:2,rng:5,cd:2,tip:'Зацепить до 5 клеток: 2 урона и подтянуть вплотную. Через люк и огонь тоже.'},
 whl:{n:'Вертушка',d:4,self:1,pw:1,tip:'Цепь по кругу: 4 урона всем в двух клетках.'},
 /* Раунд */
 jab:{n:'Двойка',d:2,base:1,tip:'Два быстрых удара по 2. Сила прибавляется к первому.'},
 upp:{n:'Апперкот',d:3,push:2,tip:'3 урона, и враг отлетает на 2 клетки.'},
 dge:{n:'Нырок',self:1,tip:'Первый удар вплотную пройдёт мимо, и сразу ответка.'},
 kdn:{n:'Нокдаун',d:1,cd:2,stun:1,tip:'1 урон и оглушает: враг пропустит ход.'},
 liv:{n:'По печени',d:4,cd:2,tip:'4 урона, и враг до конца боя бьёт на 2 слабее.'},
 ser:{n:'Серия',d:9,push:2,pw:1,tip:'Град ударов по одному: 9 урона, и отлетает на 2 клетки.'},
 /* Бурый */
 hug:{n:'Сгрести',d:3,cd:2,stun:1,tip:'Медвежьи объятия: 3 урона, и враг пропустит ход.'},
 wal:{n:'Стена',self:1,tip:'Урон меньше на 2, и все, кто дотянется, лезут именно на него.'},
 stm:{n:'Топот',d:2,self:1,cd:2,tip:'2 урона всем вокруг, и никто из них не сойдёт с места.'},
 chg:{n:'Таран',d:4,rng:4,cd:3,push:2,tip:'Разбежаться по прямой до 4 клеток: 4 урона и отбросить на 2.'},
 avl:{n:'Снос',d:5,self:1,pw:1,push:2,tip:'Раскидать всех вокруг: 5 урона каждому и на 2 клетки прочь.'},
 /* Тополь */
 snp:{n:'Выстрел',d:4,rng:7,base:1,tip:'4 урона до 7 клеток. Если не ходил, ещё +1, и низкое укрытие не спасёт.'},
 prc:{n:'Навылет',d:3,rng:8,cd:2,tip:'Пуля прошивает всех по линии: по 3 каждому.'},
 mrk:{n:'Метка',d:0,rng:9,cd:2,tip:'До следующего хода каждый удар по этому врагу на 3 сильнее.'},
 hds:{n:'В яблочко',d:10,rng:12,pw:1,tip:'Один выстрел через весь двор: 10 урона, укрытие не помогает.'},
 /* подобранное */
 med:{n:'Бинт',self:1,it:1,tip:'Перевязаться: плюс 6 здоровья.'},
 brk:{n:'Кирпич',d:3,rng:4,push:1,it:1,tip:'Бросок до 4 клеток: 3 урона и отбрасывает.'},
 btl:{n:'Бутылка',d:2,rng:4,it:1,stun:1,tip:'Бросок до 4 клеток: 2 урона и оглушает.'},
 tbat:{n:'Метнуть',d:4,rng:4,it:1,tip:'Метнуть чужую биту до 4 клеток: 4 урона.'},
 sbat:{n:'Бита',d:4,push:1,it:1,tip:'4 урона вплотную, отбрасывает. Хватит на 2 удара.'},
 gun2:{n:'Ствол',d:4,rng:6,it:1,tip:'4 урона до 6 клеток. В нём 2 патрона.'},
 /* двор */
 car:{n:'Машина',d:6,ob:1,tip:'Столкнуть «шестёрку»: 6 урона всем в ряду, лавки в щепки.'},
 tip:{n:'Бак',d:2,ob:1,tip:'Опрокинуть бак: мусор высыпется на 2 клетки. Потом его можно поджечь.'},
 lit:{n:'Поджечь',d:3,ob:1,tip:'Мусор горит 3 хода: чужие через огонь не пойдут, а кого толкнёшь, обожжёт на 3.'}};
const TRT={boss:'Главный: пока стоит, остальные бьют на 1 сильнее. Через ход кричит «Взять его!».',rage:'Бешеный: чем сильнее ранен, тем больнее бьёт.',cow:'Трус: останется один, побежит со двора.',shd:'С крышкой: первый удар за ход гасит полностью. Начинай со слабого.',cnt:'Даёт сдачи: ударишь вплотную и он устоит рядом, получишь 2 в ответ. Бей издали или отбрасывай.',jmp:'Вёрткий: после удара вплотную отскакивает. Оглуши или прижми.',arm:'В бронежилете: каждый удар и пуля слабее на 2. Люк, маршрутка и огонь помогут.',med:'Лекарь: в конце хода подлечит самого раненого рядом. Вырубай первым.',opt:'Снайпер: достаёт через весь двор, низкое укрытие не спасает. Сбей ему прицел или встань за машину.'};
/* свои приёмы: [приём, с какого уровня учится]. Первого уровня знают сразу. PW мощный приём */
const TEC={max:[['swp',1],['led',2],['cov',4]],kuv:[['ram',1],['spin',2],['crs',4]],dim:[['kas',1],['leg',2],['ovr',4]],shn:[['dsh',1],['snd',2],['hok',4]],rnd:[['upp',1],['kdn',2],['liv',4]],bur:[['hug',1],['stm',2],['chg',4]],top:[['leg',1],['kas',1],['prc',2],['mrk',4]]};
/* защита есть у каждого, учить её не надо */
const DFN={kuv:'grd',rnd:'dge',bur:'wal'},defOf=u=>DFN[u.k]||'duck';
const PW={max:'nav',kuv:'thr',dim:'dup',shn:'whl',rnd:'ser',bur:'avl',top:'hds'};
/* хитрости: работают сами, учить может каждый */
const TRKS={zak:{n:'Закалка',lv:3,tip:'Первый удар в каждом бою слабее на 3.'},dob:{n:'Добивание',lv:3,tip:'Удар сильнее на 2, если у врага осталось меньше половины здоровья.'},zhi:{n:'Живучий',lv:4,tip:'Здоровье больше на 4.'},gla:{n:'Меткий глаз',lv:4,tip:'Любой ствол и цепь достают на клетку дальше.'},zav:{n:'Заводила',lv:6,tip:'Бой начинается с куражом +1.'},dyh:{n:'Второе дыхание',lv:5,tip:'Вырубил врага: можно снова идти в этом же ходу.'}};
/* что должно быть в руках */
const NEED={kas:'gun',spin:'hev',crs:'hev',leg:'gun',ovr:'gun',prc:'gun',mrk:'gun',dup:'gun',hds:'gun',hok:'chn',whl:'chn'},NEEDN={hev:'железо',gun:'ствол',chn:'цепь'};
const wbase=u=>u.cat=='gun'?[u.rif?'snp':'gun']:u.cat=='hev'?['bat']:u.cat=='chn'?['chn']:[u.k=='rnd'?'jab':'kic'],needOk=(u,a)=>!NEED[a]||(u.ws?u.ws.some(k=>k.cat==NEED[a]):NEED[a]==u.cat),knows=(u,a)=>!!u.tec&&u.tec.includes(a);
const PASS={max:'Ведёт за собой: пока он в деле, бой начинается с куражом 2.',kuv:'Толстокожий: каждый удар по нему на 1 слабее.',dim:'Служивый: перезаряжает на ходу, удар на это не тратит.',shn:'Юркий: пули бьют его на 2 слабее.',rnd:'Реакция: кто ударил вплотную, сразу получает 1 в ответ.',bur:'Гора: его не сдвинуть с места ни молотом, ни обрезом.',top:'Охотник: любой ствол бьёт у него на клетку дальше.'};
const SHOT=['gun','leg','gun2','dup','snp','prc','hds','ovr','mrk'],AMMO=['gun','leg','snp','prc'],adm=(u,a)=>ACT[a].d&&!ACT[a].ob?Math.max(1,ACT[a].d+(SHOT.includes(a)?u.r||0:u.p||0)):ACT[a].d;
/* чужие: [здоровье, шаг, урон] по уровням и чем вооружены */
const ET={bat:[[11,3,3],[14,3,4],[18,2,6],[24,3,7],[31,3,8]],gun:[[8,2,3],[10,2,5],[12,2,3],[17,3,5],[22,3,6]],run:[[8,5,2],[10,5,3],[13,5,3],[18,6,4],[23,6,5]],mol:[[8,2,2],[10,2,2],[12,2,3],[17,3,4],[22,3,5]],dog:[[6,6,2],[9,6,3],[12,6,4],[16,7,5],[20,7,6]]};
/* w чем вооружён: 1..3. По умолчанию как уровень, но у высоких уровней может быть любое */
const EW={bat:['бита','монтировка','тяжёлый молот'],gun:['пистолет','обрез','автомат'],run:['кулаки','цепь','две дубинки'],mol:['бутылка с огнём','горючая смесь','канистра'],dog:['зубы','зубы','зубы']};
const EN={bat:'Боец',gun:'Стрелок',run:'Дёрганый',mol:'Поджигатель',dog:'Пёс'};
const ETIP={bat:['Бежит на ближнего и бьёт.','Удар по ногам: кого достал, хромает целый ход.','Медленный, но бьёт страшно и отбрасывает.'],gun:['Стреляет по красной линии в первого на пути.','Бьёт до 4 клеток, зато очень больно и отбрасывает.','Очередь прошивает всех на красной линии.'],run:['Быстрый, ищет самого слабого.','Достаёт цепью через клетку.','Бьёт дважды подряд.'],mol:['Кинет огонь на отмеченную клетку.','Огонь накроет крест из клеток.','Огонь накроет квадрат 3 на 3.'],dog:['Несётся на самого слабого, хватает за ногу: потом хромаешь.','Несётся на самого слабого, хватает за ногу: потом хромаешь.','Несётся на самого слабого, хватает за ногу: потом хромаешь.']};
const mk=(id,side,k,name,x,y,hp,mv,dmg,tr)=>({id,side,k,name,x,y,hp,max:hp,mv,dmg,tr:tr||'',p:0,r:0,rb:0,mag:0,mm:0,lv:1,cds:{},wk:0,mk:0,cov:tr=='shd'?1:0,br:side&&k=='bat'?1:0,sl:0,moved:0,acted:0,grd:0,stun:0,slow:0,aim:null,it:null});
/* side: 1 чужие, 2 милиция. ez: сложность «Пацан», все чужие слабее */
function foe(G,[lk,k,name,x,y,lv,tr,w],side=1){const e=ET[k][lv-1],b=tr=='boss',h=e[0]+G.hpx+(b?6+(G.bx||0):0),d=e[2]+(b?1:0),u=Object.assign(mk(G.u.length,side,k,name,x,y,G.ez?Math.max(4,Math.round(h*.8)):h,e[1],G.ez?Math.max(1,d-1):d,tr),{lk,lv,w:k=='dog'?1:w||Math.min(3,lv)});if(side==2){u.br=0;if(k=='bat'){u.w=1;u.vw=['dub',0];u.wn_='дубинка'}}G.u.push(u);return u}
/* задание боя: считается само по ходу дела */
const goalL=G=>[G.tk,...(G.gl||[])].filter(Boolean),tick=(G,k)=>{for(const g of goalL(G))if(g.k==k)g.c++},gDone=(G,g)=>g.k=='fast'?G.turn<=g.n:g.c>=g.n,taskDone=G=>!!G.tk&&gDone(G,G.tk);
/* цели на один бой: к заданию точки добавляются ещё две. if: когда цель вообще выполнима */
const GOALS=[
 {k:'two',n:1,t:'Вырубите двоих за один ход'},
 {k:'calm',n:2,t:'Два хода бейте, но не стреляйте',if:(M,S)=>S.some(u=>(u.ws||[u]).some(k=>k.cat=='gun'))},
 {k:'safe',n:1,t:'Переживите ход без потерь, пока чужих трое (со 2 хода)',if:(M,S)=>M.en.length>4},
 {k:'every',n:1,t:'За один ход каждый ваш боец ударит чужого',if:(M,S)=>S.length>1},
 {k:'bump',n:2,t:'Впечатайте чужих в стену или друг в друга'},
 {k:'item',n:1,t:'Вырубите чужого вещью с земли',if:M=>M.it.some(i=>i[2]!='med')},
 {k:'head',n:1,t:'Вырубите главного, пока живы ещё трое',if:(M,S)=>M.en.length>5&&M.en.some(e=>e[6]=='boss')&&S.length>1},
 {k:'hole',n:1,t:'Сбросьте чужого в люк',if:M=>M.map.join('').includes('o')},
 {k:'pow',n:2,t:'Дважды примените приём куража'}];
const pickGoals=(M,S,s)=>{const l=GOALS.filter(g=>(!M.tk||M.tk.k!=g.k)&&(!g.if||g.if(M,S))),r=[];let q=s*7919+13;while(r.length<2&&l.length){q=(q*48271+11)%2147483647;r.push(l.splice(q%l.length,1)[0])}return r.map(({k,n,t})=>({k,n,t}))};
/* после каждого нашего удара: что случилось с чужими за этот ход */
function goalAct(G,u,a,A,ev,s){const t=G.gt=G.gt||{ko:0,shot:0,hit:[]};if(SHOT.includes(a)&&a!='mrk'||a=='gun2')t.shot=1;if(A.pw)tick(G,'pow');let ko=0;
 for(let i=s;i<ev.length;i++){const e=ev[i],f=e.id!=null&&G.u[e.id];if(!f||!f.side)continue;if((e.e=='dmg'&&e.d>0||e.e=='fall')&&!t.hit.includes(u.id))t.hit.push(u.id);if(e.e=='bump')tick(G,'bump');if(e.e=='ko'||e.e=='fall'){ko++;if(f.tr=='boss'&&mates(G,1).length>2)tick(G,'head')}}
 if(t.ko<2&&t.ko+ko>1)tick(G,'two');t.ko+=ko;if(ko&&A.it&&a!='med')tick(G,'item');const o=ours(G);if(!t.ev&&o.length>1&&o.every(q=>t.hit.includes(q.id))){t.ev=1;tick(G,'every')}}
const girlAt=G=>{for(const k in G.ob)if(G.ob[k]=='g'){const [x,y]=k.split(',').map(Number);if(ours(G).some(u=>near(u,{x,y})==1))for(const g of goalL(G))if(g.k=='girl')g.c=1}};
/* конец хода: сколько своих ранили и стреляли ли мы */
function goalTurn(G,l0){const t=G.gt||{ko:0,shot:0,hit:[]};for(const g of goalL(G))if(g.k=='calm'&&g.c<g.n)g.c=t.hit.length&&!t.shot?g.c+1:t.shot?0:g.c;if(G.turn>1&&G.lost==l0&&mates(G,1).length>2)tick(G,'safe');G.gt=null}
/* места для своих: первые заданы полем, остальным ищем рядом */
function posOf(M,n){const l=M.hp.map(q=>[...q]).slice(0,n),us=new Set([...l,...M.it].map(q=>q[0]+','+q[1]));for(const [x,y] of [[2,4],[2,0],[1,5],[2,1],[1,4],[1,0],[2,5],[0,0],[2,3],[2,2],[0,3],[1,3],[0,5],[0,2],[1,1]])if(l.length<n&&'.i'.includes(M.map[y][x])&&!us.has(x+','+y)){us.add(x+','+y);l.push([x,y])}return l}
/* вас больше трёх, и чужих приедет больше: за каждого лишнего ещё один */
function extra(M,n){const r=[],lv=Math.max(1,Math.min(5,Math.round(M.en.reduce((s,e)=>s+e[5],0)/M.en.length))),us=new Set([...M.en.map(e=>e[3]+','+e[4]),...M.it.map(q=>q[0]+','+q[1])]),K=M.ex||[['zub','bat','Свояк','shd'],['kep','run','Шустрик','jmp'],['kos','bat','Кум','cnt']];for(let i=0;i<n-3&&i<3;i++){let b=null;for(let y=0;y<GH;y++)for(let x=5;x<GW;x++)if('.i'.includes(M.map[y][x])&&!us.has(x+','+y)){const d=Math.abs(x-7)+Math.abs(y-(i*3+1)%6)+(us.has(x+','+(y-1))?3:0)+(us.has(x+','+(y+1))?3:0);if(!b||d<b[0])b=[d,x,y]}if(!b)break;us.add(b[1]+','+b[2]);const k=K[(i+M.lv)%3];r.push([k[0],k[1],k[2],b[1],b[2],lv,k[3]])}return r}
/* M: место из списка MIS, sq: готовые бойцы */
function newBattle(M,sq){MAP=M.map;const HP=posOf(M,sq.length),G={mid:M.id,lv:M.lv||1,ord:null,turn:1,lost:0,kur:0,fled:0,hpx:M.hpx||0,bx:M.bx||0,wv:JSON.parse(JSON.stringify(M.wv||[])),hz:M.hz||null,bp:M.bp||null,tk:M.tk?{...M.tk,c:0}:null,gl:(M.gl||[]).map(g=>({...g,c:0})),ez:M.ez||0,pol:M.pol?JSON.parse(JSON.stringify(M.pol)):null,ob:{},bhp:{},fire:{},it:M.it.map(([x,y,k])=>({x,y,k})),u:[]};
 sq.forEach((h,i)=>G.u.push(Object.assign(mk(i,0,h.k,h.name,...HP[i],h.hp,h.mv),JSON.parse(JSON.stringify(h)),{id:i,max:h.hp,mag:h.mm||0})));for(const u of G.u)if(u.ws)for(const k of u.ws)k.mag=k.mm||0;
 [...M.en,...extra(M,sq.filter(h=>h.cid).length)].forEach(e=>foe(G,e));
 MAP.forEach((r,y)=>[...r].forEach((k,x)=>{if('ABsbtg'.includes(k))G.ob[x+','+y]=k;if(k=='b')G.bhp[x+','+y]=2}));G.kur=Math.min(KMAX,sq.reduce((s,h)=>s+(h.k=='max'?2:0)+(h.kk||0),0));if(M.wade>1)G.u.filter(u=>u.side&&u.k!='gun').slice(0,M.wade>2?9:2).forEach(u=>u.slow=1);aimAll(G,[]);return G}
const mvOf=u=>u.sl?Math.max(1,u.mv-2):u.mv;
const clone=G=>JSON.parse(JSON.stringify(G)),at=(G,x,y)=>G.u.find(u=>u.hp>0&&u.x==x&&u.y==y),near=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y)),foes=(G,s)=>G.u.filter(u=>u.hp>0&&u.side!=s),ours=G=>G.u.filter(u=>u.hp>0&&!u.side),mates=(G,s)=>G.u.filter(u=>u.hp>0&&u.side==s);
const rage=u=>u.tr!='rage'?0:u.hp<=u.max/3?2:u.hp<=u.max*2/3?1:0,power=(G,u)=>Math.max(1,u.dmg-u.wk+rage(u)+(u.tr=='boss'||u.side==2?0:G.u.some(q=>q.tr=='boss'&&q.hp>0)?1:-1));
const free=(G,x,y)=>inF(x,y)&&!solid(cell(G,x,y))&&cell(G,x,y)!='o'&&!at(G,x,y);
function reach(G,u,mv){const d={},q=[[u.x,u.y]];d[u.x+','+u.y]={c:0,p:null,x:u.x,y:u.y};while(q.length){const [x,y]=q.shift(),n=d[x+','+y];if(n.c>=mv)continue;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(d[k]||!free(G,X,Y)||hot(G,X,Y))continue;d[k]={c:n.c+1,p:n,x:X,y:Y};q.push([X,Y])}}return d}
const track=n=>{const r=[];for(;n;n=n.p)r.unshift([n.x,n.y]);return r};
/* шаг героя: заодно подбирает предмет */
function step(G,u,x,y){u.x=x;u.y=y;u.moved=1;const i=G.it.findIndex(t=>t.x==x&&t.y==y);if(i<0)return null;const k=G.it[i].k;if(k=='med'){u.bd=(u.bd||0)+1;G.it.splice(i,1);return k}const g=k=='gun'?(u.ws?u.ws.findIndex(q=>q.cat=='gun'):u.cat=='gun'?0:-1):-1;if(g>=0){if(!u.ws||g==u.wi)u.mag+=3;else u.ws[g].mag+=3;G.it.splice(i,1);return 'ammo'}if(u.it)return 'full';u.it={k,n:G.it[i].n||(k=='gun'||(k=='bat'&&cat0(u)!='hev')?2:1)};G.it.splice(i,1);return k}
/* --- что у бойца под рукой: два оружия, одна способность, кураж и защита ---
 ws два набора «оружие и всё, что от него зависит», wi какой сейчас в руках. arm меняет оружие, хода это не стоит */
const KF=['cat','rif','mm','mag','p','r','rb','pu','gp','sty','ap','sl_','wn','wv'],cat0=u=>u.ws?u.ws[0].cat:u.cat;
function arm(u,i){if(!u.ws||u.wi==i||!u.ws[i])return;u.ws[u.wi].mag=u.mag;for(const f of KF)u[f]=u.ws[i][f];u.wi=i}
const withKit=(u,i,f)=>{const o=u.wi;arm(u,i);const r=f();arm(u,o);return r};
/* каким оружием делается приём: тем, которое ему нужно, а если всё равно, тем, что бьёт сильнее */
function kitFor(u,a){if(!u.ws)return 0;if(NEED[a])return u.ws.findIndex(k=>k.cat==NEED[a]);const f=SHOT.includes(a)?'r':'p';return u.ws.reduce((b,k,i)=>k[f]>u.ws[b][f]?i:b,0)}
const itemAct=u=>u.it?{brick:'brk',bottle:'btl',bat:cat0(u)=='hev'?'tbat':'sbat',gun:'gun2'}[u.it.k]:null,powAct=u=>{const p=u.pw||PW[u.k];return!u.solo&&needOk(u,p)?p:{gun:'dup',hev:'avl',chn:'whl',fst:'ser'}[cat0(u)]};
const wAct=(u,i)=>{const k=u.ws?u.ws[i]:u,m=!u.ws||i==u.wi?u.mag:k.mag;return k.cat=='gun'&&m<1?'rel':wbase({k:u.k,cat:k.cat,rif:k.rif})[0]};
/* ячейки бойца по порядку. Подобранная вещь занимает место второго оружия, пока не кончится */
function slots(u){const r=[{s:'w0',a:wAct(u,0),w:0}],it=itemAct(u);if(it)r.push({s:'it',a:it,w:kitFor(u,it)});else if(u.ws&&u.ws[1])r.push({s:'w1',a:wAct(u,1),w:1});if(u.sp&&needOk(u,u.sp))r.push({s:'sp',a:u.sp,w:kitFor(u,u.sp)});const p=powAct(u);r.push({s:'pw',a:p,w:kitFor(u,p)},{s:'df',a:defOf(u),w:u.wi||0});if(u.bd>0)r.push({s:'bd',a:'med',w:u.wi||0});return r}
function line(a,b){const dx=b.x-a.x,dy=b.y-a.y,n=Math.max(Math.abs(dx),Math.abs(dy)),r=[];for(let i=1;i<=n;i++)r.push([Math.round(a.x+dx*i/n),Math.round(a.y+dy*i/n)]);return r}
/* пуля летит до точки и попадает в первого на пути */
function ray(G,a,b){let low=null,last=[a.x,a.y];for(const [x,y] of line(a,b)){const k=cell(G,x,y);if(HIGH.includes(k))return{x,y,u:null,low:null};const u=at(G,x,y);if(u)return{x,y,u,low};low=LOW.includes(k)?[x,y]:null;last=[x,y]}return{x:last[0],y:last[1],u:null,low:null}}
function smash(G,x,y,ev,n=2){const k=x+','+y;if(G.ob[k]!='b')return;G.bhp[k]-=n;if(G.bhp[k]<=0){delete G.ob[k];ev.push({e:'brk',x,y})}else ev.push({e:'crk',x,y})}
function drop(G,u,ev){const c=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const x=u.x+a,y=u.y+b;if(inF(x,y)&&!solid(cell(G,x,y))&&cell(G,x,y)!='o'&&!hot(G,x,y)&&!G.it.some(t=>t.x==x&&t.y==y)&&!(at(G,x,y)&&(a||b)))c.push([Math.abs(a)+Math.abs(b),x,y])}c.sort((p,q)=>p[0]-q[0]);if(c[0]){const t={x:c[0][1],y:c[0][2],k:u.k=='gun'?'gun':u.k=='mol'?'bottle':'bat'};G.it.push(t);ev.push({e:'drop',x:t.x,y:t.y,k:t.k,id:u.id})}}
function gone(G,u,ev){u.aim=null;if(u.tr=='boss'&&foes(G,0).length)ev.push({e:'panic',id:u.id})}
let CUR=null,RAW=0; /* RAW: урон от двора, броня не помогает */
function hurt(G,u,d,ev,sh){if(u.hp<=0)return;const r=rage(u);if(u.side&&u.cov&&d>0){u.cov=0;ev.push({e:'block',id:u.id});return}if(!u.side&&u.ush&&d>0){u.ush=0;ev.push({e:'save',id:u.id,k:'u'});return}if(u.tr=='arm'&&d>0&&!RAW)d=Math.max(1,d-2);if(u.side&&CUR&&knows(CUR,'dob')&&u.hp<=u.max/2&&d>0)d+=2;if(!u.side&&d>0&&knows(u,'zak')&&!u.zk){u.zk=1;d-=3}if(!u.side){if(u.k=='kuv')d--;if(u.dr&&d>1)d-=u.dr;if(sh)d-=(u.k=='shn'?2:0)+(u.bv||0);if(u.grd)d-=2}else if(u.mk&&d>0)d+=3;d=Math.max(0,d);if(!u.side&&d>=u.hp&&u.sv>0&&(u.hp>1||u.svk=='m')){const k=u.svk=='m'?4:1,q=Math.max(0,u.hp-k);u.sv--;u.hp=k;G.lost+=q;ev.push({e:'save',id:u.id,k:u.svk||''},{e:'dmg',id:u.id,d:q,hp:k});return}u.hp=Math.max(0,u.hp-d);if(!u.side)G.lost+=d;ev.push({e:'dmg',id:u.id,d,hp:u.hp});if(!u.hp){ev.push({e:'ko',id:u.id});if(u.side&&u.k!='dog'&&!(u.k=='run'&&u.w==1))drop(G,u,ev);gone(G,u,ev)}else{if(rage(u)>r)ev.push({e:'rage',id:u.id});if(u.tr=='boss'&&G.bp){const B=[].concat(G.bp),n=B.length;let g=u.ph||0;while(g<n&&u.hp<=u.max*(n-g)/(n+1)){u.ph=++g;phase(G,u,ev,B[g-1])}}}}
function sink(G,u,x,y,ev){tick(G,'hole');u.x=x;u.y=y;u.hp=0;ev.push({e:'fall',id:u.id});gone(G,u,ev)}
/* главный ранен наполовину: зовёт своих, жжёт вокруг себя или звереет */
function phase(G,u,ev,b){ev.push({e:'phase',id:u.id,t:b.t});
 if(b.k=='call')for(const q of b.u)spawn(G,q,ev);
 if(b.k=='burn'){const c=[];for(let a=-1;a<2;a++)for(let d=-1;d<2;d++){const x=u.x+a,y=u.y+d;if((a||d)&&inF(x,y)&&!solid(cell(G,x,y))&&cell(G,x,y)!='o'){c.push([x,y]);G.fire[x+','+y]=3}}ev.push({e:'burn',id:u.id,c});for(const [x,y] of c){const h=at(G,x,y);if(h&&!h.side)hurt(G,h,3,ev)}}
 if(b.k=='gear')for(const q of mates(G,1)){q.hp+=b.n||5;q.max+=b.n||5;ev.push({e:'heal',id:q.id,d:b.n||5,hp:q.hp})}
 if(b.k=='flood')G.hz={k:'jet',y:u.y,ev:2,n:'Волна'};
 if(b.k=='smoke'){G.kur=0;for(const h of ours(G)){h.sl=1;ev.push({e:'lame',id:h.id})}for(const q of b.u||[])spawn(G,q,ev)}
 if(b.k=='roar'){u.mv++;u.dmg++;ev.push({e:'stomp',id:u.id,big:1});for(const h of ours(G).filter(h=>near(h,u)==1)){hurt(G,h,1,ev);if(h.hp>0)shove(G,h,Math.sign(h.x-u.x),Math.sign(h.y-u.y),2,ev)}}}
function spawn(G,q,ev,side=1){let b=null;for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(free(G,x,y)&&!hot(G,x,y)){const d=Math.abs(x-q[3])*1.1+Math.abs(y-q[4]);if(!b||d<b[0])b=[d,x,y]}if(!b)return;const u=foe(G,[q[0],q[1],q[2],b[1],b[2],q[5],q[6],q[7]],side);ev.push({e:'spawn',id:u.id,x:u.x,y:u.y});return u}
/* раз в несколько ходов: маршрутка по дороге или вода из шланга. Ряд известен заранее */
const hazNow=G=>!!G.hz&&G.turn%G.hz.ev==0,hazIn=G=>G.hz?(G.hz.ev-G.turn%G.hz.ev)%G.hz.ev:-1;
function hazard(G,ev){RAW=1;hazard_(G,ev);RAW=0}
function hazard_(G,ev){const {k,y}=G.hz,bus=k=='bus',L=G.u.filter(u=>u.hp>0&&u.y==y).sort((a,b)=>bus?a.x-b.x:b.x-a.x);if(!bus)ev.push({e:'jet',y});
 for(const u of L){if(bus)ev.push({e:'bus',y,x:u.x});if(u.side)tick(G,'haz');hurt(G,u,bus?5:1,ev);if(u.hp>0){if(bus){const c=[[u.x,y-1],[u.x,y+1],[u.x+1,y-1],[u.x-1,y-1]].find(c=>free(G,...c)&&!hot(G,...c));if(c){u.x=c[0];u.y=c[1];u.aim=null;ev.push({e:'push',id:u.id,x:u.x,y:u.y})}}else shove(G,u,1,0,2,ev)}}
 if(bus){ev.push({e:'bus',y,x:GW+2});for(const q in G.fire)if(+q.split(',')[1]==y)delete G.fire[q]}}
/* отлетают не дальше трёх клеток, даже по льду */
const FAR=3;
function shove(G,u,dx,dy,n,ev){if(u.k=='bur'||u.np)return;let o=null,g=0,x0=u.x,y0=u.y;const flush=()=>{if(u.x!=x0||u.y!=y0){ev.push({e:'push',id:u.id,x:u.x,y:u.y});x0=u.x;y0=u.y}};
 while(n>0&&g++<FAR){const X=u.x+dx,Y=u.y+dy,k=cell(G,X,Y);if(solid(k)){o={w:1,X,Y};break}if(k=='o'&&!u.side)break;const v=at(G,X,Y);if(v&&v!=u){o={v};break}u.x=X;u.y=Y;if(k=='o'){flush();return sink(G,u,X,Y,ev)}if(hot(G,X,Y)){flush();hurt(G,u,3,ev);if(u.hp<=0)return}if(k!='i')n--}
 flush();if(o){ev.push({e:'bump',id:u.id,dx,dy});hurt(G,u,2,ev);if(o.v)hurt(G,o.v,2,ev);else smash(G,o.X,o.Y,ev)}}
/* что герой может сделать с предметом двора в этой клетке */
const strong=u=>u.k=='kuv'||u.k=='bur'||!!u.solo;
function objAct(G,u,x,y){const k=cell(G,x,y),d=Math.abs(u.x-x)+Math.abs(u.y-y);if(strong(u)&&(k=='A'&&u.y==y&&u.x==x-1||k=='B'&&u.y==y&&u.x==x+1))return'car';if(strong(u)&&(k=='A'&&u.y==y&&u.x==x+2||k=='B'&&u.y==y&&u.x==x-2))return'car';
 if(k=='s'&&d==1)return'tip';if((k=='l'||k=='r')&&!hot(G,x,y)&&near(u,{x,y})==1)return'lit';return null}
/* кого из соседей швырнуть в эту клетку: выбранного, если добросим, иначе ближнего */
const thrV=(G,u,x,y,vic)=>{const l=foes(G,0).filter(f=>near(u,f)==1&&near(f,{x,y})<=FAR);return l.find(f=>f.id==vic)||l.sort((a,b)=>near(a,{x,y})-near(b,{x,y}))[0]};
function targets(G,u,a){const A=ACT[a];if(A.self)return[[u.x,u.y]];if(A.ob){const r=[];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(objAct(G,u,x,y)==a)r.push([x,y]);return r}
 if(a=='led')return G.u.filter(q=>!q.side&&q.hp>0&&q!=u&&q.acted&&near(u,q)<=A.rng).map(q=>[q.x,q.y]);
 if(a=='thr'){const r=foes(G,0).filter(f=>near(u,f)>1&&thrV(G,u,f.x,f.y)).map(f=>[f.x,f.y]);for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(gnd(x,y)=='o'&&thrV(G,u,x,y))r.push([x,y]);return r}
 const rg=A.rng?A.rng+(SHOT.includes(a)||a=='chn'||a=='hok'?u.rb||0:0):1;
 return foes(G,u.side).filter(f=>{const d=near(u,f);if(!A.rng)return d==1;if(d>rg)return false;if(a=='prc')return thru(G,u,f).some(q=>q.u==f);if(ray(G,u,f).u!=f)return false;if(a=='chg')return d>1&&line(u,f).slice(0,-1).every(([x,y])=>free(G,x,y)&&!hot(G,x,y));return true}).map(f=>[f.x,f.y])}
/* сквозной выстрел: все по линии до глухого укрытия */
function thru(G,a,b){const r=[];let low=0;for(const [x,y] of line(a,b)){const k=cell(G,x,y);if(HIGH.includes(k))break;const u=at(G,x,y);if(u)r.push({x,y,u,low});low=LOW.includes(k)?1:0}return r}
const can=(G,u,a)=>u.hp>0&&!u.acted&&!(u.cds[a]>0)&&!(AMMO.includes(a)&&u.mag<1)&&!(ACT[a].it&&(a=='med'?!(u.bd>0):itemAct(u)!=a))&&!(ACT[a].pw&&(G.kur<COST||powAct(u)!=a));
function act(G,id,a,x,y,ev,vic){const u=G.u[id],A=ACT[a],s=ev.length;u.acted=1;if(a=='med')u.bd--;else if(A.it&&--u.it.n<1)u.it=null;if(A.pw)G.kur-=COST;if(SHOT.includes(a)&&a!='ovr'&&a!='mrk')noise(G,ev);const t0=at(G,x,y);CUR=u;RAW=A.ob?1:0;run1(G,u,a,A,x,y,ev,vic);RAW=0;
 if(!A.rng&&!A.self&&!A.ob&&a!='thr'&&t0&&t0.side)react(G,u,t0,ev);CUR=null;if((knows(u,'dyh')||u.solo)&&u.hp>0&&u.moved&&ev.slice(s).some(e=>(e.e=='ko'||e.e=='fall')&&G.u[e.id].side)){u.moved=0;ev.push({e:'again',id})}if(u.solo&&!u.sec&&u.hp>0&&u.acted){u.sec=1;u.acted=0;ev.push({e:'again',id,s:1})}
 girlAt(G);goalAct(G,u,a,A,ev,s);
 if(A.ob&&ev.slice(s).some(e=>e.e=='dmg'&&G.u[e.id].side))tick(G,'yard');
 if(!A.pw)for(let i=s;i<ev.length;i++){const e=ev[i];if(e.id!=null&&G.u[e.id].side&&(e.e=='dmg'&&e.d>0||e.e=='ko'||e.e=='fall'||e.e=='bump'))G.kur=Math.min(KMAX,G.kur+1)}}
/* характер: кто-то даёт сдачи, кто-то отскакивает */
function react(G,u,t,ev){if(t.hp<=0||t.stun||near(u,t)>1)return;if(t.tr=='cnt'){ev.push({e:'back',id:t.id},{e:'swing',id:t.id,x:u.x,y:u.y});CUR=null;hurt(G,u,2,ev)}
 if(t.tr=='jmp'&&!t.slow){let b=null;for(const [a,c] of [[1,0],[0,1],[0,-1],[-1,0]]){const X=t.x+a,Y=t.y+c;if(!free(G,X,Y)||hot(G,X,Y))continue;const d=Math.hypot(X-u.x,Y-u.y);if(d>Math.hypot(t.x-u.x,t.y-u.y)+.1&&(!b||d>b[0]))b=[d,X,Y]}if(b){ev.push({e:'hop',id:t.id,x:b[1],y:b[2]});t.x=b[1];t.y=b[2]}}}
/* улучшения железа срабатывают на обычном ударе */
function onhit(u,a,t,ev){if(!ACT[a].base||t.hp<=0)return;if(u.sl_&&!t.slow){t.slow=1;ev.push({e:'slow',id:t.id})}if(u.wn&&t.wk<1){t.wk=1;ev.push({e:'weak',id:t.id,n:1})}}
function bang(G,u,t,d,ev,raw){raw=raw||u.ap;const r=ray(G,u,t),n=near(u,t);ev.push({e:'shot',id:u.id,x:r.x,y:r.y});if(!r.u)return;const c=r.low&&!raw;hurt(G,r.u,Math.max(1,d-(c?2:0)),ev);if(c)smash(G,r.low[0],r.low[1],ev,1);if(u.gp&&n<=2&&r.u.hp>0)shove(G,r.u,Math.sign(t.x-u.x),Math.sign(t.y-u.y),1,ev)}
function run1(G,u,a,A,x,y,ev,vic){const id=u.id,t=at(G,x,y),Dm=adm(u,a),dx=Math.sign(x-u.x),dy=Math.sign(y-u.y),adj=()=>foes(G,0).filter(f=>near(u,f)==1),push=(A.push||0)+(A.base&&u.pu||0);
 if(['grd','duck','wal','cov','dge','ovr'].includes(a)){if(a=='ovr')u.ovr=1,u.cds.ovr=A.cd;else if(a=='dge')u.dge=1;else u.grd=1;if(a=='wal')u.tnt=1;if(a=='cov')for(const q of ours(G))if(near(q,u)<=1)q.grd=1;ev.push({e:'guard',id,a});return}
 if(a=='rel'){u.mag=u.mm;if(u.k=='dim')u.acted=0;ev.push({e:'rel',id});return}
 if(a=='med'){const h=Math.min(6,u.max-u.hp);u.hp+=h;ev.push({e:'heal',id,d:h,hp:u.hp});return}
 if(A.cd)u.cds[a]=A.cd;if(AMMO.includes(a))u.mag--;
 if(a=='led'){t.acted=0;ev.push({e:'lead',id,to:t.id});return}
 if(a=='mrk'){t.mk=1;ev.push({e:'mark',id,to:t.id,x,y});return}
 if(a=='nav'){const H=ours(G),l=foes(G,0).filter(f=>H.some(q=>near(q,f)==1));ev.push({e:'shout',id,l:H.filter(q=>l.some(f=>near(q,f)==1)).map(q=>[q.id,l.find(f=>near(q,f)==1).x])});for(const f of l)hurt(G,f,Dm,ev);return}
 if(a=='whl'){ev.push({e:'spin',id,big:1});for(const f of foes(G,0).filter(f=>near(u,f)<=2))hurt(G,f,Dm,ev);return}
 if(a=='spin'){ev.push({e:'spin',id});for(const f of adj())hurt(G,f,Dm,ev);return}
 if(a=='stm'||a=='avl'){ev.push({e:'stomp',id,big:a=='avl'});for(const f of adj()){hurt(G,f,Dm,ev);if(f.hp>0)if(a=='stm'){f.slow=1;ev.push({e:'slow',id:f.id})}else shove(G,f,Math.sign(f.x-u.x),Math.sign(f.y-u.y),2,ev)}return}
 if(a=='jab'||a=='ser'){ev.push({e:'punch',id,x,y});const q=a=='jab'?[Dm+duo(G,u,t,ev),2]:[3+(u.p||0)+duo(G,u,t,ev),3,3];q.forEach((d,i)=>{if(t.hp>0){if(i)ev.push({e:'hit2',id,x,y,i});hurt(G,t,d,ev)}});onhit(u,a,t,ev);if(push&&t.hp>0)shove(G,t,dx,dy,push,ev);return}
 if(a=='chn'||a=='snd'||a=='hok'){const n=near(u,t);ev.push({e:a=='snd'?'sand':'whip',id,x,y});if(a=='snd')return daze(t,ev);hurt(G,t,Dm,ev);if(n<2)onhit(u,a,t,ev);if(n>1&&t.hp>0){for(let q=a=='hok'?Math.min(FAR,n-1):1;q>0&&t.hp>0&&near(u,t)>1;q--)shove(G,t,Math.sign(u.x-t.x),Math.sign(u.y-t.y),1,ev)}return}
 if(a=='chg'){const l=line(u,t),q=l[l.length-2],p=[[u.x,u.y],...l.slice(0,-1)];u.x=q[0];u.y=q[1];const DX=Math.sign(x-u.x),DY=Math.sign(y-u.y);ev.push({e:'charge',id,p},{e:'ram',id,x,y});hurt(G,t,Dm,ev);if(t.hp>0)shove(G,t,DX,DY,push,ev);return}
 if(a=='prc'){const l=thru(G,u,t);const e=l[l.length-1];ev.push({e:'shot',id,x:e.x,y:e.y,th:1});for(const q of l)if(q.u.side)hurt(G,q.u,Math.max(1,Dm-(q.low?2:0)),ev);return}
 if(a=='gun'||a=='leg'||a=='gun2'||a=='snp'||a=='hds'){const st=(!u.moved||u.sty)&&(a=='gun'||a=='snp');bang(G,u,t,Dm+(st?1:0),ev,a=='hds'||a=='snp'&&st);if(a=='leg'&&t.hp>0){t.slow=1;ev.push({e:'slow',id:t.id})}return}
 if(a=='dup'){for(let i=0;i<2;i++){const f=t.hp>0?t:foes(G,0).filter(f=>near(u,f)<=6+(u.rb||0)&&ray(G,u,f).u==f).sort((p,q)=>near(t,p)-near(t,q))[0];if(f)bang(G,u,f,Dm,ev)}return}
 if(a=='thr'){const v=thrV(G,u,x,y,vic);if(!v)return;ev.push({e:'grab',id,v:v.id});if(gnd(x,y)=='o'){ev.push({e:'toss',id:v.id,x,y});return sink(G,v,x,y,ev)}
  let b=null;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const X=x+p,Y=y+q;if((p||q)&&near(v,{x:X,y:Y})<=FAR&&(free(G,X,Y)||X==v.x&&Y==v.y)){const m=Math.hypot(X-u.x,Y-u.y);if(!b||m<b[0])b=[m,X,Y]}}if(b){v.x=b[1];v.y=b[2]}ev.push({e:'toss',id:v.id,x:v.x,y:v.y,hx:x,hy:y});v.aim=null;hurt(G,t,Dm,ev);hurt(G,v,Dm,ev);if(v.hp>0&&hot(G,v.x,v.y))hurt(G,v,3,ev);return}
 if(a=='car'){const k=cell(G,x,y);let ax=k=='A'?x:x-1;const s=u.x<ax?1:-1;ev.push({e:'kick',id,x:s>0?ax:ax+1,y});for(let g=0;g<GW;g++){const nx=s>0?ax+2:ax-1;if(cell(G,nx,y)=='b')smash(G,nx,y,ev);if(solid(cell(G,nx,y))||cell(G,nx,y)=='o')break;
   const h=at(G,nx,y);if(h){const c=[[nx,y-1],[nx,y+1]].find(c=>free(G,...c)&&!hot(G,...c));if(c&&h.hp>A.d){hurt(G,h,A.d,ev);if(h.hp>0){h.x=c[0];h.y=c[1];ev.push({e:'push',id:h.id,x:h.x,y:h.y})}}else hurt(G,h,99,ev)}
   delete G.ob[ax+','+y];delete G.ob[(ax+1)+','+y];ax+=s;G.ob[ax+','+y]='A';G.ob[(ax+1)+','+y]='B';delete G.fire[nx+','+y];G.it=G.it.filter(t=>!(t.y==y&&t.x==nx));ev.push({e:'car',x:ax,y,s})}return}
 if(a=='tip'){ev.push({e:'kick',id,x,y});G.ob[x+','+y]='l';ev.push({e:'spill',x,y,dx,dy});for(let i=1;i<3;i++){const X=x+dx*i,Y=y+dy*i;if(!inF(X,Y)||solid(cell(G,X,Y))||cell(G,X,Y)=='o')break;G.ob[X+','+Y]='r';const h=at(G,X,Y);if(h)hurt(G,h,A.d,ev)}return}
 if(a=='lit'){ev.push({e:'light',id,x,y});const q=[[x,y]];while(q.length){const [X,Y]=q.pop();if(!'lr'.includes(cell(G,X,Y))||hot(G,X,Y))continue;G.fire[X+','+Y]=3;const h=at(G,X,Y);if(h)hurt(G,h,A.d,ev);q.push([X+1,Y],[X-1,Y],[X,Y+1],[X,Y-1])}return}
 if(A.rng){ev.push({e:'throw',id,x,y,k:a});hurt(G,t,Dm,ev);if(A.stun)daze(t,ev);if(A.push&&t.hp>0)shove(G,t,dx,dy,A.push,ev);return}
 ev.push({e:a=='ram'?'ram':['kas','upp','kdn','liv','hug','dsh'].includes(a)?'punch':a=='swp'?'sweep':a=='kic'?'kicked':a=='crs'?'smash':'swing',id,x,y,w:a=='sbat'?'bat':a=='kas'?'gunb':undefined});hurt(G,t,Dm+duo(G,u,t,ev),ev);if(A.stun||a=='kas')daze(t,ev);onhit(u,a,t,ev);
 if((a=='swp'||a=='crs')&&t.hp>0){t.slow=1;ev.push({e:'slow',id:t.id})}if(a=='liv'&&t.hp>0){t.wk+=2;ev.push({e:'weak',id:t.id})}if(a=='dsh'){u.moved=0;ev.push({e:'again',id})}if(push&&t.hp>0)shove(G,t,dx,dy,push,ev)}
/* вдвоём: рядом с врагом стоит ещё кто-то из наших, удар сильнее на 1 */
const pair=(G,u,t)=>G.u.find(q=>!q.side&&q.hp>0&&q!=u&&near(q,t)==1),duo=(G,u,t,ev)=>{const q=pair(G,u,t);if(!q)return 0;tick(G,'duo');ev.push({e:'duo',id:t.id});return 1};
function daze(t,ev){if(t.hp>0){t.stun=1;t.aim=null;ev.push({e:'stun',id:t.id})}}
/* приказ главного: все на одного. Виден заранее, снимается, если главного вырубить или оглушить */
const ordOn=G=>G.ord!=null&&G.u[G.ord].hp>0&&G.u.some(q=>q.tr=='boss'&&q.hp>0&&!q.stun);
function order(G,ev){G.ord=null;const b=G.u.find(q=>q.tr=='boss'&&q.hp>0);if(!b||G.turn%2||mates(G,1).length<2||ours(G).length<2)return;const f=ours(G).sort((p,q)=>(p.hp+near(p,b)*1.5)-(q.hp+near(q,b)*1.5))[0];G.ord=f.id;ev.push({e:'order',id:b.id,to:f.id})}
/* опытные не встают у люка, под машину и на дорогу перед маршруткой */
function risky(G,u,n){if(u.lv<2)return 0;let s=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(inF(n.x+a,n.y+b)&&gnd(n.x+a,n.y+b)=='o')s=2.5;if(G.hz&&n.y==G.hz.y&&(G.turn+1)%G.hz.ev==0)s+=6;const c=Object.keys(G.ob).find(k=>G.ob[k]=='A');if(c&&+c.split(',')[1]==n.y&&ours(G).some(strong))s+=1.5;return s}
function aimAll(G,ev){for(const u of G.u)if(u.side&&u.hp>0&&(u.k=='gun'||u.k=='mol'))aim(G,u,ev)}
const GR=[7,4,7];
function aim(G,u,ev){const mv=u.slow?0:u.mv,ml=u.k=='mol',R=ml?5:u.tr=='opt'?10:GR[u.w-1];let best=null;for(const n of Object.values(reach(G,u,mv))){u.x=n.x;u.y=n.y;let s=-n.c*.1-(hot(G,n.x,n.y)?9:0),h=null,m=99;for(const f of foes(G,u.side)){const d=near(u,f);m=Math.min(m,d);if(d<=R){let v=0;if(ml)v=d>1?8+foes(G,u.side).filter(q=>q!=f&&near(q,f)==1).length*2-mates(G,u.side).filter(q=>near(q,f)<=(u.w>1?1:0)).length*2:0;else{const r=ray(G,u,f);if(r.u==f)v=(r.low&&u.tr!='opt'?3:9)+((f.ws?f.ws.some(k=>k.cat=='gun'):f.cat=='gun')?1:0)+(G.ord==f.id?4:0)}if(v>0&&(!h||v>h.v))h={v,f}}}s+=(h?h.v:0)-risky(G,u,n)*.6;const w=u.k=='gun'&&u.w==2?2:3;s+=m<w?-2.5*(w-m):-(m*.15);if(!best||s>best.s)best={s,n,h}}
 u.x=best.n.x;u.y=best.n.y;const p=track(best.n);if(p.length>1)ev.push({e:'move',id:u.id,p});u.aim=best.h?(ml?[best.h.f.x,best.h.f.y]:[best.h.f.x-u.x,best.h.f.y-u.y]):null;ev.push({e:'aim',id:u.id})}
/* куда ляжет огонь поджигателя */
function blaze(G,u){if(!u.aim)return[];const [x,y]=u.aim,r=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if((u.w==1?!a&&!b:u.w==2?!a||!b:1)&&inF(x+a,y+b)&&!solid(cell(G,x+a,y+b))&&cell(G,x+a,y+b)!='o')r.push([x+a,y+b]);return r}
function strike(G,u,ev){const F=foes(G,u.side);if(!F.length)return;const D0=power(G,u);const dog=u.k=='dog',run=u.k=='run'||dog,rg=u.k=='run'&&u.w==2?2:1,mv=u.slow?0:u.mv,all=reach(G,u,99),hit=(n,f)=>{const d=near(n,f);return d==1||d<=rg&&ray(G,n,f).u==f};let b=null;for(const n of Object.values(all))for(const f of F){const d=near(n,f);if(!d)continue;const ok=hit(n,f),s=(ok?0:50+d*5)+n.c+f.hp*.01+(hot(G,n.x,n.y)?30:0)+(run&&ok&&n.c<=mv?f.hp*.8-20:0)+(ok&&n.c<=mv?risky(G,u,n)-(f.hp<=D0&&u.lv>1?12:0)-(u.side==1&&ordOn(G)&&G.ord==f.id?26:0):0)-(f.tnt&&ok&&n.c<=mv?60:0);if(!b||s<b.s)b={s,n,f}}
 const p=track(b.n).slice(0,1+mv),q=p[p.length-1];u.x=q[0];u.y=q[1];if(p.length>1){ev.push({e:'move',id:u.id,p});for(const h of F)if(h.ovr&&h.mag>0&&near(h,u)<=6+(h.rb||0)&&ray(G,h,u).u==u){h.ovr=0;h.mag--;bang(G,h,u,adm(h,'ovr'),ev);if(u.hp<=0)return;break}}
 const f=F.filter(f=>hit(u,f)).sort((a,c)=>(a==b.f?-1:0)-(c==b.f?-1:0)||a.hp-c.hp)[0];if(!f)return lob(G,u,F,ev);const far=near(u,f)>1,two=G.lv>2&&!far&&mates(G,u.side).some(q=>q!=u&&near(q,f)==1),D=power(G,u)+(two?1:0)+(u.side==1&&ordOn(G)&&G.ord==f.id?1:0);if(two)ev.push({e:'duo',id:f.id,s:1});
 ev.push({e:far?'whip':dog?'bite':u.k=='bat'&&u.w==3?'smash':run&&u.w==1?'punch':'swing',id:u.id,x:f.x,y:f.y});
 if(f.dge&&!far){f.dge=0;ev.push({e:'miss',id:f.id})}else{hurt(G,f,D,ev);if(run&&u.w==3&&f.hp>0){ev.push({e:'hit2',id:u.id,x:f.x,y:f.y,i:1});hurt(G,f,D,ev)}if(f.hp>0&&dog){f.sl=1;ev.push({e:'lame',id:f.id})}if(f.hp>0&&u.k=='bat'){if(u.w==2){f.sl=1;ev.push({e:'lame',id:f.id})}if(u.w==3)shove(G,f,Math.sign(f.x-u.x),Math.sign(f.y-u.y),1,ev)}}
 const back=f.hp<=0||near(f,u)>1?0:f.k=='rnd'?1:f.grd&&f.k=='kuv'?2:0;if(back){ev.push({e:f.k=='rnd'?'punch':'swing',id:f.id,x:u.x,y:u.y});hurt(G,u,back,ev)}}
/* не добежал: у каждого с битой есть один кирпич */
function lob(G,u,F,ev){if(!u.br||G.lv<2)return;const f=F.filter(f=>near(u,f)<=4&&ray(G,u,f).u==f).sort((a,b)=>a.hp-b.hp)[0];if(!f)return;u.br=0;ev.push({e:'throw',id:u.id,x:f.x,y:f.y,k:'brk'});hurt(G,f,1+Math.min(3,u.lv),ev)}
function flee(G,u,ev){if(u.x==GW-1){u.hp=0;G.fled=1;ev.push({e:'flee',id:u.id});return}let b=null;for(const n of Object.values(reach(G,u,99))){const s=(GW-1-n.x)*20+n.c;if(!b||s<b.s)b={s,n}}const p=track(b.n).slice(0,1+(u.slow?0:u.mv)),q=p[p.length-1];if(p.length>1){u.x=q[0];u.y=q[1];ev.push({e:'cry',id:u.id},{e:'move',id:u.id,p})}}
/* ход врагов: огонь жжёт, стрелки палят по своей линии, бегут с битами, потом стрелки целятся заново */
function enemyPhase(G,ev,fast){const l0=G.lost;girlAt(G);for(const u of G.u)if(!u.side)u.sl=0;if(hazNow(G))hazard(G,ev);const E=G.u.filter(u=>u.side);
 for(const u of G.u)if(u.hp>0&&hot(G,u.x,u.y))hurt(G,u,2,ev);
 for(const u of E)if(u.hp>0&&u.k=='gun'&&u.aim){const T={x:u.x+u.aim[0],y:u.y+u.aim[1]},D=power(G,u);u.aim=null;if(u.stun)continue;if(u.w==3){const l=thru(G,u,T),L=line(u,T);let e=[u.x,u.y];for(const c of L){if(HIGH.includes(cell(G,...c)))break;e=c}ev.push({e:'shot',id:u.id,x:e[0],y:e[1],hit:!!l.length,w:'ak'});for(const q of l)hurt(G,q.u,D-(q.low?2:0),ev,1);continue}
  const r=ray(G,u,T);ev.push({e:'shot',id:u.id,x:r.x,y:r.y,hit:!!r.u,w:u.w==2?'obr':''});if(r.u)hurt(G,r.u,D-(r.low&&u.tr!='opt'?2:0),ev,1);if(r.u&&r.low)smash(G,r.low[0],r.low[1],ev,1);if(r.u&&u.w==2&&r.u.hp>0)shove(G,r.u,Math.sign(r.x-u.x),Math.sign(r.y-u.y),1,ev)}
 for(const u of E)if(u.hp>0&&u.k=='mol'&&u.aim){const c=blaze(G,u),D=power(G,u),[x,y]=u.aim;u.aim=null;ev.push({e:'molo',id:u.id,x,y,c});for(const [a,b] of c){G.fire[a+','+b]=Math.max(2,G.fire[a+','+b]||0);const h=at(G,a,b);if(h)hurt(G,h,D,ev)}}
 for(const u of E)if(u.hp>0&&['bat','run','dog'].includes(u.k)&&!u.stun)u.tr=='cow'&&mates(G,1).length==1?flee(G,u,ev):strike(G,u,ev);
 if(!fast)for(const u of E)if(u.tr=='med'&&u.hp>0&&!u.stun){const f=mates(G,u.side).filter(q=>q.hp<q.max&&near(q,u)<=2).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];if(f){const d=Math.min(2+u.lv,f.max-f.hp);f.hp+=d;ev.push({e:'patch',id:u.id,to:f.id},{e:'heal',id:f.id,d,hp:f.hp})}}
 if(fast)return;goalTurn(G,l0);G.turn++;order(G,ev);G.turn--;if(ours(G).length)aimAll(G,ev);for(const u of G.u)if(u.tr=='shd')u.cov=1;
 for(const k in G.fire)if(--G.fire[k]<1){delete G.fire[k];if(G.ob[k]=='r')delete G.ob[k]}
 for(const u of G.u){u.sec=u.moved=u.acted=u.grd=u.stun=u.slow=u.mk=u.ovr=u.dge=u.tnt=0;for(const a in u.cds)if(--u.cds[a]<1)delete u.cds[a]}G.turn++;
 // подмога: если на месте выхода стоит наш, не пройдёт и ждёт ещё ход
 if(mates(G,1).length&&ours(G).length)for(const w of G.wv.slice())if(w.t<=G.turn){const h=at(G,w.u[3],w.u[4]);if(h&&!h.side){ev.push({e:'held',id:h.id});continue}G.wv.splice(G.wv.indexOf(w),1);const u=spawn(G,w.u,ev);if(u&&(u.k=='gun'||u.k=='mol'))aim(G,u,ev)}
 cops(G,ev)}
/* милиция: третья сторона, приезжает на известный ход и бьёт всех подряд. Три наших выстрела приближают её на ход */
function cops(G,ev){const p=G.pol;if(!p||p.in||G.turn<p.t||!mates(G,1).length||!ours(G).length)return;p.in=1;ev.push({e:'police'});for(const q of p.u){const u=spawn(G,q,ev,2);if(u&&u.k=='gun')aim(G,u,ev)}}
function noise(G,ev){const p=G.pol;if(!p||p.in)return;if(++p.c>=3){p.c=0;if(p.t>Math.max(6,G.turn+1)){p.t--;ev.push({e:'noise'})}}}
const polIn=G=>G.pol&&!G.pol.in?G.pol.t-G.turn:-1;
const over=G=>!ours(G).length?'lose':!foes(G,0).length?'win':'';
