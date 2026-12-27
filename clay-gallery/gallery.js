const languages=['en','pl','uk']
const urlLanguage=new URLSearchParams(location.search).get('lang')
let savedLanguage
try{savedLanguage=localStorage.getItem('clay-language')}catch{}
const lang=[urlLanguage,savedLanguage,'en'].find(l=>languages.includes(l))
const translations={
'Spots':['Łatka','Плямка'],'27 December 2026':['27 grudnia 2026','27 грудня 2026'],
'Mama':['Mama','Мама'],'Papa':['Tata','Тато'],'Two Handles':['Dwa uchwyty','Дві ручки'],'Alisa':['Alisa','Аліса'],
'Cardboard and plasticine':['Tektura i plastelina','Картон і пластилін'],
'white handle':['biały uchwyt','біла ручка'],'pink handle':['różowy uchwyt','рожева ручка'],
'Rotate':['Obracaj','Обертати'],'Pause':['Pauza','Пауза'],
'Start rotation':['Włącz obracanie','Почати обертання'],
'Pause rotation':['Wstrzymaj obracanie','Призупинити обертання'],
'Back to gallery':['Wróć do galerii','До галереї'],
'Alice’s Clay Gallery':['Figurki Alicji z plasteliny','Пластилінові фігурки Аліси'],
'Curly Tail':['Zakręcony Ogonek','Кучерявий Хвостик'],
'Red Bird':['Czerwony Ptaszek','Червона Пташка'],
'Blue Walker':['Niebieski Wędrowiec','Синій Мандрівник'],
'Figures':['Figurki','Фігурки'],'Language':['Język','Мова'],
'Gallery layout':['Układ galerii','Вигляд галереї'],
'List':['Lista','Список'],'Masonry':['Mozaika','Мозаїка'],
'Gallery mode':['Tryb wyświetlania','Режим перегляду'],
'Photos':['Zdjęcia','Фото'],
'Original photos':['Oryginalne zdjęcia','Оригінальні фото'],
'Previous photo':['Poprzednie zdjęcie','Попереднє фото'],
'Next photo':['Następne zdjęcie','Наступне фото'],
'Expand view':['Powiększ widok','Розгорнути'],'Close view':['Zamknij widok','Згорнути'],
'Reset view':['Przywróć widok','Скинути вигляд'],'Zoom in':['Przybliż','Наблизити'],'Zoom out':['Oddal','Віддалити'],
'Drag to rotate':['Przeciągnij, aby obrócić','Перетягніть, щоб обернути'],
'Drag or use arrow keys to rotate':['Przeciągnij lub użyj strzałek, aby obrócić','Перетягніть або обертайте стрілками'],
'Plasticine':['Plastelina','Пластилін'],'Recorded':['Data nagrania','Дата зйомки'],'Place':['Miejsce','Місце'],
'Home':['W domu','Вдома'],'Alice’s age':['Wiek Alicji','Вік Аліси'],'7 years old':['7 lat','7 років'],
'26 December 2026':['26 grudnia 2026','26 грудня 2026'],

'View details':['Zobacz szczegóły','Докладніше'],'View photo':['Zobacz zdjęcie','Переглянути фото'],
'three-quarter view':['widok w trzech czwartych','ракурс у три чверті'],
'front view':['widok z przodu','вигляд спереду'],'left side':['lewy bok','лівий бік'],
'rear view':['widok z tyłu','вигляд ззаду'],'right side':['prawy bok','правий бік'],
'side of the face':['profil','профіль'],'face detail':['zbliżenie twarzy','обличчя зблизька'],
'Three-quarter view':['Widok w trzech czwartych','Ракурс у три чверті'],'Front view':['Widok z przodu','Вигляд спереду'],
'Side view':['Widok z boku','Вигляд збоку'],'Back view':['Widok z tyłu','Вигляд ззаду'],

'Retry loading model':['Spróbuj ponownie','Спробувати ще раз'],
'Download interrupted':['Pobieranie przerwane','Завантаження перервано'],
'Choose a view below':['Wybierz widok poniżej','Виберіть ракурс нижче']
}
function t(key){return translations[key]?.[languages.indexOf(lang)-1]??key}
document.documentElement.lang=lang
document.title=t(document.title)
for(const btn of document.querySelectorAll('[data-lang]')){
 btn.setAttribute('aria-pressed',btn.dataset.lang===lang)
 btn.onclick=()=>{
  const url=new URL(location.href)
  url.searchParams.set('lang',btn.dataset.lang)
  try{localStorage.setItem('clay-language',btn.dataset.lang)}catch{}
  location.replace(url.href)
 }
}
function translateLabels(){
 if(lang==='en')return
 for(const el of document.querySelectorAll('header *,header,.languages,.layout,.layout *,article *')){
  for(const key of ['aria-label','title','alt'])if(el.hasAttribute(key))el.setAttribute(key,t(el.getAttribute(key)))
  for(const node of el.childNodes)if(node.nodeType===3&&node.data.trim()){
   const key=node.data.trim()
   if(t(key)!==key)node.data=node.data.replace(key,t(key))
  }
 }
}
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const button=(name,d,cls='')=>'<button class="'+cls+'" title="'+name+'" aria-label="'+name+'">'+icon(d)+'</button>'

const gallery=[['curly-tail','Curly Tail'],['red-bird','Red Bird'],['mama','Mama'],['tato','Papa'],['alisa','Alisa'],['two-handles','Two Handles'],['spots','Spots']].map(([id,title])=>({id,title,age:7,place:'Home',date:id==='spots'?'27 December 2026':'26 December 2026',material:id==='two-handles'?'Cardboard and plasticine':'Plasticine'}))
const main=document.querySelector('main'),layouts=[...document.querySelectorAll('.layout button')]
const params=new URLSearchParams(location.search)
if(params.get('item')==='blue-walker')params.set('item','mama')
const selected=gallery.find(item=>item.id===params.get('item'))
function pageLink(id){
 const url=new URL(location.href)
 url.hash=''
 url.searchParams.delete('pose')
 url.searchParams.set('lang',lang)
 if(id)url.searchParams.set('item',id)
 else url.searchParams.delete('item')
 return url.href
}
function refreshLinks(){
 for(const link of document.querySelectorAll('a[data-item]'))link.href=pageLink(link.dataset.item)
}
for(const link of document.querySelectorAll('header nav a')){
 link.dataset.item=link.hash.slice(1)
 if(link.dataset.item===selected?.id)link.setAttribute('aria-current','page')
}
if(selected){
 document.title=t(selected.title)+' · '+document.title
 const back=document.createElement('a')
 back.className='return-link'
 back.href=pageLink()+'#'+selected.id
 back.innerHTML=icon('M20 12H4m6-6-6 6 6 6')+t('Back to gallery')
 document.querySelector('.layout').replaceWith(back)
 mount(selected)
}else for(const item of gallery)mount(item)
refreshLinks()
translateLabels()
function measure(){
 if(!main.classList.contains('grid'))return
 for(const card of main.children)card.style.gridRowEnd='span '+Math.ceil(card.getBoundingClientRect().height+24)
}
function layout(view,focus){
 main.classList.toggle('grid',view==='grid')
 layouts.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.view===view))
 const url=new URL(location.href)
 if(view==='grid')url.searchParams.set('view','grid')
 else url.searchParams.delete('view')
 url.searchParams.delete('pose')
 if(focus?.matches('article'))url.hash=focus.id
 else url.hash=''
 history.replaceState(null,'',url)
 refreshLinks()
 measure()
 if(focus?.matches('article')){focus.scrollIntoView();focus.querySelector('.photos').focus({preventScroll:true})}
}
layouts.forEach(btn=>btn.onclick=()=>layout(btn.dataset.view))
if(!selected&&params.get('view')==='grid')layout('grid',document.getElementById(location.hash.slice(1)))
const observer=new ResizeObserver(measure)
for(const card of main.children)observer.observe(card)

function mount(item){
const portrait=item.id==='spots', columns=portrait?10:6, rows=60/columns, frameCount=60
const el=document.createElement('article')
el.className='showPhotos arched'+(portrait?' portrait':'')
el.id=item.id
el.innerHTML=`<section><div class="stage"><div class="photos" tabindex="0" role="region" aria-label="Original photos">
<div class="spin" role="img" aria-label="${t(item.title)} · ${t('Drag to rotate')}"></div>
${button('Previous photo','M15 5l-7 7 7 7','back')}
${button('Next photo','M9 5l7 7-7 7','next')}
<span class="count" aria-live="polite"></span></div>
<button type="button" class="play-spin"></button>
${button('Expand view','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5','expand')}
</div><div class="views film"></div></section>
<aside><span class="tag">${item.material||"Plasticine"}</span><h2>${item.title}<svg class="line" viewBox="0 0 260 19" preserveAspectRatio="none"><path d="M4 13Q106 -2 256 9M41 15Q129 6 223 13"/></svg></h2>
<dl><div><dt>${icon('M4 6h16v15H4zM8 3v5m8-5v5M4 11h16')}Recorded</dt><dd>${item.date}</dd></div>
<div><dt>${icon('M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}Place</dt><dd>${item.place}</dd></div>
<div><dt>${icon('M4 21V11h16v10M2 21h20M4 15q2 3 4 0 2 3 4 0 2 3 4 0 2 3 4 0M12 11V7m0-3v-2')}Alice’s age</dt><dd>${item.age} years old</dd></div></dl>
</aside>`
main.append(el)
if(!selected){
const heading=el.querySelector('h2')
const titleLink=document.createElement('a')
titleLink.dataset.item=item.id
titleLink.className='item-title'
titleLink.append(heading.firstChild)
heading.prepend(titleLink)
const details=document.createElement('a')
details.dataset.item=item.id
details.className='detail'
details.innerHTML='View details '+icon('M4 12h16m-6-6 6 6-6 6')
details.setAttribute('aria-label',t('View details')+' · '+t(item.title))
el.querySelector('section').append(details)
}

const $=s=>el.querySelector(s),stage=$('.stage'),strip=$('.film'),photos=$('.photos'),spin=$('.spin')
const wrap=n=>(Math.round(n)%frameCount+frameCount)%frameCount
let position=0,drag=null
const img='url("spins/'+item.id+'.webp")'
function setFrame(node,i){
 node.style.backgroundPosition=((i%columns)*100/(columns-1))+'% '+(Math.floor(i/columns)*100/(rows-1))+'%'
}
const startFrames=[0,10,20,30,40,50]
for(const i of startFrames){
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',t('View photo')+' '+(1+i/10))
 btn.innerHTML='<span></span>'
 btn.onclick=()=>{pauseSpin();turn(i)}
 strip.append(btn)
}
for(const [i,node] of [spin,...strip.querySelectorAll('span')].entries()){
 node.style.backgroundImage=img
 node.style.backgroundSize=columns*100+'% '+rows*100+'%'
 setFrame(node,i?startFrames[i-1]:0)
}
const playback=$('.play-spin')
let timer=null
function playbackLabel(){
 const playing=timer!==null
 const label=t(playing?'Pause rotation':'Start rotation')
 playback.title=label
 playback.setAttribute('aria-label',label+' · '+t(item.title))
 playback.innerHTML=icon(playing?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 4l13 8-13 8z')+t(playing?'Pause':'Rotate')
}
function pauseSpin(){
 if(timer===null)return
 clearInterval(timer)
 timer=null
 playbackLabel()
}
playback.onclick=()=>{
 if(timer!==null)return pauseSpin()
 timer=setInterval(()=>turn(position+1),110)
 playbackLabel()
}
playbackLabel()
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseSpin()})
window.addEventListener('pagehide',pauseSpin)
function turn(n){
 position=wrap(n)

 spin.hidden=false
 setFrame(spin,position)
 const hint='360° · '+t('Drag to rotate')
 if($('.count').textContent!==hint)$('.count').textContent=hint
 Array.from(strip.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',startFrames.indexOf(position)===k))
}
photos.onpointerdown=e=>{
 if(e.target.closest('button')||e.button!==0)return
 pauseSpin()
 drag={x:e.clientX,y:e.clientY,idx:position,id:e.pointerId}
 photos.setPointerCapture(e.pointerId)
}
photos.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>4)drag.moved=true
 const d=Math.round((e.clientX-drag.x)*frameCount/Math.max(300,photos.clientWidth*.85))
 if(wrap(d+drag.idx)!==position)turn(d+drag.idx)
}
photos.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<=4&&main.classList.contains('grid')&&!stage.classList.contains('large'))el.querySelector('.detail').click()
 drag=null
}
photos.onlostpointercapture=()=>drag=null
$('.back').onclick=()=>{pauseSpin();turn(position-5)}
$('.next').onclick=()=>{pauseSpin();turn(position+5)}
photos.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();pauseSpin();turn(position+(e.key==='ArrowRight'?1:-1))}
}
turn(0)
$('.expand').onclick=function(){const open=stage.classList.toggle('large');this.title=t(open?'Close view':'Expand view');this.setAttribute('aria-label',this.title);this.innerHTML=icon(open?'M5 5l14 14M19 5L5 19':'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))$('.expand').click()})
}
