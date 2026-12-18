(function(){
  /* Настройки: замените на свои данные */
  var CONFIG={
    name:'Алексей Ласыгин',
    telegram:'aleksey_officialchat',
    phone:'+7 926 843-93-097',
    email:'aleksei.official@yandex.ru',
    portrait:'images/myself.jpg'
  };

  /* Пропорции видео Kinescope (padding-top из embed-кода) */
  var KS_ASPECT={
    't2TsHVvTAN2FBQtGzcYgYN':56.25,
    '6tpKqBu1XSE1pVu4Kv1D9t':69.36,
    'v8sX5CrnpEiKCxBPshJaN8':182.86,
    'seALKHQqVQhGE6m9uwToRi':182.86,
    'ePsyJZxoyFMK2KHMvuKovX':182.86,
    '73Q8zBG9yoNmDyrh7ZaZ4Q':69.5,
    'xdqK3pfHHJnEhkmYrYh1Uf':56.25,
    '81ezdSvGCdWYVsGqo9bCPv':177.78,
    'ea3X9w71r36H4Arwmg46ca':177.78,
    '9JCjBcXHdipXZLwo7aK6c5':182.86,
    'vqMyXZz8zdmB4wEaaxajbq':182.86,
    'bgvjpaZ1hgRc4CGpCKDQv6':182.86
  };

  function isKinescope(src){
    return /kinescope\.io\/embed\//i.test(src||'');
  }
  function buildKinescopeHtml(src,label){
    var m=String(src).match(/kinescope\.io\/embed\/([A-Za-z0-9_-]+)/);
    var id=m?m[1]:'';
    var pt=KS_ASPECT[id]||56.25;
    var ar=(100/pt).toFixed(6);
    return '<div class="ks-stage"><div class="ks-box" style="--ks-ar:'+ar+'">'+
      '<iframe src="'+src+'" title="'+(label||'Видео проекта')+'" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;" frameborder="0" allowfullscreen></iframe>'+
      '</div></div>';
  }
  function stopMedia(container){
    if(!container)return;
    var videos=container.querySelectorAll('video');
    Array.prototype.forEach.call(videos,function(v){
      try{v.pause();v.currentTime=0}catch(e){}
    });
    var iframes=container.querySelectorAll('iframe');
    Array.prototype.forEach.call(iframes,function(f){
      try{f.src='about:blank'}catch(e){}
    });
    container.innerHTML='';
  }
  function preloadAround(media,index){
    if(!media||media.length<2)return;
    var targets=[index+1,index-1];
    targets.forEach(function(i){
      var idx=(i+media.length)%media.length;
      var item=media[idx];
      if(item&&item.type==='photo'&&item.src){
        var im=new Image();
        im.decoding='async';
        im.src=item.src;
      }
    });
  }

  /* В photos и media задавайте порядок медиа проекта. */
  var PROJECTS=[
    {title:'Бизнес-форум',tag:'Форум · 2026',cat:'forum',c1:'#3a1fa8',c2:'#7a1245',
     blurb:'Деловая программа для предпринимателей с многомиллиардной выручкой. Около 150 участников',
     desc:'Провёл бизнес-форум для примерно 150 участников, среди которых были предприниматели с многомиллиардной выручкой. Формат требовал точного тайминга, уверенной подачи и уважительного общения с гостями высокого уровня.',
     did:['Ведение деловой программы','Представление спикеров и гостей','Контроль тайминга вместе с организаторами'],
     photos:['images/forum-opening.png','images/forum-1.jpg'],
     videos:['https://kinescope.io/embed/t2TsHVvTAN2FBQtGzcYgYN']},

    {title:'Гала-концерт',tag:'Концерт',cat:'concert',c1:'#b8862f',c2:'#2b1a7a',
     blurb:'Торжественный вечер примерно для 150 гостей с выстроенной кульминацией',
     desc:'Вёл гала-концерт примерно для 150 гостей: торжественный формат, лучшие номера и важные моменты вечера. Работал над ритмом программы, чтобы кульминация звучала в нужный момент.',
     did:['Драматургия вечера','Сценарий и подводки к номерам','Взаимодействие с техническими командами'],
     photos:['images/gala-opening.jpg','images/gala-1.jpg','images/gala-closing.jpg','images/gala-extra.png'],
     media:[
       {type:'photo',src:'images/gala-opening.jpg',label:'Фото проекта 1'},
       {type:'photo',src:'images/gala-1.jpg',label:'Фото проекта 2'},
       {type:'embed',src:'https://kinescope.io/embed/6tpKqBu1XSE1pVu4Kv1D9t',label:'Видео проекта 1'},
       {type:'photo',src:'images/gala-closing.jpg',label:'Фото проекта 3'},
       {type:'photo',src:'images/gala-extra.png',label:'Фото проекта 4'}
     ]},

    {title:'Битва кавер-групп',tag:'Шоу',cat:'show',c1:'#7a1245',c2:'#1d4fa0',
     blurb:'Музыкальный баттл кавер-групп примерно для 100 зрителей',
     desc:'Вёл музыкальный баттл кавер-групп: энергичное шоу с живыми выступлениями. Задавал тон вечера, поддерживал драйв между выходами групп и вовлекал зрителей.',
     did:['Ведение баттла','Подводки между выступлениями','Работа с залом'],
     photos:['images/cover-groups.jpg'],
     videos:[
       'https://kinescope.io/embed/v8sX5CrnpEiKCxBPshJaN8',
       'https://kinescope.io/embed/seALKHQqVQhGE6m9uwToRi',
       'https://kinescope.io/embed/ePsyJZxoyFMK2KHMvuKovX'
     ]},

    {title:'Выпускные',tag:'Церемония',cat:'ceremony',c1:'#7a1245',c2:'#b8862f',
     blurb:'Торжественные вечера с вручением и концертными программами для аудитории 2 000+ человек',
     desc:'Несколько раз вёл выпускные вечера для аудитории 2 000+ человек: концертные программы и церемонии вручения. Для каждого вечера подбирал запоминающуюся стилистику, чтобы выпускники провели отличный вечер.',
     did:['Сценарий вечера и подводки','Ведение церемонии','Работа с режиссёрами'],
     photos:['images/vypusk-7.jpg','images/vypusk-5.jpg','images/vypusk-6.jpg','images/vypusk-8.jpg','images/vypusk-4.jpg','images/vypusk-1.jpg','images/vypusk-3.jpg','images/vypusk-2.jpg'],
     fitFirstPhoto:true,coverPosition:'center 35%'},

    {title:'Кубок первокурсников',tag:'Конкурс',cat:'show',c1:'#1d4fa0',c2:'#2b1a7a',
     blurb:'Межвузовское состязание институтов и филиалов, где выбирали лучший творческий институт',
     desc:'Вёл проект «Кубок первокурсников» для аудитории 2 000+ человек. На мероприятие приезжали филиалы, а по выступлениям выбирали лучший институт. Писал сценарии, вёл трансляцию и концертную программу гостевого блока.',
     did:['Сценарии и подводки','Представление команд','Ведение трансляции и концертной программы гостевого блока'],
     photos:['images/kubok-new-01.png','images/kubok-new-02.png','images/kubok-new-03.png','images/kubok-new-04.png','images/kubok-new-05.png','images/kubok-new-06.png','images/kubok-new-08.png','images/kubok-new-07.png','images/kubok-new-09.png'],
     media:[
       {type:'photo',src:'images/kubok-new-01.png',label:'Фото проекта 1'},
       {type:'photo',src:'images/kubok-new-02.png',label:'Фото проекта 2'},
       {type:'photo',src:'images/kubok-new-03.png',label:'Фото проекта 3'},
       {type:'embed',src:'https://kinescope.io/embed/73Q8zBG9yoNmDyrh7ZaZ4Q',label:'Видео проекта'},
       {type:'photo',src:'images/kubok-new-04.png',label:'Фото проекта 4'},
       {type:'photo',src:'images/kubok-new-05.png',label:'Фото проекта 5'},
       {type:'photo',src:'images/kubok-new-06.png',label:'Фото проекта 6'},
       {type:'photo',src:'images/kubok-new-08.png',label:'Фото проекта 7'},
       {type:'photo',src:'images/kubok-new-07.png',label:'Фото проекта 8'},
       {type:'photo',src:'images/kubok-new-09.png',label:'Фото проекта 9'}
     ]},

    {title:'Студенческая весна',tag:'Фестиваль',cat:'concert',c1:'#1f6b52',c2:'#3a1fa8',
     blurb:'Большой творческий фестиваль с насыщенной концертной программой',
     desc:'Вёл фестиваль «Студенческая весна»: смену номеров, переходы между блоками и общую атмосферу большого творческого праздника. Держал темп программы и связывал выступления в цельное событие. В галерее — моё выступление со стихотворением, в котором я раскрываю свои актёрские навыки.',
     did:['Ведение концертной программы','Авторские подводки к номерам','Согласование с командой организаторов'],
     photos:['images/vesna-1.jpg','images/vesna-3.jpg','images/vesna-2.jpg'],
     media:[
       {type:'photo',src:'images/vesna-1.jpg',label:'Фото проекта 1'},
       {type:'photo',src:'images/vesna-3.jpg',label:'Фото проекта 2'},
       {type:'photo',src:'images/vesna-2.jpg',label:'Фото проекта 3'},
       {type:'embed',src:'https://kinescope.io/embed/xdqK3pfHHJnEhkmYrYh1Uf',label:'Выступление со стихотворением'}
     ]},

    {title:'Битва роялей',tag:'Шоу',cat:'show',c1:'#2b1a7a',c2:'#b8862f',
     blurb:'Межвузовское соревнование пианистов на двух роялях в классическом формате, около 100 зрителей',
     desc:'Вёл проект «Битва роялей» — соревнование пианистов на двух роялях. Поддерживал атмосферу классического вечера, сохранял интригу и объявлял результаты.',
     did:['Представление участников','Нагнетание интриги и работа с залом','Ведение раундов и финала'],
     photos:['images/royals-6.jpg','images/royals-5.jpg','images/royals-4.jpg','images/royals-3.jpg','images/royals-2.jpg','images/royals-7.jpg'],
     media:[
       {type:'photo',src:'images/royals-6.jpg',label:'Фото проекта 1'},
       {type:'photo',src:'images/royals-5.jpg',label:'Фото проекта 2'},
       {type:'photo',src:'images/royals-4.jpg',label:'Фото проекта 3'},
       {type:'photo',src:'images/royals-3.jpg',label:'Фото проекта 4'},
       {type:'embed',src:'https://kinescope.io/embed/81ezdSvGCdWYVsGqo9bCPv',label:'Видео проекта'},
       {type:'photo',src:'images/royals-2.jpg',label:'Фото проекта 5'},
       {type:'photo',src:'images/royals-7.jpg',label:'Фото проекта 6'}
     ]},

    {title:'Арт-Челленджи',tag:'Квест',cat:'quest',c1:'#1f6b52',c2:'#7a1245',
     blurb:'Квесты по творческим коллективам с заданиями на каждой станции',
     desc:'Вёл Арт-Челленджи: квесты по творческим коллективам, где участники проходили станции и выполняли творческие задания. Держал общий сюжет игры и поддерживал азарт команд.',
     did:['Написание сценария','Ведение игры и объявление итогов','Координация станций и команд'],
     photos:['images/art-1.jpg','images/art-2.jpg','images/art-3.jpg','images/art-4.jpg'],
     media:[
       {type:'photo',src:'images/art-1.jpg',label:'Фото проекта 1'},
       {type:'photo',src:'images/art-2.jpg',label:'Фото проекта 2'},
       {type:'photo',src:'images/art-3.jpg',label:'Фото проекта 3'},
       {type:'photo',src:'images/art-4.jpg',label:'Фото проекта 4'},
       {type:'embed',src:'https://kinescope.io/embed/ea3X9w71r36H4Arwmg46ca',label:'Видео проекта'}
     ]},

    {title:'Капустники',tag:'Шоу',cat:'show',c1:'#b8862f',c2:'#7a1245',
     blurb:'Творческие вечера с номерами различных коллективов, около 150 гостей',
     desc:'Вёл капустники — творческие вечера с различными номерами от коллективов. Писал шутки и подводки, импровизировал и связывал номера в единую программу.',
     did:['Авторский юмор и подводки','Импровизация','Связка номеров в единую программу'],
     photos:['images/kapustnik-1.jpg','images/kapustnik-2.jpg','images/kapustnik-3.jpg','images/kapustnik-4.jpg','images/kapustnik-5.jpg','images/kapustnik-6.jpg']},

    {title:'Погружения',tag:'Церемония',cat:'ceremony',c1:'#2b1a7a',c2:'#1f6b52',
     blurb:'Праздник начала учебного года для аудитории 2 000+ человек',
     desc:'Вёл «Погружения» для аудитории 2 000+ человек: праздничное событие начала учебного года в формате первого сентября. Помогал новичкам влиться в атмосферу, знакомил с традициями и выстраивал программу как цельную историю.',
     did:['Сценарий и подводки','Ведение праздничной программы','Работа с большой аудиторией'],
     photos:['images/pogruzhenie-6.jpg','images/pogruzhenie-3.jpg','images/pogruzhenie-5.jpg','images/pogruzhenie-7.jpg','images/pogruzhenie-8.jpg','images/pogruzhenie-9.jpg','images/pogruzhenie-10.jpg','images/pogruzhenie-1.jpg'],
     media:[
       {type:'photo',src:'images/pogruzhenie-6.jpg',label:'Фото проекта 1'},
       {type:'photo',src:'images/pogruzhenie-3.jpg',label:'Фото проекта 2'},
       {type:'photo',src:'images/pogruzhenie-5.jpg',label:'Фото проекта 3'},
       {type:'photo',src:'images/pogruzhenie-7.jpg',label:'Фото проекта 4'},
       {type:'photo',src:'images/pogruzhenie-8.jpg',label:'Фото проекта 5'},
       {type:'photo',src:'images/pogruzhenie-9.jpg',label:'Фото проекта 6'},
       {type:'photo',src:'images/pogruzhenie-10.jpg',label:'Фото проекта 7'},
       {type:'photo',src:'images/pogruzhenie-1.jpg',label:'Фото проекта 8'},
       {type:'embed',src:'https://kinescope.io/embed/9JCjBcXHdipXZLwo7aK6c5',label:'Видео проекта'}
     ]},

    {title:'Дни открытых дверей',tag:'Мероприятие',cat:'other',c1:'#1f6b52',c2:'#1d4fa0',
     blurb:'Ведение и модерация площадки, объявления и анонсы',
     desc:'Вёл дни открытых дверей: модерировал площадку, объявлял программу и анонсировал события. Писал сценарии и подводки.',
     did:['Ведение мероприятия','Модерация площадки','Объявления и анонсы','Написание сценариев и подводок'],
     photos:['images/open-days-1.jpg','images/open-days-2.jpg','images/open-days-3.jpg','images/open-days-4.jpg','images/open-days-5.jpg'],
     media:[
       {type:'photo',src:'images/open-days-1.jpg',label:'Фото проекта 1'},
       {type:'photo',src:'images/open-days-2.jpg',label:'Фото проекта 2'},
       {type:'photo',src:'images/open-days-3.jpg',label:'Фото проекта 3'},
       {type:'photo',src:'images/open-days-4.jpg',label:'Фото проекта 4'},
       {type:'photo',src:'images/open-days-5.jpg',label:'Фото проекта 5'},
       {type:'embed',src:'https://kinescope.io/embed/vqMyXZz8zdmB4wEaaxajbq',label:'Видео проекта 1'},
       {type:'embed',src:'https://kinescope.io/embed/bgvjpaZ1hgRc4CGpCKDQv6',label:'Видео проекта 2'}
     ]},

    {title:'Человек года',tag:'Концерт · режиссура',cat:'concert',c1:'#7a1245',c2:'#1d4fa0',
     blurb:'Работал выпускающим режиссёром',
     desc:'На «Человеке года» был выпускающим режиссёром: следил за порядком программы и выходами участников из-за кулис. Эта работа помогает мне понимать, как устроены режиссёрские процессы и работа технических команд.',
     did:['Порядок программы','Выходы участников','Связь с технической командой'],
     photos:['images/chelovek-goda-1.jpg']}
  ];

  /* Порядок карточек: «Битва роялей» первая, «Бизнес-форум» второй */
  var PROJECT_CARD_ORDER=['Битва роялей','Бизнес-форум','Кубок первокурсников','Гала-концерт','Битва кавер-групп','Выпускные','Студенческая весна','Арт-Челленджи','Дни открытых дверей','Погружения','Капустники','Человек года'];
  PROJECTS.sort(function(a,b){return PROJECT_CARD_ORDER.indexOf(a.title)-PROJECT_CARD_ORDER.indexOf(b.title)});
  var CATS=[['all','Все'],['forum','Форумы'],['ceremony','Церемонии'],['concert','Концерты'],['show','Шоу'],['quest','Квесты'],['other','Другие проекты']];

  /* Порядок видео в шоуриле: тоже «Битва роялей» первой */
  var SHOWREEL_ORDER=['Битва роялей','Бизнес-форум','Кубок первокурсников','Гала-концерт','Битва кавер-групп'];
  var SHOWREEL_EXCLUDED_VIDEOS=[
    'videos/cover-groups-extra.mp4',
    'https://kinescope.io/embed/seALKHQqVQhGE6m9uwToRi'
  ];
  var SHOWREEL_VIDEOS=[];
  SHOWREEL_ORDER.forEach(function(title){
    var project=PROJECTS.filter(function(p){return p.title===title})[0];
    if(!project)throw new Error('Видеогалерея: проект не найден — '+title);
    var sources=project.media
      ? project.media.filter(function(item){return item.type==='video'||item.type==='embed'||isKinescope(item.src)}).map(function(item){return item.src})
      : (project.videos||(project.video?[project.video]:[]));
    sources=sources.filter(function(src){return SHOWREEL_EXCLUDED_VIDEOS.indexOf(src)===-1});
    if(!sources.length)throw new Error('Видеогалерея: видео не указано — '+title);
    sources.forEach(function(src,index){
      SHOWREEL_VIDEOS.push({src:src,label:title+(sources.length>1?' · Видео '+(index+1):'')});
    });
  });

  function $(s,r){return (r||document).querySelector(s)}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* config */
  $$('[data-name]').forEach(function(e){e.textContent=CONFIG.name});
  $('#tgText').textContent='@'+CONFIG.telegram;
  $('#tgLink').href='https://t.me/'+CONFIG.telegram;
  $('#tgOpen').href='https://t.me/'+CONFIG.telegram;
  $('#phoneText').textContent=CONFIG.phone;
  $('#phoneOpen').href='tel:'+CONFIG.phone.replace(/[^\d+]/g,'');
  $('#mailText').textContent=CONFIG.email;
  $('#mailOpen').href='mailto:'+CONFIG.email;
  $('#yr').textContent=new Date().getFullYear();
  if(!CONFIG.portrait){$('#arch').innerHTML='';}

  /* projects */
  var grid=$('#pgrid'),filt=$('#filters'),active='all';
  function renderFilters(){
    filt.innerHTML='';
    CATS.forEach(function(c){
      var b=document.createElement('button');b.type='button';b.textContent=c[1];
      b.setAttribute('aria-pressed',c[0]===active?'true':'false');
      b.addEventListener('click',function(){active=c[0];renderFilters();renderGrid()});
      filt.appendChild(b);
    });
  }
  function visible(){return PROJECTS.map(function(p,i){return i}).filter(function(i){return active==='all'||PROJECTS[i].cat===active})}
  function renderGrid(){
    grid.innerHTML='';
    visible().forEach(function(i,n){
      var p=PROJECTS[i];
      var b=document.createElement('button');b.type='button';b.className='pcard glow';
      b.style.setProperty('--c1',p.c1);b.style.setProperty('--c2',p.c2);
      if(p.coverPosition)b.style.setProperty('--cover-position',p.coverPosition);
      var coverPhoto=p.photos&&p.photos.length?'<img class="cover-photo" src="'+p.photos[0]+'" alt="" loading="lazy" decoding="async">':'';
      b.innerHTML='<div class="cover">'+coverPhoto+'<span class="view">Смотреть проект →</span></div>'+
        '<div class="pbody"><span class="ptag">'+p.tag+'</span><h3>'+p.title+'</h3><p>'+p.blurb+'</p></div>';
      b.addEventListener('click',function(){openModal(i)});
      attachFx(b);
      grid.appendChild(b);
      if(!reduce){b.style.opacity='0';b.style.transform='translateY(24px)';
        setTimeout(function(){b.style.opacity='';b.style.transform=''},60+n*60);}
    });
  }
  var showreelIndex=0;
  function renderShowreel(){
    var shot=$('#showreelShot'),dots=$('#showreelDots'),item=SHOWREEL_VIDEOS[showreelIndex];
    stopMedia(shot);

    if(isKinescope(item.src)){
      shot.innerHTML=buildKinescopeHtml(item.src,item.label);
    }else{
      var player=document.createElement('video');
      player.controls=true;player.playsInline=true;player.preload='metadata';
      player.poster='images/kubok-new-03.png';
      player.setAttribute('aria-label',item.label);
      var source=document.createElement('source');
      source.src=item.src;source.type='video/mp4';player.appendChild(source);
      shot.appendChild(player);
    }

    var prev=document.createElement('button');
    prev.type='button';prev.className='gallery-arrow gallery-prev';
    prev.setAttribute('aria-label','Предыдущее видео');prev.textContent='‹';
    prev.addEventListener('click',function(){showreelIndex=(showreelIndex-1+SHOWREEL_VIDEOS.length)%SHOWREEL_VIDEOS.length;renderShowreel()});
    shot.appendChild(prev);

    var next=document.createElement('button');
    next.type='button';next.className='gallery-arrow gallery-next';
    next.setAttribute('aria-label','Следующее видео');next.textContent='›';
    next.addEventListener('click',function(){showreelIndex=(showreelIndex+1)%SHOWREEL_VIDEOS.length;renderShowreel()});
    shot.appendChild(next);

    $('#showreelCaption').textContent=item.label;
    dots.innerHTML='';
    SHOWREEL_VIDEOS.forEach(function(video,index){
      var b=document.createElement('button');b.type='button';b.className='gallery-dot';
      b.setAttribute('aria-label','Показать '+video.label);
      b.setAttribute('aria-current',index===showreelIndex?'true':'false');
      b.addEventListener('click',function(){showreelIndex=index;renderShowreel()});
      dots.appendChild(b);
    });
  }
  function attachFx(el){
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect();
      el.style.setProperty('--x',(e.clientX-r.left)+'px');
      el.style.setProperty('--y',(e.clientY-r.top)+'px');
      if(fine&&!reduce&&el.classList.contains('pcard')){
        var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
        el.style.setProperty('--ry',(px*7).toFixed(2)+'deg');
        el.style.setProperty('--rx',(-py*7).toFixed(2)+'deg');
      }
    });
    el.addEventListener('pointerleave',function(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
  }
  $$('.skill').forEach(attachFx);
  renderFilters();renderGrid();renderShowreel();

  /* modal */
  var modal=$('#modal'),cur=0,pic=0,lastFocus=null;
  function renderModal(){
    var p=PROJECTS[cur];
    $('#mTag').textContent=p.tag;$('#mTitle').textContent=p.title;$('#mDesc').textContent=p.desc;
    $('#mDid').innerHTML=p.did.map(function(d){return '<li>'+d+'</li>'}).join('');
    var shot=$('#mShot'),dots=$('#mDots');
    stopMedia(shot);
    shot.style.setProperty('--c1',p.c1);shot.style.setProperty('--c2',p.c2);
    dots.innerHTML='';
    var photos=p.photos||[];
    var videos=p.videos||(p.video?[p.video]:[]);
    var media=p.media||[];
    if(!p.media){
      if(photos.length) media.push({type:'photo',src:photos[0],label:'Фото проекта 1',fit:p.fitFirstPhoto?'contain':null});
      videos.forEach(function(src,k){
        media.push({type:isKinescope(src)?'embed':'video',src:src,label:'Видео проекта '+(k+1)});
      });
      photos.slice(1).forEach(function(src,k){
        media.push({type:'photo',src:src,label:'Фото проекта '+(k+2)});
      });
    }
    if(media.length){
      pic=Math.min(pic,media.length-1);
      var item=media[pic];
      if(item.type==='embed'||isKinescope(item.src)){
        shot.innerHTML=buildKinescopeHtml(item.src,item.label);
      }else if(item.type==='video'){
        var type=/\.mov(?:$|[?#])/i.test(item.src)?'video/quicktime':'video/mp4';
        shot.innerHTML='<video controls playsinline preload="metadata"><source src="'+item.src+'" type="'+type+'">Видео не поддерживается браузером.</video>';
      }else{
        shot.innerHTML='<img'+(item.fit==='contain'?' class="fit-contain"':'')+' alt="'+item.label+'" src="'+item.src+'" decoding="async" fetchpriority="high">';
      }
      if(media.length>1){
        var prev=document.createElement('button');
        prev.type='button';prev.className='gallery-arrow gallery-prev';
        prev.setAttribute('aria-label','Предыдущий элемент');
        prev.textContent='‹';
        prev.addEventListener('click',function(){pic=(pic-1+media.length)%media.length;renderModal()});
        shot.appendChild(prev);

        var next=document.createElement('button');
        next.type='button';next.className='gallery-arrow gallery-next';
        next.setAttribute('aria-label','Следующий элемент');
        next.textContent='›';
        next.addEventListener('click',function(){pic=(pic+1)%media.length;renderModal()});
        shot.appendChild(next);
      }
      media.forEach(function(entry,k){
        var b=document.createElement('button');b.type='button';b.className='gallery-dot';
        b.setAttribute('aria-label','Показать '+entry.label.toLowerCase());
        b.setAttribute('aria-current',k===pic?'true':'false');
        b.addEventListener('click',function(){pic=k;renderModal()});dots.appendChild(b);
      });
      preloadAround(media,pic);
    }else{
      shot.innerHTML='<div class="ph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.6"/></svg><span>Фото проекта скоро появятся здесь</span></div>';
    }
  }
  function openModal(i){
    lastFocus=document.activeElement;cur=i;pic=0;renderModal();
    modal.hidden=false;document.body.style.overflow='hidden';
    $('#panel').scrollTop=0;$('#mClose').focus();
  }
  function closeModal(){
    stopMedia($('#mShot'));
    modal.hidden=true;
    document.body.style.overflow='';
    if(lastFocus&&lastFocus.focus)lastFocus.focus();
  }
  function step(d){var v=visible(),k=v.indexOf(cur);cur=v[(k+d+v.length)%v.length];pic=0;renderModal();$('#panel').scrollTop=0}
  $('#mClose').addEventListener('click',closeModal);
  $('#mPrev').addEventListener('click',function(){step(-1)});
  $('#mNext').addEventListener('click',function(){step(1)});
  $('#mCta').addEventListener('click',closeModal);
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});
  document.addEventListener('keydown',function(e){
    if(modal.hidden)return;
    if(e.key==='Escape')closeModal();
    if(e.key==='ArrowRight')step(1);
    if(e.key==='ArrowLeft')step(-1);
  });

  /* copy */
  $$('.copy').forEach(function(b){
    b.addEventListener('click',function(){
      var el=document.getElementById(b.getAttribute('data-copy')),txt=el.textContent;
      var done=function(ok){var o=b.textContent;b.textContent=ok?'Скопировано':'Выделено';setTimeout(function(){b.textContent='Копировать'},1600)};
      var sel=function(){var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);done(false)};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done(true)},sel)}else sel();
    });
  });

  /* reveal */
  var rvs=$$('.rv');
  if(!reduce&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('pre');io.unobserve(e.target)}})},{threshold:.12});
    rvs.forEach(function(el){
      if(el.getBoundingClientRect().top>window.innerHeight*.92){el.classList.add('pre');io.observe(el)}
    });
    setTimeout(function(){$$('.rv.pre').forEach(function(el){if(el.getBoundingClientRect().top<window.innerHeight*1.1)el.classList.remove('pre')})},2500);
  }

  /* parallax + spotlight */
  var para=$$('[data-speed]'),ticking=false;
  function onScroll(){
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){
      var y=window.scrollY||0;
      if(y<1400){para.forEach(function(el){el.style.transform='translate3d(0,'+(y*parseFloat(el.getAttribute('data-speed'))).toFixed(1)+'px,0)'})}
      ticking=false;
    });
  }
  if(!reduce){window.addEventListener('scroll',onScroll,{passive:true});onScroll()}
  var spot=$('#spot');
  if(fine&&!reduce){
    window.addEventListener('pointermove',function(e){
      spot.style.setProperty('--mx',e.clientX+'px');spot.style.setProperty('--my',e.clientY+'px');
    },{passive:true});
  }
})();