/* ===== ДАННЫЕ ИГРЫ: пацаны, снаряжение, места ===== */
/* S сила, R меткость от природы; w с чем пришёл */
const CREW={
 max:{n:'Макс',w:null,hp:12,mv:4,S:0,R:-1,cost:0,role:'Вожак',bio:'Двадцать лет, только из армии. Терять почти нечего, кроме своих.'},
 kuv:{n:'Кувалда',w:'bit',hp:14,mv:3,S:0,R:-2,cost:0,role:'Силач',bio:'Держит качалку. Друг детства.'},
 dim:{n:'Димон',w:'mak',hp:10,mv:4,S:-1,R:0,cost:0,role:'Стрелок',bio:'С Максом с первого класса. Стреляет не думая.'},
 shn:{n:'Шнурок',w:'vel',hp:10,mv:6,S:0,R:-1,cost:300,role:'Шустрый',bio:'Самый быстрый на районе. Дома не ждут.'},
 rnd:{n:'Раунд',w:null,hp:12,mv:4,S:0,R:-2,cost:450,role:'Боксёр',bio:'КМС по боксу. Секцию закрыли, работы нет.'},
 bur:{n:'Бурый',w:'bit',hp:19,mv:2,S:0,R:-2,cost:600,role:'Гора',bio:'Грузчик с овощебазы. Ест за троих.'},
 top:{n:'Тополь',w:'mlk',hp:9,mv:3,S:-2,R:0,cost:700,role:'Снайпер',bio:'Биатлонист. Говорит мало.'}};
/* опыт до уровня; каждый уровень: +1 здоровье и очко навыка */
const LV=[0,6,14,24,36,50,66,84,104,126,150,176],lvOf=x=>{let l=1;while(l<LV.length&&x>=LV[l])l++;return l};
const SKL={p:{n:'Сила',max:6,c:1,t:'удар +1'},r:{n:'Меткость',max:6,c:1,t:'выстрел +1'},h:{n:'Здоровье',max:6,c:1,t:'здоровье +2'},l:{n:'Ноги',max:2,c:2,t:'шаг +1'}},spare=m=>lvOf(m.xp)-1+(m.xb||0)-m.p-m.r-m.h-m.l*2;
/* s слот: w оружие, a броня, b обувь, c талисман; v рисунок */
const GEAR={
 bit:{s:'w',c:'hev',n:'Бита',d:0,pr:100,v:['bat',0]},mak:{s:'w',c:'gun',n:'Макаров',d:0,pr:200,v:['gun',0]},mlk:{s:'w',c:'rif',n:'Мелкашка',d:0,pr:400,v:['rifle',1]},vel:{s:'w',c:'chn',n:'Велоцепь',d:0,pr:100,v:['chain',0]},
 mont:{s:'w',c:'hev',n:'Монтировка',d:1,pr:350,v:['crow',0]},lom:{s:'w',c:'hev',n:'Лом',d:2,pr:900,v:['bat',2]},mlt:{s:'w',c:'hev',n:'Тяжёлый молот',d:3,pu:1,pr:1800,v:['sledge',0]},
 tt:{s:'w',c:'gun',n:'ТТ',d:1,mm:2,pr:500,v:['gun',1]},obr:{s:'w',c:'gun',n:'Обрез',d:3,rb:-2,mm:-2,gp:1,pr:1000,v:['gun',2]},aks:{s:'w',c:'gun',n:'Автомат',d:2,mm:3,pr:2000,v:['ak',0]},vnt:{s:'w',c:'rif',n:'Винтовка',d:3,rb:1,pr:2300,v:['rifle',0]},
 svn:{s:'w',c:'fst',n:'Свинчатка',d:1,pr:300,v:['kas',1]},kst:{s:'w',c:'fst',n:'Кастет',d:2,pr:800,v:['kas',2]},shp:{s:'w',c:'fst',n:'Шипастый кастет',d:3,pr:1600,v:['kas',3]},
 cep:{s:'w',c:'chn',n:'Толстая цепь',d:1,pr:350,v:['chain',1]},zam:{s:'w',c:'chn',n:'Цепь с замком',d:2,pr:900,v:['chain',2]},yak:{s:'w',c:'chn',n:'Якорная цепь',d:3,pr:1700,v:['chain',3]},
 koz:{s:'a',n:'Кожанка',hp:2,pr:300,v:['arm',1]},dub:{s:'a',n:'Дублёнка',hp:4,pr:800,v:['arm',2]},bro:{s:'a',n:'Бронежилет',hp:3,bv:2,pr:1600,v:['arm',3]},
 krs:{s:'b',n:'Кроссовки',mv:1,pr:500,v:['shoe',0]},ber:{s:'b',n:'Берцы',hp:2,np:1,pr:450,v:['shoe',1]},
 zol:{s:'c',n:'Золотая цепь',kk:1,pr:400,v:['gold',0]},per:{s:'c',n:'Перчатки',d:1,pr:900,v:['glov',0]},apt:{s:'c',n:'Аптечка',med:1,pr:350,v:['med',0]},kre:{s:'c',n:'Крестик матери',sv:1,pr:1000,v:['cross',0]}};
const SLOT={w:'Оружие 1',w2:'Оружие 2',h:'Голова',a:'Броня',b:'Обувь',c:'Талисман'};
/* улучшения: каждое ставится на саму вещь и остаётся на ней, у кого бы она ни была */
const GM=[{n:'Прицел',t:'дальность +1',rb:1,pr:350},{n:'Большой магазин',t:'пуль +2',mm:2,pr:300},{n:'Длинный ствол',t:'урон +1',d:1,pr:500},{n:'Приклад',t:'ходил, а точность та же: урон +1 всегда',sty:1,pr:400},{n:'Бронебойные',t:'низкое укрытие не спасает',ap:1,pr:450}];
const MODS={gun:GM,rif:GM,hev:[{n:'Обмотка',t:'урон +1',d:1,pr:300},{n:'Свинец внутри',t:'отбрасывает ещё на клетку',pu:1,pr:450},{n:'Гвозди',t:'после удара враг хромает ход',sl_:1,pr:500}],fst:[{n:'Обмотка',t:'урон +1',d:1,pr:300},{n:'Утяжелитель',t:'отбрасывает ещё на клетку',pu:1,pr:450},{n:'Насечка',t:'враг бьёт слабее на 1',wn:1,pr:400}],chn:[{n:'Гайки',t:'урон +1',d:1,pr:300},{n:'Длинные звенья',t:'дальность +1',rb:1,pr:450},{n:'Крючья',t:'после удара враг хромает ход',sl_:1,pr:500}]};
const WCL={hev:'на силу',gun:'на меткость',rif:'на меткость, бьёт далеко',fst:'на силу',chn:'на силу, достаёт через клетку'};
/* вещь в запасе это строка: ключ и номера улучшений через плюс, например aks+0+2 */
const gk=q=>q.split('+')[0],gm=q=>q.split('+').slice(1).map(Number),GI=q=>GEAR[gk(q)],gmods=q=>gm(q).map(i=>MODS[GI(q).c][i]),withMod=(q,i)=>[gk(q),...[...new Set([...gm(q),+i])].sort()].join('+');
const gdesc=g=>[g.by||'',g.d?`урон +${g.d}`:'',g.hp?`здоровье +${g.hp}`:'',g.mv?`шаг +${g.mv}`:'',g.rb?`дальность ${g.rb>0?'+':'−'}${Math.abs(g.rb)}`:'',g.mm?`пуль ${g.mm>0?'+':'−'}${Math.abs(g.mm)}`:'',g.pu?'отбрасывает дальше':'',g.gp?'вблизи отбрасывает':'',g.bv?`пули слабее на ${g.bv}`:'',g.np?'не сбить с ног':'',g.kk?(g.by?'кураж +1':'бой с куражом +1'):'',g.med?'в каждом бою бинт на +6':'',g.sv>1?'2 раза спасёт от нокаута':g.sv?'раз за бой спасает от нокаута':'',g.ush?'первый удар мимо, остальные −1':'',g.up?'сильнее с каждой главой':''].filter(Boolean).join(', ');
const learn0=(id,xp)=>TEC[id].filter(t=>t[1]<=lvOf(xp)).map(t=>t[0]);
const newMan=(id,xp=0)=>({xp,p:0,r:0,h:0,l:0,hurt:0,tec:learn0(id,xp),sp:null,lrn:null,eq:{w:CREW[id].w,w2:null,h:null,a:null,b:null,c:null}});
/* сохранения прошлых версий: оружие было у каждого своё. Пятая: вторая ячейка под оружие и одна способность на бой */
function mend(p){if(p.v>=5)return p;if(p.v<3||!p.v)for(const id in p.crew){const m=p.crew[id],o=m.wm||{},c=CREW[id],sh=id=='dim'||id=='top';m.r=m.r||0;if(sh){m.r=m.p;m.p=0}m.eq.w=m.eq.w?[m.eq.w,...(o[m.eq.w]||[])].join('+'):c.w?[c.w,...(o['-']||[])].join('+'):null;delete m.wm;m.tec=learn0(id,m.xp);m.lrn=null}
 for(const id in p.crew){const m=p.crew[id],d=(p.def||[]).find(q=>q.id==id),t=TEC[id]||d&&TEC[DTPL[d.t][0]]||[];m.eq={w:null,w2:null,...m.eq};m.tec=(m.tec||[]).filter(a=>!['duck','grd','dge','wal'].includes(a));for(const q of t)if(q[1]<2&&!m.tec.includes(q[0]))m.tec.push(q[0]);if(m.lrn&&['duck','grd','dge','wal'].includes(m.lrn.a))m.lrn=null}
 p.v=5;p.ch=p.ch||1;p.d=p.d||1;p.rep=p.rep||ownN_(p)*12;p.cars=p.cars||['six'];p.car=p.car||'six';p.def=p.def||[];return p}
const ownN_=p=>Object.values(p.own||{}).filter(Boolean).length;
const wName=(m,s='w')=>m.eq[s]?GI(m.eq[s]).n:'Голые руки',wVis=(m,s='w')=>m.eq[s]?[...GI(m.eq[s]).v,gm(m.eq[s]).join('')]:['none',0,''],wcls=(m,s='w')=>m.eq[s]?GI(m.eq[s]).c:'fst';
/* на кнопке места мало: длинные названия коротко */
const SHN={mlt:'Молот',shp:'Кастет',cep:'Цепь',zam:'Цепь',yak:'Цепь',gvz:'Бита',stl:'Кастет',klc:'Ключ',pmp:'Ружьё',krk:'Крючья',lop:'Лопатка',aku:'Автомат',svd:'Винтовка',tit:'Кастет',tro:'Трос',rls:'Рельс',krp:'Калибр',uBug:'Автомат',uSed:'Наган',uAdm:'Якорь',uDim:'Макаров',mbt:'Бита'};
/* оружие и всё, что от него зависит */
function kit(id,h,q){const wc=q?GI(q).c:'fst',s=wc=='gun'||wc=='rif',k={cat:wc=='rif'?'gun':wc,rif:wc=='rif'?1:0,mm:s?4:0,mag:0,p:h.p,r:h.r,rb:(CREW[id].k||id)=='top'&&s?1:0,pu:0,gp:0,sty:0,ap:0,sl_:0,wn:0,wv:q?[...GI(q).v,gm(q).join('')]:['none',0,''],nm:q?SHN[gk(q)]||GI(q).n:''};
 if(q)for(const g of [GI(q),...gmods(q)]){if(g.d)k[s?'r':'p']+=g.d;for(const f of ['rb','pu'])k[f]+=g[f]||0;if(s)k.mm+=g.mm||0;for(const f of ['gp','sty','ap','sl_','wn'])if(g[f])k[f]=g[f]}
 if(h.tec.includes('gla')&&(s||wc=='chn'))k.rb++;return k}
/* способность на бой: выбранная в качалке, а пока не выбрал, последняя выученная, для которой есть оружие */
function spOf(id,m,h){const l=TEC[id].map(t=>t[0]).filter(a=>m.tec.includes(a)),ok=l.filter(a=>needOk(h,a));return l.includes(m.sp)?m.sp:ok[ok.length-1]||l[0]||null}
/* из карточки пацана в бойца */
function mkHero(id,m){const c=CREW[id],lv=lvOf(m.xp),h={cid:id,lk:lkOf(id,m),k:c.k||id,tl:TEC[id],pw:PW[id],name:c.n,lv,hp:c.hp+lv-1+m.h*2,mv:c.mv+m.l,kk:0,p:c.S+m.p,r:c.R+m.r,tec:[...m.tec],it:null,bd:0};
 for(const [sl,q] of Object.entries(m.eq))if(q&&sl!='w'&&sl!='w2'){const g=GI(q);if(g.d){h.p+=g.d;h.r+=g.d}for(const k of ['hp','mv','kk'])h[k]+=g[k]||0;for(const k of ['bv','np','ush','dr'])if(g[k])h[k]=g[k];if(g.sv){h.sv=(h.sv||0)+g.sv;h.svk=g.svk||''}if(g.med)h.bd+=2}
 if(h.tec.includes('zhi'))h.hp+=4;if(h.tec.includes('zav'))h.kk++;
 const a=m.eq.w,b=m.eq.w2;h.ws=a||b?[kit(id,h,a||b),kit(id,h,a?b:null)]:[kit(id,h,null)];h.wi=0;for(const f of KF)h[f]=h.ws[0][f];h.sp=spOf(id,m,h);return h}
/* главный урон бойца с этой вещью в руках: для сравнения */
const dmgWith=(id,m,q)=>{const h=mkHero(id,{...m,eq:{...m.eq,w:q,w2:null}});return adm(h,wbase(h)[0])+(wbase(h)[0]=='jab'?2:0)};
/* места. en: [вид, тип, имя, x, y, уровень, характер] */
const MIS={
 dvor:{id:'dvor',lv:1,n:'Двор на Мира',rew:400,inc:100,bg:'yard',txt:'Двор, где вы выросли. Теперь на вашей лавке сидят чужие, и мать Макса ходит домой в обход.',
  bp:{k:'call',t:'Фикса свистнул своих!',u:[['kep','run','Сопля',9,0,1]]},tk:{k:'hole',n:1,t:'Сбрось чужого в люк'},
  map:['..........','...s...b..','..b.ii....','....iio...','..AB......','.....t....'],hp:[[1,2],[0,4],[0,1]],it:[[2,0,'brick'],[1,5,'bottle'],[5,1,'brick']],
  en:[['kep','run','Мелкий',3,3,1,'cow'],['lys','bat','Лысый',7,1,1],['kos','bat','Косой',7,4,1,'shd'],['fik','gun','Фикса',9,3,1,'boss']]},
 stop:{id:'stop',lv:3,n:'Ларёк на остановке',rew:600,inc:150,bg:'stop',txt:'Хозяин ларька платит не тем. Объясните, что теперь платить надо вам.',
  hz:{k:'bus',y:5,ev:3},bp:{k:'burn',t:'Горелый поджёг всё вокруг!'},tk:{k:'haz',n:1,t:'Подставь чужого под маршрутку'},
  map:['....s.....','..t....b..','.....i....','...bii.o..','...AB..t..','..........'],hp:[[1,2],[0,3],[0,1]],it:[[2,3,'bottle'],[4,1,'bottle'],[1,0,'brick']],
  en:[['zub','bat','Зубило',6,2,2,'rage'],['kep','run','Сиплый',6,4,2,'jmp'],['kos','bat','Валет',7,5,1,'cnt'],['ryz','mol','Спичка',8,2,1,'cow'],['gor','gun','Горелый',9,1,2,'boss']]},
 wash:{id:'wash',lv:4,n:'Автомойка',rew:800,inc:200,bg:'wash',txt:'Вода замёрзла, весь двор мойки как каток. Хорошее место, чтобы толкаться.',
  hz:{k:'jet',y:3,ev:2},bp:{k:'roar',t:'Карбюратор озверел!'},tk:{k:'yard',n:1,t:'Задень чужого машиной, баком или огнём'},
  map:['...b..ii..','.....iii..','..s..ii.t.','....ii....','..AB......','.b...i.o..'],hp:[[1,2],[0,4],[0,1]],it:[[4,0,'brick'],[3,3,'brick'],[0,5,'bottle']],
  en:[['kos','bat','Шланг',5,1,2,'shd'],['lys','bat','Домкрат',6,3,2,'rage'],['kep','run','Гайка',7,4,2,'jmp'],['sht','gun','Насос',9,0,1],['ryz','mol','Клапан',9,3,1],['bor','bat','Карбюратор',8,1,3,'boss']]},
 mark:{id:'mark',lv:5,n:'Вещевой рынок',rew:1500,inc:400,bg:'mark',hpx:1,txt:'Главная точка района. Рынок держит Бугор со своими.',
  wv:[{t:4,u:['zub','bat','Грузчик',9,0,2,'shd']},{t:6,u:['kep','run','Мелочь',9,5,2]}],bp:{k:'call',t:'Бугор зовёт охрану!',u:[['zub','bat','Охрана',9,2,2]]},tk:{k:'duo',n:4,t:'Бейте вдвоём с двух сторон'},
  map:['...s...t..','.....b...b','..t...ii..','....o.ii..','.b.....b..','...AB.....'],hp:[[1,2],[0,4],[0,1]],it:[[2,1,'brick'],[2,4,'bottle'],[5,4,'brick'],[5,0,'med']],
  en:[['lys','bat','Кабан',5,2,3,'rage'],['kos','bat','Батон',6,4,2,'cnt'],['kep','run','Чек',7,1,3,'jmp'],['ryz','mol','Факел',6,5,2],['sht','gun','Ценник',9,2,2],['gor','gun','Кассир',9,4,1,'cow'],['bor','gun','Бугор',8,3,3,'boss']]}};
const CAP=['dvor','stop','wash','mark'];
/* стрелка на пустыре: повторяется, растёт вместе с бригадой */
function pustMis(day,al){const N=['Рыжий','Кривой','Банан','Пельмень','Гвоздь','Чирик','Тазик','Жмых'],K=[['kos','bat'],['kep','run'],['zub','bat'],['ryz','mol']],n=Math.min(6,2+al),en=[];for(let i=0;i<n;i++){const g=i==n-1,k=g?['sht','gun']:K[(day+i)%4],lv=Math.max(1,Math.min(5,1+(al+(i+day)%3>>2)));en.push([k[0],k[1],N[(day*3+i)%8],7+(i%2),i,lv,i==0&&day%2?'rage':i==1&&al>2?'cow':al>1&&k[1]=='bat'?((day+i)%2?'shd':'cnt'):al>1&&k[1]=='run'?'jmp':''])}
 const D3=day%3;return{id:'pust',wv:al>1&&D3==1?[{t:3,u:['zub','bat','Опоздавший',9,5,Math.min(5,1+(al>>2))]}]:[],hz:D3==2&&al>1?{k:'jet',y:5,ev:3,n:'Метель'}:null,tk:[{k:'fast',n:6,t:'Управьтесь до 7 хода'},{k:'duo',n:3,t:'Бейте вдвоём с двух сторон'},{k:'yard',n:1,t:'Задень чужого баком или огнём'}][D3],lv:Math.max(1,Math.min(5,al)),n:'Стрелка на пустыре',rew:150+al*60,inc:0,bg:'pust',txt:'Залётные зовут поговорить. Чем сильнее бригада, тем серьёзнее приедут.',map:['..........','..t...t...','....ii....','.s.....b..','....t.....','..........'],hp:[[1,2],[0,4],[0,1]],it:[[3,0,'brick'],[3,4,'bottle']],en}}
const SQMAX=5;
