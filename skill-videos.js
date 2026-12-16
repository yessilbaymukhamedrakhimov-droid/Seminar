/* Interactive examples and video illustrations in the college skill tabs. */
(() => {
  'use strict';
  const query = new URLSearchParams(location.search);
  const requestedSkill = query.get('skill');
  // Existing direct links to the computer game predate the game parameter.
  const requestedGame = query.get('game') || (requestedSkill === 'learning-games' ? 'pc' : 'chef');
  let selectedGame = requestedGame === 'pc' ? 'pc' : 'chef';
  if(requestedSkill === 'learning-games' && /^#(ru|kz|en)\/12$/.test(window.VACANCY_INITIAL_HASH || location.hash)){
    const tab = COLLEGE_SKILL_DATA.pedagog.findIndex(item => item[0] === requestedSkill);
    if(tab >= 0) collegeSkillSelection.pedagog = tab;
  }
  const videos={
    'learning-games':['game',['Ойын арқылы үйрену','Учиться через игру'],['Дұрыс нысанды жинау → ұпай алу.','Собрать правильный объект → получить очки.']],
    'learning-trainers':['trainer',['Әрекетті жаттықтыру','Отработать действие'],['Қадамдарды реттеу → қайталау → дағды.','Расставить шаги → повторить → освоить навык.']],
  };
  window.addEventListener('message',event=>{
    if(event.data?.type==='build-pc-size' || event.data?.type==='chef-size'){
      const frame=document.querySelector('.pc-example iframe');
      if(!frame || event.source!==frame.contentWindow || event.origin!==location.origin || !Number.isFinite(event.data.height))return;
      const firstSize = !frame.dataset.sized;
      const oldHeight = frame.offsetHeight;
      frame.style.height=Math.max(300,Math.min(1600,event.data.height))+'px';
      if(firstSize || frame.offsetHeight > oldHeight){
        frame.dataset.sized='1';
        requestAnimationFrame(()=>{
          if(!frame.isConnected)return;
          const stage=document.getElementById('stage');
          const box=stage.getBoundingClientRect(), game=frame.getBoundingClientRect();
          const header=frame.previousElementSibling.getBoundingClientRect();
          if(firstSize && (game.bottom>box.bottom || header.top<box.top)){
            const start=game.bottom-header.top+10<=box.height?header.top:game.top;
            stage.scrollTop+=start-box.top-4;
          }else if(game.top>=box.top && game.top<box.top+80 && game.bottom>box.bottom){
            stage.scrollTop+=Math.max(0,Math.min(game.bottom-box.bottom+4,game.top-box.top-4));
          }
        });
      }
      return;
    }
    if(event.data?.type==='hotel-size'){
      const f=document.querySelector('.hotel-demo iframe');
      if(f&&event.source===f.contentWindow&&Number.isFinite(event.data.height))f.style.height=Math.min(4000,Math.max(280,event.data.height))+'px';
      return;
    }
    if(event.data?.type!=='chem-lab-height')return;
    const frame=document.querySelector('.chem-lab-demo iframe');
    if(frame && event.source===frame.contentWindow && Number.isFinite(event.data.height)){
      frame.style.height=Math.max(300,Math.min(2400,event.data.height))+'px';
    }
  });
  document.addEventListener('click',event=>{
    const choice=event.target.closest('.game-switch [data-game]');
    if(!choice || choice.dataset.game===selectedGame)return;
    selectedGame=choice.dataset.game;
    if(location.protocol!=='file:'){
      const share=new URL(location.href);
      share.searchParams.set('skill','learning-games');
      share.searchParams.set('game',selectedGame);
      history.replaceState(null,'',share);
    }
    render();
    document.querySelector('.game-switch [aria-pressed="true"]')?.focus({preventScroll:true});
  });
  const originalSkillView=collegeSkillView;
  collegeSkillView=function(plugin){
    const original=originalSkillView(plugin);
    if(plugin!=='pedagog')return original;
    const skill=COLLEGE_SKILL_DATA.pedagog[collegeSkillSelection.pedagog][0];
    if(skill==='tipo-presentations'){
      const tr=(kk,ru)=>lang==='kz'?kk:ru;
      const deck=`<section class="skill-water-demo"><header><span>${tr('Презентациялар','Презентации')}</span><h3>${tr('Сабаққа арналған слайдтар','Слайды к занятию')}</h3></header><iframe src="seminar-assets/presentation-sample.html?lang=${lang}" title="${tr('Презентация үлгісі','Образец презентации')}"></iframe><p>${tr('Тақырып, негізгі ұғымдар және тапсырма — кәдімгі презентация үлгісі.','Тема, основные понятия и задание — образец обычной презентации.')}</p></section>`;
      return original.replace(/<section class="college-skill-panel"[\s\S]*?<\/section>/,deck);
    }
    if(skill==='ai-object-lab'){
      const tr=(kk,ru)=>lang==='kz'?kk:ru;
      const model=`<section class="skill-water-demo"><header><span>${tr('3D-модель','3D-модель')}</span><h3>${tr('Су молекуласын барлық жағынан қарау','Рассмотреть молекулу воды со всех сторон')}</h3></header><iframe src="seminar-assets/water-model-3d.html?lang=${lang}" title="${tr('Су молекуласының 3D-моделі','3D-модель молекулы воды')}"></iframe><p>${tr('Бір оттек, екі сутек: көлемді модель айналып, атомдар мен байланыстардың орналасуын көрсетеді.','Один атом кислорода и два атома водорода: модель вращается, показывая расположение атомов и связей.')}</p></section>`;
      return original.replace(/<section class="college-skill-panel"[\s\S]*?<\/section>/,model);
    }
    if(skill==='situational-simulators'){
      const tr=(kk,ru)=>lang==='kz'?kk:ru;
      const url='seminar-assets/hotel.html?v=4bd62bbf&lang='+lang;
      const title=tr('Қонақ үй әкімшісі','Администратор гостиницы');
      const demo=`<section class="chem-lab-demo hotel-demo" id="college-panel-pedagog" role="tabpanel" aria-labelledby="college-tab-pedagog-${collegeSkillSelection.pedagog}">
      <div class="chem-lab-intro"><h3>${title}</h3><a href="${url}" target="_blank" rel="noopener">${tr('Жаңа қойындыда ашу','Открыть в новой вкладке')} ↗</a>
      <p>${tr('Дана қонақ үйге келді, бірақ бөлмесі әлі дайын емес. Әкімшінің жауабын таңдаңыз. Шешіміңізге қарай комикстегі оқиға өзгереді.','Дана приехала в гостиницу, но её номер ещё не готов. Выберите, что ей ответить. От ваших решений зависит, как продолжится комикс.')}</p></div>
      <iframe src="${url}" title="${title}"></iframe></section>`;
      return original.replace(/<section class="college-skill-panel"[\s\S]*?<\/section>/,()=>demo);
    }
    if(skill==='virtual-labs'){
      const tr=(kk,ru)=>lang==='kz'?kk:ru;
      const url='seminar-assets/chemistry-lab.html?lang='+lang;
      const demo=`<section class="chem-lab-demo" id="college-panel-pedagog" role="tabpanel" aria-labelledby="college-tab-pedagog-${collegeSkillSelection.pedagog}">
        <div class="chem-lab-intro">
          <h3>${tr('Виртуалды зертхананы қашан жасаған жөн?','Когда стоит создать виртуальную лабораторию?')}</h3>
          <a href="${url}" rel="noopener noreferrer" target="_blank">${tr('Жаңа қойындыда ашу','Открыть в новой вкладке')} ↗</a>
          <p>${tr('Тәжірибені аудиторияда өткізу қауіпті болса, оны қайталау қымбатқа түссе немесе қажетті жабдық болмаса, виртуалды зертхана көмектеседі.','Если опыт опасно проводить в аудитории, дорого повторять или для него не хватает оборудования.')}</p>
          <p>${tr('Бұл тәжірибеде студенттер сілті көлемін өзгертіп, сынамалардың pH мәндерін салыстырады және қышқылды бейтараптандыруға қанша сілті қажет екенін анықтайды.','В этом опыте студенты меняют объём щёлочи, сравнивают pH проб и определяют, сколько щёлочи нужно для нейтрализации кислоты.')}</p>
        </div>
        <iframe title="${tr('Химия зертханасы. Бейтараптану','Лаборатория химии. Нейтрализация')}" src="${url}"></iframe>
      </section>`;
      return original.replace(/<section class="college-skill-panel"[\s\S]*?<\/section>/,()=>demo);
    }
    if(skill==='learning-trainers'){
      const tr=(kk,ru)=>lang==='kz'?kk:ru;
      const url='https://auto-ai-rho.vercel.app/garage?view=diagnostics';
      const demo=`<div class="auto-diagnostics"><div class="auto-diagnostics-head"><div><span>${tr('АВТОМЕХАНИКА · ЖАТТЫҚТЫРУ','АВТОМЕХАНИКА · ТРЕНАЖЁР')}</span><h3>${tr('AUTO.AI: автомобиль диагностикасы','AUTO.AI: диагностика автомобиля')}</h3><p>${tr('Ақауды анықтау үшін автомобильді қарап, өлшеу жүргізіп, қорытынды жасаңыз.','Осмотрите автомобиль, проведите измерения и определите причину неисправности.')}</p></div><a href="${url}" target="_blank" rel="noopener noreferrer">${tr('Жаңа қойындыда ашу','Открыть в новой вкладке')} ↗</a></div><iframe src="${url}" title="${tr('AUTO.AI автомобиль диагностикасы практикумы','AUTO.AI: практикум диагностики автомобиля')}" allow="fullscreen" allowfullscreen loading="lazy"></iframe><p class="auto-diagnostics-credit">${tr('AUTO.AI — Алматы көпсалалы колледжінің қолдауымен жасалған жоба. Жаттығу үшін интернет қажет.','AUTO.AI — проект при поддержке Алматинского многопрофильного колледжа. Для работы нужен интернет.')}</p></div>`;
      return original
        .replace(/<div class="college-skill-grid">[\s\S]*?<article class="college-skill-example">[\s\S]*?<\/article>/,'')
        .replace('</section><div class="college-skill-footer">',demo+'</section><div class="college-skill-footer">');
    }
    const item=videos[skill];
    if(!item)return original;
    const k=lang==='kz'?0:1;
    const illustration=`<figure class="skill-inline-video"><video controls autoplay loop muted playsinline preload="metadata" poster="seminar-assets/skill-videos/${item[0]}.png" aria-label="${E(item[1][k]+': '+item[2][k])}"><source src="seminar-assets/skill-videos/${item[0]}.mp4" type="video/mp4"></video><figcaption><strong>${item[1][k]}</strong><span>${item[2][k]}</span></figcaption></figure>`;
    const illustrated=original.replace(/(<h3>[\s\S]*?<\/h3><p class="college-skill-description">[\s\S]*?<\/p>)/,`<div class="skill-with-video"><div>$1</div>${illustration}</div>`);
    if(skill!=='learning-games')return illustrated;
    const tr=(kk,ru)=>lang==='kz'?kk:ru;
    const games={
      chef:{
        title:tr('Бас аспаз','Шеф-повар'),
        file:'chef.html?v=20261217-chef',
        prompt:tr('Топпен ойнауға «Бас аспаз» ойынын жаса. Плитаның екі көзінде бес минутта үш тағам дайындау керек. Қуырылған жұмыртқаға 3 минут, құймаққа 5 минут, шұжықшаларға 2 минут кетеді. Топ жоспар құрады, ал жүргізуші тағамдарды тінтуірмен немесе MediaPipe арқылы қол қимылымен орналастырады. Уақытты жылдамдатып, тапсырыстың қашан дайын болатынын көрсет.',
          'Создай игру «Шеф-повар» для обсуждения в группе. Нужно за пять минут приготовить на двух конфорках яичницу (3 минуты), блинчики (5 минут) и сосиски (2 минуты). Группа предлагает план, ведущий расставляет блюда мышью или жестами через MediaPipe. Запусти ускоренный таймер по команде и покажи, когда будет готов весь заказ.')
      },
      pc:{
        title:tr('Компьютер құрастыр','Собери компьютер'),
        file:'build-pc.html?v=20261217-pc',
        prompt:tr('Бірінші курс студенттеріне «Компьютер құрастыр» ойынын жаса. Процессорды, жедел жадты, бейнекартаны және SSD жинақтауышын қызметіне қарай орналастыру керек. Қате болса, кеңес бер. MediaPipe арқылы қол қимылымен және тінтуірмен басқаруды қос.',
          'Создай для первого курса игру «Собери компьютер». Студент расставляет процессор, оперативную память, видеокарту и SSD по их функциям. При ошибке дай подсказку. Добавь управление жестами через MediaPipe и оставь управление мышью.')
      }
    };
    const {title,file,prompt}=games[selectedGame];
    const url='seminar-assets/'+file+'&lang='+(lang==='kz'?'kk':'ru');
    const choices=Object.entries(games).map(([id,game])=>
      `<button type="button" data-game="${id}" aria-pressed="${id===selectedGame}">${game.title}</button>`).join('');
    return illustrated.replace(/<section class="college-skill-panel"([^>]*)>([\s\S]*?)<\/section>/,(_,attrs,previous)=>
      `<section class="pc-example"${attrs}>
        <div class="pc-launch">
          <div class="game-switch" role="group" aria-label="${tr('Ойын таңдау','Выбор игры')}">${choices}</div>
          <a href="${url}" target="_blank" rel="noopener noreferrer">${tr('Жаңа қойындыда ашу','Открыть в новой вкладке')} ↗</a>
        </div>
        <iframe title="${title}" src="${url}" allow="camera 'self'"></iframe>
        <details><summary>${tr('Ойын жасауға арналған сұрау','Пример запроса для этой игры')}</summary><p>${E(prompt)}</p></details>
        <details><summary>${tr('Дағды туралы және бейнемысал','Описание скилла и видео с другим примером')}</summary><div class="college-skill-panel">${previous.replace('controls autoplay loop','controls loop')}</div></details>
      </section>`);
  };
})();
