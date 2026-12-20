import { useEffect, useRef } from 'react'

const {sin,cos}=Math
const list=(n:number)=>Array.from({length:n},(_,i)=>i)
const round=(x:number)=>Math.round(x*10)/10

// Advance each short length along the tangent so the cloth cannot stretch as a gust travels.
function ribbon(time:number, lower:boolean){
  let x=lower?1152:1159,y=lower?480:466
  const points=[]
  for(let i=0;i<=48;i++){
    const u=i/48,phase=u*7-time*3.3+(lower?1.7:0)
    const tilt=(lower?.28:-.10)+.25*cos(u*4)+(.14+.49*u)*sin(phase)+.12*sin(u*11-time*4.1)
    const width=(lower?17:22)*(1+.24*sin(phase+.9))*(.65+u*.47)
    points.push({x,y,tilt,width})
    x+=cos(tilt)*(lower?6.6:7.8)
    y+=sin(tilt)*(lower?6.6:7.8)
  }
  function edge(amount:number){
    return points.map(({x,y,tilt,width},i)=>{
      const d=width*(amount+.12*sin(i*.27-time*3+amount))
      return round(x-d*sin(tilt))+','+round(y+d*cos(tilt))
    })
  }
  const band=(a:number,b:number)=>'M'+edge(a).join(' ')+' '+edge(b).reverse().join(' ')+'Z'
  const end=points[48]
  const fringe=list(9).map(i=>{
    const a=(i-4)/4,off=a*end.width,dx=cos(end.tilt),dy=sin(end.tilt)
    return 'M'+round(end.x-dy*off-2)+' '+round(end.y+dx*off)+'q9 '+round(dy*10+sin(i+time*5)*3)+' '+(12+i%4*2)+' '+round(dy*16+sin(i+time*4)*6)
  }).join('')
  return [band(-1,1),band(-.95,-.66),band(.2,.92),band(-.22,-.12),fringe]
}

function wind(t:number,paths:SVGPathElement[]){
  const gust=sin(t*2.4)+.35*sin(t*5.2)
  const d=[...ribbon(t,true),...ribbon(t,false)]
  // Tapered locks pivot from fixed roots, with a delayed motion at the tips.
  for(const [i,[x,y,dx,dy]] of locks.entries()){
    const tip=round(dx*.89+gust*4+3*sin(t*3.1+i)),lift=round(dy*.8+gust*3+sin(t*3+i)*4)
    const bend=8+cos(i*7+t*2)*4
    const cx=tip*.52,cy=lift*.48-bend
    d.push(`M${x} ${y} c${cx} ${cy-4} ${tip*.82} ${lift+5} ${tip} ${lift} C${x+tip*.82} ${y+lift+7} ${x+cx} ${y+cy+1.8} ${x} ${y+7}Z`)
  }
  const wag=sin(t*1.65)+.22*cos(t*3.3)
  const tail=`M820 798 C778 824 773 792 742 ${795+wag*10} S${699+wag*6} ${831+wag*24} ${675+wag*15} ${798+wag*37}`
  d.push(tail,tail,tail)
  d.forEach((s,i)=>paths[i].setAttribute('d',s))
}
const locks=[[1068,340,-43,-21],[1090,335,-29,-26],[1103,337,24,-29],[1111,340,48,-15],[1125,348,48,2],[1131,366,38,7],[1129,374,36,16],[1130,390,23,11],[1049,348,-34,-8],[1040,360,-28,8]]

function Rooftop(){
  return <g>
    {[true,false].map(lower=><g key={String(lower)} strokeLinejoin="round">
      <path stroke="#420d32" strokeWidth="2" fill={lower?'#97183f':'#d82b56'}/>
      <path fill={lower?'#db3252':'#ff7774'}/>
      <path fill={lower?'#590f32':'#94103c'}/>
      <path fill="#5e102e" opacity=".55"/>
      <path fill="none" stroke="#b51e49" strokeWidth="3"/>
    </g>)}
    {locks.map(([x])=><path key={x} fill="#181324" stroke="#763531" strokeWidth=".72"/>)}
    <g fill="none" strokeLinecap="round">
      <path stroke="#120e23" strokeWidth="20"/>
      <path stroke="#252038" strokeWidth="12"/>
      <path stroke="#f98864" strokeWidth="2" transform="translate(-1 -8)" opacity=".62"/>
    </g>
  </g>
}

function Railway(){
  return <>
    <defs>
      <linearGradient id="carriage" x2="0" y2="1"><stop stopColor="#ff8a68"/><stop offset=".1" stopColor="#a61e34"/><stop offset=".56" stopColor="#c52f34"/><stop offset=".62" stopColor="#881729"/><stop offset="1" stopColor="#43152a"/></linearGradient>
      <linearGradient id="coachLight" x2="0" y2="1"><stop stopColor="#fff6b7"/><stop offset=".25" stopColor="#ffb247"/><stop offset="1" stopColor="#b53620"/></linearGradient>
      <radialGradient id="beam"><stop stopColor="#fffbd1"/><stop offset=".2" stopColor="#ffbe67" stopOpacity=".75"/><stop offset="1" stopColor="#ff9d36" stopOpacity="0"/></radialGradient>
      <g id="coach">
        <path d="M-2 -34H337V-13H-2Z" fill="#161127"/>
        {[37,67,263,292].map(x=><circle key={x} cx={x} cy="-15" r="14" fill="#100f20" stroke="#44304a" strokeWidth="3"/>)}
        <rect x="5" y="-132" width="322" height="114" rx="10" fill="url(#carriage)" stroke="#37132b" strokeWidth="3"/>
        <path d="M4 -125Q5 -145 29 -145H305Q323 -144 328 -125Z" fill="#282138" stroke="#b47476" strokeWidth="2"/>
        {[52,183].map(x=><rect key={x} x={x} y="-152" width="83" height="9" rx="3" fill="#30263a" stroke="#775069"/>)}
        <path d="M6 -63H326" stroke="#ffbd72" strokeWidth="5"/>
        {list(10).map(i=><g key={i} transform={'translate('+(18+i*30)+' 0)'}>
          {(i===1||i===8)&&<rect x="-2" y="-120" width="29" height="99" fill="#952538" stroke="#40152a" strokeWidth="2"/>}
          <rect y="-111" width="24" height="41" rx="3" fill="url(#coachLight)" stroke="#50152b" strokeWidth="3"/>
          <path d="M1 -101H23M15 -99V-72" stroke="#71312c" strokeWidth="1.7"/>
          {i%3!==1&&<path d="M2 -72V-79Q8 -86 13 -79L15 -72" fill="#541b2b"/>}
        </g>)}
        <path d="M13 -39H318M20 -29H311" stroke="#d75249" opacity=".48"/>
      </g>
      {/* Keep the platform, foreground cat and signal in front of passing cars. */}
      <clipPath id="rail-view"><path clipRule="evenodd" d="M0 430H1774V853L1527 839V697H1536V644L1505 625 1478 639V827L704 780 705 755 695 762 689 762 681 755 680 775 385 753 388 731 138 722 0 714Z"/></clipPath>
    </defs>
    <g clipPath="url(#rail-view)">
      <g data-train="">
        <use href="#coach" x="54"/>
        <use href="#coach" x="386"/>
        <path d="M-2 -15V-107Q1 -136 23 -136H63V-18Z" fill="url(#carriage)" stroke="#46112b" strokeWidth="4"/>
        <path d="M2 -111H57V-70H1Z" fill="#2d2437" stroke="#ffaf62" strokeWidth="3"/>
        <path d="M30 -110V-71M0 -60H60" stroke="#ffd192" strokeWidth="4"/>
        <path d="M-2 -10H66" stroke="#19142a" strokeWidth="13"/>
        <ellipse cx="-55" cy="-39" rx="112" ry="30" fill="url(#beam)" opacity=".55"/>
        {[8,52].map(x=><g key={x}><circle cx={x} cy="-48" r="26" fill="url(#beam)"/><circle cx={x} cy="-48" r="5" fill="#fff8b2"/></g>)}
        <circle cx="30" cy="-124" r="38" fill="url(#beam)"/><circle cx="30" cy="-124" r="6" fill="#fffcdc"/>
      </g>
    </g>
  </>
}
function route(time:number){
  // Approach, brake, wait at platform, then accelerate and leave the frame.
  const t=(time+5.8)%20
  const x=t<9?372+1590*(1-t/9)**1.6:t<12?372:372-1550*((t-12)/8)**1.5
  return 'translate('+round(x)+' '+round(728+x*.067)+') skewY(3.83) scale('+(1.1-x*.00016).toFixed(4)+')'
}

export function Wind({station,still}:{station:boolean;still:boolean}){
  const ref=useRef<SVGSVGElement>(null)
  const elapsed=useRef(0)
  useEffect(()=>{
    const el=ref.current!
    const paths=Array.from(el.querySelectorAll('path'))
    const train=el.querySelector('[data-train]')
    let frame=0,visible=false,last=0
    function draw(){
      if(train)train.setAttribute('transform',route(elapsed.current))
      else wind(elapsed.current,paths)
    }
    function tick(now:number){
      if(now-last>=32){
        if(last)elapsed.current+=Math.min(now-last,80)/1000
        last=now;draw()
      }
      frame=requestAnimationFrame(tick)
    }
    function sync(){
      cancelAnimationFrame(frame);last=0
      if(visible&&!still&&!document.hidden)frame=requestAnimationFrame(tick)
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    observer.observe(el)
    document.addEventListener('visibilitychange',sync)
    draw()
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',sync)}
  },[station,still])
  return <svg ref={ref} aria-hidden="true" viewBox={station?'0 0 1774 887':'0 0 1536 1024'}>
    {station?<Railway/>:<Rooftop/>}
  </svg>
}
