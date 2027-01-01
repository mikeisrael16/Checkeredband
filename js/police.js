/* ===== МИЛИЦИЯ И СЛОЖНОСТЬ =====
 Милиция приезжает на людные места на известный ход. Она против всех: и наших, и чужих.
 Каждые три наших выстрела торопят её на ход. Уложат наших при ней: сутки в отделении и без стволов */
const POLT={stop:10,mark:13,kaz:10,azs:11,klub:9,rest:12,vok:9,mot:10,tam:12};
/* кто приедет: растёт от главы к главе. В первой двое простых с дубинками, в четвёртой уже ОМОН */
const PATROL={1:[['ppsh','bat','Сержант',5,5,1,''],['ppsh','bat','Рядовой',6,0,1,'']],
 2:[['ppsh','bat','Сержант',5,5,2,''],['ltn','gun','Лейтенант',6,0,1,'',1],['ppsh','bat','Рядовой',4,0,1,'']],
 3:[['ppsh','bat','Сержант',5,5,2,''],['ltn','gun','Лейтенант',6,0,2,'',1],['omn','bat','ОМОН',7,5,3,'shd']],
 4:[['omn','bat','ОМОН',5,5,3,'shd'],['ltn','gun','Лейтенант',6,0,3,'',1],['ppsh','bat','Сержант',4,0,3,''],['omn','gun','Автоматчик',8,5,3,'arm',3]]};
const squadPol=()=>PATROL[Math.max(1,Math.min(4,P.ch||1))].map(q=>[...q]);
const easy=()=>P&&P.dif=='pac',polT=id=>POLT[id]?POLT[id]+(easy()?2:0):0;
/* добавить к бою сложность и милицию */
function rig(M){if(typeof loveRig=='function')loveRig(M);if(P.help)M.gl=pickGoals(M,SQ0(),P.day+M.id.charCodeAt(0)*3+M.id.charCodeAt(1));if(easy())M.ez=1;const t=polT(M.id);if(t&&P.ch<5)M.pol={t,c:0,in:0,u:squadPol()};return M}
const polSay=id=>polT(id)&&P.ch<5?` <u class="pl">Милиция: ход ${polT(id)}</u>`:'';
/* мигалки по верхнему краю, пока едут и когда уже здесь */
function polLights(){const n=polIn(G),on=G.pol&&G.pol.in&&G.u.some(u=>u.side==2&&u.hp>0);if(!on&&!(n>=0&&n<2))return;const k=on?1:.5,a=Math.sin(T*9)>0,w=AW/sc;for(const [q,x] of [['255,60,50',-ox+w*(a?.2:.34)],['70,120,255',-ox+w*(a?.66:.8)]]){const g=X.createRadialGradient(x,-oy,10,x,-oy,w*.34);g.addColorStop(0,`rgba(${q},${(a?.3:.16)*k})`);g.addColorStop(1,`rgba(${q},0)`);X.fillStyle=g;X.fillRect(-ox,-oy,w,AH/sc)}
 if(n==1||n==0)for(const q of G.pol.u){const x=q[3],y=q[4];if(!inF(x,y))continue;cellFill(x,y,a?'#3a6fc4':'#d8342b',.14,2.5)}}
/* --- всех повязали. Забирают только огнестрел, железо и цепи остаются. Взятка считается от первого оружия каждого --- */
const loot3=()=>HS().filter(u=>u.cid&&P.crew[u.cid]).flatMap(u=>['w','w2'].filter(s=>['gun','rif'].includes(wcls(P.crew[u.cid],s))).map(s=>[u.cid,s])),bribe=()=>Math.max(500,Math.round(HS().map(u=>u.cid&&P.crew[u.cid]&&P.crew[u.cid].eq.w).filter(Boolean).reduce((n,q)=>n+(GI(q).pr||2500)+gmods(q).reduce((z,m)=>z+m.pr,0),0)*.06)*10);
const nicked=()=>over(G)=='lose'&&G.u.some(u=>u.side==2&&u.hp>0);
function arrest(){const d=$('dlg'),l=loot3(),b=bribe(),can_=P.money>=b;beep('lose');
 d.innerHTML=`<div class="box atk cop"><h2>Вас повязали</h2><div class="dfr"><canvas class="hd" data-h="ltn" width="92" height="84"></canvas><p>«Ну что, бойцы. Стволы на стол. Посидите сутки, подумаете. Или решим по-человечески.»</p></div>${l.length?`<div class="wl"><small>Заберут:</small>${l.slice(0,6).map(([i,s])=>{const q=P.crew[i].eq[s];return`<span class="wq_"><canvas class="wp" data-w="${wk(q)}" width="104" height="64"></canvas><small>${GI(q).n}</small></span>`}).join('')}${l.length>6?`<small>и ещё ${l.length-6}</small>`:''}</div>`:'<p>Стволов у вас не нашли, но сутки всё равно ваши.</p>'}<div class="row"><button id="t0">Отсидеть сутки</button><button class="go" id="t1" ${can_&&l.length?'':'disabled'}>${can_?`Откупиться: ${rub(b)}`:`Взятка ${rub(b)}, денег нет`}</button></div></div>`;d.hidden=false;paint(d);
 $('t1').onclick=()=>{if(P.money<b)return;P.money-=b;beep('cash');d.hidden=true;(P.nw=P.nw||[]);battleEnd(false,0,'Лейтенант пересчитал деньги и забыл ваши лица. Стволы при вас.')};
 $('t0').onclick=()=>{beep('jail');d.hidden=true;for(const [i,s] of l)P.crew[i].eq[s]=null;P.jail=(P.jail||0)+1;newDay();if(!P.story)P.story='mil';battleEnd(false,0,'Сутки в отделении. Стволы, которые брали на дело, остались там.')}}
/* действия кнопок, сюда же дописывает home.js */
const DO_={};
/* --- выбор сложности --- */
const DIFS={pac:['Пацан','Чужие слабее, милиция едет дольше. Чтобы посмотреть историю.'],brig:['Бригадир','Чужие бьют в полную силу. Ошибки стоят дорого.']};
function difUI(f){const d=$('dlg');d.innerHTML=`<div class="box atk"><h2>Как играем?</h2><div class="dfs">${Object.entries(DIFS).map(([k,[n,t]])=>`<button data-k="${k}"><canvas class="hd" data-h="${k=='pac'?'shn':'kuv'}" width="92" height="84"></canvas><b>${n}</b><small>${t}</small></button>`).join('')}</div><p>Поменять можно в любой момент: «Меню» на карте.</p></div>`;d.hidden=false;paint(d);d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{audio();beep('tap');d.hidden=true;f(b.dataset.k)})}
