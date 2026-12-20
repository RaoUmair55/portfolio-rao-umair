import {useEffect,useRef} from 'react'
import './blade.css'

// Coordinates relative to the upper right detail of the 1774 × 887 scene.
export function Blade({still}:{still:boolean}){
  const group=useRef<SVGGElement>(null)
  useEffect(()=>{
    const node=group.current
    const stage=node?.closest('.realm')
    if(!stage || !node || still) return
    let ready=true
    function scroll(){
      if(!stage || !node)return
      const {top,height}=stage.getBoundingClientRect()
      const hand=top+height*.48
      if(hand>innerHeight*.82 || hand<0) ready=true
      if(ready && hand>0 && hand<innerHeight*.69){
        ready=false
        node.classList.remove('striking')
        node.getBoundingClientRect()
        node.classList.add('striking')
      }
    }
    window.addEventListener('scroll',scroll,{passive:true})
    return ()=>window.removeEventListener('scroll',scroll)
  },[still])
  return <g transform="translate(1124 70)">
    <defs>
      <linearGradient id="silk"><stop stopColor="#636fd2"/><stop offset=".55" stopColor="#333a88"/><stop offset="1" stopColor="#121638"/></linearGradient>
      <linearGradient id="ivory"><stop stopColor="#fffaff"/><stop offset=".7" stopColor="#d8caff"/><stop offset="1" stopColor="#968ad0"/></linearGradient>
      <clipPath id="edge-gap"><path d="M326 354L310 383 53 602 27 612 45 590 295 370Z"/></clipPath>
      <clipPath id="guard"><path d="M321 350L334 362 309 383 317 397 311 401 278 362 285 356 298 370Z"/></clipPath>
      <radialGradient id="cut"><stop stopColor="#85afff" stopOpacity="0"/><stop offset=".93" stopColor="#79dcff" stopOpacity=".38"/><stop offset="1" stopColor="#fff"/></radialGradient>
    </defs>
    <g className="locks" fill="url(#ivory)">
      <path d="M468 87C414 218 296 111 207 228C296 127 421 232 468 87"/>
      <path d="M463 96C396 190 300 68 177 172C301 78 392 198 463 96"/>
      <path d="M456 103C377 168 308 110 253 184C311 120 373 178 456 103"/>
    </g>
    <g className="locks fine" fill="none" stroke="#fff3ff" strokeWidth="1.5">
      <path d="M459 111C393 210 246 113 186 209M451 120Q399 181 308 174T208 250M441 132C377 144 260 78 219 130"/>
    </g>
    <g className="sash">
      <path fill="url(#silk)" d="M373 260C280 360 184 303 92 422L135 398 128 412C199 332 313 375 373 260"/>
      <path fill="none" stroke="#bab8ff" strokeWidth="2" d="M368 266C280 360 184 303 92 422"/>
    </g>
    <g className="sash lower">
      <path fill="url(#silk)" d="M494 310C484 471 351 412 226 551L267 533 264 547C341 449 497 477 494 310"/>
      <path stroke="#a595ef" fill="none" strokeWidth="2" d="M494 310C484 471 351 412 226 551"/>
    </g>
    <g ref={group} className="strike">
      <g clipPath="url(#edge-gap)"><image href="/sword-realm.webp" x="-1139" y="-86" width="1774" height="887"/></g>
      <g className="steel">
        <path className="fan" fill="url(#cut)" d="M326 356L19 612A400 400 0 0 1 -73 337Z"/>
        <path className="gleam" fill="#d5ffff" stroke="#65dbff" strokeWidth="2" d="M304 383L31 609 294 372Z"/>
        <path stroke="white" strokeWidth="3" d="M299 377L39 603"/>
        <image clipPath="url(#guard)" href="/sword-realm.webp" x="-1124" y="-70" width="1774" height="887"/>
      </g>
      <path className="wave" pathLength="1" strokeWidth="5" stroke="#d7ffff" d="M30 606Q-204 737 -463 559T-329 371"/>
    </g>
  </g>
}
