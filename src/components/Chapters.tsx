import { Blade } from './Blade'
import {useState} from 'react'
import {useReducedMotion} from 'framer-motion'
import {Pause,Play} from 'lucide-react'
import './chapters.css'

export function Chapter({index}:{index:number}){
  return <span className="chapter" aria-hidden="true">
    <svg viewBox="0 0 92 20" width="80" height="20" fill="currentColor">
      <path d="M2 8H25V12H2ZM24 1L29 5V15L24 19ZM30 7H92L79 12H30Z"/>
      <path d="M5 10H23M32 9H78" stroke="#3c203b"/>
    </svg>
    Chapter 0{index}
  </span>
}

export function Realm({dojo=false}:{dojo?:boolean}){
  const reduce=useReducedMotion()
  const [paused,setPaused]=useState<boolean>()
  const still=paused??Boolean(reduce)
  const label=dojo?'dojo':'mountain'
  return <div className={'realm '+label+(still?' resting':'')}>
    <div className="landscape" aria-hidden="true">
      <img loading="lazy" alt="" src={dojo?'/sword-dojo.webp':'/sword-realm.webp'}/>
      <svg viewBox="0 0 1774 887" fill="none">
        {dojo?<><circle className="lantern" cx="410" cy="230" r="45" fill="#ffb740"/>
          <path className="edge-flash" pathLength="1" d="M374 614Q620 650 690 631"/>
        </>:<Blade still={still} />}
      </svg>
      {Array.from({length:20},(_,i)=><i className="ember" key={i} style={{left:(i*37%97)+'%',bottom:(i*17%46)+'%',animationDelay:-i*1.41+'s',animationDuration:4+i%6+'s'}}/>)}
    </div>
    <button className="realm-control" aria-label={(still?'Play ':'Pause ')+label+' animation'} type="button" onClick={()=>setPaused(!still)}>
      {still?<Play size={15}/>:<Pause size={15}/>}
    </button>
  </div>
}
