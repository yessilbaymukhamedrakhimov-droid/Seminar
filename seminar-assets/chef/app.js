const get = id => document.getElementById(id);
const {lang, dishes, deadline, secondsPerMinute} = g.game;
const tr = (ru, kk) => lang === 'kk' ? kk : ru;
const minutes = n => n + ' мин';
const time = seconds => [Math.floor(seconds / 60), seconds % 60]
  .map(n => String(n).padStart(2,'0')).join(':');
const nameOf = dish => dish[lang];
const burnName = index => tr('Конфорка ', 'Плита көзі ') + (index + 1);
const play = get('play');
const cameraButton = get('camera');
const mainButton = get('start');
const undo = get('undo');
const soundButton = get('sound-toggle');
const embedded = window.parent !== window;
document.documentElement.classList.toggle('embedded', embedded);

get('title').textContent = g.game.title;
get('goal').textContent = tr('Подайте завтрак за 5 минут', 'Таңғы асты 5 минутта дайындаңыз');
get('deadline').textContent = '/ ' + time(deadline * 60);
get('menu').setAttribute('aria-label',tr('Блюда и время приготовления','Тағамдар және дайындау уақыты'));
get('hob').setAttribute('aria-label',tr('Плита','Плита'));
get('undo-label').textContent = tr('Отменить','Қайтару');
undo.title = tr('Отменить последний ход','Соңғы қадамды қайтару');
undo.setAttribute('aria-label',undo.title);
get('pause-message').textContent = tr('Игра на паузе','Ойын кідіртілді');

function icon(id, size = 128) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.setAttribute('viewBox','0 0 ' + size + ' ' + size);
  svg.setAttribute('class',size === 128 ? 'food' : 'icon');
  svg.setAttribute('aria-hidden','true');
  const use = document.createElementNS(ns,'use');
  use.setAttribute('href','#' + id);
  svg.append(use);
  return svg;
}
function soundIcon() {
  const on = soundButton.getAttribute('aria-pressed') === 'true';
  soundButton.replaceChildren(icon(on ? 'sound-on' : 'sound-off',24));
}
soundIcon();
soundButton.addEventListener('click', soundIcon);
window.addEventListener('storage',soundIcon);

const plan = [];
let phase = 'planning';
let selected = null;
let previousTime = null;
let elapsed = 0;
let lastSecond = -1;
let pointer = null;
let hand = null;
let pointed = null;
let suppressClick = null;
let cameraState = 'stopped';

const cards = dishes.map(dish => {
  const card = get('dish-template').content.firstElementChild.cloneNode(true);
  card.dataset.dish = dish.id;
  card.querySelector('.food use').setAttribute('href','#' + dish.id);
  card.querySelector('.name').textContent = nameOf(dish);
  card.querySelector('.duration').textContent = minutes(dish.minutes);
  card.addEventListener('pointerdown', e => beginPointer(e, dish));
  card.addEventListener('lostpointercapture', cancelPointer);
  card.addEventListener('click', e => {
    if (e.detail && suppressClick === card) {
      suppressClick = null;
      return;
    }
    if (!planning() || pointer) return;
    resetHand();
    choose(dish === selected ? null : dish);
    if (selected && !e.detail) burners.find((el,i) => canPlace(i)).focus({preventScroll:true});
  });
  get('menu').append(card);
  return card;
});
const burners = [0,1].map(index => {
  const button = get('burner-template').content.firstElementChild.cloneNode(true);
  button.dataset.burner = index;
  button.querySelector('.number').textContent = index + 1;
  button.addEventListener('click', e => {
    if (pointer || hand?.holding || !planning() || e.detail > 1) return;
    place(index,!e.detail);
  });
  get('hob').append(button);
  return button;
});

function planning() {
  return !g.paused && phase === 'planning';
}
function assigned(index) {
  return plan.filter(step => step.index === index);
}
function endOf(index) {
  return assigned(index).at(-1)?.end || 0;
}
function duration() {
  return Math.max(endOf(0),endOf(1));
}
function canPlace(index) {
  return plan.length < dishes.length && (plan.length === 2 || !endOf(index));
}
function feedback(question,note) {
  get('question').textContent = question;
  get('note').textContent = note;
}
function groupQuestion() {
  if (plan.length === dishes.length) {
    feedback(tr('Как думаете, успеем за 5 минут?', 'Қалай ойлайсыздар, 5 минутта үлгереміз бе?'),
      tr('Назовите время подачи и нажмите «Готовить».', 'Қанша уақыт кететінін болжап, «Пісіру» түймесін басыңыз.'));
  } else if (plan.length === 2) {
    const last = dishes.find(dish => !plan.some(step => step.dish === dish));
    feedback(tr('После какого блюда начнём готовить третье?', 'Үшінші тағамды қай тағамнан кейін пісіреміз?'),
      tr('Поставьте «' + nameOf(last) + '» в очередь на одну из конфорок.',
         '«' + nameOf(last) + '» тағамын плита көзінің біріне кезекке қойыңыз.'));
  } else if (selected) {
    feedback(nameOf(selected) + ' · ' + minutes(selected.minutes),
      tr('Выберите свободную конфорку.', 'Плитаның бос көзін таңдаңыз.'));
  } else if (plan.length) {
    feedback(tr('Какое блюдо начнём одновременно с первым?', 'Бірінші тағаммен бірге қайсысын пісіре бастаймыз?'),
      tr('Выберите второе блюдо и свободную конфорку.', 'Екінші тағамды және плитаның бос көзін таңдаңыз.'));
  } else {
    const last = previousTime ? tr('Прошлый результат — ', 'Алдыңғы нәтиже — ') + minutes(previousTime) + '. ' : '';
    feedback(tr('Какие два блюда начнём готовить вместе?', 'Қай екі тағамды бірге пісіре бастаймыз?'),
      last + tr('Перетащите блюдо на сковороду или нажмите на них по очереди.',
                'Тағамды табаға сүйреп апарыңыз немесе екеуін кезекпен басыңыз.'));
  }
}
function choose(dish) {
  selected = dish;
  cards.forEach((el,i) => {
    el.classList.toggle('active', dish === dishes[i]);
    el.setAttribute('aria-pressed',String(dish === dishes[i]));
  });
  burners.forEach((el,i) => el.classList.toggle('eligible',!!dish && canPlace(i)));
  groupQuestion();
}
function place(index, keyboard = false) {
  if (!planning() || plan.length === dishes.length) return;
  if (!selected && plan.length === 2) {
    selected = dishes.find(dish => !plan.some(step => step.dish === dish));
  }
  if (!selected || !canPlace(index)) {
    feedback(selected ? tr('Эта сковорода уже занята', 'Бұл таба бос емес') :
                        tr('Сначала выберите блюдо', 'Алдымен тағамды таңдаңыз'),
      selected ? tr('Поставьте второе блюдо на свободную конфорку.', 'Екінші тағамды плитаның бос көзіне қойыңыз.') :
                 tr('Выберите блюдо из заказа и укажите конфорку.', 'Тапсырыстан тағамды, содан кейін плита көзін таңдаңыз.'));
    return;
  }
  const start = endOf(index);
  plan.push({index,dish:selected,start,end:start + selected.minutes});
  g.sound.play('catch');
  showPlan();
  if (keyboard) (cards.find(el => !el.disabled) || mainButton).focus({preventScroll:true});
}

function showCards(second) {
  cards.forEach((card,i) => {
    const dish = dishes[i];
    const step = plan.find(entry => entry.dish === dish);
    const done = step && step.end * 60 <= second;
    card.disabled = !!step;
    card.classList.toggle('scheduled',!!step);
    card.classList.toggle('done',!!done);
    card.querySelector('.mark').textContent = done ? '✓' : step ? step.index + 1 : '';
    const status = done ? tr('Готово','Дайын') : step ? burnName(step.index) : '';
    card.setAttribute('aria-label',[nameOf(dish),minutes(dish.minutes),status].filter(Boolean).join(', '));
  });
}
function showBurner(index, items, caption, note, queued = null) {
  const el = burners[index];
  const contents = el.querySelector('.contents');
  const key = items.map(dish => dish.id).join(',');
  if (contents.dataset.items !== key) {
    contents.replaceChildren(...items.map(dish => icon(dish.id)));
    contents.dataset.items = key;
  }
  el.querySelector('.plus').hidden = !!items.length;
  el.querySelector('.burner-caption').textContent = caption;
  const next = el.querySelector('.next');
  next.hidden = !note;
  next.classList.toggle('queued',!!queued);
  next.replaceChildren();
  if (queued) next.append(icon(queued.id));
  if (note) next.append(document.createTextNode(note));
  el.setAttribute('aria-label',[burnName(index),caption,note].filter(Boolean).join('. '));
}
function showPlan() {
  choose(null);
  showCards(0);
  undo.disabled = plan.length === 0;
  mainButton.disabled = plan.length !== dishes.length;
  burners.forEach((el,i) => {
    el.disabled = plan.length === dishes.length;
    el.classList.remove('heating','finished');
    const [first,second] = assigned(i);
    const label = first ? nameOf(first.dish) + ' · ' + minutes(first.dish.minutes) : tr('Свободна','Бос');
    let queue = '';
    if (second) queue = tr('Затем ', 'Келесі — ') + nameOf(second.dish).toLowerCase();
    else if (plan.length === 2) queue = tr('+ Поставить следом', '+ Кезекке қою');
    else if (plan.length === 3) queue = tr('Одно блюдо', 'Бір тағам');
    showBurner(i,first ? [first.dish] : [],label,queue,second?.dish);
  });
}
undo.addEventListener('click',() => {
  if (!planning() || !plan.length) return;
  cancelInput();
  plan.pop();
  showPlan();
  g.sound.play('tick');
});

function showTime(second) {
  get('now').textContent = time(second);
  get('clock').classList.toggle('overdue',second > deadline * 60);
}
function updateCooking(second) {
  if (second === lastSecond) return;
  const minute = Math.floor(second / 60);
  const minuteChanged = minute !== Math.floor(lastSecond / 60);
  lastSecond = second;
  showTime(second);
  for (const [i,el] of burners.entries()) {
    const steps = assigned(i);
    const step = steps.find(item => item.end * 60 > second);
    if (step) {
      const left = step.end * 60 - second;
      const caption = nameOf(step.dish) + ' · ' + time(left);
      if (minuteChanged && minute === step.start) {
        el.classList.add('heating');
        const next = steps.find(item => item.start >= step.end);
        const queue = next ? tr('Затем ', 'Келесі — ') + nameOf(next.dish).toLowerCase() : tr('Готовится','Пісіп жатыр');
        showBurner(i,[step.dish],nameOf(step.dish),queue,next?.dish);
      }
      el.querySelector('.burner-caption').textContent = caption;
      el.querySelector('.ring').style.strokeDasharray = (100 * left / (60 * step.dish.minutes)) + ' 100';
    } else if (!el.classList.contains('finished')) {
      el.classList.remove('heating');
      el.classList.add('finished');
      showBurner(i,steps.map(item => item.dish),tr('Готово','Дайын'),minutes(endOf(i)));
    }
  }
  if (!minuteChanged) return;
  showCards(second);
  const finished = plan.find(item => item.end === minute);
  const beginning = plan.find(item => item.start === minute);
  if (minute >= duration()) {
    finish();
  } else if (minute === deadline) {
    g.sound.play('miss');
    feedback(tr('Пять минут прошли. Гость ждёт…', 'Бес минут өтті. Қонақ күтіп отыр…'),
      tr('Посмотрим, когда будет готов весь заказ.', 'Тапсырыстың қашан дайын болатынын көрейік.'));
  } else if (second === 0) {
    feedback(tr('Завтрак готовится', 'Таңғы ас әзірленіп жатыр'),
      tr('Какая конфорка освободится первой?', 'Плитаның қай көзі бірінші босайды?'));
  } else if (finished) {
    g.sound.play('correct');
    const ready = tr('Готово — ', 'Дайын — ') + nameOf(finished.dish);
    const note = beginning ? tr('Теперь готовим ', 'Енді пісіреміз — ') + '«' + nameOf(beginning.dish) + '».' :
      tr('Одна конфорка уже свободна. На второй ещё готовится еда.', 'Плитаның бір көзі босады. Екіншісінде тағам әлі пісіп жатыр.');
    feedback(ready,note);
  }
}
function finish() {
  g.frame(null);
  phase = 'result';
  const total = duration();
  previousTime = total;
  const win = total <= deadline;
  get('kitchen').classList.add(win ? 'success' : 'failure');
  camera.stop();
  setCamera('stopped');
  burners.forEach((el,i) => {
    const list = assigned(i).map(step => step.dish);
    const equation = list.length > 1 ? list.map(dish => dish.minutes).join(' + ') + ' = ' : '';
    showBurner(i,list,list.map(nameOf).join(' → '),equation + minutes(endOf(i)));
  });
  if (win) {
    feedback(tr('Завтрак подан вовремя!', 'Таңғы ас уақытында дайын!'),
      tr('Обе конфорки закончили одновременно. Гость доволен!', 'Екі табадағы тағам бір уақытта дайын болды. Қонақ риза!'));
  } else {
    const idle = endOf(0) < endOf(1) ? 0 : 1;
    feedback(tr('Опоздали на ', 'Кешігу уақыты — ') + minutes(total - deadline),
      tr('Конфорка ' + (idle + 1) + ' освободилась через ' + minutes(endOf(idle)) + '. Как распределим блюда в следующий раз?',
         'Плитаның ' + (idle + 1) + '-көзі ' + endOf(idle) + ' минуттан соң босады. Келесі жолы тағамдарды қалай бөлеміз?'));
  }
  g.sound.play(win ? 'finish' : 'wrong');
  mainButton.disabled = false;
  get('action').textContent = tr('Ещё раз','Қайта ойнау');
}
function startCooking() {
  if (!planning() || plan.length !== dishes.length) return;
  cancelInput();
  phase = 'cooking';
  undo.hidden = true;
  mainButton.disabled = true;
  get('action').textContent = tr('Готовим…','Пісіруде…');
  camera.stop();
  setCamera('stopped');
  g.sound.play('start');
  updateCooking(0);
  g.frame(dt => {
    elapsed += dt;
    const second = Math.min(duration() * 60, Math.floor(elapsed * 60 / secondsPerMinute));
    if (second !== lastSecond) updateCooking(second);
  });
}
function newRound() {
  g.frame(null);
  g.sound.stop();
  cancelInput();
  phase = 'planning';
  plan.length = 0;
  elapsed = 0;
  lastSecond = -1;
  get('kitchen').classList.remove('success','failure');
  undo.hidden = false;
  get('action').textContent = tr('Готовить','Пісіру');
  setCamera('stopped');
  showTime(0);
  showPlan();
}
mainButton.addEventListener('click',() => {
  if (g.paused) return;
  if (phase === 'result') {
    newRound();
    cards[0].focus({preventScroll:true});
  } else startCooking();
});

const ghost = get('ghost');
const cursor = get('cursor');
function pointAt(x,y) {
  const el = document.elementFromPoint(x,y)?.closest('button');
  return el && play.contains(el) && !el.disabled ? el : null;
}
function point(el) {
  if (el === pointed) return;
  pointed?.classList.remove('pointed');
  pointed = el;
  pointed?.classList.add('pointed');
}
function moveTo(el,x,y) {
  el.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
  el.hidden = false;
}
function carry(x,y) {
  if (ghost.hidden) ghost.replaceChildren(icon(selected.id));
  moveTo(ghost,x,y-18);
  const target = pointAt(x,y);
  point(target?.classList.contains('burner') ? target : null);
}
function clearDrag() {
  ghost.hidden = true;
  point(null);
  document.documentElement.classList.remove('dragging');
}
function drop(target) {
  clearDrag();
  if (target?.classList.contains('burner')) place(Number(target.dataset.burner));
  else choose(null);
}
function cancelPointer(e) {
  if (!pointer || (e && e.pointerId !== pointer.id)) return;
  const current = pointer;
  pointer = null;
  if (current.el.hasPointerCapture(current.id)) current.el.releasePointerCapture(current.id);
  if (current.drag) drop(null);
}
function beginPointer(e,dish) {
  if (!planning() || pointer || !e.isPrimary || e.button !== 0) return;
  resetHand();
  suppressClick = null;
  const el = e.currentTarget;
  pointer = {el,dish,id:e.pointerId,x:e.clientX,y:e.clientY,drag:false};
  el.setPointerCapture(e.pointerId);
}
window.addEventListener('pointermove',e => {
  if (!planning() || !pointer || pointer.id !== e.pointerId) return;
  if (!pointer.drag && Math.hypot(e.clientX - pointer.x,e.clientY - pointer.y) > 6) {
    pointer.drag = true;
    choose(pointer.dish);
    document.documentElement.classList.add('dragging');
  }
  if (pointer.drag) carry(e.clientX,e.clientY);
});
window.addEventListener('pointerup', e => {
  if (pointer?.id !== e.pointerId) return;
  const current = pointer;
  pointer = null;
  if (!current.drag || !planning()) return;
  suppressClick = current.el;
  drop(pointAt(e.clientX,e.clientY));
});
window.addEventListener('pointercancel',cancelPointer);
window.addEventListener('keydown', e => {
  if (e.repeat && ['Enter',' '].includes(e.key)) e.preventDefault();
  if (e.key !== 'Escape' || !planning()) return;
  const prior = selected;
  cancelInput();
  choose(null);
  if (prior) cards[dishes.indexOf(prior)].focus({preventScroll:true});
});

const cameraMessages = {
  'requesting-camera':tr('Разрешите доступ к камере. Браузер обрабатывает видео на устройстве.', 'Камераға рұқсат беріңіз. Бейне құрылғыдағы браузерде өңделеді.'),
  'loading-model':tr('Загружаем модель распознавания руки…','Қолды тану моделі жүктелуде…'),
  'ready':tr('Ведите курсор ладонью. Соедините большой и указательный пальцы над блюдом, перенесите его и разожмите пальцы над сковородой.', 'Меңзерді алақанмен жылжытыңыз. Тағамның үстінде бас бармақ пен сұқ саусақты түйістіріп, табаға апарып ажыратыңыз.'),
  'camera-denied':tr('Нет разрешения на камеру.', 'Камераға рұқсат жоқ.'),
  'camera-unavailable':tr('Камера недоступна. Откройте игру по HTTPS.', 'Камера қолжетімсіз. Ойынды HTTPS арқылы ашыңыз.'),
  'camera-error':tr('Не удалось включить камеру.', 'Камера қосылмады.'),
  'camera-ended':tr('Камера отключилась.', 'Камера ажыратылды.'),
  'model-error':tr('Проверьте интернет для загрузки модели.', 'Модельді жүктеу үшін интернет байланысын тексеріңіз.'),
  'detection-error':tr('Распознавание руки прервалось.', 'Қолды тану тоқтады.')
};
function setCamera(status) {
  cameraState = status;
  const active = ['requesting-camera','loading-model','ready'].includes(status);
  const error = !active && status !== 'stopped';
  const caption = active ? tr('Выключить камеру','Камераны өшіру') : tr('Включить камеру','Камераны қосу');
  cameraButton.setAttribute('aria-pressed',String(active));
  cameraButton.setAttribute('aria-label',caption);
  cameraButton.title = caption;
  cameraButton.disabled = !planning();
  get('cam-caption').textContent = caption;
  get('camera-line').hidden = status === 'stopped';
  get('camera-line').classList.toggle('error',error);
  get('preview').hidden = status !== 'ready';
  get('cam-status').textContent = (cameraMessages[status] || '') +
    (error ? tr(' Играйте мышью или касанием.', ' Тінтуірмен немесе экранды түртіп ойнаңыз.') : '');
}
function resetHand() {
  if (!hand) return;
  if (hand.holding) drop(null);
  hand = null;
  cursor.hidden = true;
  cursor.classList.remove('closed');
  point(null);
}
function cancelInput() {
  cancelPointer();
  resetHand();
  clearDrag();
  suppressClick = null;
}
function releasePinch(h) {
  const target = h.target;
  const holding = h.holding;
  h.holding = false;
  h.target = null;
  h.armed = true;
  cursor.classList.remove('closed');
  if (holding) {
    if (target?.classList.contains('dish')) clearDrag();
    else drop(target);
  } else if (target && target === pointed && target.isConnected) {
    target.click();
  }
}
function trackHand(points) {
  if (!points || !planning() || pointer || cameraState !== 'ready') {
    resetHand();
    return;
  }
  const video = get('preview');
  const aspect = video.videoWidth / video.videoHeight || 16/9;
  const distance = (a,b) => Math.hypot((points[a].x - points[b].x)*aspect,points[a].y - points[b].y);
  const palm = Math.max(distance(5,17),distance(0,9)*.75);
  if (!(palm > .035)) { resetHand(); return; }
  const pinch = distance(4,8)/palm;
  const box = play.getBoundingClientRect();
  const clamp = value => Math.max(0,Math.min(value,1));
  // Use the mirrored palm for position so a pinch does not change the target.
  const x = box.left + 3 + clamp((.83 - (points[5].x + points[17].x)/2)/.66)*(box.width - 6);
  const y = box.top + 3 + clamp(((points[5].y + points[17].y)/2 - .24)/.55)*(box.height - 6);
  if (!hand) hand = {x,y,armed:false,holding:false,open:0,closed:0,target:null};
  const h = hand;
  const smooth = Math.hypot(x - h.x,y - h.y) > box.width*.08 ? .7 : .42;
  h.x += (x - h.x)*smooth;
  h.y += (y - h.y)*smooth;
  moveTo(cursor,h.x,h.y);
  h.open = pinch > .54 ? h.open + 1 : 0;
  h.closed = pinch < .32 ? h.closed + 1 : 0;
  if (h.holding) {
    if (!h.open) {
      carry(h.x,h.y);
      h.target = pointAt(h.x,h.y);
    }
  } else {
    point(pointAt(h.x,h.y));
  }
  // Require two frames of each gesture, and an open hand after losing tracking.
  if (!h.armed && h.open >= 2) {
    releasePinch(h);
  } else if (h.armed && h.closed >= 2) {
    h.armed = false;
    cursor.classList.add('closed');
    h.target = pointed;
    const i = cards.indexOf(pointed);
    if (i >= 0) {
      choose(dishes[i]);
      h.holding = true;
      carry(h.x,h.y);
    }
  }
}
const camera = window.BilimAIMediaPipe.create({
  video:get('preview'),mode:'hand',onStatus:setCamera,onLandmarks:trackHand
});
cameraButton.addEventListener('click',() => {
  if (!planning()) return;
  if (cameraButton.getAttribute('aria-pressed') === 'true') camera.stop();
  else camera.start();
});
window.addEventListener('blur',cancelInput);
window.addEventListener('pagehide',() => camera.stop());
g.onPause(paused => {
  get('pause-message').hidden = !paused;
  if (paused) {
    cancelInput();
    camera.stop();
    if (selected) choose(null);
  }
  setCamera('stopped');
});
if (embedded) {
  const reportSize = () => {
    const height = Math.ceil(get('kitchen').getBoundingClientRect().height);
    parent.postMessage({type:'chef-size',height},location.protocol === 'file:' ? '*' : location.origin);
  };
  new ResizeObserver(reportSize).observe(get('kitchen'));
  window.addEventListener('load',reportSize);
}
newRound();
