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
let category='すべて',expanded=false,listing=[],active,frame=0;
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
$('total').textContent=msg('count',{n:works.length});
for(const g of groups){
 const b=el('button',groupLabel(g));b.append(el('small',String(works.filter(w=>g==='すべて'||w.group===g).length)));
 b.onclick=()=>{category=g;expanded=false;gallery()};$('filters').append(b);
}
function gallery(){
 [...$('filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(groups[i]===category)));
 listing=works.filter(w=>category==='すべて'||w.group===category);
 const visible=category==='すべて'&&!expanded?listing.slice(0,3):listing;
 $('works').replaceChildren();
 for(const w of visible){
  const card=el('article','','work'),plate=el('button','','plate'),top=el('div','','topline');
  card.dataset.id=w.id;plate.append(photo('works/'+w.id+'-s',w.alt));plate.setAttribute('aria-label',msg('plateLabel',{title:w.title}));plate.onclick=()=>openWork(w);
  top.append(el('em','Pl. '+String(works.indexOf(w)+1).padStart(2,'0')),el('span',w.medium+'　／　'+w.time));
  const h=el('h3'),b=el('button',w.title);b.onclick=()=>openWork(w);h.append(b);card.append(plate,top,h);$('works').append(card);
 }
 $('shown').textContent=msg('shown',{total:listing.length,n:visible.length});
 $('more').hidden=category!=='すべて'||listing.length<=3;$('more').textContent=expanded?msg('fewer'):msg('more',{n:listing.length-visible.length});
}
$('more').onclick=()=>{expanded=!expanded;gallery();if(!expanded)$('gallery').scrollIntoView();else $('works').children[3]?.querySelector('button').focus()};
gallery();
const dialog=$('viewer');
function makeWork(w){return {title:w.title,group:groupLabel(w.group),text:w.text,frames:[[msg('whole'),'works/'+w.id],...(w.extra||[])],facts:[[msg('medium'),w.medium],[msg('duration'),w.time],[msg('book'),msg('pages',{n:w.folio})]],page:w.page,work:w,alt:w.alt}}
function openWork(w){display(makeWork(w))}
$('cover-open').onclick=()=>openWork(works.find(w=>w.id==='peacock'));
function display(a){
 active=a;frame=0;$('vtitle').textContent=a.title;$('vtext').textContent=a.text;$('vgroup').textContent=a.group;
 $('meta').replaceChildren();for(const [l,v] of a.facts){const row=el('div');row.append(el('dt',l),el('dd',v));$('meta').append(row)}
 $('source').hidden=!a.page;if(a.page)$('source').href='portfolio.pdf#page='+a.page;
 $('source').onclick=()=>{$('source').href=portfolioURL()+'#page='+a.page};
 $('frames').replaceChildren();if(a.frames.length>1)a.frames.forEach(([label],i)=>{const b=el('button',label);b.onclick=()=>selectFrame(i);$('frames').append(b)});
 $('worknav').hidden=!a.work;selectFrame(0);
 if(!dialog.open){dialog.showModal();$('close').focus({preventScroll:true})}
 dialog.scrollTop=0;syncFilm();
}
function selectFrame(i){
 frame=i;const [label,key]=active.frames[i];$('large').src=media(key);$('large').alt=i===0&&active.alt?active.alt:active.title+'　'+label;
 $('frame-label').textContent=label;[...$('frames').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));zoom(false);
}
function zoom(on){$('pan').classList.toggle('zoom',on);$('zoom').textContent=msg(on?'zoomOut':'zoomIn');$('zoom').setAttribute('aria-pressed',String(on));
 requestAnimationFrame(()=>{const p=$('pan');p.scrollTo(on?(p.scrollWidth-p.clientWidth)/2:0,on?(p.scrollHeight-p.clientHeight)/2:0)})}
$('zoom').onclick=()=>zoom(!$('pan').classList.contains('zoom'));$('large').onclick=$('zoom').onclick;
$('close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>syncFilm());
dialog.onclick=e=>{if(e.target!==dialog)return;const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()};
function stepWork(d){const items=listing.includes(active.work)?listing:works;openWork(items[(items.indexOf(active.work)+d+items.length)%items.length])}
$('prev').onclick=()=>stepWork(-1);$('next').onclick=()=>stepWork(1);
for(const c of crafts){
 const a=el('article','','craftbox'),head=el('div','','craft-head');
 if(c.frames.length)head.append(photo(c.frames[0][1],c.name));
 const name=el('div');name.append(el('h3',c.name),el('small',c.medium));head.append(name);a.append(head,el('p',c.text));
 if(c.frames.length){const b=el('button',msg('openCraft'),'under');b.onclick=()=>display({title:c.name,group:msg('craftGroup'),frames:c.frames,text:c.text,facts:[[msg('materials'),c.medium]],page:c.page});a.append(b)}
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
stages.forEach(([label],i)=>{const b=el('button',label);b.onclick=()=>selectStill(i);$('stages').append(b)});highlightStage(0);
function filmState(){$('motion').textContent=msg(movie.paused?'play':'pause');$('motion').setAttribute('aria-label',msg(movie.paused?'playLabel':'pauseLabel'))}
filmState();
function syncFilm(){
 if(!near||!wantsFilm||failed||document.hidden||dialog.open){movie.pause();return}
 if(!movie.getAttribute('src'))movie.src=asset('assets/film/portrait.mp4');
 movie.muted=true;movie.play().catch(()=>{movie.classList.remove('live');filmState()})
}
movie.onplaying=()=>{movie.classList.add('live');filmState()};movie.onpause=filmState;
movie.ontimeupdate=()=>{if(movie.classList.contains('live'))highlightStage(Math.min(3,Math.floor(movie.currentTime/2)))};
movie.onerror=()=>{failed=true;selectStill(manualStage);$('motion').hidden=true};
$('motion').onclick=()=>{wantsFilm=movie.paused;if(wantsFilm)near=true;syncFilm()};
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{near=e.isIntersecting;syncFilm()},{threshold:.08}).observe($('notebook'));
document.addEventListener('visibilitychange',syncFilm);reduced.addEventListener('change',()=>{if(reduced.matches)selectStill(manualStage);else{wantsFilm=true;syncFilm()}});
