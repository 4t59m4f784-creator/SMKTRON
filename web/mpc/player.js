const image=document.querySelector('figure img'),caption=document.querySelector('figcaption')
const tabs=document.querySelectorAll('nav button')
for(const tab of tabs)tab.onclick=()=>{
  for(const t of tabs)t.setAttribute('aria-pressed',String(t===tab))
  image.src=tab.dataset.screen+'.webp'
  image.alt=caption.textContent=tab.dataset.caption
  image.parentNode.href=image.src
}
let active=null, sound=null
function stop(){
  if(active)active.setAttribute('aria-pressed','false')
  if(sound){sound.pause();sound.onended=null}
  sound=active=null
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
