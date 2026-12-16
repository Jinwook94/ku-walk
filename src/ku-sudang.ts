import { Color, ShapeUtils, Vector2 } from 'three'
import { drawSongrim } from './ku-songrim'
import { anamSign } from './anam-signs'
import type { Building, Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import {
  songrimHinge, songrimLeaf, sudangAlong, sudangBollards, sudangBridge, sudangBridgeGrade, sudangCrown, sudangDeck, sudangDoor, sudangLocal, sudangLowerPath,
  sudangOut, sudangPoint, sudangTables, sudangTerrace, sudangWidth,
} from './ku-sudang-layout'

type At = (u:number,d:number,y:number)=>Vertex

const pale=new Color('#b4b2a8')
const rough=new Color('#aaa99f')
const roof=new Color('#65686a')
const copper=new Color('#514740')
const copperTrim=new Color('#423b36')
const dark=new Color('#3d4241')
const glass=new Color('#4b6471')
const groundGlass=new Color('#3b514e')
const paleRail=new Color('#929999')
const railGlass=new Color('#889e9c')
const paving=new Color('#adaca3')
const lawn=new Color('#728544')
const court=new Color('#4c6953')
const net=new Color('#3b5947')
const edgeWhite=new Color('#c4c7ba')
const doorLow=.145, doorTop=2.92, balcony=3.27, fascia=6.71, roofTop=7.87
const up:Normal=[0,1,0]

function frontFacade(batch:GeometryBatch,glazing:GeometryBatch,wall:Wall,at:At,geo:Geography) {
  const width=wall.width
  const door=width-sudangDoor.center
  const end=36.86
  const glassLeft=8.43
  wall.surface(0,width,doorTop,roofTop,rough,0,21,9.35)
  wall.surface(0,glassLeft,-.28,doorTop,rough,0,21,9.35)
  wall.surface(end,width,-.28,doorTop,rough,0,21,9.35)
  wall.surface(glassLeft,end,-.28,doorLow,rough,0,21,9.35)
  wall.fixture(0,7.28,roofTop,sudangCrown,-7.75,.12,rough,21,9.35)
  wall.fixture(7.28,11.68,roofTop,sudangCrown-.38,-8.9,.062,rough,21,9.35)
  wall.fixture(36.91,42.61,roofTop,sudangCrown-.75,-6.19,-.43,rough,21,9.35)
  wall.fixture(7.99,width+.56,fascia,roofTop,-1.58,1.47,copper,6)
  wall.fixture(7.99,width+.56,fascia-.11,fascia+.01,-1.56,1.50,copperTrim,6)
  wall.fixture(7.99,width+.56,balcony-.52,balcony,-.19,1.47,copper,6)
  wall.fixture(7.93,8.33,balcony-.52,roofTop,-.19,1.475,copper,6)
  for(let u=8.14;u<width+.45;u+=.256) {
    wall.surface(u,u+.016,fascia+.025,roofTop-.016,copperTrim,1.473,6)
    wall.surface(u,u+.015,balcony-.50,balcony-.028,copperTrim,1.473,6)
  }
  wall.glass(glassLeft,end,3.37,fascia-.15,glass,1,.046,2.40)
  wall.surface(glassLeft,end,5.93,5.977,dark,.065,6)
  const insertLeft=15.25,insertRight=27.75,insertWidth=insertRight-insertLeft
  wall.surface(insertLeft,insertRight,3.47,5.92,new Color('#718382'),.071,22,1.86)
  for(let i=0;i<=16;i++) {
    const u=insertLeft+i*insertWidth/16
    wall.fixture(u-.036,u+.036,3.47,5.92,0,.099,dark)
  }
  for(const y of [3.47,4.02,5.92]) wall.fixture(insertLeft,insertRight,y-.028,y+.029,0,.101,dark,6)
  songrimFront(batch,glazing,wall,at,door,glassLeft,end)
  for(const [a,b] of [[1.36,4.98],[5.1,8.03],[39.07,41.92]]) {
    wall.glass(a,b,.57,doorTop-.07,glass,1,.048,1.28)
  }
  for(const [a,b] of [[2.4,5.2],[38.5,41.44]]) {
    wall.glass(a,b,3.74,5.69,glass,2,.048,2.2)
    wall.fixture(a-.07,b+.07,3.68,3.75,0,.108,pale,21)
  }
  wall.deck(8.4,width+.50,balcony,-.10,1.4,copperTrim,21)
  wall.surface(8.51,width+.42,balcony+.084,balcony+1.03,railGlass,1.433,12)
  wall.fixture(8.51,width+.42,balcony+1.04,balcony+1.077,1.402,1.47,paleRail)
  for(let u=8.52;u<width+.42;u+=1.37) {
    wall.fixture(u,u+.029,balcony,balcony+1.062,1.411,1.463,paleRail)
  }

  const count=geo.data.storefronts?.length ?? 0
  wall.signFace(anamSign('sudangSamYang',count),6.51,.55,3.68,8.94,.136)
  wall.signFace(anamSign('sudangFacultyHouse',count),5.48,.55,3.17,8.36,.136)
  wall.signFace(anamSign('sudangSongrim',count),1.43,.24,door,2.52,.101)
}

function songrimFront(batch:GeometryBatch,glazing:GeometryBatch,wall:Wall,at:At,door:number,left:number,right:number) {
  const half=sudangDoor.width*.5
  const head=doorTop-.39
  const handle=(u:number,depth:number)=>wall.fixture(u-.016,u+.016,.53,1.88,depth+.024,depth+.089,paleRail,6)
  wall.translucentPane(glazing,left,right,head+.03,doorTop-.021,groundGlass,.053,.35)
  wall.fixture(left,right,head-.029,head+.031,-.024,.079,dark,6)
  wall.fixture(left,right,doorTop-.037,doorTop+.025,-.022,.079,dark,6)
  wall.fixture(left,right,doorLow,doorLow+.046,-.016,.077,dark,6)
  for(const [a,b] of [[left,door-half],[door+half,right]]) {
    const count=Math.round((b-a)/.83)
    for(let i=0;i<count;i++) {
      const l=a+(b-a)*i/count,r=a+(b-a)*(i+1)/count
      wall.translucentPane(glazing,l+.034,r-.034,doorLow+.048,head-.031,groundGlass,.049,.26)
      wall.fixture(l-.022,l+.024,doorLow,doorTop,-.022,.075,dark,6)
    }
    wall.fixture(b-.023,b+.022,doorLow,doorTop,-.022,.075,dark,6)
  }
  for(const i of [0,1,3]) {
    const a=door-half+i*songrimLeaf,b=a+songrimLeaf
    wall.translucentPane(glazing,a+.047,b-.047,doorLow+.108,head-.072,groundGlass,.056,.29)
    wall.fixture(a+.012,a+.074,doorLow+.017,head,-.026,.093,dark,6)
    wall.fixture(b-.064,b-.010,doorLow+.017,head,-.026,.093,dark,6)
    wall.fixture(a+.050,b-.052,doorLow+.02,doorLow+.109,-.026,.093,dark,6)
    wall.fixture(a+.05,b-.052,head-.076,head,-.026,.093,dark,6)
    handle(i===0?b-.077:a+.080,.073)
  }
  const hinge=at(songrimHinge+.027,.024,doorLow)
  const end=at(songrimHinge+.087,-songrimLeaf+.033,doorLow)
  const leaf=new Wall(batch,hinge,end,[sudangAlong[0],0,sudangAlong[1]],head-doorLow)
  const w=leaf.width,h=leaf.height
  leaf.fixture(0,.058,.022,h,-.029,.027,dark,6)
  leaf.fixture(w-.060,w,.022,h,-.029,.027,dark,6)
  leaf.fixture(.051,w-.052,.022,.109,-.027,.028,dark,6)
  leaf.fixture(.051,w-.052,h-.077,h,-.027,.028,dark,6)
  leaf.translucentPane(glazing,.061,w-.066,.11,h-.079,groundGlass,.010,.24)
  leaf.fixture(w-.102,w-.066,.425,1.71,-.064,.072,paleRail,6)
}

function terrace(batch:GeometryBatch,wall:Wall,at:At,terrain:(x:number,z:number)=>number,floor:number) {
  const t=sudangTerrace,b=sudangBridge
  wall.fixture(t.left,t.right,-.47,-.12,0,t.front,pale,21,1)
  wall.deck(t.left,t.right,0,0,t.front,lawn,76)
  wall.deck(t.left,t.right,.012,0,1.45,paving,21)
  const center=sudangDoor.center
  for(const [left,right,back,front] of [[t.left,t.right,t.front-1.94,t.front],[t.left,t.left+.46,0,t.front],[t.right-.46,t.right,0,t.front]]) {
    wall.deck(left,right,.017,back,front,paving,21)
  }
  for(let d=0;d<t.front;d+=.79) {
    const end=Math.min(d+.79,t.front)
    for(const [l,r] of [[-1.43,0],[0,1.43],[-2.61,-2.18],[-2.03,-1.62],[1.62,2.03],[2.18,2.61]]) {
      const gap=Math.abs(l)>1.5?.106:Math.abs(r)>1.5?.106:.012
      const y0=d<1.94?.147*(1-d/1.94):.024
      const y1=end<1.94?.147*(1-end/1.94):.024
      batch.quad(at(center+l,d,y0),at(center+r,d,y0),at(center+r,end-gap,y1),at(center+l,end-gap,y1),paving,up,21,1,r-l,end-d)
    }
  }
  for(let d=b.start;d<b.landing;d+=.72) {
    const next=Math.min(d+.72,b.landing)
    const level=sudangBridgeGrade(d,terrain)-floor
    const finish=sudangBridgeGrade(next,terrain)-floor
    for(const [left,right] of [[b.left,center],[center,b.right]]) {
      batch.quad(at(left,d,level),at(right,d,level),at(right,next-.009,finish),at(left,next-.009,finish),paving,up,21,1,right-left,next-d)
    }
  }
  wall.fixture(b.left,b.right,-.53,-.075,b.start,b.end,pale,21,1)
  for(const u of [b.left+.31,b.right-.31]) {
    for(const d of [36.37,43.83]) {
      const [x,z]=sudangPoint(u,d)
      const bottom=terrain(x,z)-floor-.16
      wall.fixture(u-.24,u+.24,bottom,-.43,d-.25,d+.25,pale,21,1)
    }
  }

  const railing=(u0:number,d0:number,u1:number,d1:number)=>{
    const count=Math.ceil(Math.hypot(u1-u0,d1-d0)/1.63)
    const p=(t:number,h:number)=>at(u0+(u1-u0)*t,d0+(d1-d0)*t,h)
    for(const y of [.23,.47,.71,1.07]) tube(batch,p(0,y),p(1,y),y>1?.036:.017,dark,undefined,6)
    for(let i=0;i<=count;i++) tube(batch,p(i/count,0),p(i/count,1.07),.027,dark,undefined,6)
  }
  railing(t.left,0,t.left,t.front)
  railing(t.right,0,t.right,t.front)
  railing(t.left,t.front,b.left,t.front)
  railing(b.right,t.front,t.right,t.front)
  railing(b.left+.036,b.start,b.left+.036,b.end)
  railing(b.right-.036,b.start,b.right-.036,b.end)

  for(const [left,right] of [[t.left+.17,t.left+1.43],[t.right-1.43,t.right-.17]]) {
    wall.fixture(left,right,-.013,.20,.7,9.15,pale,21,1)
    const soil=new Color('#51543d')
    const green=new Color('#59723c')
    wall.deck(left+.12,right-.12,.204,.81,9.03,soil,20)
    for(let d=1.17;d<8.91;d+=.54) {
      const u=(left+right)*.5+.21*Math.sin(d*2.3)
      wall.round(u,d,.197,.53+.15*Math.sin(d*1.5)**2,.36,.21,green,green,71)
    }
  }

  for(const [u,d] of sudangTables) {
    const point=(a:number,b:number,y:number)=>at(u+a,d+b,y)
    tube(batch,point(0,0,.04),point(0,0,.72),.039,dark)
    for(let i=0;i<14;i++) {
      const a=i*Math.PI/7,b=(i+1)*Math.PI/7
      batch.tri(point(0,0,.741),point(Math.cos(b)*.51,Math.sin(b)*.51,.741),point(Math.cos(a)*.51,Math.sin(a)*.51,.741),dark,up,6)
    }
    for(const angle of [.17,1.82,3.28,4.91]) {
      const dx=Math.cos(angle),dz=Math.sin(angle)
      const p=(depth:number,side:number,h:number)=>point(dx*depth-dz*side,dz*depth+dx*side,h)
      for(const side of [-.18,.18]) {
        tube(batch,p(.68,side,0),p(.69,side,.43),.014,dark,undefined,5)
        tube(batch,p(1.03,side,0),p(.99,side,.87),.014,dark,undefined,5)
        tube(batch,p(.67,side,.43),p(1.01,side,.43),.015,dark,undefined,5)
      }
      for(const side of [-.12,-.045,.045,.12]) {
        tube(batch,p(.68,side,.44),p(1.01,side,.44),.012,dark,undefined,5)
        tube(batch,p(.986,side,.49),p(1.0,side,.87),.014,dark,undefined,5)
      }
      tube(batch,p(.99,-.18,.87),p(.99,.18,.87),.018,dark,undefined,5)
    }
  }
}

function tennis(batch:GeometryBatch,wall:Wall,at:At,geo:Geography) {
  const t=sudangTerrace
  const floor=-4.66
  wall.deck(t.left,t.right,floor,0,t.front,court,8)
  wall.fixture(t.left,t.right,-.98,-.48,t.front-.48,t.front+.10,pale,21,1)
  const span=t.front
  const side=(u:number)=>new Wall(batch,at(u,0,0),at(u,span,0),
    u<1?[sudangOut[1],0,-sudangOut[0]]:[-sudangOut[1],0,sudangOut[0]],5)
  const along=new Wall(batch,at(t.left,t.front,0),at(t.right,t.front,0),[sudangOut[0],0,sudangOut[1]],5)
  const edge=(wall:Wall)=>{
    wall.fixture(0,wall.width,-1.16,-.13,-.40,.13,pale,21,1)
    wall.surface(.07,wall.width-.07,floor+.035,-1.12,net,-.095,75,1)
    const posts=Math.ceil(wall.width/10.8)
    for(let j=0;j<=posts;j++) {
      const x=wall.width*j/posts
      wall.fixture(x-.24,x+.24,floor,-.96,-.29,.15,pale,21,1)
    }
    for(const y of [floor+.57,floor+.92]) wall.fixture(0,wall.width,y,y+.034,.05,.09,dark,6)
  }
  edge(along)
  edge(side(t.left))
  const south=side(t.right)
  edge(south)
  south.signFace(anamSign('sudangFacultyHouseSingle',geo.data.storefronts?.length ?? 0),12.4,.52,16.5,-.62,.145)
  const left=9.66,right=33.43,near=10.17,far=21.14,middle=(near+far)*.5
  const mark=(a:number,b:number,c:number,d:number)=>wall.deck(a,c,floor+.009,b,d,edgeWhite,6)
  for(const d of [near,far,near+1.37,far-1.37]) mark(left,d-.032,right,d+.032)
  for(const u of [left,right,(left+right)*.5-6.40,(left+right)*.5+6.40])
    mark(u-.031,near,u+.031,far)
  mark(left+5.48,middle-.023,right-5.48,middle+.023)
  const netU=(left+right)*.5
  const panel=new Wall(batch,at(netU,near-.77,floor),at(netU,far+.77,floor),
    [-sudangOut[1],0,sudangOut[0]],1.08)
  panel.surface(0,panel.width,.059,1.03,net,0,75)
  panel.fixture(0,panel.width,1.01,1.074,-.024,.026,edgeWhite)
}

function lowerWalkway(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const {left:curb,right,back,front,lift}=sudangLowerPath
  const grade=(u:number,d:number,h=0):Vertex=>{
    const [x,z]=sudangPoint(u,d)
    return [x,terrain(x,z)+lift+h,z]
  }
  const block=new Color('#a7a098')
  const cap=new Color('#b6b1a5')
  const red=new Color('#805144')
  const reflector=new Color('#cebe9c')
  for(let d=back;d<front;d+=.66) {
    const end=Math.min(d+.66,front)
    for(let u=curb;u<right-.001;u+=.63) {
      const edge=Math.min(u+.63,right)
      batch.quad(grade(u,d),grade(u,end),grade(edge,end),grade(edge,d),block,up,60)
    }
    batch.quad(grade(curb,d,.06),grade(curb,end,.06),grade(curb+.18,end,.06),grade(curb+.18,d,.06),cap,up,21)
  }
  for(const [u,d] of sudangBollards) {
    const low=grade(u,d)
    const post=(y:number):Vertex=>[low[0],low[1]+y,low[2]]
    tube(batch,post(0),post(.58),.046,red,.039,8)
    for(const y of [.23,.43]) tube(batch,post(y),post(y+.047),.047,reflector,.043,8)
  }
}

export function drawSudang(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,building:Building) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const floor=sudangDeck(terrain)
  const at:At=(u,d,y)=>{
    const [x,z]=sudangPoint(u,d)
    return [x,floor+y,z]
  }
  const front=new Wall(batch,at(0,0,0),at(sudangWidth,0,0),[sudangOut[0],0,sudangOut[1]],sudangCrown)
  const facade=new Wall(batch,at(sudangWidth,0,0),at(0,0,0),[sudangOut[0],0,sudangOut[1]],sudangCrown)
  frontFacade(batch,glazing,facade,at,geo)
  drawSongrim(batch,at)
  terrace(batch,front,at,terrain,floor)
  tennis(batch,front,at,geo)
  lowerWalkway(batch,terrain)
  const [ring]=building[5]
  const points=Array.from({length:ring.length/2},(_,i)=>new Vector2(ring[i*2],ring[i*2+1]))
  const winding=Math.sign(ShapeUtils.area(points))
  for(const [i,a] of points.entries()) {
    const b=points[(i+1)%points.length],w=a.distanceTo(b)
    const [u,d]=sudangLocal((a.x+b.x)*.5,(a.y+b.y)*.5)
    const normal:Normal=[(b.y-a.y)*winding/w,0,(a.x-b.x)*winding/w]
    const side=new Wall(batch,[a.x,floor,a.y],[b.x,floor,b.y],normal,roofTop)
    side.surface(0,w,-8,Math.abs(d)<.26?-.12:roofTop,Math.abs(d)<.26?pale:rough,0,21,Math.abs(d)<.26?1:9.35)
    if(Math.abs(d)<.26 || w<3.8) continue
    for(const [lo,hi] of [[-5.7,-3.80],[-2.68,-.55],[.63,2.75],[3.87,6.19]]) {
      const bays=Math.max(1,Math.floor(w/(u>41?5.4:4.1)))
      for(let bay=0;bay<bays;bay++) {
        const center=w*(bay+.5)/bays
        const half=Math.min(w/bays*.29,1.25)
        side.glass(center-half,center+half,lo,hi,glass,hi-lo>2?2:1,.044,1.35)
        side.fixture(center-half-.075,center+half+.075,lo-.10,lo,0,.11,pale,21)
      }
    }
    side.fixture(0,w,roofTop-.175,roofTop,0,.12,pale,21)
  }
  const top=({x,y}:Vector2):Vertex=>[x,floor+roofTop-.03,y]
  for(const [a,b,c] of ShapeUtils.triangulateShape(points,[])) batch.tri(top(points[a]),top(points[b]),top(points[c]),roof,up,20)
}
