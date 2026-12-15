/* Seminar 11. The Drive example uses simulated files only. */
window.SeminarDot=(()=>{
  'use strict';
  const video='https://www.youtube.com/watch?v=HyOg_PdrvGg';
  const help='https://help.openai.com/en/articles/20001554-managing-dots-in-chatgpt-workspaces';
  const words={
    ru:{
      example:'Пример для преподавателя',
      steps:[
        ['Вы поручаете задачу','«Проверяй папку „Семинар“ на Google Диске. Сообщи, если изменится время начала».'],
        ['Dot проверяет Google Диск','Алия загружает новую программу семинара. Dot сравнивает её с предыдущей.'],
        ['Вы получаете уведомление','«Семинар начнётся в 11:30 вместо 10:00. Аудитория та же — 204».']
      ],
      captions:['Пн · 09:00','Вт · 11:20','Вт · 11:21'],
      task:['Папка «Семинар»','Следить за','временем начала'],
      drive:['Google Диск','Семинар','Программа','Новая версия'],
      alert:['Начало перенесли','Семинар','Аудитория 204'],
      link:'Видео OpenAI',
      access:'В ChatGPT Edu доступ к Dot зависит от настроек организации.',apps:'Вы сами выбираете, к каким приложениям дать доступ.'
    },
    kz:{
      example:'Оқытушыға арналған мысал',
      steps:[
        ['Сіз тапсырма бересіз','«Google Дискідегі „Семинар“ қалтасын тексеріп отыр. Басталу уақыты өзгерсе, хабарла».'],
        ['Dot Google Дискіні тексереді','Әлия семинардың жаңа бағдарламасын жүктейді. Dot оны алдыңғы нұсқамен салыстырады.'],
        ['Сізге хабарлама келеді','«Семинар 10:00-де емес, 11:30-да басталады. Аудитория өзгерген жоқ — 204».']
      ],
      captions:['Дс · 09:00','Сс · 11:20','Сс · 11:21'],
      task:['«Семинар» қалтасы','Басталу уақытын','бақылау'],
      drive:['Google Диск','Семинар','Бағдарлама','Жаңа нұсқа'],
      alert:['Уақыт өзгерді','Семинар','204-аудитория'],
      link:'OpenAI бейнесі',
      access:'ChatGPT Edu жүйесінде Dot қызметіне қолжетімділік ұйымның баптауларына байланысты.',apps:'Қандай қолданбаларға рұқсат беруді өзіңіз шешесіз.'
    }
  };
  function illustration(t){
    return `<svg class="dot-illustration" viewBox="0 0 600 360" role="img" aria-label="${t.example}">
      <defs>
        <radialGradient id="dot-orb" cx=".34" cy=".22" r=".8"><stop stop-color="#fff"/><stop offset=".16" stop-color="#aff5ff"/><stop offset=".43" stop-color="#68b2ff"/><stop offset=".75" stop-color="#6862ff"/><stop offset=".94" stop-color="#6135ee"/><stop offset="1" stop-color="#987aff"/></radialGradient>
        <linearGradient id="dot-rim" x2=".6" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#91dcff"/></linearGradient>
        <radialGradient id="dot-shade"><stop stop-color="#4841cd" stop-opacity=".28"/><stop offset="1" stop-color="#7774ff" stop-opacity="0"/></radialGradient>
        <path id="dot-star" d="M0 -11Q1 -1 10 0Q1 1 0 11Q-1 1 -10 0Q-1 -1 0 -11"/>
        <g id="dot-folder"><path d="M-17-9q0-4 4-4h10l5 5h11q4 0 4 4V9q0 4-4 4h-26q-4 0-4-4Z" fill="#c4860c"/><rect x="-17" y="-5" width="34" height="18" rx="3" fill="#ffc548"/></g>
        <g id="dot-doc"><path d="M-12-14q0-3 3-3H3l10 10v21q0 3-3 3H-9q-3 0-3-3Z" fill="#3476ec"/><path d="M3-17V-7h10" fill="#a1c9ff"/><path d="M-6-1H7M-6 4H7M-6 9H3" stroke="white" stroke-width="1.8" stroke-linecap="round"/></g>
        <g id="dot-drive">
          <path d="M-6-16H6L0-5.5Z" fill="#188038"/>
          <path d="M-6-16L0-5.5-6 5H-18Z" fill="#00ac47"/>
          <path d="M6-16L18 5H6L0-5.5Z" fill="#ffba00"/>
          <path d="M-18 5H-6L-12 15.5Z" fill="#0066da"/>
          <path d="M-6 5H6L12 15.5H-12Z" fill="#4285f4"/>
          <path d="M6 5H18L12 15.5Z" fill="#ea4335"/>
        </g>
      </defs>
      <g stroke="#9eabec" stroke-width="1" fill="none">
        <circle cx="146" cy="189" r="110" opacity=".65"/><circle cx="146" cy="189" r="132" stroke-dasharray="3 9"/>
        <path d="M191 191H341" stroke-width="2" stroke="#8075ee" stroke-dasharray="4 7" class="dot-flow"/>
      </g>
      <circle cx="57" cy="124" r="5" fill="#00bdb5"/><circle cx="225" cy="266" r="4" fill="#8a2eff"/>
      <use href="#dot-star" x="214" y="99" fill="#7145f8" class="dot-spark"/><use href="#dot-star" x="66" y="253" fill="#02bab7"/>
      <ellipse cx="146" cy="286" rx="74" ry="15" fill="url(#dot-shade)"/>
      <g class="dot-float">
        <circle cx="146" cy="185" r="72" fill="url(#dot-orb)" stroke="url(#dot-rim)" stroke-width="3"/>
        <path d="M96 157Q110 125 149 124" fill="none" stroke="#fff" stroke-width="5" opacity=".62" stroke-linecap="round"/>
        <g class="dot-eyes" fill="#191654"><rect x="139" y="167" width="10" height="24" rx="5"/><rect x="177" y="167" width="10" height="24" rx="5"/></g>
        <path d="M155 200q8 9 16 0" stroke="#1b195f" stroke-width="3.8" stroke-linecap="round" fill="none"/>
      </g>
      <g class="dot-scene" data-scene="0">
        <g transform="translate(302 74) rotate(5 130 100)"><rect width="253" height="209" rx="19" fill="#cfceff" stroke="#b7b6f7"/></g>
        <g class="dot-card">
          <path d="M308 78h229q18 0 18 18v176q0 18-18 18H308q-18 0-18-18v-64l-20-15 20-15V96q0-18 18-18" fill="#fff" stroke="#bbc5ee" stroke-width="1.5"/>
          <circle cx="333" cy="122" r="25" fill="#fff5d9"/><use href="#dot-folder" x="333" y="122"/>
          <g fill="#8c97b4"><circle cx="494" cy="119" r="3"/><circle cx="507" cy="119" r="3"/><circle cx="520" cy="119" r="3"/></g>
          <text x="312" y="179" font-size="21" font-weight="700">${t.task[0]}</text>
          <path d="M312 198h218" stroke="#dbe1f2"/>
          <text x="312" y="232" font-size="21">${t.task[1]}<tspan x="312" dy="28">${t.task[2]}</tspan></text>
        </g>
        <g class="dot-plane"><path d="M477 258l64-29-20 63-14-20z" fill="#4939f8" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M505 272l27-33-34 26-4 19z" fill="#b7c5ff"/></g>
      </g>
      <g class="dot-scene" data-scene="1">
        <g class="dot-card">
          <rect x="256" y="46" width="322" height="268" rx="20" fill="#fff" stroke="#bbc5ed" stroke-width="1.5"/>
          <use href="#dot-drive" x="294" y="83"/>
          <text x="325" y="91" font-size="23" font-weight="700">${t.drive[0]}</text>
          <path d="M257 113H577" stroke="#dee6f7"/>
          <use href="#dot-folder" x="295" y="141"/>
          <text x="325" y="148" font-size="21" font-weight="600">${t.drive[1]}</text>
          <rect x="271" y="171" width="292" height="54" rx="11" fill="#f0f3fc"/>
          <use href="#dot-doc" x="296" y="198"/>
          <text x="319" y="205" font-size="19">${t.drive[2]}</text>
          <text x="548" y="205" text-anchor="end" font-size="21" font-weight="600">10:00</text>
          <g class="dot-slot">
            <rect x="271" y="237" width="292" height="58" rx="11" fill="#d7faf0" stroke="#0eaf8d"/>
            <use href="#dot-doc" x="296" y="266"/>
            <text x="319" y="273" font-size="19" font-weight="600" fill="#006354">${t.drive[3]}</text>
            <text x="548" y="273" text-anchor="end" font-size="21" font-weight="700" fill="#006354">11:30</text>
          </g>
        </g>
      </g>
      <g class="dot-scene" data-scene="2">
        <rect x="277" y="79" width="276" height="227" rx="18" transform="rotate(-5 415 190)" fill="#c7dcff"/>
        <g class="dot-card"><rect x="286" y="66" width="282" height="235" rx="18" fill="#fff" stroke="#bbc5ed" stroke-width="1.5"/>
        <use href="#dot-drive" x="320" y="104"/>
        <text x="347" y="111" font-size="19" font-weight="700" fill="#4332c6">${t.alert[0]}</text>
        <path d="M308 133H544" stroke="#dce2f3"/>
        <text x="310" y="171" font-size="22" font-weight="700">${t.alert[1]}</text>
        <text x="310" y="220" font-size="28" fill="#626c89">10:00</text>
        <path d="M309 211h70" stroke="#626c89" stroke-width="2.4"/>
        <path d="M394 210h30m-9-9 9 9-9 9" stroke="#4534d5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="440" y="186" width="104" height="46" fill="#d7faf0" rx="10"/>
        <text x="492" y="220" font-size="29" font-weight="700" text-anchor="middle" fill="#006354">11:30</text>
        <text x="310" y="272" font-size="21">${t.alert[2]}</text>
        </g>
        <g class="dot-bell"><circle cx="200" cy="125" r="26" fill="#ffb633" stroke="white" stroke-width="3"/><path d="M189 131q4-5 4-11a7 7 0 0 1 14 0q0 6 4 11zM197 135q3 5 6 0" fill="#462d17"/><path d="M182 118q1-6 5-9m26 0q4 3 5 9" stroke="#462d17" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>
      </g>
    </svg>`;
  }
  function view(lang){
    const t=words[lang]||words.ru;
    return `<div class="dot-demo" lang="${lang==='kz'?'kk':'ru'}">
      <div class="dot-story">
        <div class="dot-list"><div class="dot-label">${t.example}</div>
          ${t.steps.map(([a,b],i)=>`<button class="dot-step" data-step="${i}" aria-pressed="${i===0}"><span>${i+1}</span><span><b>${a}</b><span>${b}</span></span></button>`).join('')}
        </div>
        <figure class="dot-stage">
          ${illustration(t)}
          <figcaption><span class="dot-time"></span></figcaption>
          <div class="dot-track"><div></div></div>
        </figure>
      </div>
      <div class="dot-foot"><div>${t.apps} <a href="${help}" target="_blank" rel="noopener noreferrer">${t.access}</a></div>
        <a class="dot-source" href="${video}" target="_blank" rel="noopener noreferrer"><svg width="23" height="17" viewBox="0 0 23 17" aria-hidden="true"><rect width="23" height="17" rx="5" fill="#e93244"/><path d="M9 4.5l7 4-7 4z" fill="white"/></svg>${t.link} ↗</a>
      </div>
    </div>`;
  }
  let raf;
  function attach(host){
    cancelAnimationFrame(raf);
    if(!host)return;
    const t=host.lang==='kk'?words.kz:words.ru;
    const track=host.querySelector('.dot-track div');
    const steps=host.querySelectorAll('.dot-step'),scenes=host.querySelectorAll('.dot-scene');
    const span=6200;
    let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,step=-1,ms=0,last=0;
    function show(){
      const next=Math.min(2,Math.floor(ms/span));
      if(next!==step){
        step=next;
        host.querySelector('.dot-time').textContent=t.captions[step];
        steps.forEach((el,i)=>{
          el.setAttribute('aria-pressed',String(i===step));
          scenes[i].classList.toggle('on',i===step);
          scenes[i].setAttribute('aria-hidden',String(i!==step));
        });
      }
      track.style.transform=`scaleX(${ms/(3*span)})`;
    }
    function frame(now){
      if(!playing||!host.isConnected)return;
      if(last)ms+=Math.min(150,now-last);
      last=now;
      if(ms>=3*span){ms=3*span;playing=false;update();return;}
      show();
      raf=requestAnimationFrame(frame);
    }
    function update(){
      cancelAnimationFrame(raf);
      last=0;
      host.classList.toggle('paused',!playing);
      show();
      if(playing)raf=requestAnimationFrame(frame);
    }
    steps.forEach((btn,i)=>btn.onclick=()=>{ms=i*span;playing=false;update()});
    update();
  }
  return {view,attach};
})();
