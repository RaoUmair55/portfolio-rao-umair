import { useEffect } from 'react'

export function usePortfolioMotion(){
  useEffect(()=>{
    const nav=document.querySelector('.site-nav')
    const links=Array.from(nav?.querySelectorAll('a')??[])
    function track(){
      const active=links.find(a=>{
        const r=document.getElementById(a.hash.slice(1))?.getBoundingClientRect()
        return r&&r.top<=145&&r.bottom>145
      })
      for(const a of links){
        if(a===active)a.setAttribute('aria-current','location')
        else a.removeAttribute('aria-current')
      }
    }
    const pointer=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
    let previous:HTMLElement|null=null,frame=0
    function clear(){
      previous?.removeAttribute('data-magnet')
      previous=null
    }
    function move(event:PointerEvent){
      if(!pointer.matches || event.pointerType!=='mouse')return
      const node=(event.target as Element).closest<HTMLElement>('.project-card,.skill-card,.site-nav a,.header-contact')
      if(previous!==node)clear()
      if(!node)return
      previous=node
      cancelAnimationFrame(frame)
      frame=requestAnimationFrame(()=>{
        if(previous!==node)return
        const r=node.getBoundingClientRect(),x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height
        const card=node.tagName==='ARTICLE'
        node.style.setProperty('--pull', 'translate3d('+((x-.5)*(card?7:10))+'px,'+((y-.5)*6-(card?3:0))+'px,0)')
        node.style.setProperty('--lean','perspective(1050px) rotateX('+((.5-y)*6)+'deg) rotateY('+((x-.5)*7)+'deg)')
        node.style.setProperty('--glint',x*100+'% '+y*100+'%')
        node.setAttribute('data-magnet','')
      })
    }
    function scroll(){clear();track()}
    document.addEventListener('pointermove',move,{passive:true})
    document.documentElement.addEventListener('pointerleave',clear)
    window.addEventListener('scroll',scroll,{passive:true})
    window.addEventListener('resize',scroll)
    window.addEventListener('blur',clear)
    pointer.addEventListener('change',clear)
    track()
    return ()=>{
      clear();cancelAnimationFrame(frame)
      window.removeEventListener('scroll',scroll)
      window.removeEventListener('resize',scroll)
      window.removeEventListener('blur',clear)
      pointer.removeEventListener('change',clear)
      document.removeEventListener('pointermove',move)
      document.documentElement.removeEventListener('pointerleave',clear)
    }
  },[])
}
