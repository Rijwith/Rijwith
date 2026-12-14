const projects=[
 ['Stillroom','React · NLP','Explore six emotion scores without sending your text to a server. The classifier achieved 87.55% accuracy on 2,000 held-out examples.','reflection','AI-Powered_Mental_Health_Risk_and_Support-Assistant'],
 ['SU Chatbot','Search · JavaScript','Ask a campus question and trace the answer to its source in a 301-question archive. Try “How do I apply?” to see synonym matching.','college-faq','LLM_assignmnet-1'],
 ['Dispatch','Regression · Python','Compare the same food order across four traffic levels. A 38-feature regression estimates delivery time as you adjust the inputs.','delivery','Food_Delivery_Predictor']
]
for(const [i,[title,tools,desc,slug,repo]] of projects.entries()){
 const live='https://rijwith-'+slug+'.onrender.com'
 document.querySelector('.cards').insertAdjacentHTML('beforeend',`<article><a class="preview" href="${live}" aria-label="Open ${title}"><img src="${i}.jpg" width="1080" height="785" alt="${title} demo"></a><div class="eyebrow">0${i+2}　 /　 ${tools}</div><h3>${title}</h3><p>${desc}</p><div class="links"><a href="${live}">Live demo ↗</a><a href="https://github.com/Rijwith/${repo}">GitHub ↗</a></div></article>`)
}
document.querySelector('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText('rijwith0417@gmail.com');this.textContent='Copied ✓'}
 catch{const r=document.createRange();r.selectNodeContents(document.querySelector('.mail'));getSelection().removeAllRanges();getSelection().addRange(r);this.textContent='Email selected'}
 setTimeout(()=>this.textContent='Copy email',2200)
}

// Keep the screenshot link available while a separate button controls playback.
const demos=['chess','stillroom','campus','dispatch']
let activeDemo
document.querySelectorAll('.gameview,.preview').forEach((link,i)=>{
 const frame=document.createElement('div'),video=document.createElement('video'),button=document.createElement('button')
 frame.className='film'
 link.replaceWith(frame)
 frame.append(link,button)
 link.append(video)
 video.muted=true
 video.playsInline=true
 video.loop=true
 video.preload='none'
 video.src=demos[i]+'.mp4'
 video.setAttribute('aria-hidden','true')
 const name=link.closest('article,#rinku-chess').querySelector('h3').textContent
 let playing=false
 function label(){
  button.textContent=playing?'Ⅱ Pause':'▶ Demo'
  button.setAttribute('aria-label',(playing?'Pause ':'Play ')+name+' demo')
 }
 function stop(){
  if(activeDemo===stop)activeDemo=null
  playing=false
  video.pause()
  if(video.readyState)video.currentTime=0
  frame.classList.remove('watching')
  label()
 }
 function play(){
  if(playing)return
  activeDemo?.()
  activeDemo=stop
  playing=true
  label()
  video.play().catch(()=>{if(playing&&activeDemo===stop)stop()})
 }
 video.onplaying=()=>{if(playing)frame.classList.add('watching')}
 video.onerror=()=>{stop();button.hidden=true}
 frame.onpointerenter=e=>{
  if(e.pointerType==='mouse'&&!document.body.classList.contains('paused')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)play()
 }
 frame.onpointerleave=e=>{if(e.pointerType==='mouse')stop()}
 button.onclick=()=>playing?stop():play()
 frame.onkeydown=e=>{if(e.key==='Escape')stop()}
 new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(frame)
 label()
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)activeDemo?.()})
document.querySelector('#spin').addEventListener('click',()=>activeDemo?.())
