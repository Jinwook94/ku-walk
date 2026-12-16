import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { ShopFront } from './naks-shop-layout'

const glazingTone = new Color('#68898a')
const ceilingTone = new Color('#dedbd0')
const hingeTone = new Color('#a0aaa6')

export function drawAnamShopShell(wall:Wall,glass:Wall|undefined,shop:ShopFront,frame:Color,finish:Color,floorTint:Color,rightOpening?:readonly [number,number]) {
  const w=wall.width,p=shop.plan
  const l=w*p.left,r=w*p.right,a=w*p.doorLeft,b=w*p.doorRight
  const y=p.floor,h=p.soffit
  const glazing=glass ?? wall
  for(const [from,to] of [[l,a],[b,r]]) {
    glazing.surface(from,to,y+.06,h-.03,glazingTone,.011,13)
    wall.panel(from,to,y,y+.087,frame,.041)
    const count=Math.max(1,Math.round((to-from)/1.35))
    for(let i=0;i<=count;i++) {
      const u=from+(to-from)*i/count
      wall.panel(u-.028,u+.028,y,h,frame,.069)
    }
  }
  wall.panel(0,l,0,h,frame,.091)
  if(rightOpening){
    wall.panel(r,rightOpening[0],0,h,frame,.091)
    wall.panel(rightOpening[1],w,0,h,frame,.091)
  }else wall.panel(r,w,0,h,frame,.091)
  wall.panel(a,b,h-.065,h,frame,.065)
  wall.deck(l,r,y,-p.depth,0,floorTint,20)
  wall.deck(l,r,h,-p.depth,0,ceilingTone,6,[0,-1,0])
  wall.surface(l,r,y,h,finish,-p.depth,21,.53)
  wall.segment([l,-p.depth],[l,0]).surface(0,p.depth,y,h,finish,0,21,.50)
  const side=wall.segment([r,0],[r,-p.depth])
  if(p.rightDoor){
    side.surface(0,p.rightDoor.near,y,h,finish,0,21,.53)
    side.surface(p.rightDoor.far,p.depth,y,h,finish,0,21,.53)
  }else side.surface(0,p.depth,y,h,finish,0,21,.53)
  if(p.landing) {
    wall.deck(l,r,y,0,p.landing.depth,floorTint,20)
    if('run' in p.landing) {
      const {depth,run,rise}=p.landing
      wall.ramp(a-.05,b+.05,depth,depth+run,y,y-rise,floorTint)
    } else {
      const {depth,tread,riser,steps}=p.landing
      for(let step=0;step<steps;step++) {
        const next=depth+step*tread
        const low=y-(step+1)*riser
        wall.deck(a-.05,b+.05,low,next,next+tread,floorTint,20)
        wall.surface(a-.05,b+.05,low,low+riser,floorTint,next,20)
      }
    }
  }
  const tip=[b-.24,-(b-a)*.91] as const
  const door=wall.segment([b,0],tip)
  const pane=glazing.segment([b,0],tip)
  pane.surface(.035,door.width-.041,y+.07,h-.07,glazingTone,.008,13)
  for(const u of [0,door.width-.039]) door.panel(u,u+.039,y,h,frame,.051)
  door.panel(0,door.width,h-.068,h,frame,.047)
  door.panel(.086,.131,1.12,1.47,hingeTone,.079)
}
