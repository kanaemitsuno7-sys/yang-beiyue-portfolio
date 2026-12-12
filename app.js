'use strict';
applyPageLanguage();
const works = window.COLLECTION.map(localWork), crafts = window.CRAFTS.map(localCraft);
const $=id=>document.getElementById(id);
const asset=path=>window.EMBEDDED?.[path]||path;
const media=name=>asset('assets/'+name+'.webp');
const el=(tag,txt='',cls='')=>{const n=document.createElement(tag);n.textContent=txt;n.className=cls;return n};
const photo=(name,alt)=>{const n=new Image();n.alt=alt;n.loading='lazy';n.src=media(name);return n};
const groups=['すべて','鉛筆・色鉛筆','油彩・アクリル','イラスト'];
const groupKeys = ['all', 'pencils', 'paint', 'illustration'];
const groupLabel = group => msg(groupKeys[groups.indexOf(group)]);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let category='すべて',listing=[],active,frame=0;
let pdfURL;
function portfolioURL(){
 if(!window.EMBEDDED)return 'portfolio.pdf';
 if(!pdfURL){
  const code=atob(window.EMBEDDED['portfolio.pdf'].split(',')[1]), bytes=new Uint8Array(code.length);
  for(let i=0;i<code.length;i++)bytes[i]=code.charCodeAt(i);
  pdfURL=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
 }
 return pdfURL;
}
document.querySelectorAll('a.pdf:not(#source)').forEach(a=>a.addEventListener('click',()=>{a.href=portfolioURL()}));
function menu(value){$('nav').classList.toggle('open',value);$('menu').setAttribute('aria-expanded',String(value));$('menu').setAttribute('aria-label',msg(value?'closeMenu':'openMenu'))}
$('menu').onclick=()=>menu($('menu').getAttribute('aria-expanded')==='false');
const navLinks=[...$('nav').querySelectorAll('a[href^="#"]')];
$('nav').addEventListener('click',()=>menu(false));
menu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('menu').getAttribute('aria-expanded')==='true'){menu(false);$('menu').focus()}});
let pending=false;
function track(){
 let current='';for(const a of navLinks)if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.32)current=a.hash;
 navLinks.forEach(a=>a.hash===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));pending=false;
}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(track)}},{passive:true});track();
const findWork = id => works.find(work => work.id === id);
const coverButton = $('cover-open');
const covers = [
  {
    id: 'peacock', image: 'cover/peacock',
    heading: document.querySelector('h1').innerHTML,
    introduction: document.querySelector('.intro').innerHTML
  },
  {
    id: 'rest', image: 'works/rest',
    heading: ['光の中で、<br>一休み<span>。</span>', 'A moment’s<br> rest<span>.</span>', '在光里，<br>歇一会儿<span>。</span>'][languageIndex],
    introduction: [
      '描く手を休め、体の力を抜く。<br>ふと浮かんだイメージを一枚の絵に。',
      'When I pause and let myself sink into a beanbag, a new image takes shape.',
      '放下画笔，窝进懒人沙发。<br>有时候，新的画面就这样浮现在脑海。'
    ][languageIndex]
  },
  {
    id: 'summer', image: 'cover/summer',
    heading: ['夏の光、<br>水の音<span>。</span>', 'Summer<br> light<span>.</span>', '夏日的光，<br>水的声音<span>。</span>'][languageIndex],
    introduction: [
      '蓮の葉を日傘に、足もとは水の中。<br>夏の涼しさを描いた暑中見舞い。',
      'A lotus leaf for shade and cool water at my feet. A midsummer greeting in paint and light.',
      '荷叶遮阳，脚边是清凉的水。<br>把盛夏的这点凉意，画进问候卡里。'
    ][languageIndex]
  }
];
let coverIndex = 0;
let coverRequest = 0;
async function updateCover(index) {
  coverIndex = (index + covers.length) % covers.length;
  const slide = covers[coverIndex];
  const work = findWork(slide.id);
  const art = $('cover-art');
  const request = ++coverRequest;
  let src = media(slide.image);
  if (slide.id === 'peacock' && !art.hasAttribute('srcset') && innerWidth <= 720) {
    src = media('cover/peacock-mobile');
  }
  if (art.getAttribute('src') !== src) {
    const nextImage = new Image();
    nextImage.src = src;
    try {
      await nextImage.decode();
    } catch {
      src = media('works/'+slide.id+'-s');
    }
    if (request !== coverRequest) return;
  }
  $('top').dataset.art = slide.id;
  $('top').style.setProperty('--slide', coverIndex);
  $('slide-current').textContent = String(coverIndex + 1).padStart(2, '0');
  $('cover-label').textContent = msg('feature', work);
  coverButton.setAttribute('aria-label', msg('plateLabel',work));
  document.querySelector('h1').innerHTML = slide.heading;
  document.querySelector('.intro').innerHTML = slide.introduction;

  if (art.getAttribute('src') === src) return;
  art.removeAttribute('srcset');
  art.alt = work.alt;
  art.src = src;
  if (!reduced.matches) {
    art.animate([{opacity:.45, transform:'scale(1.015)'}, {opacity:1,transform:'none'}], {duration:500,easing:'ease-out'});
    $('feature-copy').animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320});
  }
}
function swipe(element, step) {
  let start;
  element.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  element.addEventListener('touchend', e => {
    if (!start || e.touches.length || element.classList.contains('zoom')) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)*1.75) {
      if (e.cancelable) e.preventDefault();
      step(dx < 0 ? 1 : -1);
    }
  }, {passive:false});
}
$('back-cover').onclick = () => updateCover(coverIndex-1);
$('next-cover').onclick = () => updateCover(coverIndex+1);
coverButton.onclick = () => openWork(findWork($('top').dataset.art));
swipe(coverButton, step => updateCover(coverIndex + step));
updateCover(0);

const sizes = {
  rest:[1356,960], portrait:[493,720], 'still-life':[750,538], peacock:[1200,1358],
  goldfish:[683,1004], summer:[1272,1289], classmate:[587,850], riverside:[637,444],
  eye:[712,457], 'still-life-2':[749,520]
};
const sequence = Object.keys(sizes);
const order = new Map(sequence.map((id,index) => [id,index]));
works.sort((a,b) => (order.get(a.id) ?? order.size) - (order.get(b.id) ?? order.size));
for (const group of groups) {
  const b = el('button',groupLabel(group));
  b.onclick = () => {
    if (group === category) return;
    category = group;
    gallery();
  };
  $('filters').append(b);
}
function gallery() {
  [...$('filters').children].forEach((b,i) => b.setAttribute('aria-pressed',String(groups[i]===category)));
  listing = works.filter(w => category === groups[0] || w.group === category);
  $('works').replaceChildren();
  // Equal image heights in each spread, with each column following its artwork's aspect ratio.
  let offset = 0;
  while (offset < listing.length) {
    const count = listing.length - offset <= 4 || offset === 3 ? 4 : 3;
    const row = el('div','','spread');
    const spread = listing.slice(offset,offset+count);
    const columns = [];
    for (const work of spread) {
      const card = el('article','','work');
      const plate = el('button','','plate');
      const [width,height] = sizes[work.id] || [1,1];
      columns.push('minmax(0,'+(width/height)+'fr)');
      const img = photo('works/'+work.id+'-s',work.alt);
      img.width = width;
      img.height = height;
      card.dataset.id = work.id;
      plate.setAttribute('aria-label',msg('plateLabel',{title:work.title}));
      plate.onclick = () => openWork(work);
      const caption = el('span','','art-caption');
      caption.append(el('span',work.title,'work-name'),el('span',work.medium+' · '+work.time,'work-info'));
      plate.append(img,caption);
      card.append(plate);
      row.append(card);
    }
    row.style.gridTemplateColumns = columns.join(' ');
    $('works').append(row);
    offset += count;
  }
  $('shown').textContent=msg('count',{n:listing.length});
}
gallery();
const dialog = $('viewer');
const noteIds = ['portrait','riverside','goldfish'];
function makeWork(work) {
  const frames = [[msg('whole'),'works/'+work.id],...(work.extra||[])];
  if (work.id === 'summer') {
    frames[0] = [msg('whole'),'cover/summer'];
    frames.push([msg('printed'),'works/summer']);
  }
  if (work.id === 'peacock') {
    frames.push([msg('feather'),'works/peacock-feather'],[msg('hair'),'works/peacock-hair']);
  }
  return {
    ...work, work, group:groupLabel(work.group), frames,
    facts:[[msg('medium'),work.medium],[msg('duration'),work.time],[msg('book'),msg('pages',{n:work.folio})]]
  };
}
function openWork(work, startFrame=0) {
  display(makeWork(work),startFrame);
}
function showNote(id) {
  noteIds.forEach((name,i) => {
    $('study-'+name).hidden = name !== id;
    $('studies').children[i].setAttribute('aria-pressed',String(name===id));
  });
  syncFilm();
}
function display(item, startFrame=0, fromHistory=false) {
  if (!fromHistory) {
    const route = item.work ? '#work-'+item.id : '#object-'+item.page;
    const state = {fromPage: !dialog.open || history.state?.fromPage};
    if (dialog.open) history.replaceState(state, '', route);
    else history.pushState(state, '', route);
  }
  active = item;
  $('vtitle').textContent = item.title;
  $('vtext').textContent = item.text;
  $('vgroup').textContent = item.group;
  $('meta').replaceChildren();
  for (const [label,value] of item.facts) {
    const row=el('div');
    row.append(el('dt',label),el('dd',value));
    $('meta').append(row);
  }
  $('source').hidden = !item.page;
  if (item.page) $('source').href = portfolioURL()+'#page='+item.page;
  $('related-note').hidden = !noteIds.includes(item.id);
  $('related-note').textContent = msg('noteLink');
  $('related-note').onclick = e => {
    e.preventDefault();
    showNote(item.id);
    history.replaceState(null,'','#notebook');
    dialog.close();
    $('notebook').scrollIntoView();
  };
  $('frames').replaceChildren();
  if (item.frames.length > 1) item.frames.forEach(([label,path],i) => {
    const b = el('button');
    const thumb = photo(i === 0 && item.work ? 'works/'+item.id+'-s' : path,'');
    b.append(thumb);
    b.setAttribute('aria-label',label);
    b.title = label;
    b.onclick = () => selectFrame(i);
    $('frames').append(b);
  });
  $('worknav').hidden = !item.work;
  if (item.work) {
    const group = currentGroup();
    $('position').textContent = (group.indexOf(item.work)+1)+' / '+group.length;
  }
  selectFrame(startFrame);
  if (!dialog.open) {
    dialog.showModal();
    $('close').focus({preventScroll:true});
  }
  dialog.scrollTop=0;
  syncFilm();
}
function currentGroup() {
  return listing.includes(active.work) ? listing : works;
}
function selectFrame(i){
 frame=i;
 const [label,key]=active.frames[i];
 const large=$('large');
 large.src=media(key);
 large.alt=i===0&&active.alt?active.alt:active.title+'　'+label;
 $('frame-label').textContent=label;[...$('frames').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));zoom(false);
}
function zoom(on){$('pan').classList.toggle('zoom',on);$('zoom').textContent=msg(on?'zoomOut':'zoomIn');$('zoom').setAttribute('aria-pressed',String(on));
 requestAnimationFrame(() => {
   const pan = $('pan');
   const left = on ? (pan.scrollWidth-pan.clientWidth)/2 : 0;
   const top = on ? (pan.scrollHeight-pan.clientHeight)/2 : 0;
   pan.scrollTo(left,top);
 })}
$('zoom').onclick=()=>zoom(!$('pan').classList.contains('zoom'));$('large').onclick=$('zoom').onclick;
function closeViewer() {
  if (history.state?.fromPage) {
    history.back();
    return;
  }
  const id = active.work ? 'gallery' : 'craft';
  history.replaceState(null,'','#'+id);
  dialog.close();
  $(id).scrollIntoView();
}
$('close').onclick = closeViewer;
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeViewer();
});
dialog.addEventListener('close',syncFilm);
dialog.onclick=e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeViewer()};
function stepWork(d){const items=currentGroup();openWork(items[(items.indexOf(active.work)+d+items.length)%items.length])}
$('prev').onclick=()=>stepWork(-1);$('next').onclick=()=>stepWork(1);
swipe($('pan'), d => {
  if ($('pan').classList.contains('zoom')) return;
  if (active.work) stepWork(d);
  else selectFrame((frame+d+active.frames.length)%active.frames.length);
});
dialog.addEventListener('keydown', event => {
  if (event.altKey || event.metaKey || event.ctrlKey || $('pan').classList.contains('zoom')) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  const step = event.key === 'ArrowRight' ? 1 : -1;
  if (active.work) stepWork(step);
  else selectFrame((frame+step+active.frames.length)%active.frames.length);
});
function makeCraft(craft) {
  return {title:craft.name,group:msg('craftGroup'),frames:craft.frames,text:craft.text,
    facts:[[msg('materials'),craft.medium]],page:craft.page};
}
for(const c of crafts){
 const a=el('article','','craftbox'),head=el('div','','craft-head');
 if (c.frames.length) {
   const cover = el('button','','craft-cover');
   cover.append(photo(c.frames[0][1],c.name));
   cover.onclick = () => display(makeCraft(c));
   head.append(cover);
 }
 const name=el('div');name.append(el('h3',c.name),el('small',c.medium));head.append(name);a.append(head,el('p',c.text));
 if(c.frames.length){const b=el('button',msg('openCraft'),'under');b.onclick=()=>display(makeCraft(c));a.append(b)}
 $('crafts').append(a);
}
const stages=[
 ['輪郭','process/portrait-line','赤い下地に顔の輪郭と髪の流れを描いた段階。'],
 ['明暗','process/portrait-warm','頬や鼻筋の明暗から、顔の量感が見えてきます。'],
 ['色の調整','process/portrait-colour','肌と髪に置いた色を見比べられる途中の画面。'],
 ['完成','works/portrait','髪の青みと頬の色を描き分けた完成画。']
];
if (languageIndex) {
  stages.forEach((stage,i) => {
    const [label,caption] = processText[i][languageIndex - 1];
    stage[0] = label;
    stage[2] = caption;
  });
}
const movie=$('movie');let wantsFilm=!reduced.matches&&!navigator.connection?.saveData,near=false,failed=false,manualStage=0;
function highlightStage(i){[...$('stages').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));$('stage-caption').textContent=stages[i][2]}
function selectStill(i){manualStage=i;wantsFilm=false;movie.pause();movie.classList.remove('live');$('stage-img').src=media(stages[i][1]);$('stage-img').alt=stages[i][2];highlightStage(i);filmState()}
stages.forEach(([label],i)=>{const b=el('button');
  b.append(photo(i === 3 ? 'works/portrait-s' : stages[i][1],''),el('span',label));
  b.onclick=()=>selectStill(i);$('stages').append(b)});highlightStage(0);
function filmState(){$('motion').textContent=msg(movie.paused?'play':'pause');$('motion').setAttribute('aria-label',msg(movie.paused?'playLabel':'pauseLabel'))}
filmState();
function syncFilm(){
 if($('study-portrait').hidden||!near||!wantsFilm||failed||document.hidden||dialog.open){movie.pause();return}
 if(!movie.getAttribute('src'))movie.src=asset('assets/film/portrait.mp4');
 movie.muted=true;movie.play().catch(()=>{movie.classList.remove('live');filmState()})
}
movie.onplaying=()=>{movie.classList.add('live');filmState()};movie.onpause=filmState;
movie.ontimeupdate=()=>{if(movie.classList.contains('live'))highlightStage(Math.min(3,Math.floor(movie.currentTime/2)))};
movie.onerror=()=>{failed=true;selectStill(manualStage);$('motion').hidden=true};
$('motion').onclick=()=>{wantsFilm=movie.paused;if(wantsFilm)near=true;syncFilm()};
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{near=e.isIntersecting;syncFilm()},{threshold:.08}).observe($('notebook'));
document.addEventListener('visibilitychange',syncFilm);reduced.addEventListener('change',()=>{if(reduced.matches)selectStill(manualStage);else{wantsFilm=true;syncFilm()}});

noteIds.forEach((id,i) => {
  const tab = el('button',msg(['portraitTab','riverTab','fishTab'][i]));
  tab.setAttribute('aria-controls','study-'+id);
  tab.onclick = () => showNote(id);
  $('studies').append(tab);
});
showNote('portrait');
$('compare').oninput = event => {
  event.target.parentElement.style.setProperty('--cut',event.target.value + '%');
};
$('river-open').onclick = () => openWork(findWork('riverside'));
$('fish-open').onclick = $('fish-design').onclick = () => openWork(findWork('goldfish'));
$('fish-study').onclick = () => openWork(findWork('goldfish'),1);
$('show-portrait').onclick = () => {
  const selected = [...$('stages').children].findIndex(b => b.getAttribute('aria-pressed') === 'true');
  openWork(findWork('portrait'),(selected + 1) % 4);
};
document.addEventListener('click',event => {
  if (!event.target.closest('header')) menu(false);
});

// A shared work URL opens the same viewer. Back returns to the visitor's filtering and scroll position.
function restoreViewer() {
  const match = location.hash.match(/^#(work|object)-([a-z0-9-]+)$/);
  if (match) {
    const item = match[1] === 'work' ? findWork(match[2]) : crafts.find(c => c.page === Number(match[2]));
    if (item) {
      display(match[1] === 'work' ? makeWork(item) : makeCraft(item),0,true);
      return;
    }
  }
  if (dialog.open) dialog.close();
}
window.addEventListener('popstate', restoreViewer);
restoreViewer();
