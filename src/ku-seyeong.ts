import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { seyeongEnd, seyeongFence, seyeongPines, seyeongPoint, seyeongSidewalkEdge, seyeongStalls, seyeongWalk } from './ku-seyeong-layout'
import { kuCampusBlockPavers, kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { drawWheelchairRoadMark } from './wheelchair-road-mark'
import { drawClippedCrown } from './ku-library-walk'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,tint:Color,kind:number)=>void

export const seyeongBrick=new Color('#a87960')
const concrete=new Color('#a69c89')
const metal=new Color('#bec1b8')
const frame=new Color('#c3c1b7')
const glazing=new Color('#41615e')
const dimGlazing=new Color('#374d4f')
const flashing=new Color('#777a72')
const rainTrack=new Color('#756758')
const dark=new Color('#414442')
const up:Normal=[0,1,0]
const brickKind=21
export const seyeongBrickBond=9.42

function brick(wall:Wall,left:number,right:number,bottom:number,top:number) {
  wall.surface(left,right,bottom,top,seyeongBrick,0,brickKind,seyeongBrickBond)
}

function windowInBrick(wall:Wall,l:number,r:number,lo:number,hi:number,panes=2) {
  wall.entrance(l,r,lo,hi,.15,concrete,concrete)
  wall.fixture(l-.14,r+.14,lo-.088,lo+.025,-.03,.109,concrete,21,1)
  wall.fixture(l-.09,r+.09,hi-.02,hi+.072,-.028,.09,concrete,21,1)
  wall.glass(l+.036,r-.033,lo+.05,hi-.049,glazing,1,-.088)
  for(let i=0;i<=panes;i++) {
    const x=l+(r-l)*i/panes
    wall.surface(x-.023,x+.023,lo+.014,hi-.014,frame,-.065,6)
  }
  for(const y of [lo+.029,hi-.025]) wall.surface(l,r,y-.017,y+.017,frame,-.065,6)
}

function eaves(wall:Wall,at:number,left=0,right=wall.width) {
  wall.fixture(left-.18,right+.18,at-.11,at+.042,-.13,.33,dark)
  wall.fixture(left-.19,right+.19,at-.135,at-.083,.287,.359,metal)
}

export function seyeongRoadWall(batch:GeometryBatch,wall:Wall,start:Point,end:Point,bottom:number) {
  const {normal,width:w,height:h}=wall
  const front=normal[0]<-.78 && w>18
  if (!front) {
    // Small windows on the elevations where the large street-side balconies are absent.
    const bays=Math.max(1,Math.round(w/4.6))
    let bottomCourse=.73
    brick(wall,0,w,0,bottomCourse)
    for(let floor=0;floor<3;floor++) {
      const low=.73+(h-.86)*(floor+.30)/3,high=low+1.01
      brick(wall,0,w,bottomCourse,low)
      let edge=0
      for (let bay=0;bay<bays;bay++) {
        const c=(bay+.5)*w/bays,half=Math.min(.52,w*.24)
        brick(wall,edge,c-half,low,high)
        windowInBrick(wall,c-half,c+half,low,high)
        edge=c+half
      }
      brick(wall,edge,w,low,high)
      bottomCourse=high
    }
    brick(wall,0,w,bottomCourse,h)
    eaves(wall,h)
    return
  }
  const tx=(end[0]-start[0])/w,tz=(end[1]-start[1])/w
  const at=(u:number,y:number,d:number):Vertex=>[
    start[0]+tx*u+normal[0]*d,bottom+y,start[1]+tz*u+normal[2]*d,
  ]
  const centers=[.117,.297,.512,.716,.899].map(f=>w*f)
  const tower=[w*.426,w*.605] as const
  const roof=h+1.94
  const top=h-.51
  const story=2.72
  let course=0
  for(let floor=0;floor<3;floor++) {
    const hi=top-(2-floor)*story,lo=hi-1.45
    const lowerBand=lo-.40
    brick(wall,0,w,course,lowerBand)
    let edge=0
    for (const [i,c] of centers.entries()) {
      const balcony=i===1 || i===3
      const side=i===2 ? .71 : balcony ? 1.13 : .98
      const windowHead=i===2 ? hi-.47 : hi
      const windowSill=i===2 ? lo-.28 : balcony ? lo-.40 : lo
      const l=c-side,r=c+side
      brick(wall,edge,l,lowerBand,hi)
      brick(wall,l,r,lowerBand,windowSill)
      brick(wall,l,r,windowHead,hi)
      windowInBrick(wall,l,r,windowSill,windowHead)
      if (i!==2) {
        const from=hi+.089,to=hi+.02
        wall.ramp(l-.21,r+.21,-.017,.33,from,to,flashing)
        wall.fixture(l-.22,r+.22,to-.049,to+.013,.30,.353,metal)
        for(const x of [l-.17,c,r+.17]) tube(batch,at(x,from,-.004),at(x,to,.338),.012,metal,.012,6)
      }
      if (balcony) {
        const L=l-.15,R=r+.15,railY=windowSill+.80
        wall.fixture(L-.05,R+.05,windowSill-.09,windowSill+.024,-.08,.59,concrete,21,1)
        for(const y of [windowSill+.12,railY]) {
          tube(batch,at(L,y,.59),at(R,y,.59),.023,metal,.023,8)
          for(const x of [L,R]) tube(batch,at(x,y,0),at(x,y,.59),.019,metal,.019,6)
        }
        for(let t=0;t<=12;t++) {
          const x=L+(R-L)*t/12
          tube(batch,at(x,windowSill+.103,.585),at(x,windowSill+.37,.738),.012,metal,.012,6)
          tube(batch,at(x,windowSill+.37,.738),at(x,windowSill+.63,.688),.012,metal,.012,6)
          tube(batch,at(x,windowSill+.63,.688),at(x,railY,.588),.012,metal,.012,6)
        }
      }
      edge=r
    }
    brick(wall,edge,w,lowerBand,hi)
    course=hi
  }
  brick(wall,0,w,course,h)
  eaves(wall,h,0,tower[0])
  eaves(wall,h,tower[1],w)
  wall.fixture(tower[0],tower[1],h-.14,roof,-3.9,.045,seyeongBrick,brickKind,seyeongBrickBond)
  eaves(wall,roof,tower[0],tower[1])
  const center=(tower[0]+tower[1])*.5, y=h+1.02
  const loop=(j:number,radius:number,d:number)=>{
    const a=j*Math.PI/12
    return at(center+Math.cos(a)*radius,y+Math.sin(a)*radius,d)
  }
  for(let j=0;j<24;j++) {
    batch.tri(at(center,y,.061),loop(j,.435,.061),loop(j+1,.435,.061),dimGlazing,normal,22)
    batch.quad(loop(j,.431,.073),loop(j,.482,.073),loop(j+1,.482,.073),loop(j+1,.431,.073),flashing,normal,6)
  }
  const aerial=tower[0]+.44
  const aerialMetal=new Color('#545a54')
  tube(batch,at(aerial,roof,-1.68),at(aerial-.11,roof+1.08,-1.57),.015,aerialMetal,.015,6)
  for(const [rise,span] of [[.14,.62],[.46,.85],[.79,1.09]] as const) {
    tube(batch,at(aerial-span,roof+rise,-1.60),at(aerial+span,roof+rise+.035,-1.62),.010,aerialMetal,.010,5)
  }
  for(const x of [w*.384,w*.801]) tube(batch,at(x,.14,.09),at(x,h-.12,.09),.036,rainTrack,.036,8)
}

export function drawSeyeongEnd(batch:GeometryBatch,bottom:number,eave:number,ridgeAt:number,roofY:(x:number,z:number)=>number) {
  const [[a,z],[b,d]]=seyeongEnd
  const span=Math.hypot(b-a,d-z)
  const wall=new Wall(batch,[a,bottom,z],[b,bottom,d],[(z-d)/span,0,(b-a)/span],eave-bottom)
  const {width:w,height:h}=wall
  const center=w*.53
  let last=0
  for(let floor=0;floor<3;floor++) {
    const low=h-1.47-(2-floor)*2.86,high=low+.73
    brick(wall,0,w,last,low)
    brick(wall,0,center-.39,low,high)
    brick(wall,center+.39,w,low,high)
    windowInBrick(wall,center-.39,center+.39,low,high,3)
    last=high
  }
  brick(wall,0,w,last,h)
  const bank=w*.63
  for(let i=0;i<9;i++) {
    const x=bank+i*.28
    wall.fixture(x,x+.202,.66,.98,-.021,.146,new Color('#857e6d'))
    wall.fixture(x+.021,x+.18,.714,.883,.145,.162,new Color('#bbb4a5'))
  }
  wall.fixture(bank-.11,w-.31,.428,.495,.038,.155,rainTrack)
  wall.fixture(bank-.046,bank+.014,.48,1.68,.053,.142,rainTrack)
  const outside:Normal=[(z-d)/span,0,(b-a)/span]
  const ridge:Point=[a+(b-a)*ridgeAt,z+(d-z)*ridgeAt]
  const edge=(p:readonly [number,number],lift:number,depth:number):Vertex=>
    [p[0]+outside[0]*depth,roofY(...p)+lift,p[1]+outside[2]*depth]
  for(const [start,end] of [[[a,z],ridge],[ridge,[b,d]]] as const) {
    batch.quad(edge(start,-.093,.27),edge(end,-.093,.27),edge(end,.022,.27),edge(start,.022,.27),metal,outside,6)
    batch.quad(edge(start,.022,.27),edge(end,.022,.27),edge(end,.022,-.023),edge(start,.022,-.023),dark,up,6)
  }
}

export function drawSeyeongStreet(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const gray=new Color('#b3b1ab'), band=new Color('#858481'), asphalt=new Color('#777775')
  const paint=new Color('#e1ded1'), blue=new Color('#4386b2'), yellow=new Color('#bfa044')
  const strip=(a:number,b:number,l:number,r:number,lift:number,tint:Color,kind:number)=>
    pave([seyeongPoint(a,seyeongSidewalkEdge(a)+l),seyeongPoint(b,seyeongSidewalkEdge(b)+l),
      seyeongPoint(b,seyeongSidewalkEdge(b)+r),seyeongPoint(a,seyeongSidewalkEdge(a)+r)],lift,tint,kind)
  const ground=(u:number,d:number,lift:number):Vertex=>{
    const [x,z]=seyeongPoint(u,d)
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  const [p,q]=[seyeongPoint(0,0),seyeongPoint(0,1)]
  const outward:Normal=[q[0]-p[0],0,q[1]-p[1]]
  const first=seyeongWalk.near,last=seyeongWalk.far
  for(let a=first;a<last-.001;a+=.31) {
    const b=Math.min(a+.31,last),ad=seyeongSidewalkEdge(a),bd=seyeongSidewalkEdge(b)
    strip(a,b,-seyeongWalk.width,0,seyeongWalk.lift,gray,kuCampusBlockPavers)
    batch.quad(ground(a,ad,.066),ground(b,bd,.066),ground(b,bd,seyeongWalk.lift),ground(a,ad,seyeongWalk.lift),band,outward,21,1)
  }
  for(let a=-.99;a<last-.58;a+=3.26) strip(a,a+.44,-seyeongWalk.width,-.04,seyeongWalk.lift+.008,band,kuCampusBlockPavers)
  for(let a=.12;a<18.22;a+=.39) strip(a,Math.min(a+.39,18.26),0,4.72,seyeongWalk.parkingLift,asphalt,kuRoadAsphalt)
  for(const [i,{u,width}] of seyeongStalls.entries()) {
    const end=u+width
    const lift=seyeongWalk.parkingLift+.013
    if(i===0) {
      strip(u+.04,end-.04,.23,4.57,lift-.006,blue,kuRoadAsphalt)
      for(let d=.34;d<4.5;d+=.52) {
        const edge=seyeongSidewalkEdge(u)
        pave([seyeongPoint(u+.06,edge+d),seyeongPoint(u+.78,edge+d+.32),seyeongPoint(u+.78,edge+d+.44),seyeongPoint(u+.06,edge+d+.12)],
          lift,paint,kuRoadPaint)
      }
      const center=u+width*.62
      const decal=(shape:Point[])=>pave(shape.map(([s,d])=>seyeongPoint(s,d)),lift+.004,paint,kuRoadPaint)
      drawWheelchairRoadMark((x,y)=>[center-x*1.6,seyeongSidewalkEdge(center)+2.54+y*1.6],decal,([a,b],[c,d],w)=>{
        const length=Math.hypot(c-a,d-b),x=(b-d)*w*.8/length,z=(c-a)*w*.8/length
        decal([[a+x,b+z],[c+x,d+z],[c-x,d-z],[a-x,b-z]])
      })
    }
    strip(u-.045,u+.045,.13,4.58,lift,paint,kuRoadPaint)
    strip(u,end,4.53,4.62,lift,paint,kuRoadPaint)
    for(const offset of [.57,width-.54]) {
      const c=u+offset
      const d=seyeongSidewalkEdge(c)+.30
      const [x,z]=seyeongPoint(c,d)
      const y=geo.meshHeight(x,z)+seyeongWalk.parkingLift
      const v=(s:number,t:number,rise:number):Vertex=>{
        const [px,pz]=seyeongPoint(s,t)
        return [px,y+rise,pz]
      }
      const stock=new Wall(batch,v(c-.24,d+.075,0),v(c+.24,d+.075,0),outward,.092)
      stock.fixture(0,.48,0,.092,-.15,0,dark)
      stock.fixture(.133,.347,.071,.094,-.137,.005,yellow)
    }
  }
  strip(18.211,18.309,.13,4.58,seyeongWalk.parkingLift+.013,paint,kuRoadPaint)
  const drain=new Color('#454643')
  for(let u=.16;u<18.20;u+=.44) {
    strip(u,u+.415,.018,.114,seyeongWalk.parkingLift+.017,drain,6)
    for(let t=.022;t<.4;t+=.048) strip(u+t,u+t+.011,.025,.103,seyeongWalk.parkingLift+.020,band,6)
  }
  pave([seyeongPoint(-1.79,.25),seyeongPoint(19.3,.25),seyeongPoint(19.3,2.38),seyeongPoint(-1.79,2.38)],.087,
    new Color('#6d684d'),0)
  const bark=new Color('#594e3d')
  for (const [index,{point:[x,z],height}] of seyeongPines.entries()) {
    const y=geo.meshHeight(x,z)+.10
    tube(batch,[x,y,z],[x+.08,y+height*.92,z-.07],.115,bark,.042,8)
    for(let tier=0;tier<6;tier++) {
      const h=height*(.28+.113*tier)
      const span=height*(.265-.031*tier)
      for(let arm=0;arm<4;arm++) {
        const angle=index*1.57+tier*.77+arm*Math.PI/2
        const reach=span*(.86+.17*Math.sin(arm*2.97+tier*1.8))
        const cx=x+Math.cos(angle)*reach,cz=z+Math.sin(angle)*reach
        const point:Vertex=[cx,y+h+.16,cz]
        tube(batch,[x,y+h-.13,z],point,.033,bark,.014,6)
        drawClippedCrown(batch,point,span*.57,height*.067,index*13+tier*7+arm)
      }
    }
    drawClippedCrown(batch,[x+.075,y+height*.944,z-.07],height*.099,height*.073,index+5)
  }
  // The paved access bends around the planting strip into the shared forecourt.
  const court:Point[]=[[-213.4,-219.81],[-211.44,-219.10],[-207.10,-215.82],[-208.47,-214.1],[-213.00,-217.03]]
  pave(court,.129,gray,kuCampusBlockPavers)
  const fenceGreen=new Color('#488455')
  const {near,far,depth}=seyeongFence
  for(let a=near;a<far-.001;a+=1.98) {
    const b=Math.min(a+1.98,far)
    for(const u of [a,b]) tube(batch,ground(u,depth,.12),ground(u,depth,1.41),.029,fenceGreen,.029,6)
    for(const y of [.49,.675,.86,1.045,1.23,1.399]) {
      tube(batch,ground(a,depth,y),ground(b,depth,y),.009,fenceGreen,.009,5)
    }
    for(let u=a+.138;u<b-.062;u+=.138) tube(batch,ground(u,depth,.49),ground(u,depth,1.399),.008,fenceGreen,.008,5)
    batch.quad(ground(a,depth,.065),ground(b,depth,.065),ground(b,depth,.466),ground(a,depth,.466),concrete,outward,21,1)
  }
}
