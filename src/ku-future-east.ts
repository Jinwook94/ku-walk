import { Color } from 'three'
import type { Wall } from './gwanak-facades'

export const bannerBay={center:20.3,width:6.3,bottom:5.85,top:16.3}
const stone=new Color('#bdb7ac'), trim=new Color('#d3cdbf'), reveal=new Color('#716e69')
const lead=new Color('#292e36'), sky=new Color('#6083a2')

// Two lights share a pointed stone surround. Carry the joints through the
// arch rather than stretching a rectangular glass texture across its head.
function arch(w:Wall,x:number,y:number,r:number,rise:number,d:number,glass:Color){
  const head=(t:number)=>y+rise*Math.sqrt(1-Math.pow(Math.abs(t)*.76+.24,2))/.971
  for(let i=-4;i<4;i++){
    const a=i/4,b=(i+1)/4,l=x+r*a,h=x+r*b
    w.face([[l,y],[h,y],[h,head(b)],[l,head(a)]],d,glass)
    w.face([[l,head(a)],[h,head(b)],[h,head(b)+.13],[l,head(a)+.13]],d+.04,trim,21)
  }
}

export function drawFutureEast(w:Wall,portal:boolean){
  const {center,width}=bannerBay, roof=w.height
  const block=(x:number,r:number,y:number,h:number,d:number,c=stone)=>
    w.fixture(x-r,x+r,y,h,-.08,d,c,21,9.35)
  w.surface(0,w.width,-4,roof+.48,stone,0,21,9.35)
  block(w.width/2,w.width/2,roof+.24,roof+.55,.21,trim)
  const bays=(left:number,right:number)=>{
    const n=Math.max(1,Math.round((right-left)/3.56)),span=(right-left)/n
    for(let i=0;i<n;i++){
      const edge=left+i*span,x=edge+span/2
      block(edge,.19,-.6,roof+.84,.29)
      block(edge,.24,roof+.78,roof+.96,.36,trim)
      block(x,span*.39,8.48,8.69,.22,trim)
      for(const side of [-1,1]){
        const c=x+side*span*.155,r=span*.128
        for(const [low,high,rows] of [[.55,3.88,3],[4.74,7.97,3],[9.05,roof-2.13,7]]){
          w.surface(c-r-.09,c+r+.09,low-.1,high,reveal,.027,21)
          w.surface(c-r,c+r,low,high,sky,.042,6)
          for(let k=0;k<=rows;k++){
            const y=low+(high-low)*k/rows
            w.surface(c-r,c+r,y,y+.049,lead,.064,6)
          }
          for(const a of [c-r,c+r])w.surface(a-.035,a+.035,low,high,lead,.062,6)
        }
        arch(w,c,roof-2.13,r,.71,.05,sky)
      }
      arch(w,x,roof-1.35,span*.33,.94,.13,reveal)
      arch(w,x,roof-1.35,span*.30,.8,.18,stone)
    }
  }
  if(!portal){bays(0,w.width);return}
  bays(0,center-width/2-2.37)
  bays(center+width/2+2.37,w.width)
  for(const side of [-1,1]){
    const x=center+side*(width/2+1.17)
    block(x,1.17,-4,roof+2.72,.92)
    for(const y of [4.55,9.35,14.7,roof+2.64])block(x,1.24,y,y+.19,1,trim)
    for(const y of [1,5.9,11.2])w.glass(x-.19,x+.19,y,y+1.9,sky,4,.96)
    for(const s of [-1,1])block(x+s*.86,.27,roof+2.78,roof+3.41,1.06)
  }
  w.surface(center-1.92,center+1.92,-4,3.04,lead,.09,6)
  for(const side of [-1,1]){
    const x=center+side*1.01
    w.surface(x-.84,x+.84,-3.7,.42,new Color('#374652'),.116,6)
    w.surface(x-.84,x+.84,.5,2.85,new Color('#475b68'),.116,6)
    block(center+side*2.04,.13,-4,3.08,.29,trim)
  }
  arch(w,center,3.04,1.92,1.65,.09,lead)
  block(center,width/2,4.83,5.05,.46,trim)
}
