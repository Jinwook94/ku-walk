import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import {
  kuOldLawDeckHeight, kuOldLawDecks, kuOldLawLandingLevel, kuOldLawPlanting, kuOldLawPoint, kuOldLawRails, oldLawLabels, oldLawLamp, oldLawLift, oldLawLobbyNotice, oldLawPortal,
} from './ku-old-law-layout'

const plaster = new Color('#d8d9d6')
const darkSpandrel = new Color('#38383a')
const eaves = new Color('#c3c4bf')
const frame = new Color('#343a3c')
const window = new Color('#303940')
const windowTones = ['#30353a','#3a3d42','#262d36','#51544d','#41494b'].map(value=>new Color(value))
const mildew = new Color('#807e71')
const dust = new Color('#adaba0')
const pale = new Color('#e1ddce')
const wallSignRed = new Color('#751e2e')
const lampBlue = new Color('#293f50')
const lampGlass = new Color('#8195a6')
const liftGlass = new Color('#496677')
const liftSilver = new Color('#858e91')
const stoneSide = new Color('#aaa494')
const liftStone = new Color('#b9bab4')
const frosted = new Color('#a6ada7')
const granite = new Color('#9f9c91')
const metal = new Color('#a5a9a4')
const railShade = new Color('#757e7b')
const paving = new Color('#888c90')
const tactile = new Color('#cea341')
const light = new Color('#f6ebd4')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

export function kuOldLawWall(wall:Wall,bottom:number,sign:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[0]>.57 && normal[2]<-.60 && w>35
  const liftWall=normal[0]>.65 && normal[2]>.55 && w<26
  if (liftWall) {
    wall.surface(0,w,0,h,stoneSide,0,21,8)
    for(let floor=0;floor<4;floor++) for(const u of [3.09,19.75]) {
      const y=2.41+floor*3.66
      wall.fixture(u-.49,u+.49,y-.05,y+1.32,-.15,.04,granite,21,1)
      wall.glass(u-.406,u+.406,y+.11,y+1.23,windowTones[(floor+2)%windowTones.length],1,.051,.55)
      wall.fixture(u-.52,u+.52,y-.05,y+.13,-.08,.15,stoneSide,21,8)
    }
    return
  }
  const long=w>32
  const plasterBand=front ? 3.14 : long ? 1.5 : 1.32
  const base=front ? kuOldLawLandingLevel-bottom : 1.05
  const crown=h-(front ? 1.0 : .55)
  const door=w*.5+.06
  const doorHalf=2.65
  wall.surface(0,w,0,base,granite,0,21,8)
  wall.fixture(0,plasterBand,base,h,-.095,.12,plaster,21)
  wall.fixture(w-plasterBand,w,base,h,-.095,.12,plaster,21)
  wall.fixture(plasterBand,w-plasterBand,crown,h,-.10,.13,plaster,21)
  const count=long ? 7 : 4
  const span=(w-2*plasterBand)/count
  const levels=front ? 4 : 5
  const storey=(crown-base)/levels
  const sideBay=long ? 4 : 3
  for(let i=0;i<count;i++) {
    const a=plasterBand+i*span,b=a+span
    for(let j=0;j<levels;j++) {
      const y=base+j*storey
      for(let k=0;k<sideBay;k++) {
        const l=a+k*span/sideBay,r=a+(k+1)*span/sideBay
        const tone=front ? windowTones[(i*7+j*3+k)%windowTones.length] : j<2 && (i*4+k)%5===1 ? frosted : window
        const portal=front && j===0 && r>door-doorHalf && l<door+doorHalf
        const from=portal ? y+2.91 : y
        wall.surface(l,r,from,y+storey*.50,darkSpandrel,-.045,20)
        wall.glass(l+.021,r-.023,Math.max(from,y+storey*.50),y+storey+.02,tone,2,-.036,.39)
        wall.fixture(l-.023,l+.022,from,y+storey,-.065,.007,frame)
        if (front && !portal && (i+j+k*2)%5<2) {
          const bottom=y+storey*.54
          for(let row=0;row<8;row++) {
            const v=bottom+row*.027
            wall.surface(l+.034,r-.039,v,v+.009,windowTones[3],-.022,6)
          }
        }
      }
      if (!(front && j===0 && a<door+doorHalf && b>door-doorHalf))
        wall.fixture(a,b,y+storey*.486,y+storey*.508,-.053,.047,frame)
    }
    if(i!==0) {
      wall.fixture(a-.112,a+.112,base-.84,crown,-.095,.30,plaster,21)
      wall.fixture(a-.047,a+.047,base-.84,crown,.29,.36,eaves)
    }
  }
  if(front) {
    const y=base
    const center=w*.5-oldLawPortal.door
    const left=w*.5+oldLawPortal.left, right=w*.5+oldLawPortal.right
    const lo=center-oldLawPortal.half, hi=center+oldLawPortal.half
    wall.shopfront(left,right,y,y+oldLawPortal.head+.32,center,oldLawPortal.half*2,metal,lampGlass,-.008,true)
    for (const u of [left,left+.82,left+1.79,lo,hi,right])
      wall.fixture(u-.021,u+.021,y+.014,y+oldLawPortal.head,-.075,.047,metal)
    const leaf=wall.segment([lo,-.10],[lo,-.78],y)
    leaf.glass(.04,leaf.width-.045,.13,2.22,lampGlass,1,.013,.54)
    leaf.fixture(leaf.width-.061,leaf.width,.06,2.29,-.027,.03,metal)
    leaf.fixture(leaf.width-.11,leaf.width-.076,.84,1.22,-.10,.074,metal)
    wall.fixture(right+.012,door+3.16,y,y+2.75,-.045,.063,plaster,21)
    wall.fixture(door-3.16,left-.012,y,y+2.75,-.045,.063,plaster,21)
    wall.fixture(door-2.59,door+2.60,y+2.35,y+2.92,.037,.069,pale)
    wall.signFace(sign,oldLawLabels[0].width,oldLawLabels[0].height,door,y+2.637,.073)
    wall.surface(door-2.58,door-2.47,y+2.36,y+2.91,wallSignRed,.077,6)
    wall.surface(door+2.46,door+2.58,y+2.36,y+2.91,wallSignRed,.077,6)
    for(const [n,u] of [left+.30,left+1.49,right-.40].entries()) {
      wall.surface(u,u+.23,y+.81+n*.15,y+1.11+n*.15,pale,.024,6)
      for(let line=0;line<4;line++) wall.surface(u+.025,u+.207,y+.858+n*.15+line*.047,y+.867+n*.15+line*.047,dust,.027,6)
    }
    for(let i=0;i<45;i++) {
      const u=3.38+((i*91)%310)*.112
      const y=h-.11-(i%4)*.033
      const drop=.024+((i*13)%17)*.021
      wall.face([[u-.03,y],[u+.063,y-.019],[u+.028,y-drop],[u-.01,y-drop*.63]],.138,i%6===0 ? mildew : dust,20)
    }
    wall.fixture(w*.5-3.25,w*.5-2.99,y,y+2.98,2.53,2.78,plaster,21)
    wall.fixture(door+2.90,door+3.26,y,y+2.98,-.08,2.90,plaster,21)
    wall.fixture(door-3.33,door+3.33,y+2.97,y+3.40,-.08,3.16,plaster,21)
    wall.deck(door-3.32,door+3.32,y+2.976,-.075,3.13,plaster,21,down)
    for(let u=door-2.7;u<door+3.0;u+=.79) {
      wall.deck(u,u+.013,y+2.972,.08,3.09,eaves,21,down)
      wall.deck(u+.14,u+.24,y+2.949,1.99,2.095,light,14,down)
    }
  }
}

export function drawOldLawEntry(batch:GeometryBatch, sign:number) {
  const point=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=kuOldLawPoint(u,d)
    return [x,y,z]
  }
  const [x,z]=kuOldLawPoint(0,0),[bx,bz]=kuOldLawPoint(1,0)
  const nx=bz-z,nz=x-bx
  const outward:Normal=[nx,0,nz]
  const base=kuOldLawLandingLevel
  const {left,right,depth}=oldLawPortal
  const lobby=new Wall(batch,point(0,0,base),point(1,0,base),outward,2.77)
  lobby.deck(left,right,0,-depth,.045,paving,45)
  lobby.deck(left,right,2.77,-depth,-.07,plaster,21,down)
  lobby.fixture(left,right,0,2.77,-depth-.11,-depth,plaster,21,1)
  for(const u of [left,right-.12]) {
    lobby.fixture(u,u+.12,0,2.77,-depth,-.06,plaster,21,1)
    lobby.fixture(u,u+.14,0,.16,-depth,-.07,granite,21)
  }
  for(const u of [-1.34,.91]) for(const d of [-1.46,-3.61])
    lobby.deck(u-.48,u+.48,2.747,d-.095,d+.095,light,14,down)
  const notice=oldLawLobbyNotice
  const display=lobby.segment([notice.right,-1.17],[notice.right,-2.74])
  display.fixture(0,display.width,0,2.14,-.43,0,frame)
  display.fixture(.06,display.width-.06,.62,2.05,-.027,.03,pale)
  display.signFace(sign+1,1.20,.44,display.width/2,1.82,.036)
  for(let row=0;row<4;row++) display.surface(.25,display.width-.25,.83+row*.17,.868+row*.17,dust,.038,6)

  const lift=oldLawLift
  const front=new Wall(batch,point(lift.right,lift.far,lift.foot),point(lift.right,lift.near,lift.foot),[-nz,0,nx],lift.roof-lift.foot)
  const h=front.height,w=front.width
  front.fixture(0,w,0,1.44,-2.49,.062,liftStone,21,1)
  front.fixture(0,.48,1.40,h,-2.52,.085,liftStone,21,1)
  front.fixture(w-.47,w,1.40,h,-2.52,.085,liftStone,21,1)
  front.surface(.46,w-.45,1.44,h-.44,frame,-.28,6)
  front.glass(.55,w-.55,1.47,h-.54,liftGlass,19,-.24,.95)
  front.fixture(.49,.55,1.43,h-.39,-.24,.12,liftSilver)
  front.fixture(w-.55,w-.49,1.43,h-.39,-.24,.12,liftSilver)
  for(let level=0;level<19;level++) {
    const y=1.46+level*(h-2)/19
    front.fixture(.51,w-.51,y,y+.082,-.23,.024,liftSilver)
    if(level>0 && level%4===0) front.fixture(.62,w-.63,y-1.12,y-.92,-.239,-.221,lampBlue)
  }
  for (let i=0;i<4;i++) {
    const y=1.88+i*3.88
    front.face([[.65,y],[.65,y+.17],[w-1.01,y+1.77],[w-1.01,y+1.63]],-.217,lampBlue)
    front.face([[w-.65,y],[w-.65,y+.16],[1.01,y+1.77],[1.01,y+1.63]],-.219,lampBlue)
  }
  front.fixture(-.095,w+.12,h-.41,h-.18,-2.63,.62,liftStone,21,1)
  front.deck(-.097,w+.12,h-.41,-.30,.62,liftSilver,6,down)
  front.deck(-.097,w+.12,h-.175,-2.58,.62,liftStone,21)
}

type Pave = (outline:[number,number][],lift:number,tint:Color,kind:number)=>void

export function kuOldLawApproach(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const decks=kuOldLawDecks(terrain)
  const at=(u:number,d:number,y:number):Vertex => {
    const [x,z]=kuOldLawPoint(u,d)
    return [x,y,z]
  }
  const ground=(u:number,d:number)=>terrain(...kuOldLawPoint(u,d))
  const slab=(left:number,right:number,near:number,far:number,offset:number,tint:Color,kind:number)=>
    pave([[left,near],[right,near],[right,far],[left,far]].map(([u,d])=>kuOldLawPoint(u,d)),offset,tint,kind)
  slab(-17.8,19.8,.10,10.08,.183,paving,8)
  slab(-17.8,19.7,9.93,10.09,.202,eaves,6)
  slab(22.52,28.92,-20.62,.13,.165,paving,44)
  slab(21.88,28.92,-15.94,-11.76,.171,paving,44)
  slab(28.92,29.14,-20.62,.13,.193,granite,21)
  for (const [l,r,n,f] of [[20.19,22.50,-12.02,-.15],[20.22,22.50,-19.24,-15.66]]) {
    slab(l,r,n,f,.117,new Color('#68705a'),0)
    slab(r-.13,r,n,f,.179,granite,21)
  }
  for (const [left,right,near,far] of kuOldLawPlanting) {
    slab(left-.13,right+.13,near-.09,far+.13,.221,granite,8)
    slab(left,right,near,far,.226,new Color('#6f7253'),0)
  }
  slab(-15.25,16.4,8.84,9.29,.212,tactile,8)
  slab(-.27,.26,7.28,9.13,.218,tactile,8)
  slab(-1.39,1.34,7.34,7.76,.216,tactile,8)
  slab(5.04,6.17,5.85,6.32,.215,tactile,8)

  const [lx,ld]=oldLawLamp
  const lamp=(u:number,d:number,y:number):Vertex=>at(u,d,ground(lx,ld)+.22+y)
  const lamppost=new Wall(batch,lamp(lx,ld,0),lamp(lx+1,ld,0),[-(lamp(lx+1,ld,0)[2]-lamp(lx,ld,0)[2]),0,lamp(lx+1,ld,0)[0]-lamp(lx,ld,0)[0]],3.4)
  lamppost.round(0,0,0,.58,.118,.078,lampBlue)
  lamppost.round(0,0,.58,2.80,.059,.037,lampBlue)
  lamppost.round(0,0,2.68,2.79,.081,.098,lampBlue)
  lamppost.round(0,0,2.79,3.12,.080,.146,lampGlass)
  lamppost.round(0,0,3.12,3.24,.162,.034,lampBlue)
  lamppost.round(0,0,3.24,3.33,.028,.010,lampBlue)
  for(const u of [-.085,.006,.098]) lamppost.fixture(u,u+.022,2.81,3.13,.098,.119,lampBlue)

  for (const {left,right,near,far,leftY,rightY} of decks) {
    const slope=(rightY-leftY)/(right-left)
    const n=Math.hypot(1,slope)
    const dx=(kuOldLawPoint(right,near)[0]-kuOldLawPoint(left,near)[0])/(right-left)
    const dz=(kuOldLawPoint(right,near)[1]-kuOldLawPoint(left,near)[1])/(right-left)
    const normal:Normal=[-slope*dx/n,1/n,-slope*dz/n]
    batch.quad(at(left,near,leftY),at(right,near,rightY),at(right,far,rightY),at(left,far,leftY),granite,normal,21,1,right-left,far-near)
    const frontLeft=kuOldLawDeckHeight(decks,left,far+.025) ?? (left>4 ? leftY-.20 : ground(left,far))
    const frontRight=kuOldLawDeckHeight(decks,right,far+.025) ?? (left>4 ? rightY-.20 : ground(right,far))
    if (frontLeft<leftY-.026 || frontRight<rightY-.026) {
      batch.quad(at(left,far,frontLeft),at(right,far,frontRight),at(right,far,rightY),at(left,far,leftY),eaves,
        [dz,0,-dx],21,1,right-left,.30)
    }
    if (left>=3.5) {
      batch.quad(at(left,far,leftY-.17),at(right,far,rightY-.17),at(right,near,rightY-.17),at(left,near,leftY-.17),
        granite,down,21)
    }
  }

  for (const {from:[u,d],to:[x,z],granite:parapet} of kuOldLawRails) {
    const du=x-u,dd=z-d
    const length=Math.hypot(du,dd)
    const point=(t:number,y:number,lateral=0):Vertex => {
      const a=u+t*du,b=d+t*dd
      const height=kuOldLawDeckHeight(decks,a,b) ?? ground(a,b)
      return at(a-dd/length*lateral,b+du/length*lateral,height+y)
    }
    const a=point(0,0),b=point(1,0)
    const normal:Normal=[(b[2]-a[2])/length,0,(a[0]-b[0])/length]
    const other:Normal=[-normal[0],0,-normal[2]]
    const sections=Math.ceil(length/(parapet ? .21 : .231))
    for(let i=0;i<sections;i++) {
      const t=i/sections,s=(i+1)/sections
      if (parapet) {
        for(const [side,n] of [[-.195,other],[.195,normal]] as const) {
          batch.quad(point(t,-.37,side),point(s,-.37,side),point(s,.46,side),point(t,.46,side),eaves,n,21)
        }
        batch.quad(point(t,.46,-.195),point(s,.46,-.195),point(s,.46,.195),point(t,.46,.195),plaster,up,21)
      } else {
        for (const [low,high] of [[.14,.177],[.96,1.012]]) {
          batch.quad(point(t,low,.035),point(s,low,.035),point(s,high,.035),point(t,high,.035),metal,normal,6)
          batch.quad(point(s,low,-.035),point(t,low,-.035),point(t,high,-.035),point(s,high,-.035),metal,other,6)
        }
        const p=point(t,.10),q=point(Math.min(1,t+.031/length),.10)
        new Wall(batch,p,q,normal,.9).fixture(0,.031,0,.90,-.025,.025,i%6===0 ? railShade : metal)
      }
    }
  }
}
