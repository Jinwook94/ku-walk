import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { lawGarage } from './ku-law-garage-layout'

const stone=new Color('#bcbab6'), reveal=new Color('#8a8479')
const trim=new Color('#272526'), pane=new Color('#38485e'), shadow=new Color('#55514e')

// The garage and projecting centre share the CJ street frame. The narrower
// flanking windows follow the slightly skewed surveyed building edge.
function windowStack(wall:Wall,x:number,span:number,base:number,depth:number,step:number) {
  const l=x-span/2,r=x+span/2
  for(let i=0;i<4;i++){
    const y=base+i*step, top=y+step*.58
    wall.surface(l-.064,r+.064,y-.06,top+.06,trim,depth+.014,6)
    wall.surface(l,r,y,top,pane,depth+.026,22,3.12)
    wall.surface(l,r,top-.38,top-.31,trim,depth+.04,6)
    wall.surface(l,r,y+.11,y+.15,trim,depth+.04,6)
    wall.side(l-.064,y-.06,top+.06,depth,depth+.20,1,reveal,21,1)
    wall.side(r+.064,y-.06,top+.06,depth,depth+.20,-1,reveal,21,1)
    wall.deck(l-.064,r+.064,top+.06,depth,depth+.2,shadow,6,[0,-1,0])
    wall.fixture(l-.12,r+.12,y-.18,y-.06,depth,depth+.26,stone,21,1)
    wall.fixture(l-.08,r+.08,top+.06,top+.19,depth,depth+.20,reveal,21,1)
  }
}

export function newLawTower(wall:Wall) {
  const {left,right,face}=lawGarage
  const mid=(left+right)*.5, a=mid-3.79,b=mid+3.79
  wall.fixture(a,b,7.43,22.41,-19.4,face-.29,stone,21,1)
  for(const sign of [-1,1]){
    const x=mid+sign*1.42
    windowStack(wall,x,1.18,7.93,face-.29,3.64)
    for(let i=0;i<4;i++){
      const y=7.93+3.64*i
      wall.fixture(x-.68,x+.68,y+2.31,y+3.44,face-.30,face-.096,stone,21,1)
    }
  }
  for(const [l,r] of [[a,mid-2.10],[mid-.74,mid+.74],[mid+2.10,b]]){
    wall.fixture(l,r,7.45,22.55,face-.32,face-.032,stone,21,1)
    wall.fixture(l-.035,r+.035,22.51,22.69,face-.42,face+.047,stone,21,1)
  }
  wall.fixture(a-.07,b+.07,22.36,22.49,-19.48,face+.068,reveal,21,1)
}

export function newLawGateWings(wall:Wall) {
  const {height:h,width:w}=wall
  const plinth=h-14.25
  wall.surface(0,w,0,plinth,reveal,0,21,8.2)
  wall.surface(0,w,plinth,h,stone,0,21,1)
  // Narrow light wells on either side of the tower. The west return is
  // foreshortened at the boundary of the mapped roof.
  for(const [a,b,well] of [[0,6.56,8.04],[18.58,w,18.04]]){
    const mid=(a+b)*.5, span=b-a
    const half=Math.min(.93,span*.31), width=Math.min(.91,span*.31)
    wall.fixture(a,b,plinth-.25,h+.11,-.05,.38,stone,21,1)
    for(const s of [-1,1]){
      const x=mid+s*half
      windowStack(wall,x,width,plinth+.54,.38,3.47)
      const edge=s===-1?a:b
      wall.fixture(edge-.012,edge+.19,plinth-.21,h+.22,.35,.63,stone,21,1)
    }
    wall.fixture(mid-.14,mid+.14,plinth-.19,h-.84,.36,.77,stone,21,1)
    wall.fixture(a-.03,b+.05,h-.09,h+.17,-.09,.52,stone,21,1)
    windowStack(wall,well,Math.min(1.21,span*.30),plinth+.54,0,3.47)
    wall.fixture(a,b,plinth-.38,plinth-.15,-.05,.65,stone,21,1)
    for(const sign of [-1,1]){
      const x=mid+sign*span*.225, r=span*.16
      wall.fixture(x-r-.07,x+r+.07,plinth-3.55,plinth-.96,-.02,.078,trim)
      wall.surface(x-r,x+r,plinth-3.48,plinth-1.04,pane,.098,22,3.12)
      wall.fixture(x-r-.12,x+r+.12,plinth-3.62,plinth-3.52,0,.20,stone,21,1)
      wall.surface(x-r,x+r,plinth-2.94,plinth-2.88,trim,.11,6)
    }
  }
}

// Three narrow stacks turn the corner above the east stair landing.
export function newLawStairCorner(wall:Wall,start:number) {
  const h=wall.height, plinth=h-14.25
  wall.fixture(start,wall.width,plinth-.14,h+.11,.01,.29,stone,21,1)
  for(const offset of [1.42,3.10,4.78]){
    const x=wall.width-offset
    windowStack(wall,x,.88,plinth+.54,.29,3.47)
    wall.fixture(x-.66,x+.66,plinth-3.55,plinth-.91,.02,.14,trim)
    wall.surface(x-.58,x+.58,plinth-3.48,plinth-1.01,pane,.158,22,3.12)
  }
  for(const offset of [2.26,3.94]){
    const x=wall.width-offset
    wall.fixture(x-.17,x+.17,plinth-.18,h-.84,.28,.74,stone,21,1)
  }
  wall.fixture(start-.04,wall.width+.03,h-.09,h+.17,-.04,.40,stone,21,1)
  wall.fixture(start-.04,wall.width+.03,plinth-.38,plinth-.15,-.03,.46,stone,21,1)
}
