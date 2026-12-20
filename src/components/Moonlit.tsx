import { Wind } from './Wind'
import './wind.css'
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

function Sky(){
  return <div className="sky-effects" aria-hidden="true">
    <i className="shooting-star"/><i className="shooting-star second-star"/>
    {Array.from({length:23},(_,i)=><i key={i} className="sakura" style={{
      left:(i*47%108)+'%',top:(i*31%90)+'%',width:5+i%7,
      animationDuration:7+i%6+'s',animationDelay:-i*1.63+'s'
    }}/>)}
  </div>
}

function Scene({station=false}:{station?:boolean}){
  const reduced=useReducedMotion()
  const [override,setOverride]=useState<boolean>()
  const still=override??Boolean(reduced)
  const label=station?'station':'rooftop'
  return <figure className={'anime-frame '+label+(still?' still':'')}>
    <div className="wind-window"><div className="wind-layer">
    <img src={'/wind-'+label+'.webp'} loading={station?'lazy':'eager'}
      alt={station?'A lantern-lit train above a lakeside town, with a black cat watching from the platform.':'A young traveler in a red scarf and a black cat sit on a rooftop under cherry blossoms and a full moon.'}/>
    <Wind station={station} still={still}/>
    </div></div>
    <Sky/>
    <button type="button" aria-label={(still?'Play ':'Pause ')+label+' animation'} onClick={()=>setOverride(!still)}>
      {still?<Play size={15}/>:<Pause size={15}/>}
    </button>
  </figure>
}

export function Garden(){return <Scene station/>}
export default function Moonlit(){return <Scene/>}
