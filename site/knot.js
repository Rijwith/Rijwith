const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const {sin,cos,PI,hypot}=Math
const unit=a=>a.map(x=>x/hypot(...a))
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a]
const rows=174,cols=32
function point(i,j){
 const t=i*2*PI/rows,u=j*2*PI/cols
 const c=[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]
 const d=unit([cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),-3*cos(3*t)])
 const a=unit(cross(d,[0,0,1])),b=cross(d,a)
 const n=a.map((v,k)=>v*cos(u)+b[k]*sin(u))
 return [c.map((v,k)=>v+.8*n[k]),n]
}
const mesh=Array.from({length:rows},(_,i)=>Array.from({length:cols},(_,j)=>point(i,j)))
let angle=.29
function draw(){
 const rotate=([x,y,z])=>{
 const a=x*cos(angle)-z*sin(angle),b=z*cos(angle)+x*sin(angle)
 return [a*.92+y*.39,y*.92-a*.39,b]
 }
 const m=mesh.map(row=>row.map(([v,n])=>[...rotate(v),...rotate(n)]))
 const quads=[]
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
 const a=m[i],b=m[(i+1)%rows],k=(j+1)%cols
 const q=[a[j],b[j],b[k],a[k]]
 if(q.some(p=>p[5]>-.12))quads.push(q)
 }
 quads.sort((a,b)=>a[0][2]+a[2][2]-b[0][2]-b[2][2])
 const all=m.flat(),xs=all.map(p=>p[0]),ys=all.map(p=>p[1])
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y
 const s=Math.min(992/w,888/h)
 ctx.clearRect(0,0,1050,950)
 for(const q of quads){
 const [,,z,nx,ny,nz]=q[0],light=Math.max(0,-.32*nx-.78*ny+.53*nz)
 const l=29+light*32+z*3
 ctx.beginPath()
 for(const p of q)ctx.lineTo(525+s*(p[0]-x-w/2),475+s*(p[1]-y-h/2))
 ctx.closePath();ctx.fillStyle='hsl(229 96% '+l+'%)';ctx.fill()
 ctx.strokeStyle='hsl(229 100% '+(l+19)+'%)';ctx.lineWidth=1.55;ctx.stroke()
 }
}
draw()
let start
canvas.onpointerdown=e=>{start=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(start!=null){angle+=(e.clientX-start)*.01;start=e.clientX;draw()}}
canvas.onlostpointercapture=()=>start=null
document.querySelector('#spin').onclick=()=>{angle+=.75;draw()}
