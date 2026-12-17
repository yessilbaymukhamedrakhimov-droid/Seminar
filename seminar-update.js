/* Regional seminar additions. Existing slide IDs remain stable. */
(() => {
  'use strict';
  const tr=(kk,ru)=>lang==='kz'?kk:ru;
  const regions=[
    ['akmola','Ақмола облысы','Акмолинская область'],['aktobe','Ақтөбе облысы','Актюбинская область'],
    ['almaty-region','Алматы облысы','Алматинская область'],['atyrau','Атырау облысы','Атырауская область'],
    ['east','Шығыс Қазақстан облысы','Восточно-Казахстанская область'],['almaty','Алматы қаласы','г. Алматы'],
    ['astana','Астана қаласы','г. Астана'],['shymkent','Шымкент қаласы','г. Шымкент'],
    ['zhambyl','Жамбыл облысы','Жамбылская область'],['west','Батыс Қазақстан облысы','Западно-Казахстанская область'],
    ['karaganda','Қарағанды облысы','Карагандинская область'],['kostanay','Қостанай облысы','Костанайская область'],
    ['kyzylorda','Қызылорда облысы','Кызылординская область'],['mangystau','Маңғыстау облысы','Мангистауская область'],
    ['abai','Абай облысы','Область Абай'],['zhetysu','Жетісу облысы','Область Жетысу'],
    ['ulytau','Ұлытау облысы','Область Ұлытау'],['pavlodar','Павлодар облысы','Павлодарская область'],
    ['north','Солтүстік Қазақстан облысы','Северо-Казахстанская область'],['turkestan','Түркістан облысы','Туркестанская область']
  ];
  const enhanced=new Set(['west','karaganda','kyzylorda','mangystau','abai','zhetysu','ulytau','pavlodar','north','turkestan']);
  const ids={regions:25,meet:26,shift:27,tasks:28,research:29,challenge:30,ideas:31,support:32,data:33,feedback:34,wifi:35,actions:36,wifiSite:37,pluginLocation:38,skillExamples:39,legacyRoom:40,platform:41,methodistCase:42,computerUse:43,skillIntro:44,practicalWork:45};
  const practicalWorkUrl='https://drive.google.com/drive/folders/1QqmHkno1HpPdiN4Bb0ywRgW9tQaJBqj4?usp=drive_link';
  const feedbackUrl='https://docs.google.com/forms/d/e/1FAIpQLSfhI7y1kWTMQm2VDeWx1DEMEtD3lSlhAovqHhzRVwaEQGVxeA/viewform';
  const extraIds=new Set(Object.values(ids).filter(x=>x!==ids.regions));
  const originalChapters=CHAPTERS.map(c=>({...c,slides:[...c.slides]}));
  // Omit the selected introduction, research, ideas and activity slides.
  const removedSlides=new Set([2,3,15,18,24,25,27,29,31,33,35,36,37,ids.computerUse,ids.pluginLocation,ids.skillIntro,ids.legacyRoom]);
  const removedSlideTargets={[ids.computerUse]:11,[ids.pluginLocation]:ids.platform,[ids.skillIntro]:ids.platform,[ids.legacyRoom]:11,35:22,37:22,24:22,36:22,2:4,3:4,15:24,18:22,25:7,27:7,29:11,31:22,33:22};
  for(const [id,target] of Object.entries(REDIRECT)){
    if(removedSlides.has(target))REDIRECT[id]=removedSlideTargets[target];
  }
  Object.assign(REDIRECT,removedSlideTargets);
  const initialHash=window.VACANCY_INITIAL_HASH||location.hash;
  let selected='',showRegionChoices=false;
  try{selected=new URL(location.href).searchParams.get('region')||localStorage.getItem('seminar-region')||'';}catch{}
  if(!regions.some(r=>r[0]===selected))selected='';
  const enabled=()=>enhanced.has(selected);
  const regionName=(id=selected)=>{const r=regions.find(r=>r[0]===id);return r?r[lang==='kz'?1:2]:'';};
  let dataRegion=['turkestan','kyzylorda'].includes(selected)?selected:'turkestan';
  let search='';
  const titles={
    45:['Практикалық жұмыс','Практическая работа'],
    42:['Әдіскер кейсі: Excel-ден дайын есепке дейін','Кейс методиста: от Excel к готовому отчёту'],
    41:['ChatGPT плагиндері мен скиллдері','Плагины и скиллы в ChatGPT'],
    39:['Dot — ChatGPT ішіндегі жеке көмекшіңіз','Dot — личный помощник в ChatGPT'],
    37:['Wi-Fi: интерактивті пәтер зертханасы','Wi-Fi: интерактивная лаборатория квартиры'],
    36:['Сіздің келесі қадамдарыңыз','Ваши дальнейшие действия'],
    35:['Жағдаят: үйдегі Wi-Fi нашар жұмыс істейді','Ситуация: дома плохо работает Wi-Fi'],
    25:['Өңіріңізді таңдаңыз','Выберите свой регион'],
    26:['ChatGPT пайдалану тәжірибелеріңізбен бөлісіңіздер','Поделитесь своим опытом использования ChatGPT'],
    27:['ЖИ-мен жұмыс: назар неге ауысады?','Как меняется наша работа с AI'],
    28:['Кесте бойынша тапсырмалар','Задачи по расписанию'],
    29:['Жеке тәжірибе: зерттеу және AI','Личный опыт: исследование и AI'],
    30:['CODEX CHALLENGE · Қатысу','CODEX CHALLENGE · Участие'],
    31:['Сіздің идеяларыңыз — болашақ әзірлемелерге негіз','Ваши идеи — основа будущих разработок'],
    32:['Техникалық қолдау','Техническая поддержка'],
    33:['Өңірлердегі қатысу және белсенділік','Участие и активность в регионах'],
    34:['Кері байланыс','Обратная связь']
  };
  const subtitles={
    45:['Материалдар папкасын ашыңыз немесе QR-кодты сканерлеңіз.','Откройте папку с материалами или отсканируйте QR-код.'],
    42:['Бір кесте — колледждегі талдау мен есептілік үшін.','Одна таблица — для аналитики и отчётности колледжа.'],
    41:['Pedagog BilimAI College — плагин, ал «Сабақ жоспары» — оның скиллдерінің бірі.','Pedagog BilimAI College — плагин, а «План занятия» — один из его скиллов.'],
    39:['Сіз тапсырманы бір рет бересіз. Dot оны чат жабылғаннан кейін де орындай береді және маңызды жаңалық болса, өзі хабарлайды.','Вы даёте поручение один раз. Dot продолжает работать, даже когда чат закрыт, и сам сообщает о важных изменениях.'],
    37:['QR-кодты сканерлеңіз немесе сайтты ашыңыз.','Отсканируйте QR-код или откройте сайт.'],
    36:['',''],
    35:['Тегін ChatGPT — 1 минут','Бесплатный ChatGPT — 1 минута'],
    25:['Семинарды жалғастыру үшін облысты немесе қаланы таңдаңыз.','Выберите область или город, чтобы продолжить семинар.'],
    26:['',''],
    27:['Негізгі назар — AI жауабын тексеру, түсіну және жетілдіру.','В центре внимания — проверка, осмысление и доработка ответа AI.'],
    28:['Тапсырманы бір рет сипаттаңыз және оның орындалу уақытын белгілеңіз.','Опишите задачу и задайте время её выполнения.'],
    29:['Ғылыми мақалаға арналған зерттеуде AI қолдану тәжірибесі.','Опыт использования AI в исследовании для научной статьи.'],
    30:['QR-кодты сканерлеп, қатысу туралы ақпаратқа өтіңіз.','Отсканируйте QR-код, чтобы перейти к информации об участии.'],
    31:['Болашақ әзірлемелерге арналған ұсыныстарыңызды бірге талқылайық.','Обсудим ваши предложения для будущих разработок.'],
    32:['Сұрағыңыз болса, Telegram-дағы қолдау қызметіне жазыңыз.','Если нужна помощь, напишите в службу поддержки в Telegram.'],
    33:['Облыстар, аудандар және колледждер бойынша жиынтық статистика.','Сводная статистика по областям, районам и колледжам.'],
    34:['Семинар туралы пікіріңізбен бөлісіңіз.','Поделитесь впечатлениями о семинаре.']
  };
  for(const l of ['kz','ru'])for(const [id,t] of Object.entries(titles)){
    const k=l==='kz'?0:1;DATA[l][+id]=['','','',subtitles[id][k]];
    FINAL_UI[l].titles[id]=t[k];FINAL_UI[l].subtitles[id]=subtitles[id][k];
    DETAILS[l][id]={notes:subtitles[id][k],links:[]};
  }
  DETAILS.ru[ids.methodistCase].notes='Покажите общий источник данных: методист работает в Excel, синхронизация обновляет Google Таблицу. На её основе Sites показывает дашборд качественного состава, а в Projects таблица используется как источник для отчёта по приложенному шаблону. Обратите внимание на образование, категории, педагогический стаж и повышение квалификации. Это статичная схема кейса: макеты не выполняют синхронизацию и не содержат рабочую таблицу, персональные строки или реальные числовые показатели.';
  DETAILS.kz[ids.methodistCase].notes='Ортақ дереккөзді көрсетіңіз: әдіскер Excel-де жұмыс істейді, синхрондау Google кестесін жаңартады. Осы кестеден Sites сапалық құрам дашбордын көрсетеді, ал Projects оны тіркелген үлгі бойынша есеп дайындауға дереккөз ретінде пайдаланады. Білім деңгейі, санаттар, педагогикалық өтіл және біліктілікті арттыру көрсеткіштеріне назар аударыңыз. Бұл — кейстің статикалық сызбасы: макеттер синхрондауды орындамайды, жұмыс файлын, дербес жазбаларды немесе нақты сандық көрсеткіштерді қамтымайды.';
  DETAILS.ru[ids.skillExamples].notes='Покажите папку «Семинар» на Google Диске. В ней два файла с программой. В первой версии семинар начинается в 10:00, в новой — в 11:30. Dot сравнивает документы и сообщает о переносе. Уточните, что в этом примере доступ к Google Диску уже разрешён. Возможности зависят от настроек организации. Это учебная анимация с вымышленными файлами. Для показа по шагам нажимайте на пункты примера.';
  DETAILS.kz[ids.skillExamples].notes='Google Дискідегі «Семинар» қалтасын көрсетіңіз. Онда бағдарламаның екі нұсқасы бар. Алғашқы нұсқада семинар 10:00-де, жаңа нұсқада 11:30-да басталады. Dot құжаттарды салыстырып, уақыттың өзгергенін хабарлайды. Бұл мысалда Google Дискіге кіруге рұқсат берілген. Мүмкіндіктер ұйымның баптауларына байланысты. Анимацияда оқу үшін ойдан құрастырылған файлдар қолданылады. Кезеңдерді жеке көрсету үшін тиісті батырманы басыңыз.';
  DETAILS.ru[ids.platform].notes='Откройте «Плагины» и покажите Pedagog BilimAI College. В нём выберите «План занятия». Дайте запрос «Подготовь план занятия по теме „Инфляция“». Скилл задаёт порядок заполнения формы № 130. Проверьте готовый документ Word и адаптируйте его под свою группу.';
  DETAILS.kz[ids.platform].notes='«Плагиндер» бөлімін ашып, Pedagog BilimAI College плагинін көрсетіңіз. Ондағы «Сабақ жоспары» скиллін таңдаңыз. «Инфляция тақырыбына сабақ жоспарын дайында» деп сұраңыз. Скилл № 130 нысанын толтыру тәртібін белгілейді. Дайын Word құжатын тексеріп, тобыңызға бейімдеңіз.';
  for(const l of ['kz','ru'])DETAILS[l][ids.platform].links=[
    {text:l==='kz'?'Плагиндер':'Плагины',url:'https://learn.chatgpt.com/docs/plugins'},
    {text:l==='kz'?'Скиллдер':'Скиллы',url:'https://help.openai.com/en/articles/20001066-skills-in-chatgpt'}
  ];
  DETAILS.ru[ids.practicalWork].notes='Дайте участникам время открыть папку «ChatGPT Edu» и перейти к практической работе.';
  DETAILS.kz[ids.practicalWork].notes='Қатысушыларға «ChatGPT Edu» папкасын ашып, практикалық жұмысқа кірісуге уақыт беріңіз.';
  const originalActivationSubtitle={kz:FINAL_UI.kz.subtitles[18],ru:FINAL_UI.ru.subtitles[18]};
  function rebuild(){
    const next=originalChapters.map(c=>({...c,slides:[...c.slides]}));
    const tools=next.find(c=>c.slides.includes(7));
    tools.slides.unshift(ids.meet,...(enabled()?[ids.shift]:[]));
    tools.slides.splice(tools.slides.indexOf(7)+1,0,ids.platform);
    if(enabled()){
      next.find(c=>c.slides.includes(11)).slides.unshift(ids.research);
      next.find(c=>c.slides.includes(24)).slides.push(ids.challenge,ids.ideas);
      const last=next.find(c=>c.slides.includes(22));last.slides.splice(last.slides.indexOf(22),0,ids.support,ids.data);
    }
    const challenge=next.find(c=>c.slides.includes(24));
    challenge.slides.splice(challenge.slides.indexOf(24)+1,0,ids.actions);
    const practice=next.find(c=>c.slides.includes(13));
    practice.slides.splice(practice.slides.indexOf(13)+1,0,ids.wifi,ids.wifiSite);
    const exampleChapter=next.find(c=>c.slides.includes(13));
    exampleChapter.slides.splice(exampleChapter.slides.indexOf(13)+1,0,ids.skillExamples,ids.methodistCase);
    for(const chapter of next)chapter.slides=chapter.slides.filter(id=>!removedSlides.has(id));
    const previousSlide=ids.methodistCase;
    const practicalChapter=next.find(chapter=>chapter.slides.includes(previousSlide));
    practicalChapter.slides.splice(practicalChapter.slides.indexOf(previousSlide)+1,0,ids.practicalWork);
    const closingChapter=next.find(chapter=>chapter.slides.includes(22));
    closingChapter.slides.splice(closingChapter.slides.indexOf(22),0,ids.feedback);
    CHAPTERS.splice(0,CHAPTERS.length,...next.filter(chapter=>chapter.slides.length));FLOW.splice(0,FLOW.length,...CHAPTERS.flatMap(c=>c.slides));
    if(!enabled()&&R.mode==='tasks')R.mode='modes';
    for(const l of ['kz','ru'])FINAL_UI[l].subtitles[18]=enabled()?(l==='kz'?'Алдымен іске қосу қадамдарын орындаңыз, қажет болса бейненұсқаулықты ашыңыз.':'Начните с шагов активации, затем при необходимости откройте видеоинструкцию.'):originalActivationSubtitle[l];
  }
  rebuild();R.activation=enabled()?'steps':'video';
  function allowed(n){
    if(n===ids.computerUse){
      collegeSkillSelection.pedagog=COLLEGE_SKILL_DATA.pedagog.findIndex(skill=>skill[0]==='computer-use-demo');
      return 11;
    }
    // Old links to the standalone classroom now open the matching tab on the Pedagog slide.
    if(n===ids.legacyRoom)collegeSkillSelection.pedagog=COLLEGE_SKILL_DATA.pedagog.findIndex(skill=>skill[0]==='3d-overview');
    if(n===ids.tasks){R.mode=enabled()?'tasks':'modes';n=7;}
    if(!FLOW.includes(n))n=REDIRECT[n]??0;
    if(!FLOW.includes(n))n=0;
    return n;
  }
  parseHash=function(){const m=location.hash.match(/^#(kz|ru|en)\/(\d+)$/);if(m){lang=m[1]==='en'?'ru':m[1];idx=allowed(Number(m[2])-1);}};
  const previousGo=go;
  go=function(n){if(n===ids.regions||FLOW.includes(n)||extraIds.has(n))return previousGo(allowed(n));return previousGo(allowed(REDIRECT[n]??n));};
  const jump=(label,id,icon='arrow',cls='action')=>B(label,'goto',icon,cls,`data-index="${id}"`);
  const link=(label,url,cls='action')=>`<a class="${cls}" href="${E(url)}" target="_blank" rel="noopener noreferrer">${E(label)}${I('link')}</a>`;
  function driveDemoSvg(){
    const prompts=lang==='kz'?['жаса…','өзгерт…','атауын өзгерт…','аудар…']:['создай…','измени…','переименуй…','переведи…'];
    return `<svg class="drive-chat-svg drive-composer-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="${tr('Google Drive бар ChatGPT сұрау өрісі','Поле запроса ChatGPT с подключённым Google Drive')}"><style>.drive-prompt{opacity:0;animation:drivePrompt 20s linear infinite}.drive-typing{animation:driveTyping 5s steps(42,end) infinite}.drive-caret{animation:driveCaret .7s steps(1) infinite}@keyframes drivePrompt{0%,23%{opacity:1}24%,100%{opacity:0}}@keyframes driveTyping{0%,9%{width:0}64%,100%{width:700px}}@keyframes driveCaret{50%{opacity:0}}@media(prefers-reduced-motion:reduce){.drive-prompt{animation:none;opacity:0}.drive-prompt:first-of-type{opacity:1}.drive-typing{animation:none;width:700px}}</style><defs><filter id="composer-shadow" x="-10%" y="-60%" width="120%" height="220%"><feDropShadow dx="0" dy="7" stdDeviation="12" flood-color="#172437" flood-opacity=".06"/></filter><clipPath id="composer-type"><rect class="drive-typing" x="230" y="81" width="700" height="38"/></clipPath></defs><rect x="18" y="55" width="964" height="154" rx="37" fill="white" stroke="#e6e6e6" filter="url(#composer-shadow)"/><g transform="translate(45 88) scale(.72)"><path d="M8 22L18 5h10L18 22z" fill="#0f9d58"/><path d="M18 5h10l10 17H28z" fill="#fbbc04"/><path d="M8 22h30l-5 9H13z" fill="#4285f4"/></g><text x="79" y="111" font-family="Arial,sans-serif" font-size="21" fill="#0673e8" font-weight="600">Google Drive</text>${prompts.map((text,i)=>`<g class="drive-prompt" style="animation-delay:-${20-i*5}s"><g clip-path="url(#composer-type)"><text x="235" y="111" font-family="Arial,sans-serif" font-size="21" fill="#171717">${E(text)}</text></g></g>`).join('')}<path d="M43 174h18m-9-9v18" stroke="#171717" stroke-width="2" stroke-linecap="round"/><text x="723" y="179" font-family="Arial,sans-serif" font-size="16" fill="#242424">GPT-6 Sol<tspan fill="#929292"> ${tr('Жеңіл','Лёгкое')}</tspan></text><g fill="none" stroke="#242424" stroke-width="1.7" stroke-linecap="round"><rect x="886" y="159" width="8" height="15" rx="4"/><path d="M882 170q0 11 8 11t8-11m-8 11v5m-4 0h8"/></g><circle cx="948" cy="173" r="23" fill="#2d66c8"/><path d="M948 183v-21m-8 8 8-8 8 8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  const curipodUrl='https://curipod.com/0748f247-656b-5570-98bf-f46494e47fdc/lessons/c6a88a02-8254-43cf-8fcb-72097f3ec6f6/edit';
  function qrSlide(kind,url,label){
    return `${head()}<div class="seminar-qr-layout"><a class="seminar-qr-link" href="${E(url)}" target="_blank" rel="noopener noreferrer" aria-label="${E(label)}"><img class="seminar-qr ${['challenge','support'].includes(kind)?'branded':''}" src="seminar-assets/${kind}-qr.png" alt="${E(label)} · QR"></a><div class="seminar-qr-caption">${link(label,url,'action secondary')}<span>${E(url.replace('https://',''))}</span></div>${kind==='meet-curipod'?`<div class="curipod-help-action"><button class="quiet-btn" data-seminar="curipod-help" aria-haspopup="dialog">${I('note')}${tr('Жүргізушіге арналған нұсқаулық','Инструкция для ведущего')}</button></div>`:''}</div>`;
  }
  function seminarFormQr(asset,url,label){
    return `${head()}<div class="seminar-qr-layout seminar-qr-compact">
      <div class="seminar-qr-link"><img class="seminar-qr" src="seminar-assets/${asset}-qr.svg" width="420" height="420" alt="${E(label)} · QR"></div>
      <div class="seminar-qr-caption">${link(label,url,'action')}</div>
    </div>`;
  }
  function activityView(kind){
    const config={
      meet:{icon:'chat',url:'https://tinyurl.com/23t39fhd',label:tr('Танысуды бастау','Начать знакомство'),lead:tr('Сіз және ChatGPT','Вы и ChatGPT'),body:tr('Қандай міндеттерде қолданасыз? Қандай тәжірибеңізбен бөліскіңіз келеді?','В каких задачах вы его используете? Каким опытом хотите поделиться?'),items:[tr('Тәжірибе','Опыт'),tr('Күнделікті міндеттер','Повседневные задачи'),tr('Жаңа мүмкіндіктер','Новые возможности')]},
      ideas:{icon:'spark',url:'https://tinyurl.com/3zw9yzk9',label:tr('Идеямен бөлісу','Поделиться идеей'),lead:tr('Келесі қадамды бірге ойластырайық','Вместе определим следующий шаг'),body:tr('Жұмысыңызды жеңілдететін жаңа құралдар мен мүмкіндіктер туралы идеяларыңызды бөлісіңіз.','Поделитесь идеями новых инструментов и возможностей, которые упростят вашу работу.'),items:[tr('Қажеттіліктер','Потребности'),tr('Ұсыныстар','Предложения'),tr('Болашақ әзірлемелер','Будущие разработки')]},
    }[kind];
    return `${head()}<section class="activity-card activity-${kind}"><div class="activity-copy"><span class="activity-icon">${I(config.icon)}</span><h3>${config.lead}</h3><p>${config.body}</p>${link(config.label,config.url,'action activity-open')}</div><div class="activity-topics" aria-hidden="true"><span class="activity-orbit"></span>${config.items.map((x,i)=>`<div class="activity-topic"><span>0${i+1}</span>${E(x)}</div>`).join('')}</div></section>`;
  }
  function modesTabs(){return tabs([['modes','Chat / Work / Codex'],...(enabled()?[['tasks',tr('Кесте бойынша тапсырма','Задачи по расписанию')]]:[]),['power',tr('Қуатты таңдау','Выбор мощностей/моделей')],['astra',tr('Astra: жоба мысалдары','Astra: примеры проектов')]],'mode');}
  function shiftView(){
    const prep=tr('Іздеу, зерттеу, дайындық','Поиск, исследование, подготовка'),check=tr('Нәтижені тексеру','Проверка результата');
    return `${head()}<div class="seminar-shift"><div class="shift-legend"><span><i class="prep"></i>${prep}</span><span><i class="validation"></i>${check}</span></div>${[[tr('AI пайда болғанға дейін','До появления AI'),90,10],[tr('AI көмекшісімен','С AI-ассистентом'),10,90]].map(([name,p,v])=>`<article class="shift-row"><div class="shift-row-heading"><h3>${name}</h3><span>100%</span></div><div class="shift-track" role="img" aria-label="${E(name+': '+prep+' '+p+'%, '+check+' '+v+'%')}"><div class="prep" style="width:${p}%"><strong>${p}%</strong></div><div class="validation" style="width:${v}%"><strong>${v}%</strong></div></div></article>`).join('')}<div class="shift-takeaway">${I('check')}<p>${tr('AI ұсынады. Біз тексереміз, бағалаймыз және жетілдіреміз.','AI предлагает. Мы проверяем, оцениваем и дорабатываем.')}</p></div><p class="input-note">${tr('90/10 — жұмыс фокусының өзгеруін көрсететін шартты үлгі.','90/10 — условная иллюстрация изменения фокуса работы.')}</p></div>`;
  }
  function taskPrompt(){return tr('Әр дүйсенбіде Қазақстан уақытымен (UTC+5) сағат 08:00-де колледж студенттеріне арналған үш қысқа интерактивті тапсырма идеясын ұсын. Әрқайсысы үшін мақсатын, өткізу уақытын және қажетті материалдарды көрсет.','Каждый понедельник в 08:00 по времени Казахстана (UTC+5) предлагай три идеи коротких интерактивных заданий для студентов колледжа. Для каждой укажи цель, время проведения и необходимые материалы.');}
  function tasksView(){return `<div class="scheduled-panel"><div class="scheduled-layout"><section><div class="schedule-clock">${I('clock')}<div><strong>08:00</strong><span>${tr('Әр дүйсенбі · UTC+5','Каждый понедельник · UTC+5')}</span></div></div><ol class="schedule-steps">${[tr('Тапсырманы сипаттаңыз','Опишите задачу'),tr('Уақыт пен қайталану жиілігін көрсетіңіз','Укажите время и периодичность'),tr('ChatGPT растауын тексеріңіз','Проверьте подтверждение ChatGPT')].map(x=>`<li>${x}</li>`).join('')}</ol><p>${tr('Бір реттік еске салулар, тұрақты тапсырмалар және мерзімді шолулар. Хабарландыруларды баптаулардан қосуға болады.','Разовые напоминания, повторяющиеся задания и регулярные обзоры. Уведомления можно включить в настройках.')}</p></section><section class="schedule-prompt"><span class="soft-label">${tr('Педагогке арналған мысал','Пример для педагога')}</span><textarea id="scheduled-prompt" aria-label="${tr('Тапсырма сұрауы','Запрос для задачи')}" readonly>${E(taskPrompt())}</textarea><div class="actions"><button class="action" data-seminar="copy-prompt" aria-controls="scheduled-prompt">${tr('Сұрауды көшіру','Скопировать запрос')}${I('copy')}</button>${link(tr('ChatGPT ашу','Открыть ChatGPT'),'https://chatgpt.com/','action secondary')}</div></section></div><p class="input-note schedule-note">${tr('Қолжетімділік аккаунт пен жұмыс кеңістігінің баптауларына байланысты. Тапсырмаларды Scheduled бөлімінде басқаруға болады.','Доступность зависит от аккаунта и настроек рабочего пространства. Управляйте задачами в разделе Scheduled.')}</p>${externalSources([['OpenAI · Scheduled tasks','https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt']])}</div>`;}
  const metricLabels=()=>[tr('Модульді бастады','Начали модуль'),tr('Модульді аяқтады','Завершили модуль'),tr('Лицензияны іске қосты','Активировали лицензию'),tr('Лицензияны қолданады','Используют лицензию')];
  const number=v=>v==null?'—':E(v);
  function metrics(totals,cls=''){return `<div class="regional-metrics ${cls}">${metricLabels().map((s,j)=>`<div><strong>${number(totals[j])}</strong><span>${s}</span></div>`).join('')}</div>`;}
  function dataset(){return window.SEMINAR_REGIONAL_DATA.find(r=>r.id===dataRegion);}
  function dataResults(){
    const r=dataset(),q=search.trim().toLocaleLowerCase();let shown=0;
    const districts=r.districts.map(d=>{
      const districtMatches=d.name.toLocaleLowerCase().includes(q);
      const colleges=d.colleges.filter(c=>!q||districtMatches||c.name.toLocaleLowerCase().includes(q));
      if(!colleges.length)return '';shown+=colleges.length;
      return `<details class="regional-district" ${q?'open':''}><summary><span>${E(d.name)}</span><small>${d.colleges.length} ${tr('колледж','колледжей')} · ${d.teacherCount} ${tr('педагог','педагогов')}</small></summary>${metrics(d.totals,'compact')}<div class="regional-colleges">${colleges.map(c=>`<section class="regional-college regional-college-summary"><h3>${E(c.name)}</h3><p class="regional-note">${c.teacherCount} ${tr('педагог','педагогов')}</p>${metrics(c.totals,'compact')}</section>`).join('')}</div></details>`;
    }).filter(Boolean).join('');
    return `<p class="regional-result-count" role="status">${tr('Көрсетілген колледждер','Показано колледжей')}: ${shown}</p>${districts||`<p class="regional-empty">${tr('Сәйкес жазба табылмады.','Подходящих записей не найдено.')}</p>`}`;
  }
  function dataView(){
    const r=dataset();
    return `${head()}<div class="regional-toolbar"><label>${tr('Облыс','Область')}<select id="regional-area">${window.SEMINAR_REGIONAL_DATA.map(a=>`<option value="${a.id}" ${a.id===dataRegion?'selected':''}>${E(regionName(a.id))}</option>`).join('')}</select></label><label class="regional-search-label">${tr('Аудан немесе колледж','Район или колледж')}<input id="regional-search" type="search" value="${E(search)}" placeholder="${tr('Іздеу…','Поиск…')}"></label></div>${metrics(r.totals)}<p class="regional-note">${r.districts.length} ${tr('аудан / қала','районов / городов')} · ${r.districts.reduce((n,d)=>n+d.colleges.length,0)} ${tr('колледж','колледжей')} · ${r.teacherCount} ${tr('педагог','педагогов')}. ${tr('Бастапқы деректердің жиынтық көрсеткіштері ғана берілген. Педагогтердің аты-жөні мен жеке жазбалары енгізілмеген.','Только сводные показатели исходной выгрузки. ФИО и персональные записи преподавателей не включены.')}</p><div id="regional-results">${dataResults()}</div>`;
  }
  function computerAgentView(){
    const prompt=tr(
      '@Pedagog BilimAI College, 1С оқу базасын ашып, студенттерге тауардың келіп түсуін оқу мысалында қалай рәсімдеу керегін көрсет. Әр қадамды қазақ тілінде түсіндір. Содан кейін басқа деректермен өз бетінше орындауға тапсырма бер. Студент аяқтаған соң, нәтижесін тексер.',
      '@Pedagog BilimAI College, открой учебную базу 1С и покажи студентам, как оформить поступление товара на учебном примере. Объясняй каждый шаг на казахском языке. Затем дай самостоятельное задание с другими данными. Когда студент закончит, проверь его результат.'
    );
    return `<h3>BilimAI Computer Agent</h3>
    <p class="college-skill-description">${tr('Pedagog скиллі қолжетімді бағдарламалар мен сайттарда жұмыс істеуге көмектеседі. Экрандағы әрекеттер үшін қолжетімді Computer Use құралын қолданады.','Скилл Pedagog помогает работать в доступных программах и на сайтах. Для действий на экране он использует Computer Use, когда этот инструмент доступен.')}</p>
    <aside class="computer-use-prep" aria-label="${tr('Көрсетілімге дейін','Перед показом')}">
      <strong>${tr('Көрсетілімге дейін','Перед показом')}</strong>
      <p>${tr('Компьютердегі ChatGPT қолданбасында қолжетімді болса, GPT-6.1 Terra моделін таңдаңыз. Computer Use үшін пайымдау деңгейін Instant режимінен жоғары қойып, параметрлердегі Computer use бөлімінен қажет бағдарламаға қолжетімділікті тексеріңіз.','В приложении ChatGPT для компьютера выберите GPT-6.1 Terra, если она доступна. Для Computer Use задайте уровень рассуждения выше Instant и проверьте доступ к нужному приложению в разделе «Настройки → Computer use».')}</p>
      <a href="https://learn.chatgpt.com/docs/models?surface=app" target="_blank" rel="noopener noreferrer">${tr('Модельді таңдау','Выбор модели')}</a> ·
      <a href="https://learn.chatgpt.com/docs/computer-use" target="_blank" rel="noopener noreferrer">${tr('Computer Use баптауы','Настройка Computer Use')}</a>
    </aside>
    <div class="computer-use-case">
      <section class="seminar-case-card">
        <h3>${tr('Не істей алады','Что умеет')}</h3>
        <ul>
          <li><strong>${tr('Көрсет','Покажи')}</strong> — ${tr('үлгіде әрекетті көрсетіп, нәтижесін түсіндіреді.','демонстрирует действие на примере и объясняет результат.')}</li>
          <li><strong>${tr('Үйрет','Научи')}</strong> — ${tr('қадамдарды ретімен түсіндіреді. Әр қадамды өзіңіз орындайсыз.','даёт инструкции по шагам. Каждый шаг выполняете вы.')}</li>
          <li><strong>${tr('Орында','Выполни')}</strong> — ${tr('бағдарламадағы немесе сайттағы тапсырманы орындап, нәтижесін тексереді.','выполняет задачу в программе или на сайте и проверяет результат.')}</li>
          <li><strong>${tr('Тексер','Проверь')}</strong> — ${tr('ашық құжатты немесе жұмысты қарап, түзету керек тұстарын көрсетеді.','просматривает открытый документ или работу и подсказывает, что исправить.')}</li>
        </ul>
      </section>
      <section class="seminar-case-card computer-use-prompt">
        <h3><label for="computer-agent-prompt">${tr('1С · Тауардың келіп түсуін рәсімдеу','1С · Оформление поступления товара')}</label></h3>
        <textarea id="computer-agent-prompt" rows="8" readonly>${E(prompt)}</textarea>
        <button type="button" class="action secondary" data-seminar="copy-prompt" aria-controls="computer-agent-prompt">${tr('Сұрауды көшіру','Скопировать запрос')}${I('copy')}</button>
      </section>
    </div>
    <div class="college-skill-footer"><a href="https://github.com/yessilbaymukhamedrakhimov-droid/Prepadavatel_tipo/blob/main/plugins/college-oqytushy/skills/universal-computer-use/SKILL.md" target="_blank" rel="noopener noreferrer">GitHub · ${tr('Скилл туралы','Описание скилла')} ↗</a></div>`;
  }
  function pluginDefinitions(){
    return `<dl class="plugin-definitions">
      <div><dt>${tr('Плагиндер','Плагины')} <span lang="en">Plugins</span></dt>
        <dd>${tr('ChatGPT-ге скиллдер қосатын немесе оны сыртқы сервистермен байланыстыратын кеңейтімдер.','Расширения для ChatGPT, которые добавляют скиллы или подключают внешние сервисы.')}</dd>
      </div>
      <div><dt>${tr('Скиллдер','Скиллы')} <span lang="en">Skills</span></dt>
        <dd>${tr('ChatGPT-ге нақты тапсырманы қалай орындау керегін көрсететін дайын нұсқаулықтар.','Готовые инструкции, по которым ChatGPT шаг за шагом выполняет конкретную задачу.')}</dd>
      </div>
    </dl>`;
  }
  function methodistCaseView(){
    const brand=(service,label)=>`<img class="mc-brand-icon" src="seminar-assets/case-${service}.${service==='openai'?'svg':'png'}" alt="${label}">`;
    const folder='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>';
    const documentIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 3h8l4 4v14H6Z M14 3v5h4 M9 12h6 M9 16h6"/></svg>';
    const syncIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 7a8 8 0 0 0-14-2L3 8m0-5v5h5M4 17a8 8 0 0 0 14 2l3-3m0 5v-5h-5"/></svg>';
    const table=()=>`<div class="mc-formula"><span>✓</span><span>ƒx</span><i></i></div><table class="mc-sheet-grid" aria-label="${tr('Дербес деректері жоқ кесте макеті','Макет таблицы без персональных данных')}"><thead><tr><th></th>${['A','B','C','D'].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody><tr><th>1</th>${[tr('Білімі','Образование'),tr('Санаты','Категория'),tr('Өтілі','Стаж'),tr('Курстар','Курсы')].map(x=>`<td>${x}</td>`).join('')}</tr>${[2,3,4].map((n,i)=>`<tr><th>${n}</th>${[74,52,63,80].map((w,j)=>`<td><i style="width:${w-i*8+j*2}%"></i></td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const measures=[tr('Білім деңгейі','Образование'),tr('Санаттар','Категории'),tr('Педагогикалық өтіл','Педагогический стаж'),tr('Біліктілікті арттыру','Повышение квалификации')];
    const prompt=tr('Жобаның Google кестесіне сүйеніп, тіркелген үлгі бойынша есеп дайында. Құрылымы мен бөлім атауларын сақта. Деректер жетіспесе, көрсет.','Подготовь отчёт по прикреплённому шаблону на основе Google Таблицы проекта. Сохрани структуру и названия разделов. Если данных не хватает, укажи это.');
    return `${head()}<section class="methodist-case" aria-label="${tr('Excel, Google кесте, Sites және Projects арасындағы жұмыс барысы','Схема работы Excel, Google Таблицы, Sites и Projects')}"><div class="mc-flow">
      <article class="mc-node mc-excel"><div class="mc-node-caption"><span>01</span>${tr('Деректерді жаңарту','Обновить данные')}</div><div class="mc-window"><header class="mc-excel-bar">${brand('excel','Microsoft Excel')}<strong>Excel</strong><span>···</span></header><div class="mc-file-name">${tr('Сапалық құрам','Качественный состав')}.xlsx</div><div class="mc-excel-ribbon">${tr('Басты','Главная')}<span>${tr('Кірістіру','Вставка')}</span><b>${tr('Деректер','Данные')}</b></div>${table()}<div class="mc-sheet-tabs"><span>＋</span><b>${tr('Сапалық құрам','Качественный состав')}</b></div><div class="mc-sync-row"><span class="mc-sync">${syncIcon}${tr('Синхрондау','Синхронизировать')}</span></div></div><p class="mc-node-note">${tr('Әдіскер деректерді Excel-де толтырады.','Методист заполняет данные в Excel.')}</p></article>
      <div class="mc-transfer" aria-hidden="true"></div>
      <article class="mc-node mc-sheets"><div class="mc-node-caption"><span>02</span>${tr('Ортақ дереккөз','Общий источник')}</div><div class="mc-window"><header class="mc-google-bar">${brand('sheets','Google Sheets')}<div><strong>${tr('Сапалық құрам','Качественный состав')}</strong><small>${tr('Файл　Өңдеу　Көрініс','Файл　Правка　Вид')}</small></div></header><div class="mc-google-toolbar"><span>↶　↷</span><span>100%　▾</span><b>А</b><span>≡　▦</span></div>${table()}<div class="mc-sheet-tabs"><span>＋</span><b>${tr('Жиынтық кесте','Сводная таблица')}</b></div><div class="mc-updated"><span></span>${tr('Google Дисктегі кесте жаңарады','Таблица на Google Диске обновляется')}</div></div><p class="mc-node-note">${tr('Бір Google кестесі — екі сценарий.','Одна Google Таблица — два сценария.')}</p></article>
      <div class="mc-branch" aria-hidden="true"><i class="mc-branch-top"></i><i class="mc-branch-bottom"></i></div>
      <div class="mc-outcomes"><article class="mc-outcome mc-sites"><div class="mc-outcome-caption">${tr('МОНИТОРИНГ','МОНИТОРИНГ')}<span>Sites · ChatGPT Edu</span></div><div class="mc-window"><div class="mc-browser-bar"><i></i><i></i><i></i><span>${tr('Сапалық құрам · Дашборд','Качественный состав · Дашборд')}</span></div><div class="mc-dashboard"><div class="mc-dashboard-heading">${brand('openai','OpenAI')}<strong>${tr('Педагогтердің сапалық құрамы','Качественный состав педагогов')}</strong><span>${tr('Макет','Макет')}</span></div><div class="mc-indicators">${measures.map((label,i)=>`<div><span>${label}</span><div class="mc-mini-chart" aria-hidden="true">${[0,1,2,3].map((n)=>`<i style="height:${[45,76,58,94][(n+i)%4]}%"></i>`).join('')}</div></div>`).join('')}</div></div></div></article>
      <article class="mc-outcome mc-projects"><div class="mc-outcome-caption">${tr('ЕСЕПТІЛІК','ОТЧЁТНОСТЬ')}<span>ChatGPT Projects</span></div><div class="mc-window"><header class="mc-chatgpt-bar">${brand('openai','OpenAI')}<strong>ChatGPT</strong><span>Projects</span></header><div class="mc-project-body"><aside aria-hidden="true">${folder}${folder}${folder}</aside><div class="mc-project-main"><h3>${folder}${tr('Сапалық құрам','Качественный состав')}</h3><div class="mc-project-source">${brand('sheets','Google Sheets')}<span>Google ${tr('кесте — жоба дереккөзі','Таблица — источник проекта')}</span></div><div class="mc-report-flow"><div class="mc-attachment">${documentIcon}<span>${tr('Чаттағы есеп үлгісі','Шаблон отчёта в чате')}</span></div><span class="mc-report-arrow" aria-hidden="true">→</span><div class="mc-report-result"><strong>${tr('Үлгіге сай дайын есеп','Готовый отчёт по форме')}</strong><div aria-hidden="true"><i></i><i></i><i></i></div></div></div></div></div></div></article></div>
      </div><div class="mc-prompt">${brand('openai','OpenAI')}<div><span>${tr('PROJECTS ҮШІН СҰРАУ МЫСАЛЫ','ПРИМЕР ЗАПРОСА В PROJECTS')}</span><p>${prompt}</p></div></div></section>`;
  }
  const oldContent=content;
  function leafDiagram(){
    return `<svg class="lesson-leaf-svg" viewBox="0 0 640 480" role="img" aria-label="${tr('Жапырақтың бөліктері: тақтасы, жүйкелері, сағағы','Части листа: пластинка, жилки, черешок')}" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="480" fill="#f3faf5"/><path d="M260 395C155 390 110 300 140 215C163 153 214 100 260 55C308 120 350 160 378 215C407 288 376 369 260 395Z" fill="#93d6a1" stroke="#248454" stroke-width="5"/><path d="M260 55V430M260 330L161 271M260 272L160 217M260 213L193 154M260 329L367 267M260 269L365 215M260 211L327 155" fill="none" stroke="#248454" stroke-width="5" stroke-linecap="round"/><g class="leaf-annotation" fill="none" stroke="#5a6f7d" stroke-width="2"><path d="M366 211L419 145H443"/><path d="M282 268H443"/><path d="M262 420L418 374H443"/></g><g class="leaf-annotation" fill="#1c4937" font-family="Segoe UI,Arial,sans-serif" font-size="18" font-weight="600"><text x="449" y="150">${tr('Тақтасы','Пластинка')}</text><text x="449" y="273">${tr('Жүйкелері','Жилки')}</text><text x="449" y="379">${tr('Сағағы','Черешок')}</text></g></svg>`;
  }
  function svgLessonComparison(){
    const diagram=leafDiagram().replace('viewBox="0 0 640 480"','viewBox="110 25 300 430"');
    return `<section class="college-skill-panel svg-mini" role="tabpanel" id="college-panel-pedagog" aria-labelledby="college-tab-pedagog-${collegeSkillSelection.pedagog}"><h3>${tr('Бір мысал: фотореализм және SVG','Один пример: фотореализм и SVG')}</h3><div class="svg-mini-grid"><figure><img src="seminar-assets/leaf-photorealistic.png" alt="${tr('Жапырақтың фотореалистік бейнесі','Фотореалистичное изображение листа')}"><figcaption><strong>${tr('Фотореализм','Фотореализм')}</strong><span>${tr('Шынайы көрініс пен фактура. Генерация лимит жұмсайды.','Реалистичный вид и фактура. Генерация расходует лимит.')}</span></figcaption></figure><figure>${diagram}<figcaption><strong>${tr('Оқу SVG-иллюстрациясы','Учебная SVG-иллюстрация')}</strong><span>${tr('Қарапайым сызба, өңделетін пішіндер. Кодпен жасалады.','Простая схема, редактируемые формы. Создаётся кодом.')}</span></figcaption></figure></div><p class="svg-mini-takeaway">${tr('Сабақта құрылымды немесе байланысты түсіндіру үшін көбіне SVG жеткілікті. Сурет генераторы қажет емес; ИИ сұрауларының лимиттері сақталады.','Для объяснения строения или связей на занятии часто достаточно SVG. Генератор изображений не нужен; лимиты запросов к ИИ сохраняются.')}</p></section>`;
  }

  function computerRoomShowcase(){
    const roomUrl=`seminar-assets/computer-room-3d.html?v=20261216-room-gestures&lang=${lang==='kz'?'kk':'ru'}`;
    return `<div class="overview-showcase"><aside class="overview-showcase-copy"><span class="soft-label">${tr('БІР СҰРАУ + ФОТО','ОДИН ЗАПРОС + ФОТО')}</span><h3>${tr('Фотодан — 3D-кабинетке','Из фотографии — в 3D-кабинет')}</h3><p>${tr('Жай сурет емес: бұруға, жақындатуға және әр ракурстан қарауға болатын модель.','Модель можно вращать, приближать и рассматривать с разных ракурсов.')}</p><figure class="overview-reference"><img src="seminar-assets/computer-room-reference.jpg" alt="${tr('3D-модель жасалған компьютерлік кабинеттің бастапқы фотосы','Исходное фото компьютерного кабинета для создания 3D-модели')}" width="640" height="426"><figcaption>${tr('Референс: кабинеттің бастапқы фотосы','Референс: исходное фото кабинета')}</figcaption></figure><div class="overview-prompt"><span>${tr('ПРОМПТ МЫСАЛЫ','ПРИМЕР ПРОМПТА')}</span><blockquote>${tr('@Pedagog BilimAI College осы фото бойынша компьютерлік кабинеттің интерактивті 3D-моделін жаса.','@Pedagog BilimAI College по этому фото создай интерактивную 3D-модель компьютерного кабинета.')}</blockquote></div><p class="overview-showcase-note">${tr('Сынақ режимі. Өлшемдер мен фотода көрінбейтін бөліктер шамамен қалпына келтірілген.','Тестовый режим. Размеры и части вне кадра восстановлены приблизительно.')}</p><div class="overview-showcase-links overview-showcase-hint"><a data-room-open href="${roomUrl}" target="_blank" rel="noopener noreferrer">${tr('3D-шолуды бөлек ашу','Открыть 3D-обзор отдельно')}</a></div></aside><iframe class="overview-showcase-frame" src="${roomUrl}" title="${tr('Компьютерлік кабинеттің интерактивті 3D-шолуы','Интерактивный 3D-обзор компьютерного кабинета')}" allow="camera 'self'; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
  }
  content=function(){
    if(idx===ids.methodistCase)return methodistCaseView();

    if(idx===ids.skillExamples)return head()+window.SeminarDot.view(lang);

    if(idx===ids.platform)return `<div class="plugin-catalog-heading">${head()}<a class="action" href="https://chatgpt.com/plugins" target="_blank" rel="noopener noreferrer">${tr('Плагиндер','Плагины')}${I('link')}</a></div><figure class="large-plugin-catalog"><div class="large-plugin-crop"><img src="seminar-assets/plugins-catalog-original.png" alt="${tr('ChatGPT плагиндер каталогы','Каталог плагинов ChatGPT')}"></div><figcaption><span>${tr('Плагиндер каталогы','Каталог плагинов')}</span><button class="quiet-btn" data-seminar="platform-zoom" aria-haspopup="dialog">${tr('Үлкейту','Увеличить скриншот')}</button></figcaption></figure><div class="simple-drive-example"><div class="simple-drive-intro"><span class="soft-label">${tr("Мысал: Google Drive плагині","Пример: плагин Google Диска")}</span><p>${tr('Қосылған сервисті таңдаңыз да, тапсырманы жазыңыз.','Выберите подключённый сервис и напишите задачу.')}</p></div><div class="drive-demo-panel simple-drive-panel"><div class="drive-svg-demo">${driveDemoSvg()}</div><div class="drive-demo-controls"><button class="quiet-btn" data-seminar="drive-pause">${tr('Кідірту','Пауза')}</button><button class="quiet-btn" data-seminar="plugin-replay">${tr('Басынан','Сначала')}</button></div></div></div>`;

    if(idx===ids.feedback){
      return seminarFormQr('feedback',feedbackUrl,tr('Кері байланыс нысанын ашу','Открыть форму обратной связи'));
    }
    if(idx===ids.practicalWork){
      return seminarFormQr('practical-work',practicalWorkUrl,tr('Материалдар папкасын ашу','Открыть папку с материалами'));
    }
    if(idx===ids.wifiSite)return qrSlide('wifi-site-20261106','https://wifi-apartment-lab.chatgpt-edu-9818.chatgpt.site/',tr('Wi-Fi зертханасын ашу','Открыть Wi-Fi-лабораторию'));
    if(idx===ids.actions)return `<div class="next-actions-layout"><div><div class="next-actions-kicker">${tr('СЕМИНАРДАН — ТӘЖІРИБЕГЕ','ОТ СЕМИНАРА — К ПРАКТИКЕ')}</div><h2 class="next-actions-title">${tr('Сіздің келесі<br>қадамдарыңыз','Ваши дальнейшие<br>действия')}</h2></div><div class="next-actions-cards">${[[tr('Лицензия алу','Получение лицензии'),'check'],[tr('Алған біліммен бөлісу','Поделиться полученными знаниями'),'chat'],[tr('Сабақта қолданып көру','Попробовать на занятиях'),'spark']].map(([text,icon],i)=>`<article class="next-actions-card"><div class="next-actions-card-top"><span class="next-actions-icon">${I(icon)}</span><span class="next-actions-number">0${i+1}</span></div><h3>${text}</h3></article>`).join('')}</div></div>`;

    if(idx===ids.wifi)return `${head()}<div style="display:grid;gap:24px;max-width:1150px"><article style="padding:28px 32px;border:1px solid #e2d9fa;border-radius:22px;background:#fff"><span class="soft-label">${tr('ЖАҒДАЯТ','СИТУАЦИЯ')}</span><p style="font-size:clamp(22px,2.1vw,32px);margin-top:14px">${tr('Пәтерде бірнеше бөлме бар. Роутер дәлізде тұр: қонақ бөлмеде Wi-Fi жақсы, ал жатын бөлме мен жұмыс бөлмесінде бейнебайланыс үзіліп қалады. Қабырғалар әртүрлі материалдан жасалған. Роутерді қайда қойған дұрыс?','В квартире несколько комнат. Роутер стоит в прихожей: в гостиной Wi-Fi хороший, а в спальне и кабинете видеосвязь прерывается. Между комнатами — стены из разных материалов. Где лучше поставить роутер?')}</p></article></div>`;

    if(idx===ids.meet)return `${head()}<div class="curipod-help-action">${link(tr('Curipod-та сауалнаманы ашу','Открыть опрос в Curipod'),curipodUrl)}</div>`;
    if(idx===7&&R.mode==='usage')R.mode='modes';
    if(idx===ids.regions&&['atyrau','kostanay','aktobe','almaty-region','east'].includes(selected)&&!showRegionChoices){
      const workbook=selected==='east'?'https://onedrive.live.com/:x:/g/personal/7439eb7ce95bb850/IQAbjhe_ZRl8TLLZC5g7RIEdAeerECeMXyL848agiUiYizU':selected==='almaty-region'?'https://onedrive.live.com/:x:/g/personal/7439eb7ce95bb850/IQCW2jtwjbUjT7bAJOk37Zn6ATTF1W3s1SQPmM4F5886YeQ':selected==='aktobe'?'https://onedrive.live.com/:x:/g/personal/7439eb7ce95bb850/IQDtb0Y-l7RaRoK5s5NlVsGTAd1M9R-KueMYhoRgZW6IfLE':selected==='kostanay'?'https://onedrive.live.com/:x:/g/personal/7439EB7CE95BB850/IQCUBpc0OTlZSKbw85SePdUCAWRuQkxpGqcDglbihQOvSzE':'https://onedrive.live.com/:x:/g/personal/7439eb7ce95bb850/IQD3Az2fXryfQr5NAssvPvnKAfcTaHvH8H5vULIJNPSpOf8';
      const title=regionName()+' — '+tr('лицензияны пайдаланбайтын педагогтер','не используют лицензию');
      return `<header class="slide-head"><h2>${E(title)}</h2></header><div class="atyrau-workbook-actions"><button class="action secondary" data-seminar="change-region">${tr('Өңірді өзгерту','Сменить регион')}${I('arrow')}</button>${link(tr('Кестені бөлек ашу','Открыть таблицу отдельно'),workbook,'action secondary')}</div><iframe class="atyrau-workbook" title="${E(title)}" src="${E(workbook+'?action=embedview&wdAllowInteractivity=True&wdHideGridlines=True')}" allowfullscreen></iframe>`;
    }
    if(idx===ids.regions)return `${head()}<div class="region-grid">${regions.map((r,j)=>`<button class="region-choice" data-region="${r[0]}" aria-pressed="${selected===r[0]}"><span class="region-number">${String(j+1).padStart(2,'0')}</span><span>${E(regionName(r[0]))}</span>${selected===r[0]?I('check'):I('arrow')}</button>`).join('')}</div>`;
    if(enabled()){
      if(idx===ids.shift)return shiftView();
      if(idx===7&&R.mode==='tasks')return head()+modesTabs()+tasksView();
      if(idx===ids.research)return `${head()}<article class="research-showcase"><div class="research-emblem" aria-hidden="true">${I('work')}<span>Research<br>Atlas</span></div><div><span class="soft-label">${tr('Менің зерттеу тәжірибем','Моя исследовательская практика')}</span><h3>AI · Research Atlas</h3><p>${tr('Зерттеу материалдарын жүйелеу және ғылыми мақала дайындау барысында AI қолданған жеке жұмысымды көрсетемін.','Покажу свою работу с AI: как я систематизировала исследовательские материалы и готовила научную статью.')}</p>${link(tr('Зерттеу сайтын ашу','Открыть исследовательский сайт'),'https://nazym-research-atlas.lemony-vale-1204.chatgpt.site/')}<p class="input-note">${tr('Сайт жаңа қойындыда ашылады. ChatGPT арқылы кіру қажет болуы мүмкін.','Сайт откроется в новой вкладке. Может потребоваться вход через ChatGPT.')}</p></div></article>`;
      if(idx===ids.challenge)return qrSlide('challenge','https://t.me/+K19oya4nN-0xYTA6',tr('Челленджге қатысу','Участвовать в челлендже'));
      if(idx===ids.ideas)return activityView('ideas');
      if(idx===ids.support)return qrSlide('support','https://t.me/BilimAIHelpBot','@BILIMAIHELPBOT');
      if(idx===ids.data)return dataView();
      if(idx===18)return `${head()}${tabs([['steps',tr('Іске қосу қадамдары','Шаги активации')],['video',tr('Бейненұсқаулық','Видеоинструкция')]],'activation')}${R.activation==='video'?media('youtube','youtube13'):baseContent().replace(head(),'')}`;
    }
    if(idx===11&&COLLEGE_SKILL_DATA.pedagog[collegeSkillSelection.pedagog][0]==='computer-use-demo'){
      return collegeSkillView('pedagog',computerAgentView);
    }
    let result=oldContent();
    if(idx===11 && COLLEGE_SKILL_DATA.pedagog[collegeSkillSelection.pedagog][0]==='3d-overview'){
      const panel=`<section role="tabpanel" id="college-panel-pedagog" aria-labelledby="college-tab-pedagog-${collegeSkillSelection.pedagog}">${computerRoomShowcase()}</section>`;
      result=result.replace(/<section class="college-skill-panel"[\s\S]*?<\/section>/,()=>panel);
    }
    if(idx===11&&COLLEGE_SKILL_DATA.pedagog[collegeSkillSelection.pedagog][0]==='svg-illustration')result=result.replace(/<section class="college-skill-panel"[\s\S]*?<\/section>/,svgLessonComparison());

    if(idx===24)result=result.replace('<p class="champions-cta">',`<a class="champions-channel-qr" href="https://t.me/CHATGPTEDU_COLLEGES" target="_blank" rel="noopener noreferrer"><img src="seminar-assets/college-telegram-qr.png" alt="${tr('Колледж педагогтеріне арналған Telegram арнасының QR-коды','QR-код Telegram-канала для педагогов колледжей')}"><span>@CHATGPTEDU_COLLEGES ${I('link')}</span></a><p class="champions-cta">`);
    if(enabled()&&idx===24)result=result.replace(/(<p class="champions-cta">[\s\S]*?<\/p>)/,`$1<p class="pr-campaign">${tr('PR-кампания: белсенді қолданушыларды іздейміз','PR-кампания: ищем активных пользователей')}</p>`);
    if(idx===7)result=result.replace(/<nav class="r-tabs"[\s\S]*?<\/nav>/,modesTabs());
    return result;
  };
  function pedagogUseCase(id) {
    switch (id) {
      case 'ai-object-lab':
        return tr('3D-модель жабдықтың, құралдың немесе басқа оқу нысанының бөліктерін және олардың өзара байланысын көрсетуге көмектеседі.',
          '3D-модель помогает объяснить устройство оборудования, инструмента или другого учебного объекта, когда важно увидеть его части и понять, как они связаны.');
      case '3d-overview':
        return tr('3D-шолу практикалық сабақ немесе өндірістік практика алдында шеберханамен, зертханамен не жұмыс аймағымен танысуға көмектеседі.',
          '3D-обзор подходит для знакомства с мастерской, лабораторией или рабочей зоной перед практическим занятием или производственной практикой.');
      case 'create-rup-tipo':
        return tr('Жұмыс оқу бағдарламасы пәнді, модульді немесе өндірістік оқытуды жоспарлап, тақырыптар мен сағаттарды мамандық бойынша оқыту нәтижелерімен байланыстыруға көмектеседі.',
          'Рабочая учебная программа нужна, чтобы спланировать дисциплину, модуль или производственное обучение и связать темы и часы с результатами обучения по специальности.');
      case 'tipo-presentations':
        return tr('Презентация теорияны түсіндіруге, кәсіби үдерістің кезеңдерін көрсетуге және топты практикалық тапсырмаға дайындауға көмектеседі.',
          'Презентация помогает объяснить теорию, показать этапы профессионального процесса и подготовить группу к практическому заданию.');
      case 'svg-illustration':
        return tr('Векторлық иллюстрация құрылымды, операциялардың ретін немесе байланыстарды үлкейткенде анықтығын жоғалтпайтын оқу сызбасында көрсетуге көмектеседі.',
          'Векторная иллюстрация помогает показать устройство, последовательность операций или связи на учебной схеме, которую можно увеличить без потери чёткости.');
      case 'learning-games':
        return tr('Геймификация білім мен кәсіби дағдыларды бекітуге көмектеседі: студенттер оқу ойынының ережесі бойынша құралдарды, материалдарды немесе әрекеттерді таңдайды.',
          'Геймификация подходит для закрепления знаний и профессиональных навыков, когда студенты могут выбирать инструменты, материалы или действия по правилам учебной игры.');
      case 'learning-trainers':
        return tr('Жаттықтырғыш студенттерге практикаға дейін кәсіби операцияны бірнеше рет орындап, кері байланыс алуға және қателерін түзетуге көмектеседі.',
          'Тренажёр нужен, когда студентам важно несколько раз выполнить профессиональную операцию, получить обратную связь и исправить ошибки перед работой на практике.');
      case 'situational-simulators':
        return tr('Жағдаяттық симулятор студенттерге шектеулері бар жұмыс жағдайында шешім қабылдап, оның салдарын көріп, келесі қадамын негіздеуге көмектеседі.',
          'Ситуационный симулятор нужен, когда студентам предстоит принять решение в рабочей ситуации с ограничениями, увидеть его последствия и обосновать следующий шаг.');
      case 'virtual-labs':
        return tr('Виртуалды зертхана студенттерге параметрлердің тәжірибе, өлшеу немесе жабдық жұмысының нәтижесіне қалай әсер ететінін зерттеп, деректер бойынша қорытынды жасауға көмектеседі.',
          'Виртуальная лаборатория нужна, когда студенты исследуют, как параметры влияют на результат опыта, измерения или работы оборудования, и делают выводы по данным.');
      case 'digcomp-practicum':
        return tr('DigComp практикумы колледж педагогтерінің IT дағдыларын бағалап, қандай цифрлық тапсырмаларды пысықтау керегін анықтау үшін қолданылады.',
          'Практикум DigComp нужен, когда требуется оценить ИТ-навыки педагогов колледжа и понять, какие цифровые задачи им стоит отработать.');
    }
  }

  function addSeminarGuidance(slide) {
    if (idx === ids.platform) {
      const example=slide.querySelector('.plugin-catalog-heading .subtitle');
      if (example && !slide.querySelector('.plugin-definitions')) example.insertAdjacentHTML('beforebegin',pluginDefinitions());
    }
    if (idx === 0) {
      const area=slide.querySelector('.hero-grid .visual-space');
      if (!area) return;
      const modes=area.querySelectorAll('[data-action="jump-mode"]');
      area.className='codex-setup';
      area.innerHTML=`<div class="codex-install">
        <h2>${tr('Семинар басталғанша','До начала семинара')}</h2>
        <a href="https://chatgpt.com/download/" target="_blank" rel="noopener noreferrer">
          <img src="seminar-assets/codex-download.svg" alt="${tr('Жүктеу бетінің QR-коды','QR-код страницы загрузки')}" width="222" height="222">
          <strong>${tr('Codex жүктеу','Скачать Codex')} ↗</strong>
          <span>chatgpt.com/download</span>
        </a>
        <p>${tr('Windows немесе macOS жүйесіне ChatGPT орнатып, Codex бөлімін ашыңыз.','Установите ChatGPT для Windows или macOS и откройте в нём Codex.')}</p>
      </div><div class="hero-mode-links"></div>`;
      area.lastElementChild.append(...modes);
    }
    if (idx === 11) {
      const tabs=slide.querySelector('.college-skill-tabs');
      if (!tabs) return;
      const id=COLLEGE_SKILL_DATA.pedagog[collegeSkillSelection.pedagog][0];
      const text=pedagogUseCase(id);
      if (!text) return;
      const note=document.createElement('p');
      note.className='pedagog-use-case';
      note.textContent=text;
      tabs.after(note);
    }
  }

  const oldRender=render;
  render=function(){
    oldRender();
    const dock=document.getElementById('dock');
    let edition=dock.querySelector('.presentation-edition');
    if(!edition){edition=document.createElement('span');edition.className='presentation-edition';dock.append(edition);}
    const editionNote=tr('Ақпарат 17 желтоқсандағы жағдай бойынша өзекті. Плагиндер мен дағдылардың мүмкіндіктері өзгеруі мүмкін.','Информация актуальна на 17 декабря. Возможности плагинов и навыков могут меняться.');
    edition.innerHTML=`<span class="edition-full">${editionNote}</span><span class="edition-short">${tr('17 желтоқсан · Мүмкіндіктер өзгеруі мүмкін','17 декабря · Возможности могут меняться')}</span>`;
    const roomFrame=document.querySelector('.overview-showcase-frame');
    if(roomFrame&&window.SEMINAR_ROOM_HTML){roomFrame.removeAttribute('src');roomFrame.srcdoc=window.SEMINAR_ROOM_HTML;}

    document.body.classList.toggle('seminar-enhanced',enabled());
    const slide=document.querySelector('#stage .slide');
    let versionNote=slide.querySelector('.slide-version-note');
    if(!versionNote){
      versionNote=document.createElement('p');versionNote.className='slide-version-note';
      const heading=slide.querySelector('.slide-head');
      const heroCopy=slide.querySelector('.hero-grid>div:first-child');
      if(heading)heading.append(versionNote);else if(heroCopy)heroCopy.prepend(versionNote);else slide.prepend(versionNote);
    }
    versionNote.textContent=editionNote;
    addSeminarGuidance(slide);
    if(idx===ids.skillExamples){
      versionNote.remove();
      edition.textContent=tr('Dot туралы ақпарат 17 желтоқсандағы жағдай бойынша өзекті.','Информация о Dot актуальна на 17 декабря.');
    }
    window.SeminarDot.attach(slide.querySelector('.dot-demo'));
    if(idx===ids.actions)slide.classList.add('next-actions-slide');
    if(extraIds.has(idx)||idx===ids.regions)slide.classList.add('seminar-addition',`seminar-page-${idx}`);
    if(idx===ids.regions&&!selected)document.querySelector('#dock [data-action="next"]').disabled=true;
  };
  document.addEventListener('click',async e=>{
    if(e.target.closest('[data-room-open]')&&window.SEMINAR_ROOM_HTML){e.preventDefault();const roomUrl=URL.createObjectURL(new Blob([window.SEMINAR_ROOM_HTML],{type:'text/html'}));window.open(roomUrl,'_blank','noopener');setTimeout(()=>URL.revokeObjectURL(roomUrl),60000);return;}

    if(e.target.closest('[data-seminar="plugin-replay"]')){render();return;}

    const choice=e.target.closest('[data-region]');
    if(choice){
      selected=choice.dataset.region;try{localStorage.setItem('seminar-region',selected);}catch{}
      const url=new URL(location.href);url.searchParams.set('region',selected);history.replaceState(null,'',url);
      if(['turkestan','kyzylorda'].includes(selected))dataRegion=selected;
      search='';showRegionChoices=false;R.activation=enabled()?'steps':'video';rebuild();go(['atyrau','kostanay','aktobe','almaty-region','east'].includes(selected)?ids.regions:enabled()?ids.meet:7);return;
    }
    const b=e.target.closest('[data-seminar]');if(!b)return;
    if(b.dataset.seminar==='drive-pause'){const root=b.closest('.drive-demo-panel');const paused=root.classList.toggle('demo-paused');b.textContent=paused?tr('Жалғастыру','Продолжить'):tr('Кідірту','Пауза');return;}
    if(b.dataset.seminar==='drive-enlarge'){modal('ChatGPT + Google Drive',`<div class="drive-enlarged">${driveDemoSvg()}</div>`);return;}
    if(b.dataset.seminar==='platform-zoom'){modal(tr('ChatGPT плагиндері','Плагины ChatGPT'),`<div class="platform-zoom-scroll"><div class="large-plugin-crop platform-zoom-image"><img src="seminar-assets/plugins-catalog-original.png" alt="${tr('Плагиндер каталогы — толық өлшем','Каталог плагинов — крупный план')}"></div></div>`);return;}
    if(b.dataset.seminar==='curipod-help'){
      modal(tr('Curipod-та танысуды қалай өткізуге болады','Как провести знакомство в Curipod'),`<p class="curipod-help-intro">${tr('Бұл сілтеме төрт сұрағы бар дайын сценарийге апарады. Әр жүргізуші оны өз аккаунтына көшіруі керек.','По ссылке — готовый сценарий с четырьмя вопросами. Каждому ведущему нужно скопировать его в свой аккаунт.')}</p><ol class="curipod-instructions"><li>${tr('Curipod-та тіркеліңіз немесе аккаунтыңызға кіріңіз.','Создайте аккаунт Curipod или войдите в свой.')}</li><li>${tr('Дайын сценарийді ашып, төрт сұрақтың бәрін өз аккаунтыңызға көшіріңіз.','Откройте готовый сценарий и скопируйте все четыре вопроса в свой аккаунт.')}</li><li>${tr('Қаласаңыз, сұрақтарды өз аудиторияңызға бейімдеңіз.','При желании измените вопросы под свою аудиторию.')}</li><li>${tr('Өз көшірмеңізді іске қосып, сауалнама өткізіңіз.','Запустите свою копию и проведите интерактивный опрос.')}</li></ol>${link(tr('Curipod сценарийін ашу','Открыть сценарий Curipod'),curipodUrl)}`);return;
    }
    if(b.dataset.seminar==='change-region'){showRegionChoices=true;go(ids.regions);}
    if(b.dataset.seminar==='video'){
      modal('Jeremy Utley',`<video class="jeremy-player" controls playsinline preload="metadata" src="seminar-assets/jeremy-utley.mp4"></video><p class="input-note jeremy-full-video">${tr('Толық видео YouTube-та қолжетімді','Полное видео доступно на YouTube')}:<br><span>How to Master AI Powered Creativity in Just 13 Minutes | Jeremy Utley</span></p>`);
      document.querySelector('#modal').classList.add('seminar-video-modal');
    }
    if(b.dataset.seminar==='copy-prompt'){
      const area=document.getElementById(b.getAttribute('aria-controls'));let copied=false;
      try{await navigator.clipboard.writeText(area.value);copied=true;}catch{area.focus();area.select();try{copied=document.execCommand('copy');}catch{}}
      toast(copied?T().copied:T().copyFail);
    }
  });
  document.getElementById('modal').addEventListener('close',()=>{
    document.querySelector('#modal video')?.pause();document.querySelector('#modal').classList.remove('seminar-video-modal');
  });
  document.addEventListener('input',e=>{if(e.target.id==='regional-search'){search=e.target.value;document.getElementById('regional-results').innerHTML=dataResults();}});
  document.addEventListener('change',e=>{
    if(e.target.id==='regional-area'){dataRegion=e.target.value;search='';render();document.getElementById('regional-area').focus();}
  });
  const m=initialHash.match(/^#(kz|ru|en)\/(\d+)$/);if(m){lang=m[1]==='en'?'ru':m[1];idx=allowed(Number(m[2])-1);}else idx=allowed(idx);
  if(idx===11&&['computer-agent','computer-use'].includes(new URLSearchParams(location.search).get('skill')))idx=allowed(ids.computerUse);
  render();
})();

/* Fit compact slides to a large presentation screen without clipping long ones. */
(() => {
  let pending = 0;
  function fitSlide() {
    pending = 0;
    const stage = document.getElementById('stage');
    const slide = stage?.querySelector('.slide');
    if (!slide) return;
    slide.style.zoom = '';
    slide.style.minHeight = '';
    slide.style.marginTop = '';
    if (stage.clientWidth < 1100 || stage.clientHeight < 600 || slide.matches('.hero,.end-slide')) return;
    const bounds = slide.getBoundingClientRect();
    const style = getComputedStyle(slide);
    const children = [...slide.children].filter(el => {
      const css = getComputedStyle(el);
      return el.getClientRects().length && css.position !== 'absolute' && css.position !== 'fixed';
    });
    const naturalHeight = Math.max(0, ...children.map(el => el.getBoundingClientRect().bottom - bounds.top)) + parseFloat(style.paddingBottom);
    const availableHeight = stage.clientHeight - 8;
    if (!naturalHeight || naturalHeight > availableHeight) return;
    const scale = Math.max(1, Math.min(1.5, (stage.clientWidth - 40) / slide.offsetWidth, availableHeight / naturalHeight));
    slide.style.minHeight = '0';
    slide.style.zoom = scale.toFixed(4);
    const remaining = stage.clientHeight - slide.getBoundingClientRect().height;
    slide.style.marginTop = `${Math.max(0, remaining / (2 * scale))}px`;
  }
  function scheduleFit() {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(fitSlide);
  }
  const previousRender = render;
  render = function() { const result = previousRender(); scheduleFit(); return result; };
  new ResizeObserver(scheduleFit).observe(document.getElementById('stage'));
  document.addEventListener('fullscreenchange', scheduleFit);
  document.addEventListener('toggle', scheduleFit, true);
  document.getElementById('stage').addEventListener('load', scheduleFit, true);
  document.getElementById('stage').addEventListener('animationend', event => {
    if (event.target.matches('.slide')) scheduleFit();
  });
  scheduleFit();
})();
