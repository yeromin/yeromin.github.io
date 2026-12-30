const languages=['en','pl','uk']
const urlLanguage=new URLSearchParams(location.search).get('lang')
let savedLanguage
try{savedLanguage=localStorage.getItem('clay-language')}catch{}
const lang=[urlLanguage,savedLanguage,'en'].find(l=>languages.includes(l))

async function readData(name){
 const response=await fetch('data/'+name+'.json',{cache:'no-cache'})
 if(!response.ok)throw new Error(name+' '+response.status)
 return response.json()
}
async function start(){
const [records,translations]=await Promise.all([readData('artworks'),readData('translations')])
const dateFormat=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
const gallery=records.map(record=>{
 const {en,pl,uk}=record.title
 translations[en]=[pl,uk]
 return {...record,title:en,recorded:record.date?dateFormat.format(new Date(record.date)):''}
})
function t(key){return translations[key]?.[languages.indexOf(lang)-1]??key}
document.documentElement.lang=lang
if(languages.includes(urlLanguage))document.querySelector('.gallery-home').href='./?lang='+lang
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

const main=document.querySelector('main'),layouts=[...document.querySelectorAll('.layout button')]
const params=new URLSearchParams(location.search)
let order=params.get('sort')
if(!['oldest','newest'].includes(order)){
 try{order=localStorage.getItem('clay-order')}catch{}
 order=order==='oldest'?'oldest':'newest'
}
const initialOrder=order
const periods=['2026, before school','2026, Sept-Dec']
gallery.sort((a,b)=>periods.indexOf(a.period)-periods.indexOf(b.period)||(a.date||'').localeCompare(b.date||''))
if(order==='newest')gallery.reverse()
function applyOrder(){
 if(order===initialOrder)return
 const url=new URL(location.href)
 url.searchParams.set('sort',order)
 url.searchParams.delete('page')
 url.hash=''
 location.assign(url)
}
function addOrderControl(parent,inCatalog){
 const select=document.createElement('select')
 select.className='order'
 select.setAttribute('aria-label',t('Sort by date'))
 select.add(new Option(t('Newest first'),'newest'))
 select.add(new Option(t('Oldest first'),'oldest'))
 select.value=order
 select.onchange=()=>{
  order=select.value
  try{localStorage.setItem('clay-order',order)}catch{}
  if(inCatalog){
   catalogItems.reverse()
   renderCatalog()
   catalogResults.scrollTop=0
  }else applyOrder()
 }
 parent.append(select)
}
if(params.get('item')==='blue-walker')params.set('item','mama')
const selected=gallery.find(item=>item.id===params.get('item'))
function pageLink(id){
 const url=new URL(location.href)
 url.hash=''
 url.searchParams.delete('pose')
 url.searchParams.set('lang',lang)
 url.searchParams.set('sort',order)
 if(id)url.searchParams.set('item',id)
 else url.searchParams.delete('item')
 return url.href
}
function refreshLinks(){
 for(const link of document.querySelectorAll('a[data-item]'))link.href=pageLink(link.dataset.item)
}
// The gallery data is the single source of truth for the artwork picker.
const catalog=document.querySelector('#artwork-catalog')
const catalogButton=document.querySelector('#catalog-button')
const catalogSearch=catalog.querySelector('input')
const catalogResults=catalog.querySelector('.catalog-results')
const resultCount=catalog.querySelector('.catalog-count')
const catalogClose=catalog.querySelector('.catalog-close')
catalogButton.querySelector('.catalog-total').textContent=gallery.length
catalogButton.setAttribute('aria-label',t('Browse artworks')+' · '+gallery.length)
catalog.setAttribute('aria-label',t('Artwork index'))
catalogSearch.placeholder=t('Search by name')
catalogSearch.setAttribute('aria-label',t('Search artworks'))
catalogClose.setAttribute('aria-label',t('Close catalog'))
catalogClose.title=t('Close catalog')
catalog.querySelector('.catalog-title').textContent=t('Artwork index')
const normalizeSearch=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ł/g,'l').trim()
const catalogItems=gallery.slice()
addOrderControl(catalog.querySelector('.catalog-tools'),true)
if(!selected)addOrderControl(document.querySelector('.gallery-tools'),false)
function renderCatalog(){
 const words=normalizeSearch(catalogSearch.value).split(/\s+/).filter(Boolean)
 const matches=catalogItems.filter(item=>{
  const haystack=normalizeSearch([item.title,item.id,t(item.title),...(translations[item.title]||[]),item.period,t(item.period),item.recorded,t(item.recorded),t(item.place)].join(' '))
  return words.every(word=>haystack.includes(word))
 })
 resultCount.textContent=t(words.length?'Artworks found':'All artworks')+': '+matches.length
 catalogResults.replaceChildren()
 if(!matches.length){
  const empty=document.createElement('p');empty.className='catalog-empty';empty.textContent=t('No artworks found');catalogResults.append(empty);return
 }
 const groups=new Map()
 for(const item of matches){if(!groups.has(item.period))groups.set(item.period,[]);groups.get(item.period).push(item)}
 for(const [date,items] of groups){
  const section=document.createElement('section');section.className='catalog-group'
  const heading=document.createElement('h3');heading.textContent=t(date);section.append(heading)
  const list=document.createElement('ul')
  for(const item of items){
   const li=document.createElement('li'),link=document.createElement('a'),name=document.createElement('span')
   link.href=pageLink(item.id);name.textContent=t(item.title);link.append(name)
   const indicator=document.createElement('span');indicator.className='catalog-kind'
   indicator.textContent=item.media?t(item.media.video?'Video':'Photo'):'360°'
   link.append(indicator)
   if(item.id===selected?.id)link.setAttribute('aria-current','page')
   li.append(link);list.append(li)
  }
  section.append(list);catalogResults.append(section)
 }
}
catalogButton.addEventListener('click',()=>{
 catalogSearch.value='';renderCatalog();catalog.showModal();document.body.classList.add('catalog-open');catalogSearch.focus({preventScroll:true})
})
catalogClose.addEventListener('click',()=>catalog.close())
catalog.addEventListener('click',e=>{if(e.target===catalog){const rect=catalog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)catalog.close()}})
catalog.addEventListener('close',()=>{document.body.classList.remove('catalog-open');catalogButton.focus({preventScroll:true});applyOrder()})
catalogSearch.addEventListener('input',renderCatalog)
function artworkDetails(item){
 return `<dl><div><dt>${icon('M4 6h16v15H4zM8 3v5m8-5v5M4 11h16')}Created</dt><dd>${item.period}</dd></div>
${selected&&item.recorded?`<div><dt>${icon('M4 6h16v15H4zM8 3v5m8-5v5M4 11h16')}Recorded</dt><dd>${item.recorded}</dd></div>`:''}
<div><dt>${icon('M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}Place</dt><dd>${item.place}</dd></div>
<div><dt>${icon('M4 21V11h16v10M2 21h20M4 15q2 3 4 0 2 3 4 0 2 3 4 0 2 3 4 0M12 11V7m0-3v-2')}Alice’s age</dt><dd>${item.age} years old</dd></div></dl>`
}
const PAGE_SIZE=36
const pages=Math.max(1,Math.ceil(gallery.length/PAGE_SIZE))
const anchorIndex=gallery.findIndex(item=>item.id===location.hash.slice(1))
const requestedPage=Number.parseInt(params.get('page'),10)||1
const currentPage=anchorIndex>=0?Math.floor(anchorIndex/PAGE_SIZE)+1:Math.min(pages,Math.max(1,requestedPage))
function renderPagination(){
 if(pages<=1)return
 const pagination=document.createElement('nav');pagination.className='gallery-pagination';pagination.setAttribute('aria-label',t('Gallery pages'))
 function paginationLink(page,label,arrow){
  const element=document.createElement(page<1||page>pages?'span':'a');element.className='pagination-step'
  element.textContent=label;element.setAttribute('aria-label',label)
  if(element.tagName==='A'){const url=new URL(location.href);url.hash='';url.searchParams.set('sort',order);url.searchParams.delete('item');if(page===1)url.searchParams.delete('page');else url.searchParams.set('page',page);element.href=url.href}
  else element.setAttribute('aria-disabled','true')
  element.insertAdjacentHTML(arrow==='left'?'afterbegin':'beforeend',icon(arrow==='left'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'))
  return element
 }
 const status=document.createElement('span');status.textContent=t('Page')+' '+currentPage+' / '+pages
 pagination.append(paginationLink(currentPage-1,t('Previous page'),'left'),status,paginationLink(currentPage+1,t('Next page'),'right'))
 main.after(pagination)
}
if(selected){
 document.title=t(selected.title)+' · '+document.title
 const back=document.createElement('a')
 back.className='return-link'
 back.href=pageLink()+'#'+selected.id
 back.innerHTML=icon('M20 12H4m6-6-6 6 6 6')+t('Back to gallery')
 document.querySelector('.gallery-tools').replaceWith(back)
 mount(selected)
}else{for(const item of gallery.slice((currentPage-1)*PAGE_SIZE,currentPage*PAGE_SIZE))mount(item);renderPagination()}
refreshLinks()
translateLabels()
function applyLayout(view){
 main.classList.toggle('grid',view==='grid')
 layouts.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.view===view))
}
function layout(view,focus){
 applyLayout(view)
 const url=new URL(location.href)
 url.searchParams.set('view',view)
 url.searchParams.delete('pose')
 if(focus?.matches('article'))url.hash=focus.id
 else url.hash=''
 history.replaceState(null,'',url)
 refreshLinks()
 document.querySelectorAll('.gallery-pagination a').forEach(link=>{const target=new URL(link.href);target.searchParams.set('view',view);link.href=target.href})
 if(focus?.matches('article')){focus.scrollIntoView();focus.querySelector('.photos,.static-visual')?.focus({preventScroll:true})}
}
layouts.forEach(btn=>btn.onclick=()=>layout(btn.dataset.view))
if(!selected)applyLayout(params.get('view')==='list'?'list':'grid')
if(!selected&&anchorIndex>=0)document.getElementById(gallery[anchorIndex].id).scrollIntoView()

function mount(item){
if(item.media)return mountStatic(item)
const cfg=item.rotation
const {width:fw,height:fh,viewWidth:vw=fw,viewHeight:vh=fh,count:frameCount,columns,perSheet}=cfg
const portrait=fh>fw
const points=cfg.centers??Array.from({length:frameCount},()=>[fw/2,fh/2])
const el=document.createElement('article')
el.className='showPhotos arched'+(portrait?' portrait':'')
el.id=item.id
el.style.setProperty("--shape",vw/vh)
el.innerHTML=`<section><div class="stage"><div class="photos" tabindex="0" role="region" aria-label="Original photos">
<canvas width="${vw}" height="${vh}" class="spin" role="img" aria-label="${t(item.title)} · ${t('Drag to rotate')}"></canvas>
${button('Previous photo','M15 5l-7 7 7 7','back')}
${button('Next photo','M9 5l7 7-7 7','next')}
<span class="count" aria-live="polite"></span></div>
<button type="button" class="play-spin"></button>
${button('Expand view','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5','expand')}
</div><div class="views film"></div></section>
<aside><span class="tag">${item.material||"Plasticine"}</span><h2>${item.title}<svg class="line" viewBox="0 0 260 19" preserveAspectRatio="none"><path d="M4 13Q106 -2 256 9M41 15Q129 6 223 13"/></svg></h2>
${artworkDetails(item)}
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
const cache=new Map()
const startFrames=Array.from({length:6},(_,i)=>i*frameCount/6)
const thumbs=[]
function drawFrame(target,i,src){
 const [cx,cy]=points[i],x=Math.round(cx-vw/2),y=Math.round(cy-vh/2)
 const left=Math.max(x,0),top=Math.max(y,0)
 const w=Math.min(fw,x+vw)-left,h=Math.min(fh,y+vh)-top
 const idx=i%perSheet
 const ctx=target.getContext('2d')
 ctx.clearRect(0,0,vw,vh)
 ctx.drawImage(src,(idx%columns)*fw+left,Math.floor(idx/columns)*fh+top,w,h,left-x,top-y,w,h)
}
function sheet(k){
 if(!cache.has(k)){
  const src=new Image()
  cache.set(k,src)
  src.onload=()=>{
   if(cache.get(k)!==src)return
   if(Math.floor(position/perSheet)===k)drawFrame(spin,position,src)
   startFrames.forEach((f,i)=>{if(Math.floor(f/perSheet)===k)drawFrame(thumbs[i],f,src)})
  }
  src.onerror=()=>cache.delete(k)
  src.src=cfg.sheetPrefix+k+'.webp'
 }
 return cache.get(k)
}
function warm(){for(let k=0;k<frameCount/perSheet;k++)sheet(k)}
function setFrame(target,i){
 const src=sheet(Math.floor(i/perSheet))
 if(src.complete&&src.naturalWidth)drawFrame(target,i,src)
}
for(const [n,i] of startFrames.entries()){
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',t('View photo')+' '+(n+1))
 const thumb=document.createElement('canvas')
 thumb.width=vw;thumb.height=vh;thumbs.push(thumb)
 btn.append(thumb)
 btn.onclick=()=>{pauseSpin();turn(i)}
 strip.append(btn)
}
if(cfg.preview){
 const preview=new Image()
 preview.onload=()=>{const w=preview.naturalWidth/6,h=preview.naturalHeight;thumbs.forEach((canvas,i)=>{const ctx=canvas.getContext('2d');ctx.clearRect(0,0,vw,vh);ctx.drawImage(preview,i*w,0,w,h,0,0,vw,vh)})}
 preview.src=cfg.preview
}
let recycle
function releaseLater(){
 clearTimeout(recycle)
 recycle=setTimeout(()=>{if(timer===null&&!drag)cache.clear()},12000)
}
photos.addEventListener('pointerenter',warm)
photos.addEventListener('pointerdown',warm)
photos.addEventListener('pointerup',releaseLater)
const visibility=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){sheet(Math.floor(position/perSheet));if(!cfg.preview||selected)warm();releaseLater()}
 else{pauseSpin();cache.clear()}
},{rootMargin:'120px'})
visibility.observe(stage)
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
 cancelAnimationFrame(timer)
 timer=null
 releaseLater()
 playbackLabel()
}
playback.onclick=()=>{
 if(timer!==null)return pauseSpin()
 warm()
 let last=0
 const tick=now=>{
  const step=cfg.duration/frameCount
  if(!last)last=now
  if(now-last>=step){
   const next=wrap(position+1),src=sheet(Math.floor(next/perSheet))
   if(src.complete&&src.naturalWidth){turn(next);last=Math.max(last+step,now-step+.1)}
   else last=now
  }
  timer=requestAnimationFrame(tick)
 }
 timer=requestAnimationFrame(tick)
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
$('.back').onclick=()=>{pauseSpin();turn(position-frameCount/12)}
$('.next').onclick=()=>{pauseSpin();turn(position+frameCount/12)}
photos.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();pauseSpin();turn(position+(e.key==='ArrowRight'?1:-1))}
}
$('.count').textContent='360° · '+t('Drag to rotate')
$('.expand').onclick=function(){const open=stage.classList.toggle('large');this.title=t(open?'Close view':'Expand view');this.setAttribute('aria-label',this.title);this.innerHTML=icon(open?'M5 5l14 14M19 5L5 19':'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))$('.expand').click()})
}


function mountStatic(item){
 const media=item.media,el=document.createElement('article')
 el.className='static-card showPhotos arched';el.id=item.id;el.style.setProperty('--shape',media.shape)
 el.innerHTML='<section><div class="stage static-stage"><'+(selected?'div':'a')+' class="static-visual" '+(selected?'tabindex="0"':'data-item="'+item.id+'" aria-label="'+t(item.title)+'"')+'><img alt="'+t(item.title)+'" src="'+media.photos[0]+'" loading="'+(selected?'eager':'lazy')+'"></'+(selected?'div':'a')+'>'+button('Expand view','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5','expand')+'</div><div class="static-switch"></div></section><aside><span class="tag">'+item.material+'</span><h2>'+item.title+'<svg class="line" viewBox="0 0 260 19" preserveAspectRatio="none"><path d="M4 13Q106 -2 256 9M41 9Q129 6 223 13"/></svg></h2>'+artworkDetails(item)+'</aside>'
 main.append(el)
 const stage=el.querySelector('.stage'),visual=el.querySelector('.static-visual'),img=visual.querySelector('img'),strip=el.querySelector('.static-switch')
 const expand=el.querySelector('.expand')
 let video=null,current=0;const controls=[]
 if(media.photos.length>1){
  stage.insertAdjacentHTML('beforeend',button('Previous photo','M15 5l-7 7 7 7','back')+button('Next photo','M9 5l7 7-7 7','next'))
  const step=delta=>select((current+delta+media.photos.length)%media.photos.length)
  stage.querySelector('.back').onclick=()=>step(-1)
  stage.querySelector('.next').onclick=()=>step(1)
  document.addEventListener('keydown',e=>{
   if(catalog.open||(!selected&&!stage.classList.contains('large'))||e.altKey||e.ctrlKey||e.metaKey)return
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    step(e.key==='ArrowRight'?1:-1)
   }
  })
  let wheelTotal=0,lastWheel=0,lastStep=-Infinity
  stage.addEventListener('wheel',e=>{
   if(!stage.classList.contains('large')||e.ctrlKey)return
   e.preventDefault()
   const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
   const newGesture=e.timeStamp-lastWheel>160
   lastWheel=e.timeStamp
   if(newGesture)wheelTotal=0
   else if(e.timeStamp-lastStep<350)return
   wheelTotal+=e.deltaMode?delta*40:delta
   if(Math.abs(wheelTotal)>=40){
    step(Math.sign(wheelTotal))
    lastStep=e.timeStamp
    wheelTotal=0
   }
  },{passive:false})
  let startX
  visual.addEventListener('touchstart',e=>{startX=e.touches.length===1?e.touches[0].clientX:null})
  visual.addEventListener('touchend',e=>{
   if(startX==null||!stage.classList.contains('large'))return
   const distance=startX-e.changedTouches[0].clientX
   if(Math.abs(distance)>45)step(Math.sign(distance))
  })
  if(!selected)expand.addEventListener('click',()=>{if(stage.classList.contains('large'))select(0)})
 }
 expand.onclick=function(){const open=stage.classList.toggle('large');this.title=t(open?'Close view':'Expand view');this.setAttribute('aria-label',this.title);this.innerHTML=icon(open?'M5 5l14 14M19 5L5 19':'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))expand.click()})
 if(!selected){
  const heading=el.querySelector('h2'),titleLink=document.createElement('a')
  titleLink.dataset.item=item.id;titleLink.className='item-title';titleLink.append(heading.firstChild);heading.prepend(titleLink)
  const details=document.createElement('a');details.dataset.item=item.id;details.className='detail';details.innerHTML='View details '+icon('M4 12h16m-6-6 6 6-6 6');details.setAttribute('aria-label',t('View details')+' · '+t(item.title));el.querySelector('section').append(details)
  return
 }
 if(media.photos.length===1&&!media.video)return
 function select(index){
  current=index;const isVideo=index===media.photos.length
  if(isVideo){
   if(!video){video=document.createElement('video');video.controls=true;video.playsInline=true;video.muted=true;video.preload='metadata';video.poster=media.photos[0];video.src=media.video;video.setAttribute('aria-label',t('Video')+' · '+t(item.title));visual.append(video)}
   img.hidden=true;video.hidden=false
  }else{if(video){video.pause();video.hidden=true}img.src=media.photos[index];img.hidden=false}
  controls.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===current)))
 }
 media.photos.forEach((src,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',t('View photo')+' '+(i+1));const thumb=document.createElement('img');thumb.src=src;thumb.alt='';b.append(thumb);b.onclick=()=>select(i);controls.push(b);strip.append(b)})
 if(media.video){const b=document.createElement('button');b.type='button';b.className='static-video-choice';b.innerHTML=icon('M6 4l13 8-13 8z')+t('Video');b.onclick=()=>select(media.photos.length);controls.push(b);strip.append(b)}
 select(0)
}


}
start().catch(error=>{
 console.error(error)
 const retry=document.createElement('button')
 retry.textContent={en:'Gallery unavailable. Try again',pl:'Galeria niedostępna. Spróbuj ponownie',uk:'Галерея недоступна. Спробувати ще раз'}[lang]
 retry.onclick=()=>location.reload()
 document.querySelector('main').replaceChildren(retry)
})
