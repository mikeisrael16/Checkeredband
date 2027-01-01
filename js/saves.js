/* ===== СОХРАНЕНИЯ И ПОЛНЫЙ ЭКРАН =====
 Автосохранение живёт своей жизнью в KEY. Ячейки отдельно: их пишет и читает только игрок */
const SLN=6,slotK=i=>'raion-slot-'+i;
const slotGet=i=>{try{const s=JSON.parse(localStorage.getItem(slotK(i)));return s&&s.p&&s.p.crew&&s.p.crew.max?s:null}catch(e){return null}};
const slotPut=i=>{try{localStorage.setItem(slotK(i),JSON.stringify({t:Date.now(),p:P}));return true}catch(e){return false}};
const when_=t=>{const d=new Date(t),z=n=>String(n).padStart(2,'0');return`${z(d.getDate())}.${z(d.getMonth()+1)} ${z(d.getHours())}:${z(d.getMinutes())}`};
/* m: 'save' записать текущую игру, 'load' начать с ячейки. back куда вернуться */
function slotsUI(m,back){const d=$('dlg');let ask=0;const close=()=>{d.hidden=true;if(back)back()},
 dr=(ok,msg)=>{d.innerHTML=`<div class="box atk svb"><h2>${m=='save'?'Сохранить игру':'Сохранения'}</h2><div class="svs">${Array.from({length:SLN},(_,q)=>{const i=q+1,s=slotGet(i),p=s&&s.p,a=ask==i;return`<button data-i="${i}" class="${s?'':'em'}${a?' as':''}${ok==i?' ok':''}" ${m=='load'&&!s?'disabled':''}><i>${i}</i>${a?`<b>${m=='save'?'Записать поверх?':'Загрузить?'}</b><small>${m=='save'?'Старая запись пропадёт':'Текущая игра заменится'}</small>`:s?`<b>Глава ${p.ch||1}, день ${p.day}</b><small>${rub(p.money)}, точек ${Object.values(p.own||{}).filter(Boolean).length}, ${DIFS[p.dif||'brig'][0].toLowerCase()}</small><small>${ok==i?'Сохранено':when_(s.t)}</small>`:`<b>Пусто</b><small>${m=='save'?'тапни, чтобы сохранить':'сюда ещё не сохраняли'}</small>`}</button>`}).join('')}</div>${msg?`<p class="bad">${msg}</p>`:''}<div class="row">${m=='load'?'<button id="tchs">Проверка глав</button>':''}<button class="go" id="svx">Назад</button></div></div>`;
  d.hidden=false;$('svx').onclick=()=>{beep('back');close()};if($('tchs'))$('tchs').onclick=()=>{beep('tap');testUI()};
  d.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{audio();const i=+b.dataset.i,s=slotGet(i);if(ask!=i&&(m=='save'?s:load_())){ask=i;beep('tap');return dr()}ask=0;if(m=='save'){if(slotPut(i)){beep('level');dr(i)}else{beep('no');dr(0,'Браузер не дал сохранить: выключена память сайта или открыто приватное окно.')}}else{const p=mend_(JSON.parse(JSON.stringify(s.p)));d.hidden=true;play0(p)}})};dr()}
/* --- полный экран. Сам включается с первого касания и возвращается, если браузер его свернул.
 Вышел кнопкой нарочно: не навязываемся, пока не нажмёт снова */
let FSW=matchMedia('(pointer:coarse)').matches,FSB=0;
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement,fsCan=()=>{const e=document.documentElement;return!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)&&!!(e.requestFullscreen||e.webkitRequestFullscreen)},fsApp=()=>navigator.standalone||matchMedia('(display-mode:fullscreen),(display-mode:standalone)').matches;
function fsSync(){const v=!fsEl()&&!fsApp();document.querySelectorAll('.fsb').forEach(b=>b.hidden=!v)}
function fsBtn(){audio();beep('tap');if(fsEl()){FSW=false;(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}if(fsCan()){FSW=true;return full()}
 const d=$('dlg'),h=d.hidden;if(!h)return;d.innerHTML='<div class="box sm"><h2>Полный экран</h2><p>Здесь браузер его не разрешает. Открой игру по адресу mikeisrael16.github.io/Checkeredband, а на айфоне ещё добавь её на экран «Домой»: тогда она всегда будет на весь экран.</p><div class="row"><button class="go" id="ok">Понятно</button></div></div>';d.hidden=false;$('ok').onclick=()=>{beep('tap');d.hidden=true}}
document.querySelectorAll('.fsb').forEach(b=>b.onclick=e=>{e.stopPropagation();fsBtn()});
addEventListener('pointerup',e=>{if(FSW&&!FSB&&!fsEl()&&!fsApp()&&fsCan()&&!(e.target.closest&&e.target.closest('.fsb,[data-p=f]'))){FSB=1;setTimeout(()=>FSB=0,600);full()}},{capture:true});
for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{fsSync();layout()});
fsSync();
