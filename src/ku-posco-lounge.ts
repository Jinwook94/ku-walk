import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import {
  loungeStepFloor, lyceumPorchPoint, lyceumThird, poscoLounge, poscoLoungeSeats, poscoPillars, poscoStudyTables,
} from './ku-station-court-layout'

const ivory=new Color('#dedace'), oak=new Color('#99512c'), edge=new Color('#643520')
const leather=new Color('#533538'), cushion=new Color('#704a43'), fabric=new Color('#89816b')
const metal=new Color('#706e65'), black=new Color('#262629'), paper=new Color('#eee7d7')
const blue=new Color('#214780'), glass=new Color('#b7ced3'), sill=new Color('#888778')
const light=new Color('#fffde5'), shadow=new Color('#182f56'), granite=new Color('#aaa69c')
const stripes=['#4e5055','#585c67','#6c5553','#505f69','#46464b','#585757'].map(c=>new Color(c))
const {west,east,front,back,westDoor,entry}=poscoLounge
const frosted=new Color('#cdd9d9')
const navyBook=new Color('#2b3646')

export function drawLoungeGlazing(batch:GeometryBatch) {
  const a=lyceumPorchPoint(west,front),b=lyceumPorchPoint(east,front)
  const width=Math.hypot(b[0]-a[0],b[1]-a[1])
  const frame=new Wall(batch,[a[0],lyceumThird,a[1]],[b[0],lyceumThird,b[1]],
    [(a[1]-b[1])/width,0,(b[0]-a[0])/width],7.72)
  frame.translucentPane(batch,.45,10.56,.74,7.72,glass,.01,.07)
}

export function drawPoscoLounge(batch:GeometryBatch,wall:Wall) {
  const vertex=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=lyceumPorchPoint(u,d)
    return [x,lyceumThird+h,z]
  }
  const plane=(l:number,r:number,a:number,b:number,y:number,color:Color,down=false)=>{
    batch.quad(vertex(l,a,y),vertex(r,a,y),vertex(r,b,y),vertex(l,b,y),color,[0,down?-1:1,0],6,0,r-l,b-a)
  }
  const box=(u:number,d:number,y:number,w:number,t:number,h:number,color:Color)=>
    wall.fixture(u-w/2,u+w/2,y,y+h,-d-t/2,-d+t/2,color)
  const ceil=7.72
  // Striped carpet borders a blue rectangle under the shared tables.
  for(let i=0;i<140;i++) {
    const a=front+i*(back-front)/140,b=front+(i+1)*(back-front)/140
    plane(a<westDoor+1.20 && b>westDoor-1.20 ? -36.42 : west,east,a,b,0,stripes[i%stripes.length])
  }
  plane(-36.24,-21.76,8.52,15.82,.009,blue)
  plane(west,east,front,back,ceil,ivory,true)
  for(let i=0;i<5;i++) for(let j=0;j<4;j++) {
    const x=west+1.75+i*3.34,d=front+1.88+j*3.62
    for(const [w,h,c] of [[1.23,7.67,sill],[1.18,7.63,ivory],[1.07,7.61,light]] as const)
      plane(x-w,x+w,d-w,d+w,h,c,true)
    box(x,d-1.45,7.58,.14,.14,.14,metal)
  }
  const side=(x:number,a:number,b:number)=>wall.segment([x,-a],[x,-b])
  const panels=(frame:Wall,n:number,windows=false)=>{
    const spacing=frame.width/n
    frame.fixture(0,frame.width,0,.70,-.08,.08,oak)
    frame.fixture(0,frame.width,.65,.74,-.12,.12,edge)
    for(let i=0;i<n;i++) {
      const l=i*spacing,r=l+spacing
      if(!windows) frame.surface(l,r,.74,ceil,i%3===0?glass:frosted,0,6)
      else {
        if(l<.45) frame.surface(l,.45,.74,ceil,glass,0,6)
        if(r>10.56) frame.surface(Math.max(10.56,l),r,.74,ceil,frosted,0,6)
      }
      frame.fixture(l,l+.084,.69,ceil,-.07,.09,sill)
      frame.fixture(l+.10,r-.03,.81,1.25,-.07,.04,ivory)
      frame.surface(l+.18,r-.11,.88,1.19,glass,.051,6)
    }
    for(const h of [1.31,3.24,5.83,7.60]) frame.fixture(0,frame.width,h,h+.055,-.09,.09,metal)
  }
  panels(wall.segment([west,-front],[east,-front]),13,true)
  panels(side(west+.18,front,westDoor-1.2),8)
  wall.fixture(west,east,0,ceil,-back-.10,-back,ivory,21,1)
  wall.fixture(west,east,0,.22,-back,-back+.10,edge)
  for(const [l,r] of [[front,entry-1.18],[entry+1.18,back]]) {
    const w=side(east,l,r)
    w.fixture(0,r-l,0,ceil,-.06,.06,ivory,21,1)
    w.fixture(0,r-l,0,1.36,-.10,.10,oak)
  }
  side(east,entry-1.18,entry+1.18).fixture(0,2.36,2.82,ceil,-.06,.06,ivory)
  side(west+.18,westDoor+1.2,back).fixture(0,back-westDoor-1.2,0,ceil,-.08,.08,ivory)
  side(west+.18,westDoor-1.2,westDoor+1.2).fixture(0,2.4,2.54,ceil,-.06,.06,ivory)
  // Continue the two door jambs down to the lower landing behind the sliding leaves.
  for(const sign of [-1,1]) box(west+.19,westDoor+sign*1.04,-.74,.12,.59,3.34,metal)
  for(let i=0;i<=5;i++) {
    const a=i===0 ? west-.04 : -38.02+(i-1)*.32,b=-38.02+i*.32
    const y=loungeStepFloor((a+b)/2)-lyceumThird
    box((a+b)/2,westDoor,y-.20,b-a,2.4,.20,granite)
    plane(a,a+.032,westDoor-1.20,westDoor+1.20,y+.006,metal)
  }
  box(-36.40,westDoor,-.16,.04,2.40,.16,granite)
  for(const d of [westDoor-1.20,westDoor+1.20]) box(-37.35,d,-.78,1.86,.105,1.11,granite)
  for(const [u,d] of poscoPillars) {
    box(u,d,0,.74,.74,ceil,ivory)
    box(u,d,0,.86,.86,1.95,oak)
    for(const h of [.02,.29,1.94]) box(u,d,h,.90,.90,.085,edge)
    for(const s of [-1,1]) box(u+s*.434,d,1.58,.026,.20,.12,paper)
  }
  for(const [u,d] of poscoLoungeSeats) {
    box(u,d,.01,.67,.78,.50,oak)
    for(const s of [-1,1]) {
      const x=u+s*.79
      box(x,d,.05,.85,.82,.32,leather)
      box(x,d+.09,.37,.71,.68,.12,cushion)
      box(x,d-.36,.34,.85,.16,.53,leather)
      for(const arm of [-.36,.36]) box(x+arm,d,.31,.14,.81,.34,leather)
    }
  }
  for(const [i,[u,d]] of poscoStudyTables.entries()) {
    plane(u-.74,u+.74,d-.66,d+.66,.013,shadow)
    box(u,d,.68,1.34,1.08,.065,edge)
    box(u,d,.745,1.37,1.11,.044,oak)
    for(const edgeD of [-.55,.55]) box(u,d+edgeD,.766,1.34,.014,.015,edge)
    for(const x of [-1,1]) for(const z of [-1,1]) box(u+x*.58,d+z*.45,.015,.073,.073,.67,edge)
    for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const x=u+a*.88,z=d+b*.77
      box(x,z,.40,.48,.48,.087,fabric)
      box(x+a*.23,z+b*.23,.54,a?.07:.49,b?.07:.49,.31,fabric)
      box(x+a*.23,z+b*.23,.85,a?.08:.52,b?.08:.52,.044,oak)
      for(const s of [-1,1]) for(const t of [-1,1]) {
        const rear=a*s+b*t===1
        box(x+s*.211,z+t*.211,.014,.042,.042,rear?.85:.40,oak)
      }
    }
    if(i%3!==2) {
      box(u+.29,d-.14,.79,.32,.24,.026,navyBook)
      box(u+.29,d-.14,.816,.30,.23,.014,paper)
      box(u+.25,d+.18,.79,.11,.11,.156,ivory)
    }
    if(i%3===0) {
      box(u-.27,d+.21,.79,.37,.26,.024,metal)
      box(u-.27,d+.08,.81,.37,.025,.24,black)
      box(u-.27,d+.095,.83,.34,.008,.20,glass)
    }
  }
  box(-30.54,20.21,.02,7.82,.88,.73,oak)
  box(-30.54,20.21,.75,7.88,.97,.06,edge)
  for(let i=0;i<5;i++) {
    const x=-33.6+1.32*i
    box(x,20.27,.80,.08,.09,.41,metal)
    box(x,20.27,1,.71,.069,.405,black)
    box(x,20.229,1.022,.66,.015,.35,glass)
    box(x,19.96,.81,.43,.154,.031,black)
  }
  box(-27.12,20.17,.81,.74,.61,.39,ivory)
  box(-27.12,19.86,.95,.55,.04,.10,black)
}
