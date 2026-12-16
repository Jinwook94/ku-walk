import type {Hearts} from './hearts'

const format=new Intl.NumberFormat('ko-KR')
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')

export function heartButton(hearts:Hearts,id:number,title:string){
  const button=document.createElement('button')
  button.className='heart'
  button.innerHTML=`<b aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18">
    <path d="M12 21C10 19.3 2 14.1 2 8.4A5.4 5.4 0 0 1 12 5.6A5.4 5.4 0 0 1 22 8.4C22 14.1 14 19.3 12 21Z"/>
  </svg></b><span></span>`
  const mark=button.querySelector('b')!
  const icon=button.querySelector('svg')!
  const label=button.querySelector('span')!
  let lastBurst=-Infinity
  button.onclick=()=>{
    hearts.add(id)
    if(reducedMotion.matches)return
    // Cap only the visual bursts. Every tap still contributes to the count.
    const now=performance.now()
    if(now-lastBurst<110)return
    lastBurst=now
    icon.getAnimations().forEach(a=>a.cancel())
    icon.animate([
      {transform:'scale(.86)'},{transform:'scale(1.22)',offset:.34},{transform:'scale(1)'},
    ],{duration:260,easing:'ease-out'})
    for(const [x,y,size,angle] of [[-13,-19,8,-18],[1,-27,10,8],[14,-16,7,22]]){
      const particle=icon.cloneNode(true) as SVGSVGElement
      particle.setAttribute('class','spark')
      particle.setAttribute('width',String(size))
      particle.setAttribute('height',String(size))
      mark.append(particle)
      const animation=particle.animate([
        {opacity:0,transform:'translate(-50%,-50%) scale(.4)'},
        {opacity:.9,offset:.18},
        {opacity:0,transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) rotate(${angle}deg) scale(.9)`},
      ],{duration:490,easing:'ease-out'})
      animation.onfinish=animation.oncancel=()=>particle.remove()
    }
  }
  function refresh(){
    const n=hearts.count(id)
    const value=n===undefined?'–':format.format(n)
    button.disabled=!hearts.enabled()
    label.textContent=value
    button.classList.toggle('filled',!!n)
    button.setAttribute('aria-label',title+' 하트 추가'+(n===undefined?'':', 현재 '+value+'개'))
    button.title=button.disabled?hearts.notice()||'하트 불러오는 중':'하트 추가 · 여러 번 누를 수 있어요'
  }
  refresh()
  return {button,refresh}
}
