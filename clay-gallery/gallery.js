const arched=new URLSearchParams(location.search).get('pose')!=='curled'
const gallery=[{title:'Curly Tail',prefix:'curly-',photos:['three-quarter view','close-up from above','front view','side view','rear view','tail detail'],age:7,place:'Bukowińska, Warsaw',date:'26 December 2026',model:'Curly-Tail.glb',preview:'view',size:'26.1 MB'}]
if(arched)Object.assign(gallery[0],{model:'Curly-Tail-Arched.glb',preview:'pose',size:'24.5 MB',prefix:'arch-',photos:['three-quarter view','front view','left side','rear view','right side','side of the face']})
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const button=(name,d,cls='')=>'<button class="'+cls+'" title="'+name+'" aria-label="'+name+'">'+icon(d)+'</button>'
gallery[0].spin=arched?'third':'high'
gallery.push({title:'Red Bird',spin:'bird',prefix:'bird-',photos:['three-quarter view','front view','left side','rear view','right side','face detail'],age:7,place:'Bukowińska, Warsaw',date:'26 December 2026',model:'Red-Bird.glb',preview:'rb',size:'4.8 MB'})
for(const item of gallery)mount(item)
function mount(item){
const bird=item.spin==='bird'
const spinName=item.spin==='third'?'arch':item.spin
const columns=12, frameCount=columns*8
const photoSrc=i=>item.prefix+i+'.webp?v=2'
const angles=bird?[-2.3,-1.42,-.13,1.73]:arched?[-.04,-1.05,-2.71,2.1]:[-.16,-1.34,-2.94,1.79]

const el=document.createElement('article')
el.id=bird?'red-bird':'curly-tail';el.className='showPhotos '+item.spin;el.innerHTML=`<section><div class="modes" role="group" aria-label="Gallery mode">
<button aria-pressed="false">${icon('M3 4H21V20H3ZM3 17l6-6 4 4 3-3 5 5M16 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0')}Photos</button>
<button aria-pressed="true">${icon('M12 2 3 7v10l9 5 9-5V7L12 2M3 7l9 5 9-5M12 12v10')}3D model</button></div>
<div class="stage"><div class="photos" tabindex="0" role="region" aria-label="Original photos">
<div class="spin" role="img" aria-label="Drag to turn ${item.title}"></div><img hidden class="still" draggable="false" alt="">
${button('Previous photo','M15 5l-7 7 7 7','back')}
${button('Next photo','M9 5l7 7-7 7','next')}
<span class="count" aria-live="polite"></span></div>
<img class="poster" alt="${item.title}"><canvas tabindex="0" aria-label="Rotate ${item.title} by dragging or using arrow keys"></canvas>
${button('Expand view','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5','expand')}
<span class="hint">${icon('M4 9C-4 18 28 18 20 9M6 6Q12 4 18 6M9 12l4 4-4 4')}<span>Drag to rotate</span></span>
<div class="tools">${button('Reset view','M4 5v6h6M4 11a8 8 0 1 1 2 7')+button('Zoom out','M5 12h14')+button('Zoom in','M5 12h14M12 5v14')}</div></div>
<div class="views">${['Three-quarter','Front','Side','Back'].map((name,i)=>`<button aria-label="${name} view" aria-pressed="${i===0}"><img alt=""></button>`).join('')}</div><div class="views film"></div></section>
<aside><span class="tag">Plasticine</span><h2>${item.title}<svg class="line" viewBox="0 0 260 19" preserveAspectRatio="none"><path d="M4 13Q106 -2 256 9M41 15Q129 6 223 13"/></svg></h2>
<nav class="poses" aria-label="Tail pose"><a href="?pose=arched" aria-current="${arched?'page':'false'}">Arched tail</a><a href="?pose=curled" aria-current="${arched?'false':'page'}">Curled tail</a></nav><dl><div><dt>${icon('M4 6h16v15H4zM8 3v5m8-5v5M4 11h16')}Recorded</dt><dd>${item.date}</dd></div>
<div><dt>${icon('M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}Place</dt><dd>${item.place}</dd></div>
<div><dt>${icon('M4 21V11h16v10M2 21h20M4 15q2 3 4 0 2 3 4 0 2 3 4 0 2 3 4 0M12 11V7m0-3v-2')}Alice’s age</dt><dd>${item.age} years old</dd></div></dl>
<a download="${item.model}" aria-disabled="true">${icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5')}Download 3D model</a><small>GLB · ${item.size}</small></aside>`
if(bird)el.querySelector('.poses').remove();el.classList.toggle('arched',bird||arched)
document.querySelector('main').append(el)
const $=s=>el.querySelector(s),c=$('canvas'),stage=$('.stage'),poster=$('.poster'),thumbs=[...el.querySelectorAll('.views button')]
let a=angles[0],b=arched?.15:.18,z=1,prev,pending=false,paint
const photos=$('.photos'),still=$('.still'),strip=$('.film'),modes=[...el.querySelectorAll('.modes button')]

item.photos.forEach((description,i)=>{
 const btn=document.createElement('button')
 btn.setAttribute('aria-label','View photo '+(i+1)+', '+description)
 btn.innerHTML='<img alt="" src="'+photoSrc(i)+'">'
 btn.onclick=()=>showPhoto(i)
 strip.append(btn)
})
function showPhoto(i){
 const photoIndex=i;position=startFrames[i];spin.hidden=true;still.hidden=false
 const src=photoSrc(photoIndex)
 still.src=src
 still.alt=item.title+', '+item.photos[photoIndex]
 photos.style.setProperty('--image','url("'+src+'")')
 $('.count').textContent=(photoIndex+1)+' / '+item.photos.length
 Array.from(strip.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',k===photoIndex))
}
let position=0,drag=null,loaded=false
const startFrames=bird?[0,11,84,61,32,21]:arched?[0,84,12,33,56,73]:[0,92,79,49,39,21]
const wrap=n=>(Math.round(n)%frameCount+frameCount)%frameCount
const spin=$('.spin')
spin.style.backgroundSize=columns*100+'% 800%'
spin.style.backgroundImage='url('+spinName+'-hq.webp'+(item.spin==='high'?'?v=2':'')+')'
function turn(n){
 position=wrap(n)
 still.hidden=true
 spin.hidden=false
 spin.style.backgroundPosition=((position%columns)*100/(columns-1))+'% '+(Math.floor(position/columns)*100/7)+'%'
 $('.count').textContent='360° · Drag to rotate'
 Array.from(strip.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',startFrames.indexOf(position)===k))
}
photos.style.setProperty('--image','url("'+photoSrc(0)+'")')
photos.onpointerdown=e=>{
 if(e.target.closest('button')||e.button!==0)return
 drag={x:e.clientX,idx:position,id:e.pointerId}
 photos.setPointerCapture(e.pointerId)
}
photos.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const d=Math.round((e.clientX-drag.x)*frameCount/Math.max(300,photos.clientWidth*.85))
 if(wrap(d+drag.idx)!==position)turn(d+drag.idx)
}
photos.onlostpointercapture=()=>drag=null
$('.back').onclick=()=>turn(position-frameCount/16)
$('.next').onclick=()=>turn(position+frameCount/16)
photos.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();turn(position+(e.key==='ArrowRight'?1:-1))}
}
function mode(k){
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
function select(i){a=angles[i];b=arched?.15:.18;z=1;poster.src=item.preview+i+'.webp';thumbs.forEach((t,k)=>t.setAttribute('aria-pressed',i===k));draw()}
thumbs.forEach((t,i)=>t.onclick=()=>select(i))
function rotate(x,y){a+=x;b-=y;thumbs.forEach(t=>t.setAttribute('aria-pressed',false));draw()}
function zoom(f){z=Math.max(.5,Math.min(3,z*f));draw()}
const [reset,minus,plus]=el.querySelectorAll('.tools button')
reset.onclick=()=>select(0);minus.onclick=()=>zoom(.83);plus.onclick=()=>zoom(1.2)
$('.expand').onclick=function(){const open=stage.classList.toggle('large');this.title=open?'Close view':'Expand view';this.setAttribute('aria-label',this.title);this.innerHTML=icon(open?'M5 5l14 14M19 5L5 19':'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))$('.expand').click()})
c.onpointerdown=e=>{prev=e;c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(prev){rotate((e.clientX-prev.clientX)*.009,(e.clientY-prev.clientY)*.009);prev=e}}
c.onlostpointercapture=()=>prev=null
c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();rotate(({ArrowLeft:-.2,ArrowRight:.2})[e.key]||0,({ArrowUp:-.2,ArrowDown:.2})[e.key]||0)}}
async function loadModel(){
const parts=bird?1:arched?5:9
try{
const link=$('a[download]'),caption=$('small')
let done=0
caption.textContent='Loading 3D model…'
const chunks=await Promise.all(Array.from({length:parts},async(_,i)=>{
const response=await fetch(bird?'bird.bin.0':arched?'arched.bin.'+i:item.model+'.part'+i)
if(!response.ok)throw Error('Model unavailable')
const bytes=await response.arrayBuffer()
if(bytes.byteLength!==(bird?2406433:arched?(i===4?370251:3000000):(i===8?2097596:3000000)))throw Error('Incomplete file')
caption.textContent='Loading 3D model · '+Math.round(++done/parts*100)+'%'
return bytes
}))
const raw=(bird||arched)?await new Response(new Blob(chunks).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():null
if(raw&&raw.byteLength!==(bird?4836308:24458580))throw Error('Incomplete model')
const file=new Blob(raw?[raw]:chunks,{type:'model/gltf-binary'})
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
new ResizeObserver(()=>{let r=Math.min(devicePixelRatio,2);c.width=Math.round(c.clientWidth*r);c.height=Math.round(c.clientHeight*r);draw()}).observe(c)
}catch(e){if(!$('aside > a').href){$('aside > a').href=location.href;$('aside > a').removeAttribute('download');$('aside > a').removeAttribute('aria-disabled');$('aside > a').textContent='Retry loading model';$('small').textContent='Download interrupted'}$('.hint span').textContent='Choose a view below';console.error(e)}
}

}
