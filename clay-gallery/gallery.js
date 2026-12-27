const languages=['en','pl','uk']
const urlLanguage=new URLSearchParams(location.search).get('lang')
let savedLanguage
try{savedLanguage=localStorage.getItem('clay-language')}catch{}
const lang=[urlLanguage,savedLanguage,'en'].find(l=>languages.includes(l))
const translations={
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
'Photos':['Zdjęcia','Фото'],'3D model':['Model 3D','3D-модель'],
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
'Download 3D model':['Pobierz model 3D','Завантажити 3D-модель'],
'View details':['Zobacz szczegóły','Докладніше'],'View photo':['Zobacz zdjęcie','Переглянути фото'],
'three-quarter view':['widok w trzech czwartych','ракурс у три чверті'],
'front view':['widok z przodu','вигляд спереду'],'left side':['lewy bok','лівий бік'],
'rear view':['widok z tyłu','вигляд ззаду'],'right side':['prawy bok','правий бік'],
'side of the face':['profil','профіль'],'face detail':['zbliżenie twarzy','обличчя зблизька'],
'Three-quarter view':['Widok w trzech czwartych','Ракурс у три чверті'],'Front view':['Widok z przodu','Вигляд спереду'],
'Side view':['Widok z boku','Вигляд збоку'],'Back view':['Widok z tyłu','Вигляд ззаду'],
'Loading 3D model':['Ładowanie modelu 3D','Завантаження 3D-моделі'],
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
const gallery=[{id:'curly-tail',title:'Curly Tail',spin:'third',age:7,place:'Home',date:'26 December 2026',model:'Curly-Tail-Arched.glb',preview:'pose',size:'24.5 MB',prefix:'arch-',photos:['three-quarter view','front view','left side','rear view','right side','side of the face']}]
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const button=(name,d,cls='')=>'<button class="'+cls+'" title="'+name+'" aria-label="'+name+'">'+icon(d)+'</button>'
gallery.push({id:'red-bird',title:'Red Bird',spin:'bird',prefix:'bird-',photos:['three-quarter view','front view','left side','rear view','right side','face detail'],age:7,place:'Home',date:'26 December 2026',model:'Red-Bird.glb',preview:'rb',size:'4.8 MB'})
const family={age:7,place:'Home',date:'26 December 2026',photos:['three-quarter view','front view','left side','three-quarter view','rear view','right side']}
gallery.push(
 {...family,id:'mama',title:'Mama',spin:'blue',prefix:'blue-',photos:['three-quarter view','front view','left side','rear view','right side','face detail']},
 {...family,id:'tato',title:'Papa',spin:'cobalt',prefix:'cobalt-',starts:[0,12,24,46,70,83],photos:['front view','three-quarter view','left side','rear view','right side','three-quarter view']},
 {...family,id:'alisa',title:'Alisa',spin:'tato',prefix:'tato-',starts:[0,12,42,55,66,75]},
 {...family,id:'two-handles',title:'Two Handles',spin:'alisa',prefix:'alisa-',starts:[0,7,18,46,67,80],material:'Cardboard and plasticine',photos:['front view','three-quarter view','white handle','rear view','pink handle','three-quarter view']}
)
const svgNS='http://www.w3.org/2000/svg'
const definitions=document.querySelector('#photo-clips')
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
 if(view==='grid')for(const card of main.children)card.querySelector('.modes button').click()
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

// Normalized SVG paths keep the recorded pixels and the clip aligned at any size.
function makeClip(id,w,h){
 const clip=document.createElementNS(svgNS,'clipPath')
 clip.id=id
 clip.setAttribute('clipPathUnits','objectBoundingBox')
 const path=document.createElementNS(svgNS,'path')
 path.setAttribute('clip-rule','evenodd')
 path.setAttribute('transform','scale('+(1/w)+' '+(1/h)+')')
 clip.append(path)
 definitions.append(clip)
 return path
}
function outline(parts){
 return parts.map(coords=>'M'+coords.join(' ')+'Z').join('')
}
function mount(item){
const bird=item.spin==='bird',photoOnly=!item.model
const spinName=item.spin==='third'?'arch':item.spin
const shapes=typeof silhouettes==='undefined'?null:silhouettes[spinName]
const spinPath=shapes&&makeClip('spin-'+spinName,bird?410:640,bird?328:512)
const columns=12, frameCount=columns*8
const photoSrc=i=>item.prefix+i+'.webp?v=2'
const angles=bird?[-2.3,-1.42,-.13,1.73]:[-.04,-1.05,-2.71,2.1]

const el=document.createElement('article')
el.id=item.id;el.className='showPhotos '+item.spin;el.innerHTML=`<section><div class="modes" role="group" aria-label="Gallery mode">
<button aria-pressed="false">${icon('M3 4H21V20H3ZM3 17l6-6 4 4 3-3 5 5M16 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0')}Photos</button>
<button aria-pressed="true">${icon('M12 2 3 7v10l9 5 9-5V7L12 2M3 7l9 5 9-5M12 12v10')}3D model</button></div>
<div class="stage"><div class="photos" tabindex="0" role="region" aria-label="Original photos">
<div class="spin" role="img" aria-label="${t(item.title)} · ${t('Drag to rotate')}"></div><img hidden class="still" draggable="false" alt="">
${button('Previous photo','M15 5l-7 7 7 7','back')}
${button('Next photo','M9 5l7 7-7 7','next')}
<span class="count" aria-live="polite"></span></div>
<img class="poster" alt="${item.title}"><canvas tabindex="0" aria-label="${t(item.title)} · ${t('Drag or use arrow keys to rotate')}"></canvas>
<button type="button" class="play-spin"></button>
${button('Expand view','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5','expand')}
<span class="hint">${icon('M4 9C-4 18 28 18 20 9M6 6Q12 4 18 6M9 12l4 4-4 4')}<span>Drag to rotate</span></span>
<div class="tools">${button('Reset view','M4 5v6h6M4 11a8 8 0 1 1 2 7')+button('Zoom out','M5 12h14')+button('Zoom in','M5 12h14M12 5v14')}</div></div>
<div class="views">${['Three-quarter','Front','Side','Back'].map((name,i)=>`<button aria-label="${name} view" aria-pressed="${i===0}"><img alt=""></button>`).join('')}</div><div class="views film"></div></section>
<aside><span class="tag">${item.material||"Plasticine"}</span><h2>${item.title}<svg class="line" viewBox="0 0 260 19" preserveAspectRatio="none"><path d="M4 13Q106 -2 256 9M41 15Q129 6 223 13"/></svg></h2>
<dl><div><dt>${icon('M4 6h16v15H4zM8 3v5m8-5v5M4 11h16')}Recorded</dt><dd>${item.date}</dd></div>
<div><dt>${icon('M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}Place</dt><dd>${item.place}</dd></div>
<div><dt>${icon('M4 21V11h16v10M2 21h20M4 15q2 3 4 0 2 3 4 0 2 3 4 0 2 3 4 0M12 11V7m0-3v-2')}Alice’s age</dt><dd>${item.age} years old</dd></div></dl>
<a download="${item.model}" aria-disabled="true">${icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5')}Download 3D model</a><small>GLB · ${item.size}</small></aside>`
el.classList.add('arched')
el.classList.toggle('photo-only',photoOnly)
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
if(photoOnly){el.querySelector('a[download]').remove();el.querySelector('small').remove()}
const $=s=>el.querySelector(s),c=$('canvas'),stage=$('.stage'),poster=$('.poster'),thumbs=[...el.querySelectorAll('.views button')]
let a=angles[0],b=.15,z=1,prev,pending=false,paint
const photos=$('.photos'),still=$('.still'),strip=$('.film'),modes=[...el.querySelectorAll('.modes button')]

item.photos.forEach((description,i)=>{
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',t('View photo')+' '+(i+1)+', '+t(description))
 btn.innerHTML='<img alt="" src="'+photoSrc(i)+'">'
 btn.onclick=()=>showPhoto(i)
 if(shapes){
  const id='still-'+spinName+'-'+i
  makeClip(id,910,512).setAttribute('d',outline(shapes[frameCount+i]))
  btn.firstElementChild.style.clipPath='url(#'+id+')'
 }
 strip.append(btn)
})
function showPhoto(i){
 pauseSpin()
 const photoIndex=i;position=startFrames[i];spin.hidden=true;still.hidden=false
 const src=photoSrc(photoIndex)
 still.style.clipPath=strip.children[i].firstElementChild.style.clipPath
 still.src=src
 still.alt=t(item.title)+', '+t(item.photos[photoIndex])
 photos.style.setProperty('--image','url("'+src+'")')
 $('.count').textContent=(photoIndex+1)+' / '+item.photos.length
 Array.from(strip.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',k===photoIndex))
}
let position=0,drag=null,loaded=false
const startFrames=item.starts??(item.spin==='blue'?[0,94,72,40,27,83]:bird?[0,11,84,61,32,21]:[0,84,12,33,56,73])
const wrap=n=>(Math.round(n)%frameCount+frameCount)%frameCount
const spin=$('.spin')
if(spinPath)spin.style.clipPath='url(#'+spinPath.parentNode.id+')'
spin.style.backgroundSize=columns*100+'% 800%'
spin.style.backgroundImage='url('+spinName+'-hq.webp)'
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
 const photoMode=el.classList.contains('showPhotos')
 if(photoMode)turn(position)
 timer=setInterval(()=>{
  if(photoMode)turn(position+1)
  else if(paint)rotate(2*Math.PI/frameCount,0)
 },8000/frameCount)
 playbackLabel()
}
playbackLabel()
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseSpin()})
window.addEventListener('pagehide',pauseSpin)
function turn(n){
 position=wrap(n)
 if(spinPath)spinPath.setAttribute("d",outline(shapes[position]))
 still.hidden=true
 spin.hidden=false
 spin.style.backgroundPosition=((position%columns)*100/(columns-1))+'% '+(Math.floor(position/columns)*100/7)+'%'
 const hint='360° · '+t('Drag to rotate')
 if($('.count').textContent!==hint)$('.count').textContent=hint
 Array.from(strip.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',startFrames.indexOf(position)===k))
}
photos.style.setProperty('--image','url("'+photoSrc(0)+'")')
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
$('.back').onclick=()=>{pauseSpin();turn(position-frameCount/16)}
$('.next').onclick=()=>{pauseSpin();turn(position+frameCount/16)}
photos.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();pauseSpin();turn(position+(e.key==='ArrowRight'?1:-1))}
}
function mode(k){
 if(k===1&&photoOnly)return
 pauseSpin()
 playback.disabled=k===1&&!paint
 el.classList.toggle('showPhotos',k===0)
 modes.forEach((m,i)=>m.setAttribute('aria-pressed',i===k))
 if(k===1){
  if(!loaded){
   loaded=true
   poster.src=item.preview+'0.webp'
   thumbs.forEach((t,i)=>t.firstElementChild.src=item.preview+i+'.webp')
   loadModel()
  } else draw()
 }
}
modes.forEach((btn,k)=>btn.onclick=()=>mode(k))
turn(0)
mode(0)

function draw(){if(el.classList.contains("showPhotos"))return;if(!paint||pending)return;pending=true;requestAnimationFrame(()=>{pending=false;paint();poster.hidden=true})}
function select(i){pauseSpin();a=angles[i];b=.15;z=1;poster.src=item.preview+i+'.webp';thumbs.forEach((t,k)=>t.setAttribute('aria-pressed',i===k));draw()}
thumbs.forEach((t,i)=>t.onclick=()=>select(i))
function rotate(x,y){a+=x;b-=y;thumbs.forEach(t=>t.setAttribute('aria-pressed',false));draw()}
function zoom(f){z=Math.max(.5,Math.min(3,z*f));draw()}
const [reset,minus,plus]=el.querySelectorAll('.tools button')
reset.onclick=()=>select(0);minus.onclick=()=>zoom(.83);plus.onclick=()=>zoom(1.2)
$('.expand').onclick=function(){const open=stage.classList.toggle('large');this.title=t(open?'Close view':'Expand view');this.setAttribute('aria-label',this.title);this.innerHTML=icon(open?'M5 5l14 14M19 5L5 19':'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))$('.expand').click()})
c.onpointerdown=e=>{pauseSpin();prev=e;c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(prev){rotate((e.clientX-prev.clientX)*.009,(e.clientY-prev.clientY)*.009);prev=e}}
c.onlostpointercapture=()=>prev=null
c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();pauseSpin();rotate(({ArrowLeft:-.2,ArrowRight:.2})[e.key]||0,({ArrowUp:-.2,ArrowDown:.2})[e.key]||0)}}
async function loadModel(){
const parts=bird?1:5
try{
const link=$('a[download]'),caption=$('small')
let done=0
caption.textContent=t('Loading 3D model')+'…'
const chunks=await Promise.all(Array.from({length:parts},async(_,i)=>{
const response=await fetch(bird?'bird.bin.0':'arched.bin.'+i)
if(!response.ok)throw Error('Model unavailable')
const bytes=await response.arrayBuffer()
if(bytes.byteLength!==(bird?2406433:(i===4?370251:3000000)))throw Error('Incomplete file')
caption.textContent=t('Loading 3D model')+' · '+Math.round(++done/parts*100)+'%'
return bytes
}))
const raw=await new Response(new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
if(raw.byteLength!==(bird?4836308:24458580))throw Error('Incomplete model')
const file=new Blob([raw],{type:'model/gltf-binary'})
link.href=URL.createObjectURL(file)
link.removeAttribute('aria-disabled')
caption.textContent='GLB · '+item.size
const data=new Uint8Array(await file.arrayBuffer()),model=unpack(data)
const g=c.getContext('webgl2',{antialias:true})
if(g){
let p=g.createProgram()
function shader(type,src){let s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));g.attachShader(p,s)}
shader(g.VERTEX_SHADER,`#version 300 es
layout(location=0) in vec3 pos;layout(location=1) in vec4 col;out vec3 rgb;
uniform vec4 q;
void main(){vec3 v=pos+vec3(.004,-.001,.005);float a=q.x,b=q.y;
v.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*v.xz;
v.yz=mat2(cos(b),-sin(b),sin(b),cos(b))*v.yz;
gl_Position=vec4(v.xy*q.zw+vec2(0.,0.),-v.z*8.,1.);rgb=col.rgb;}`)
shader(g.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec3 rgb;out vec4 frag;void main(){frag=vec4(pow(rgb,vec3(1./2.2)),1.);}`)
g.linkProgram(p);g.useProgram(p);g.enable(g.DEPTH_TEST)
model.forEach((array,i)=>{const type=i?g.ARRAY_BUFFER:g.ELEMENT_ARRAY_BUFFER;g.bindBuffer(type,g.createBuffer());g.bufferData(type,array,g.STATIC_DRAW);if(i){g.vertexAttribPointer(i-1,i===1?3:4,i===1?g.FLOAT:g.UNSIGNED_BYTE,i===2,0,0);g.enableVertexAttribArray(i-1)}})
const loc=g.getUniformLocation(p,'q')
paint=()=>{const s=18.4*z*Math.min(c.width,c.height);g.viewport(0,0,c.width,c.height);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform4f(loc,a,b,s/c.width,s/c.height);g.drawElements(g.TRIANGLES,model[0].length,g.UNSIGNED_INT,0)}
}else{
const ctx=c.getContext('2d');paint=()=>ctx.putImageData(new ImageData(render(model,c.width,c.height,a,b,z),c.width,c.height),0,0)}
playback.disabled=false
new ResizeObserver(()=>{let r=Math.min(devicePixelRatio,2);c.width=Math.round(c.clientWidth*r);c.height=Math.round(c.clientHeight*r);draw()}).observe(c)
}catch(e){if(!$('aside > a').href){$('aside > a').href=location.href;$('aside > a').removeAttribute('download');$('aside > a').removeAttribute('aria-disabled');$('aside > a').textContent=t('Retry loading model');$('small').textContent=t('Download interrupted')}$('.hint span').textContent=t('Choose a view below');console.error(e)}
}

}
