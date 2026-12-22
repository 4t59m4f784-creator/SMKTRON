const image=document.querySelector('figure img'),caption=document.querySelector('figcaption')
const tabs=document.querySelectorAll('nav button')
for(const tab of tabs)tab.onclick=()=>{
  for(const t of tabs)t.setAttribute('aria-pressed',String(t===tab))
  image.src=tab.dataset.screen+'.webp'
  image.alt=caption.textContent=tab.dataset.caption
  image.parentNode.href=image.src
  if(window.showTransport)window.showTransport(tab.dataset.screen==="play")
}
let active=null, sound=null
function stop(){
  if(active)active.setAttribute('aria-pressed','false')
  if(sound){sound.pause();sound.onended=null}
  sound=active=null
  if(window.updateDeck)window.updateDeck()
}
for(const key of document.querySelectorAll('[data-sound]'))key.onclick=async()=>{
  const playing=key===active
  stop()
  if(playing)return
  active=key
  active.setAttribute('aria-pressed','true')
  const current=sound=new Audio('voice-'+key.dataset.sound+'.mp3')
  current.onended=stop
  try{await current.play()}catch(e){
    if(current===sound){stop();document.querySelector('[role=status]').textContent=document.documentElement.lang==='en'?'Playback failed. Please try again.':'Não foi possível tocar. Tente novamente.'}
  }
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()})
window.addEventListener('pagehide',stop)

// A silent replay of the factory Choir + Flute split, sampled at 25 Hz.
// Each row stores both reel indices, VU, transport status and keyboard state.
// The meter curves follow the decoded MP3s using the plugin’s OutputVU filter.
if(window.HTMLDialogElement && HTMLDialogElement.prototype.showModal && window.matchMedia){
const frames=[[0,0,2,1,0],[0,0,10,1,0],[1,1,18,1,0],[1,1,22,1,0],[2,2,23,1,0],[2,2,23,1,0],[3,3,24,1,0],[3,3,24,1,0],[3,3,23,1,0],[4,4,23,1,0],[4,4,25,1,0],[5,5,27,1,0],[5,5,28,1,0],[6,6,27,1,0],[6,6,27,1,0],[7,7,26,1,0],[7,7,27,1,0],[8,8,27,1,0],[8,8,26,1,0],[9,9,25,1,0],[9,9,23,1,0],[10,10,24,1,0],[10,10,25,1,0],[11,11,23,1,1],[11,11,21,1,1],[0,0,19,1,2],[0,0,21,1,2],[1,1,23,1,2],[1,1,24,1,2],[2,2,25,1,2],[2,2,28,1,2],[3,3,27,1,2],[3,3,27,1,2],[3,3,30,1,2],[4,4,32,1,2],[4,4,31,1,2],[5,5,29,1,2],[5,5,28,1,2],[6,6,26,1,2],[6,6,26,1,2],[7,7,28,1,2],[7,7,29,1,2],[8,8,29,1,2],[8,8,28,1,2],[9,9,28,1,2],[9,9,29,1,2],[10,10,28,1,2],[10,10,29,1,2],[11,11,28,1,3],[11,11,21,1,4],[0,0,16,1,5],[0,0,18,1,5],[1,1,22,1,5],[1,1,25,1,5],[2,2,28,1,5],[2,2,29,1,5],[3,3,29,1,5],[3,3,29,1,5],[3,3,29,1,5],[4,4,30,1,5],[4,4,31,1,5],[5,5,30,1,5],[5,5,31,1,5],[6,6,30,1,5],[6,6,30,1,5],[7,7,31,1,5],[7,7,32,1,5],[8,8,31,1,5],[8,8,31,1,5],[9,9,31,1,5],[9,9,31,1,5],[10,10,30,1,5],[10,10,29,1,5],[11,11,30,1,6],[11,11,29,1,6],[0,0,27,1,7],[0,0,25,1,7],[1,1,25,1,7],[1,1,24,1,7],[2,2,26,1,7],[2,2,27,1,7],[3,3,27,1,7],[3,3,26,1,7],[3,3,27,1,7],[4,4,27,1,7],[4,4,27,1,7],[5,5,27,1,7],[5,5,29,1,7],[6,6,29,1,7],[6,6,29,1,7],[7,7,28,1,7],[7,7,29,1,7],[8,8,30,1,7],[8,8,31,1,7],[9,9,30,1,7],[9,9,29,1,7],[10,10,29,1,7],[10,10,28,1,7],[11,11,28,1,8],[11,11,22,1,4],[0,0,15,1,9],[0,0,15,1,9],[1,1,19,1,9],[1,1,23,1,9],[2,2,26,1,9],[2,2,28,1,9],[3,3,28,1,9],[3,3,27,1,9],[3,3,28,1,9],[4,4,29,1,9],[4,4,29,1,9],[5,5,29,1,9],[5,5,29,1,9],[6,6,28,1,9],[6,6,28,1,9],[7,7,27,1,9],[7,7,27,1,9],[8,8,29,1,9],[8,8,29,1,9],[9,9,29,1,9],[9,9,27,1,9],[10,10,25,1,9],[10,10,25,1,9],[11,11,25,1,10],[11,11,24,1,10],[0,0,23,1,11],[0,0,23,1,11],[1,1,22,1,11],[1,1,24,1,11],[2,2,25,1,11],[2,2,26,1,11],[3,3,26,1,11],[3,3,27,1,11],[3,3,28,1,11],[4,4,28,1,11],[4,4,28,1,11],[5,5,27,1,11],[5,5,28,1,11],[6,6,28,1,11],[6,6,29,1,11],[7,7,29,1,11],[7,7,29,1,11],[8,8,30,1,11],[8,8,30,1,11],[9,9,26,1,11],[9,9,26,1,11],[10,10,26,1,11],[10,10,26,1,11],[11,11,25,1,12],[11,11,20,1,13],[0,0,15,1,0],[0,0,17,1,0],[1,1,21,1,0],[1,1,24,1,0],[2,2,24,1,0],[2,2,24,1,0],[3,3,24,1,0],[3,3,24,1,0],[3,3,23,1,0],[4,4,23,1,0],[4,4,24,1,0],[5,5,27,1,0],[5,5,28,1,0],[6,6,27,1,0],[6,6,27,1,0],[7,7,26,1,0],[7,7,27,1,0],[8,8,27,1,0],[8,8,26,1,0],[9,9,25,1,0],[9,9,23,1,0],[10,10,24,1,0],[10,10,25,1,0],[11,11,23,1,1],[11,11,21,1,1],[0,0,18,1,14],[0,0,19,1,14],[1,1,20,1,14],[1,1,21,1,14],[2,2,22,1,14],[2,2,25,1,14],[3,3,26,1,14],[3,3,27,1,14],[3,3,29,1,14],[4,4,29,1,14],[4,4,29,1,14],[5,5,29,1,14],[5,5,29,1,14],[6,6,27,1,14],[6,6,26,1,14],[7,7,27,1,14],[7,7,28,1,14],[8,8,27,1,14],[8,8,27,1,14],[9,9,28,1,14],[9,9,29,1,14],[10,10,28,1,14],[10,10,28,1,14],[11,11,28,1,15],[11,11,21,1,16],[0,11,13,1,16],[0,10,7,3,16],[11,9,4,3,16],[9,8,2,3,16],[8,8,1,3,16],[7,8,0,3,16],[6,8,0,3,16],[5,8,0,3,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16],[4,8,0,0,16]]
const meters=[[1,4,7,10,12,14,15,15,15,16,16,14,11,9,10,11,13,13,13,13,14,15,14,11,11,12,12,12,11,11,12,12,12,12,12,11,12,13,14,15,16,16,16,17,17,16,12,12,12,13,14,15,16,16,16,17,18,17,12,10,10,11,12,13,13,13,14,15,15,13,14,18,21,23,25,26,27,27,27,28,28,28,29,29,28,28,29,29,28,28,28,27,27,27,27,28,28,21,12,7,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,3,6,7,8,10,10,11,11,11,11,9,7,7,8,8,9,9,8,9,10,11,12,10,10,11,12,13,14,13,13,13,13,13,12,9,8,8,10,12,12,12,13,14,13,13,10,9,8,8,10,12,13,13,13,14,15,13,9,8,8,8,8,9,9,8,9,10,12,11,12,15,20,22,25,25,25,24,25,25,24,24,23,23,25,25,26,29,30,28,28,31,33,32,29,28,27,19,11,6,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,4,6,7,8,8,9,10,11,11,11,10,8,8,9,9,10,11,12,12,13,14,14,12,12,12,11,10,10,9,11,12,13,13,12,10,9,9,9,9,9,9,10,10,10,10,8,7,8,8,9,9,9,9,10,10,10,9,7,7,8,9,10,11,12,12,13,13,14,13,14,18,20,21,21,20,20,21,22,22,22,23,24,25,25,25,25,26,26,26,25,26,27,27,27,28,28,21,12,7,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,2,4,6,7,8,8,9,11,10,9,9,7,8,9,9,8,8,9,8,8,9,11,9,9,9,9,9,9,10,10,11,11,12,12,8,7,6,6,7,7,8,8,9,10,10,8,6,5,5,6,6,7,7,8,8,10,10,8,7,8,9,8,8,9,9,8,8,10,10,12,15,18,18,18,19,21,22,23,23,23,26,28,27,27,26,26,27,27,27,28,27,27,28,27,26,25,18,11,6,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,4,8,12,14,15,16,15,14,15,16,13,9,8,9,11,13,14,14,14,15,16,16,12,14,17,19,19,18,17,18,17,16,16,15,14,14,14,16,17,18,18,18,19,20,18,14,11,11,13,17,20,21,20,20,20,21,20,14,10,10,10,12,14,14,14,14,15,16,14,16,21,27,30,31,32,32,31,31,32,31,31,32,32,31,30,31,32,31,29,29,30,30,29,28,29,29,21,13,7,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,4,7,8,9,10,10,12,12,12,11,9,7,6,7,7,8,9,9,9,9,10,11,9,9,10,11,13,13,13,13,13,13,13,12,8,8,9,9,9,10,9,10,12,13,13,11,10,10,11,11,11,11,11,12,13,13,12,9,7,7,8,8,9,9,8,9,10,11,11,12,15,19,21,24,25,25,25,26,26,25,25,24,24,24,25,26,26,27,26,26,28,29,29,28,27,26,19,11,6,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,5,8,10,10,11,12,12,12,13,14,12,9,8,9,9,10,11,11,11,12,13,13,10,10,10,9,8,8,7,8,9,10,10,9,8,7,7,7,7,8,9,9,9,9,9,7,7,7,7,7,8,8,8,9,9,9,9,7,7,7,8,9,10,11,11,12,12,13,12,14,18,20,21,20,20,20,21,21,22,22,22,23,24,25,25,26,27,26,25,24,25,26,27,27,27,26,18,11,6,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,3,5,6,7,8,8,8,9,9,9,8,7,6,6,6,7,8,8,8,9,10,10,8,8,8,8,8,8,9,9,10,10,11,11,9,8,8,8,9,9,9,9,10,10,11,9,9,8,9,10,11,11,12,12,12,12,12,9,7,6,6,7,8,8,8,9,10,10,9,10,13,15,17,17,18,19,19,19,19,21,22,22,22,23,24,24,24,25,26,26,26,26,26,27,27,26,19,11,6,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,6,10,12,13,14,15,15,15,15,15,13,12,13,13,14,14,14,14,14,14,14,14,11,11,12,13,14,14,15,15,15,15,15,13,12,12,12,13,13,14,15,15,15,15,16,13,12,11,12,12,12,12,13,13,13,13,13,10,11,12,13,14,14,14,14,14,14,14,13,15,19,20,23,26,28,29,29,27,26,27,28,30,32,31,31,31,31,31,30,27,27,29,32,31,31,31,23,13,7,4,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,5,7,9,11,11,12,12,13,14,14,12,10,11,13,14,15,15,15,14,14,13,13,10,10,12,13,13,13,13,13,13,13,14,12,9,9,9,10,11,13,14,15,15,15,15,12,12,13,15,16,15,15,14,14,13,13,13,9,10,12,14,14,15,15,14,14,13,13,12,14,18,21,23,25,26,27,28,29,29,29,29,29,29,29,29,29,28,27,26,26,26,26,27,27,27,27,20,12,6,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,5,8,9,11,13,13,13,13,14,14,12,11,11,11,12,14,14,15,15,15,14,14,11,10,11,12,12,12,12,12,11,12,12,11,9,9,10,11,12,13,13,13,14,14,14,11,9,9,10,11,11,11,12,12,12,12,12,9,10,11,11,13,14,14,15,15,15,14,12,14,17,20,22,24,25,24,24,25,26,25,26,27,27,26,26,27,28,27,27,27,27,27,26,27,28,28,20,12,6,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,3,6,9,11,11,10,9,9,10,11,10,7,5,6,6,7,8,8,9,11,12,11,8,6,6,7,8,9,10,11,11,12,12,11,8,7,8,9,9,10,11,12,13,12,13,10,7,7,8,9,10,11,11,12,13,14,14,10,7,6,6,7,8,8,8,10,11,12,10,10,14,17,19,20,20,21,22,23,23,24,26,26,26,25,25,24,25,26,27,26,26,26,26,25,25,24,18,11,6,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,3,7,9,11,11,10,10,10,10,11,10,7,6,6,6,7,8,8,9,11,12,12,8,6,6,7,8,9,10,11,11,12,12,11,8,7,8,9,9,10,11,12,13,12,13,10,7,7,8,9,10,11,11,12,13,14,14,10,7,6,7,7,8,8,9,10,12,12,10,10,14,17,19,20,21,22,22,23,23,24,26,26,26,25,25,25,26,26,27,26,26,26,26,25,25,25,18,11,6,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[3,12,20,20,17,16,19,24,28,28,23,17,15,17,21,25,28,27,23,20,20,22,24,21,22,26,31,30,26,21,20,22,25,27,24,18,17,20,24,27,24,22,22,20,20,21,18,17,20,25,28,27,21,15,14,17,22,24,20,19,21,24,27,28,24,21,20,21,24,23,26,33,39,40,40,39,39,40,40,40,40,37,34,35,36,38,37,35,31,29,31,32,33,32,29,25,23,17,10,5,3,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
const en=document.documentElement.lang==='en'
const lang=(pt,eng)=>en?eng:pt
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches, position=0, last=performance.now(), timer, ready=false
const sheet=new Image(), screens=[], bars=[]
const dialog=document.createElement('dialog')
dialog.setAttribute('aria-label','SMKTRON · PLAY')
dialog.innerHTML='<button class="dismiss">'+lang('Fechar','Close')+' ×</button><div class="live"><img src="play.webp" alt="SMKTRON · Choir + Flute" width="1280" height="628"></div>'
document.body.append(dialog)
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function expand(e){
 if(e.currentTarget.href!==new URL('play.webp',document.baseURI).href)return
 e.preventDefault()
 dialog.showModal()
 tick()
}
document.querySelector('.hero .legend a').onclick=expand
for(const box of document.querySelectorAll('.live')){
 const canvas=document.createElement('canvas')
 canvas.width=1280;canvas.height=628
 canvas.setAttribute('aria-hidden','true')
 box.append(canvas)
 screens.push(canvas)
 if(box.matches('a'))box.onclick=expand
 const bar=document.createElement('div')
 bar.className='transport'
 bar.innerHTML='<button type="button"></button><button type="button"></button>'
 const [listen,motion]=bar.children
 listen.onclick=async()=>{
  const wasPlaying=sound && !active
  stop()
  if(wasPlaying)return
  if(!reduce.matches)paused=false
  const clip=sound=new Audio('split.mp3')
  clip.onended=stop
  update()
  try{await clip.play()}catch{
   if(clip===sound){
    stop()
    listen.textContent=lang('Tentar novamente','Try again')
   }
  }
 }
 motion.onclick=()=>{
  paused=!paused
  if(paused && sound && !active)stop()
  update()
 }
 bars.push(bar)
 if(box.closest('dialog'))box.after(bar)
 else if(box.closest('figure'))caption.after(bar)
 else box.nextElementSibling.after(bar)
}
function update(){
 for(const bar of bars){
  const [listen,motion]=bar.children
  listen.textContent=sound&&!active?lang('■ Parar áudio','■ Stop audio'):lang('▶ Ouvir Choir + Flute','▶ Hear Choir + Flute')
  motion.textContent=paused?lang('Animar fitas','Animate reels'):lang('Pausar animação','Pause animation')
 }
 last=performance.now()
 tick()
}
window.updateDeck=update
window.showTransport=play=>{
 screens[1].hidden=bars[1].hidden=!play
 tick()
}
function paint(c,[a,b,v,t,k]){
 const g=c.getContext('2d')
 const patch=(x,y,w,h,X,Y)=>g.drawImage(sheet,x,y,w,h,X,Y,w,h)
 patch(a%4*200,Math.floor(a/4)*200,200,200,365,98)
 patch(b%4*200,600+Math.floor(b/4)*200,200,200,715,98)
 patch(810+114*(v%4),60*Math.floor(v/4),111,57,584,152)
 patch(810,700+26*t,94,24,282,277)
 patch(0,1200+80*k,1280,76,0,324)
}
const visible=new Set(screens)
function tick(){
 clearTimeout(timer)
 const now=performance.now()
 if(!ready||document.hidden||!visible.size){last=now;return}
 if(!paused){
  if(sound)position=sound.currentTime*25
  else position=(position+Math.min(160,now-last)/40)%frames.length
 }
 last=now
 const row=frames[Math.floor(position)%frames.length].slice()
 if(active && sound && !paused)row[2]=meters[active.dataset.sound][Math.floor(position)]||0
 for(const c of visible)if(!c.hidden)paint(c,row)
 if(!paused)timer=setTimeout(tick,40)
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)e.isIntersecting?visible.add(e.target):visible.delete(e.target)
  tick()
 })
 screens.forEach(c=>observer.observe(c))
}
document.addEventListener('visibilitychange',tick)
reduce.addEventListener?.('change',()=>{paused=reduce.matches;update()})
sheet.onload=()=>{ready=true;tick()}
sheet.onerror=()=>{for(const bar of bars)bar.remove()}
sheet.src='transport.webp'
update()
}
