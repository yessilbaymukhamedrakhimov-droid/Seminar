const $ = id => document.getElementById(id);
const kk = g.game.lang === 'kk';
const tr = (ru, kz) => kk ? kz : ru;
const parts = g.game.components;
const keys = Object.keys(parts);
const copy = key => parts[key][g.game.lang];
const text = (id, value) => { $(id).textContent = value; };
const svgNS = 'http://www.w3.org/2000/svg';
const bench = $('bench'), ghost = $('ghost'), cursor = $('cursor');
const embedded = window.parent !== window;
document.documentElement.classList.toggle('embedded', embedded);
text('title', g.game.title);
text('parts-name', tr('Комплектующие', 'Бөлшектер'));
text('case-name', tr('Системный блок', 'Жүйелік блок'));
text('veil', tr('Игра на паузе', 'Ойын кідіртілді'));
text('replay', tr('Сыграть ещё', 'Қайта ойнау'));
$('camera').title = tr('Покажите руку в камеру. Для загрузки модели нужен интернет. Кадры обрабатываются в браузере.', 'Камераға қолыңызды көрсетіңіз. Модельді жүктеу үшін интернет керек. Бейне браузерде өңделеді.');

function icon(name, cls = 'art') {
  const svg = document.createElementNS(svgNS,'svg');
  svg.setAttribute('class',cls);
  svg.setAttribute('viewBox',cls === 'art' ? '0 0 144 96' : '0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  const use = document.createElementNS(svgNS,'use');
  use.setAttribute('href','#' + name);
  svg.append(use);
  return svg;
}
function soundIcon() {
  $('sound-toggle').replaceChildren(icon('speaker','audio-icon on'),icon('muted','audio-icon off'));
}
soundIcon();
$('sound-toggle').addEventListener('click',soundIcon);
window.addEventListener('storage',soundIcon);

let round = 0, selected = null, installed = new Set(), misses = new Map();
let pointer = null, suppressClick = null, hand = null, cameraState = 'stopped';
const cards = new Map(), targets = new Map();
const complete = () => installed.size === keys.length;
const blocked = () => g.paused || complete();
const instruction = () => round % 2 === 0 ?
  tr('Перетащите деталь к её функции или нажмите сначала на деталь, затем на её место.', 'Бөлшекті оның қызметіне апарыңыз немесе алдымен бөлшекті, содан кейін орнын басыңыз.') :
  tr('Для каждой задачи найдите подходящую деталь. Перетащите её или выберите пару двумя нажатиями.', 'Әр тапсырмаға сәйкес бөлшекті табыңыз. Оны сүйреп апарыңыз немесе жұбын екі рет басып таңдаңыз.');
const task = key => copy(key)[1 + round % 2];

function explain(kind, title, note) {
  $('report').dataset.kind = kind;
  text('symbol', ({tip:'i',pick:'→',retry:'!',good:'✓',done:'✓'})[kind]);
  text('headline',title);
  text('detail',note);
}
function brief() {
  explain('tip', round % 2 === 0 ? tr('Подготовьте компьютер для 3D-лаборатории', '3D зертханасына компьютер дайындаңыз') :
    tr('Соберите компьютер для студента', 'Студентке компьютер құрастырыңыз'),
    tr('Когда все четыре детали окажутся на месте, компьютер запустится.', 'Төрт бөлшек те орнына түскенде компьютер іске қосылады.'));
}
function updateProgress() {
  const value = installed.size;
  text('score',value + ' / ' + keys.length);
  $('score').setAttribute('aria-label',tr('Установлено деталей ','Орнатылған бөлшек саны ') + value);
  [...$('meter').children].forEach((el,i) => el.classList.toggle('lit',i < value));
  $('case').classList.toggle('complete',complete());
}
function pointAt(x,y, selector) {
  const el = document.elementFromPoint(x,y)?.closest(selector);
  return el && bench.contains(el) && !el.disabled ? el : null;
}
function hover(key) {
  targets.forEach((el,k) => el.classList.toggle('over', k === key));
}
function clearGhost() {
  hover(null);
  ghost.hidden = true;
  cursor.classList.remove('grab');
  document.documentElement.classList.remove('dragging');
}
function showGhost(x,y) {
  if (!selected) return;
  if (ghost.hidden) ghost.replaceChildren(icon(selected));
  ghost.hidden = false;
  ghost.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-76%)';
}
function select(key) {
  selected = key;
  bench.classList.toggle('carry',!!key);
  cards.forEach((el,k) => {
    el.classList.toggle('selected',k === key);
    el.setAttribute('aria-pressed',String(k === key));
  });
  targets.forEach(el => el.classList.remove('wrong'));
  if (key) explain('pick',copy(key)[0] + ' · ' + parts[key].code,
    tr('Какую задачу выполняет эта деталь? Выберите место в системном блоке.', 'Бұл бөлшек қандай міндет атқарады? Жүйелік блоктан орнын таңдаңыз.'));
}
function cancelPointer() {
  if (pointer) {
    const p = pointer;
    pointer = null;
    if (p.el.hasPointerCapture(p.id)) p.el.releasePointerCapture(p.id);
    if (p.drag) { select(null); brief(); }
    clearGhost();
  }
}
function resetHand() {
  if (hand?.holding) { clearGhost(); select(null); brief(); }
  hand = null;
  cursor.hidden = true;
  cards.forEach(el => el.classList.remove('hand-over'));
}
function finish() {
  camera.stop();
  resetHand();
  updateCamera('stopped');
  const corrections = [...misses.keys()].map(k => parts[k].code);
  const first = keys.length - corrections.length;
  const hints = [...misses.values()].reduce((total,n) => total + n,0);
  const summary = tr('С первой попытки — ' + first + ' из 4. Подсказок — ' + hints + '.',
    'Бірінші әрекетте ' + first + ' / 4. Кеңес саны — ' + hints + '.');
  explain('done',tr('Компьютер собран!', 'Компьютер дайын!'), summary +
    (corrections.length ? tr(' Исправлено — ', ' Түзетілгені — ') + corrections.join(', ') + '.' : ''));
  $('replay').hidden = false;
  g.sound.play('finish');
}
function place(key, focusAfter = false) {
  if (blocked() || !targets.has(key) || installed.has(key)) return;
  if (!selected) {
    explain('tip',tr('Сначала выберите деталь', 'Алдымен бөлшекті таңдаңыз'),task(key));
    return;
  }
  const chosen = selected;
  const el = targets.get(key);
  select(null);
  if (chosen !== key) {
    misses.set(chosen, (misses.get(chosen) || 0) + 1);
    el.classList.add('wrong');
    explain('retry',tr('Попробуйте ещё раз', 'Қайта көріңіз'),copy(chosen)[3]);
    g.sound.play('wrong');
    if (focusAfter) cards.get(chosen).focus({preventScroll:true});
    return;
  }
  installed.add(key);
  const card = cards.get(key);
  card.disabled = true;
  el.disabled = true;
  el.classList.add('installed');
  const label = document.createElement('span');
  label.textContent = copy(key)[0] + ' · ' + parts[key].code;
  el.replaceChildren(icon(key),label);
  el.setAttribute('aria-label',label.textContent + '. ' + task(key));
  el.title = task(key);
  updateProgress();
  if (complete()) finish();
  else {
    explain('good',tr('Верно! ', 'Дұрыс! ') + parts[key].code, copy(key)[4]);
    g.sound.play('correct');
  }
  if (focusAfter) (complete() ? $('replay') : $('parts').querySelector('button:enabled')).focus({preventScroll:true});
}

function button(className, key) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = className;
  el.dataset.key = key;
  return el;
}
function draw() {
  const items = ['ssd','gpu','cpu','ram'];
  if (round > 0) {
    for (let i=items.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [items[i],items[j]] = [items[j],items[i]];
    }
  }
  cards.clear(); targets.clear();
  $('parts').replaceChildren(); $('slots').replaceChildren();
  for (const key of items) {
    const el = button('part',key);
    const caption = document.createElement('span');
    caption.className = 'caption';
    const name = document.createElement('strong'), code = document.createElement('small');
    name.textContent = copy(key)[0];
    code.textContent = parts[key].code;
    caption.append(name,code);
    el.append(icon(key),caption);
    el.addEventListener('pointerdown',startPointer);
    el.addEventListener('lostpointercapture',e => { if (pointer?.id === e.pointerId) cancelPointer(); });
    el.addEventListener('click',e => {
      if (e.detail && suppressClick === el) { suppressClick = null; return; }
      if (blocked() || pointer || el.disabled) return;
      resetHand();
      select(selected === key ? null : key);
      if (!selected) brief();
      if (!e.detail && selected) $('slots').querySelector('button:enabled').focus({preventScroll:true});
    });
    cards.set(key,el);
    $('parts').append(el);
  }
  for (const key of keys) {
    const el = button('slot',key);
    const plus = document.createElement('i');
    plus.className = 'plus';
    plus.setAttribute('aria-hidden','true');
    const caption = document.createElement('span');
    caption.textContent = task(key);
    el.append(plus,caption);
    el.addEventListener('click',e => {
      if (!pointer && !hand?.holding) place(key,!e.detail);
    });
    targets.set(key,el);
    $('slots').append(el);
  }
  select(null);
  updateProgress();
  brief();
}
function playAgain() {
  if (g.paused || !complete()) return;
  g.sound.stop();
  cancelPointer(); resetHand(); clearGhost();
  installed.clear(); misses.clear(); suppressClick = null;
  round++;
  $('replay').hidden = true;
  draw();
  updateCamera('stopped');
  $('parts').firstElementChild.focus({preventScroll:true});
  g.sound.play('start');
}
$('replay').addEventListener('click',playAgain);

function startPointer(e) {
  if (blocked() || pointer || !e.isPrimary || e.button !== 0) return;
  resetHand();
  suppressClick = null;
  const el = e.currentTarget;
  pointer = {id:e.pointerId,el,x:e.clientX,y:e.clientY,drag:false};
  el.setPointerCapture(e.pointerId);
}
window.addEventListener('pointermove',e => {
  if (!pointer || pointer.id !== e.pointerId || blocked()) return;
  const {clientX:x,clientY:y} = e;
  if (!pointer.drag && Math.hypot(x-pointer.x,y-pointer.y) > 6) {
    pointer.drag = true;
    select(pointer.el.dataset.key);
    document.documentElement.classList.add('dragging');
  }
  if (pointer.drag) {
    showGhost(x,y);
    hover(pointAt(x,y,'.slot')?.dataset.key);
  }
});
window.addEventListener('pointerup',e => {
  if (!pointer || pointer.id !== e.pointerId) return;
  const p = pointer;
  pointer = null;
  if (!p.drag || blocked()) return;
  suppressClick = p.el;
  const target = pointAt(e.clientX,e.clientY,'.slot');
  clearGhost();
  if (target) place(target.dataset.key);
  else { select(null); brief(); }
});
window.addEventListener('pointercancel',e => { if (e.pointerId === pointer?.id) cancelPointer(); });
window.addEventListener('blur',() => { cancelPointer(); resetHand(); });
window.addEventListener('keydown',e => {
  if (e.repeat && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return; }
  if (blocked() || e.key !== 'Escape') return;
  e.preventDefault();
  const last = selected;
  cancelPointer(); resetHand(); clearGhost(); select(null); brief();
  cards.get(last)?.focus({preventScroll:true});
});

// An open hand arms the next pinch. A single sustained pinch can make one move.
const cameraMessages = {
  'requesting-camera': tr('Разрешите доступ к камере. Видео обрабатывается в браузере.', 'Камераға рұқсат беріңіз. Бейне браузерде өңделеді.'),
  'loading-model': tr('Загружаем модель распознавания руки…', 'Қолды тану моделі жүктелуде…'),
  'ready': tr('Ведите курсор раскрытой ладонью. Соедините большой и указательный пальцы над деталью, перенесите её и разожмите пальцы.', 'Меңзерді ашық алақанмен жылжытыңыз. Бөлшектің үстінде бас бармақ пен сұқ саусақты түйістіріп, оны орнына апарыңыз да, саусақтарды ажыратыңыз.'),
  'camera-denied': tr('Нет разрешения на камеру.', 'Камераға рұқсат жоқ.'),
  'camera-unavailable': tr('Здесь камера недоступна. Откройте игру по HTTPS.', 'Камера қолжетімсіз. Ойынды HTTPS арқылы ашыңыз.'),
  'camera-error': tr('Не удалось включить камеру.', 'Камера қосылмады.'),
  'camera-ended': tr('Камера отключилась.', 'Камера ажыратылды.'),
  'model-error': tr('Не удалось загрузить модель. Проверьте подключение к интернету.', 'Модель жүктелмеді. Интернет байланысын тексеріңіз.'),
  'detection-error': tr('Распознавание руки прервалось.', 'Қолды тану тоқтады.')
};
function updateCamera(status) {
  cameraState = status;
  const active = ['requesting-camera','loading-model','ready'].includes(status);
  const error = !active && status !== 'stopped';
  $('camera').setAttribute('aria-pressed',String(active));
  $('camera').disabled = complete() || g.paused;
  $('preview').hidden = status !== 'ready';
  text('camera-text',active ? tr('Выключить камеру','Камераны өшіру') : tr('Включить камеру','Камераны қосу'));
  $('how').parentElement.classList.toggle('error',error);
  text('how',complete() ? tr('Все четыре детали на месте. В следующей игре задания изменятся.', 'Төрт бөлшек те орнында. Келесі ойында тапсырмалар өзгереді.') :
    (cameraMessages[status] || instruction()) + (error ? tr(' Играйте мышью или касанием.', ' Тінтуірмен немесе экранды түртіп ойнаңыз.') : ''));
}
function landmarks(points) {
  if (!points || blocked() || pointer || cameraState !== 'ready') { resetHand(); return; }
  const preview = $('preview');
  const aspect = preview.videoWidth / preview.videoHeight || 16/9;
  const distance = (a,b) => Math.hypot((points[a].x-points[b].x)*aspect,points[a].y-points[b].y);
  const palm = Math.max(distance(5,17),distance(0,9)*.75);
  if (!(palm > .035)) { resetHand(); return; }
  const gap = distance(4,8)/palm;
  const bounds = bench.getBoundingClientRect();
  const clamp = x => Math.min(1,Math.max(0,x));
  // Track knuckles, so bringing the fingertips together doesn't move the cursor to another card.
  const palmX = (points[5].x + points[17].x)/2;
  const palmY = (points[5].y + points[17].y)/2;
  const x = bounds.left + 3 + clamp((.83-palmX)/.66)*(bounds.width-6);
  const y = bounds.top + 3 + clamp((palmY-.24)/.55)*(bounds.height-6);
  if (!hand) hand = {x,y,armed:false,closed:0,open:0,holding:false,source:null,drop:null};
  const h = hand;
  const smooth = Math.hypot(x-h.x,y-h.y) > bounds.width*.08 ? .7 : .42;
  h.x += (x-h.x)*smooth;
  h.y += (y-h.y)*smooth;
  cursor.hidden = false;
  cursor.style.transform = 'translate3d(' + h.x + 'px,' + h.y + 'px,0) translate(-50%,-50%)';
  h.open = gap > .54 ? h.open+1 : 0;
  h.closed = gap < .32 ? h.closed+1 : 0;
  if (h.holding) {
    showGhost(h.x,h.y);
    if (!h.open) {
      h.drop = pointAt(h.x,h.y,'.slot');
      hover(h.drop?.dataset.key);
    }
    if (h.open >= 2) {
      const drop = h.drop;
      h.holding = false;
      h.armed = true;
      h.drop = h.source = null;
      clearGhost();
      if (drop) place(drop.dataset.key);
      else { select(null); brief(); }
    }
    return;
  }
  const card = pointAt(h.x,h.y,'.part');
  if (h.open >= 2) h.armed = true;
  if (gap > .4) h.source = card;
  cards.forEach(el => el.classList.toggle('hand-over',el === card));
  if (h.closed >= 2 && h.armed) {
    h.armed = false;
    const source = card || h.source;
    h.source = null;
    if (!source || source.disabled) return;
    select(source.dataset.key);
    h.holding = true;
    cursor.classList.add('grab');
    showGhost(h.x,h.y);
  }
}
const camera = window.BilimAIMediaPipe.create({
  video:$('preview'),mode:'hand',onStatus:updateCamera,onLandmarks:landmarks
});
$('camera').addEventListener('click',() => {
  if (blocked()) return;
  if ($('camera').getAttribute('aria-pressed') === 'true') camera.stop();
  else camera.start();
});
window.addEventListener('pagehide',() => camera.stop());
g.onPause(paused => {
  $('veil').hidden = !paused;
  if (paused) {
    cancelPointer(); resetHand(); clearGhost(); camera.stop();
    if (selected) { select(null); brief(); }
  }
  updateCamera('stopped');
});
if (embedded) {
  const size = () => parent.postMessage({type:'build-pc-size', height:Math.ceil($('workshop').getBoundingClientRect().height)},location.protocol === 'file:' ? '*' : location.origin);
  new ResizeObserver(size).observe($('workshop'));
  window.addEventListener('load',size);
}
draw();
updateCamera('stopped');
