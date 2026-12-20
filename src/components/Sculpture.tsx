import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Rotate3D } from 'lucide-react'

const tau = 2 * Math.PI
const {sin,cos} = Math
// Trefoil centreline plus a moving normal frame. Project strands into camera space.
function center(u:number) {
  return [(2+cos(3*u))*cos(2*u), (2+cos(3*u))*sin(2*u), 1.35*sin(3*u)]
}
function mesh(rows:number,cols:number){
  const data = new Float32Array(rows*cols*3)
  for(let i=0;i<cols;i++){
    const u=i*tau/cols, [x,y,z]=center(u), [a,b,c]=center(u+.001)
    const dx=a-x,dy=b-y,dz=c-z,r=Math.hypot(dx,dy),l=Math.hypot(r,dz)
    for(let j=0;j<rows;j++){
      const theta=tau*j/rows+u*2, k=(j*cols+i)*3
      const w=.76+.12*cos(3*u)+.055*sin(theta*7+4*u)
      const h=w*cos(theta), v=w*sin(theta)
      data[k]=x-h*dy/r-v*dx*dz/(r*l)
      data[k+1]=y+h*dx/r-v*dy*dz/(r*l)
      data[k+2]=z+v*r/l
    }
  }
  return data
}
export default function Sculpture({dark}:{dark:boolean}){
  const ref=useRef<HTMLCanvasElement>(null)
  const [paused,setPaused]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const angles=useRef([.22,-.31,.32])
  useEffect(()=>{
    const el=ref.current!, ctx=el.getContext('2d')
    if(!ctx)return
    const small=el.clientWidth<480, rows=small?56:84, cols=small?220:330
    const data=mesh(rows,cols)
    let frame=0,last=0,visible=true,drag=false,oldX=0,oldY=0
    const palette=Array.from({length:128},(_,i)=>{
      const a=i/127
      return dark?'hsla('+(251-90*a)+',95%,'+(53+34*a)+'%,'+(.24+.71*a)+')':
        'hsla('+(172+71*a)+',90%,'+(39-14*a)+'%,'+(.22+.73*a)+')'
    })
    function draw(){
      if(!ctx)return
      const w=el.width, h=el.height, [pitch,yaw,roll]=angles.current
      const cp=cos(pitch),sp=sin(pitch),cy=cos(yaw),sy=sin(yaw),cr=cos(roll),sr=sin(roll)
      ctx.clearRect(0,0,w,h)
      ctx.globalCompositeOperation=dark?'lighter':'source-over'
      for(let j=0;j<rows;j++){
        let px=0,py=0
        for(let i=0;i<=cols;i++){
          const k=(j*cols+i%cols)*3, x=data[k],y=data[k+1],z=data[k+2]
          const a=x*cy+z*sy,b=z*cy-x*sy,c=y*cp-b*sp,d=b*cp+y*sp
          const scale=w*.108*12/(12-d)
          const X=w*.50+(a*cr-c*sr)*scale, Y=h*.50-(a*sr+c*cr)*scale
          const depth=Math.min(1,Math.max(0,(d+3.1)/6.2))
          const size=w*(.0007+.00245*depth*depth)*(j%9===0?1.55:1)
          const tint=palette[Math.round(127*Math.max(0,Math.min(1,.48+.27*(X/w-Y/h)+d*.15)))]
          ctx.fillStyle=tint
          ctx.fillRect(X-size/2,Y-size/2,size,size)
          if(i&&j%3===0){
            ctx.strokeStyle=tint;ctx.globalAlpha=.48;ctx.lineWidth=w*.00085
            ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(X,Y);ctx.stroke();ctx.globalAlpha=1
          }
          px=X;py=Y
        }
      }
    }
    function animate(now:number){
      if(now-last>=32){
        if(!drag){angles.current[2]+=Math.min(now-last,55)*.000088;angles.current[1]+=Math.min(now-last,55)*.000032}
        last=now;draw()
      }
      frame=requestAnimationFrame(animate)
    }
    function sync(){
      cancelAnimationFrame(frame)
      if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(animate)
    }
    const resize=new ResizeObserver(()=>{
      const ratio=Math.min(devicePixelRatio,1.75)
      el.width=el.clientWidth*ratio;el.height=el.clientHeight*ratio;draw()
    })
    const view=new IntersectionObserver(([v])=>{visible=v.isIntersecting;sync()})
    resize.observe(el);view.observe(el)
    document.addEventListener('visibilitychange',sync)
    el.onpointerdown=e=>{drag=true;oldX=e.clientX;oldY=e.clientY;el.setPointerCapture(e.pointerId)}
    el.onpointermove=e=>{if(drag){angles.current[1]+=(e.clientX-oldX)*.009;angles.current[0]+=(e.clientY-oldY)*.009;oldX=e.clientX;oldY=e.clientY;draw()}}
    el.onlostpointercapture=()=>{drag=false}
    el.onkeydown=e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();angles.current[e.key==='ArrowUp'||e.key==='ArrowDown'?0:1]+=e.key==='ArrowUp'||e.key==='ArrowLeft'?-.15:.15;draw()}}
    draw();sync()
    return ()=>{resize.disconnect();view.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',sync);el.onpointermove=el.onpointerdown=el.onlostpointercapture=el.onkeydown=null}
  },[dark,paused])
  return <figure className="sculpt"><canvas tabIndex={0} ref={ref} aria-label="3D trefoil. Drag or use arrow keys to rotate."/>
    <figcaption><Rotate3D size={16}/> Drag to rotate <button onClick={()=>setPaused(!paused)} aria-label={paused?'Play animation':'Pause animation'}>{paused?<Play size={13}/>:<Pause size={13}/>}</button></figcaption></figure>
}
