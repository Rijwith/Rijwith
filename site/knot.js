// Project a twisted torus of luminous filaments onto the canvas.
const art=document.querySelector('canvas'),c=art.getContext('2d')
const {sin,cos,PI}=Math,tau=2*PI
const media=matchMedia('(prefers-reduced-motion: reduce)')
const toggle=document.querySelector('#spin')
let paused=media.matches,visible=true,t=.35,yaw=0,drag=null,frame=0,last=0
const stars=Array.from({length:330},(_,i)=>[525+510*sin(i*86.32),475+440*sin(i*i*23.57),.65+1.5*sin(i*23)**2])
function render(){
 c.clearRect(0,0,1050,950)
 c.globalCompositeOperation='lighter'
 c.fillStyle='#adcdff'
 stars.forEach(([x,y,r],i)=>{
  c.globalAlpha=.32+.26*sin(t*2+i)
  c.fillRect(x,y,r,r)
 })
 c.globalAlpha=1
 const g=c.createLinearGradient(130,150,900,790)
 ;['#65fff1','#2194ff','#6350ff','#ea67ff','#ffb2cd'].forEach((v,i)=>g.addColorStop(i/4,v))
 c.strokeStyle=g
 const r=t*.28+yaw,ca=cos(r),sa=sin(r),pitch=.64+.29*sin(t*.62)
 const cp=cos(pitch),sp=sin(pitch)
 const steps=176,ring=[]
 for(let k=0;k<=steps;k++){
  const u=k*tau/steps,phase=3*u+t*.63
  ring.push([cos(u),sin(u),280+48*cos(phase),113*sin(phase),cos(2*u+t*.56),sin(2*u+t*.56)])
 }
 const count=88
 for(let j=0;j<count;j++){
  const v=tau*j/count+t*.23,cv=134*cos(v),sv=48*sin(v)
  c.beginPath()
  for(let k=0;k<=steps;k++){
   const [x,y,rad,z,a,b]=ring[k]
   const radius=rad+cv*a-sv*b,depth=z+cv*b+sv*a
   const X=radius*x,Y=radius*y*cp-depth*sp
   const s=.96+(radius*y*sp+depth*cp)*.00038
   c.lineTo(525+s*(X*ca-Y*sa),475+s*(Y*ca+X*sa))
  }
  c.lineWidth=j%11===0?2.6:1.35
  c.globalAlpha=.19+.46*(.5+.5*cos(v*3+t))
  c.stroke()
 }
 c.globalAlpha=1
}
function tick(now){
 frame=0
 if(paused||!visible||document.hidden)return
 if(now-last>=32){t+=Math.min(55,now-last)/1000;last=now;render()}
 frame=requestAnimationFrame(tick)
}
function sync(){
 document.body.classList.toggle('paused',paused)
 toggle.textContent=paused?'▷　Play':'Ⅱ　Pause'
 toggle.setAttribute('aria-label',paused?'Play motion':'Pause motion')
 if(!frame&&!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick)
}
toggle.onclick=()=>{paused=!paused;sync()}
media.onchange=()=>{paused=media.matches;sync()}
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(art)
art.onpointerdown=e=>{drag=e.clientX;art.setPointerCapture(e.pointerId)}
art.onpointermove=e=>{if(drag!==null){yaw+=(e.clientX-drag)*.012;drag=e.clientX;render()}}
art.onlostpointercapture=()=>drag=null
render();sync()
const tech=document.querySelector('.tech div')
tech.parentElement.append(tech.cloneNode(true))
tech.nextElementSibling.setAttribute('aria-hidden','true')
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('arrived');reveal.unobserve(e.target)}
}),{threshold:.06})
document.querySelectorAll('article,#rinku-chess,.info,#contact,.skill,.step,.heading,.role').forEach(el=>{
 if(!media.matches&&!el.matches('.role'))el.classList.add('enter')
 reveal.observe(el)
})
document.querySelectorAll('article').forEach(card=>{
 card.onpointermove=e=>{
  if(paused||e.pointerType!=='mouse')return
  const rect=card.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top
  card.style.setProperty('--x',x+'px');card.style.setProperty('--y',y+'px')
  card.querySelector('.preview').style.transform='perspective(800px) rotateY('+(x/rect.width-.5)*11+'deg) rotateX('+(y/rect.height-.5)*-7+'deg)'
 }
 card.onpointerleave=()=>card.querySelector('.preview').style.transform=''
})

// Match the timeline to the reader's position, including reverse scrolling.
const journey=document.querySelector('.journey'),steps=[...journey.children]
let queued=false
function scrollState(){
 queued=false
 const bounds=journey.getBoundingClientRect(),cursor=innerHeight*.62
 const clamp=v=>Math.min(1,Math.max(0,v))
 document.documentElement.style.setProperty('--read',clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))
 journey.style.setProperty('--linefill',clamp((cursor-bounds.top)/bounds.height))
 steps.forEach(el=>el.classList.toggle('lit',el.getBoundingClientRect().top<=cursor))
}
function onRead(){if(!queued){queued=true;requestAnimationFrame(scrollState)}}
addEventListener('scroll',onRead,{passive:true})
addEventListener('resize',onRead)
document.fonts.ready.then(onRead)
onRead()
