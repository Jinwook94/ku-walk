import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { unchouEntrance, unchouPoint, unchouPorticoHeight, unchouRoad, unchouRoadEdge, unchouRoadRail } from './ku-unchou-layout'
import { drawClippedCrown } from './ku-library-walk'
import { kuCampusBlockPavers } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,pigment:Color,kind:number)=>void

const whiteStone=new Color('#aba9a4')
const westStone=new Color('#a6a49d')
const darkStone=new Color('#737372')
const liner=new Color('#a9a7a1')
const steel=new Color('#4a5253')
const shadow=new Color('#34393b')
const brightGlass=new Color('#4d6778')
const shadeGlass=new Color('#34484e')
const recessBlue=new Color('#354f5f')
const basementGlass=new Color('#384344')
const ceiling=new Color('#bcb8aa')
const pavement=new Color('#aeaaa2')
const band=new Color('#6d706e')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const stoneKind=66
const datum=unchouEntrance.floor
const elevation=[1.00,4.73,8.21,11.63,15.05,18.50,21.95,25.36,28.50]
const e=unchouEntrance

function pane(wall:Wall,left:number,right:number,bottom:number,top:number,tint:Color,parts:number) {
  wall.entrance(left,right,bottom,top,.23,liner,liner)
  const width=right-left
  for(let i=0;i<parts;i++) {
    const col=left+width*i/parts, limit=left+width*(i+1)/parts
    if(i>0) wall.fixture(col-.056,col+.056,bottom,top,-.24,.018,whiteStone,stoneKind)
    wall.fixture(col+.058,limit-.059,bottom+.063,top-.059,-.218,-.141,steel)
    wall.glass(col+.113,limit-.113,bottom+.168,top-.118,tint,1,-.128,2.88)
    wall.surface(col+.108,limit-.106,bottom+.342,bottom+.377,steel,-.105,6)
  }
  wall.fixture(left-.045,right+.045,bottom-.107,bottom+.026,-.22,.059,liner,stoneKind)
}

function regularCourse(wall:Wall,centers:readonly number[],level:number,pitch:number,left:number,right:number,shape:readonly number[],finish:Color) {
  const bottom=level+pitch*.16,top=level+pitch*.76
  wall.surface(left,right,level,bottom,finish,0,stoneKind)
  wall.surface(left,right,top,level+pitch+.001,finish,0,stoneKind)
  let previous=left
  for(const [i,center] of centers.entries()) {
    const panes=shape[i]??2
    const half=Math.min((right-left)/centers.length*.385,panes*.414)
    const a=center-half,b=center+half
    wall.surface(previous,a,bottom,top,finish,0,stoneKind)
    pane(wall,a,b,bottom,top,i%3===0?shadeGlass:brightGlass,panes)
    previous=b
  }
  wall.surface(previous,right,bottom,top,finish,0,stoneKind)
}

export function drawUnchouWall(wall:Wall,start:Point,end:Point,bottom:number) {
  const {width:w,height:h}=wall
  const northEast=start[0]===-83.2
  const northMiddle=start[0]===-99.8
  const northWest=start[0]===-122.7
  const westReturn=start[0]===-138.3
  const frontReturn=end[0]===-83.2 || start[0]===-67.1
  const core=start[0]===-119.4 || start[0]===-94.9
  if(!(northEast||northMiddle||northWest||westReturn||frontReturn||core)) return false
  const finish=northWest||westReturn?westStone:whiteStone
  const y=(abs:number)=>abs+datum-bottom
  if(core) {
    const gap=w*.55
    wall.surface(0,gap,0,h,darkStone,0,stoneKind)
    wall.surface(gap,w,0,y(1.08),darkStone,0,stoneKind)
    wall.surface(gap,w,h-.75,h,darkStone,0,stoneKind)
    wall.entrance(gap,w-.026,y(1.08),h-.75,.16,darkStone,liner)
    for(let a=y(1.09);a<h-.77;a+=3.29) {
      const b=Math.min(a+3.28,h-.77)
      wall.glass(gap+.045,w-.052,a+.055,b-.041,recessBlue,3,-.15,3.23)
      wall.surface(gap+.046,w-.045,a,a+.065,steel,-.119,6)
    }
    return true
  }
  const lowGlass=northEast||northMiddle
  const columnHead=y(6.55)
  if (northEast) {
    wall.fixture(0,e.first,Math.min(0,y(.02)),columnHead,-.051,.075,liner,stoneKind)
    wall.fixture(e.last,e.last+.76,Math.min(0,y(.02)),columnHead,-.07,.09,liner,stoneKind)
  }
  if(frontReturn) {
    const columns=Math.max(2,Math.floor(w/2.7))
    for(let i=0;i<=columns;i++){
      const center=i*w/columns
      wall.fixture(Math.max(0,center-.37),Math.min(w,center+.37),Math.min(0,y(.22)),columnHead,-.52,.065,liner,stoneKind)
    }
    if(start[0]===-67.1) wall.glass(.07,w-.07,y(.48),columnHead-.051,shadeGlass,3,-.53,2.88)
  }
  if(lowGlass) {
    const startGlass=northEast?e.last+.76:.24
    const endGlass=northMiddle?w*.67:w-.09
    wall.surface(startGlass,endGlass,Math.min(0,y(.06)),y(.51),darkStone,0,stoneKind)
    const count=Math.max(2,Math.round((endGlass-startGlass)/3.56))
    for(let i=0;i<count;i++){
      const l=startGlass+(endGlass-startGlass)*i/count,r=startGlass+(endGlass-startGlass)*(i+1)/count
      wall.fixture(l,l+.384,y(.38),columnHead,-.063,.111,liner,stoneKind)
      wall.glass(l+.41,r-.04,y(.50),columnHead-.105,shadeGlass,4,-.067,1.74)
      wall.surface(l+.41,r-.04,y(.50),y(1.68),basementGlass,-.052,22,.5)
    }
    if(endGlass<w-.10) {
      const actual=Math.max(0,y(.56))
      wall.surface(endGlass,w,0,actual,finish,0,stoneKind)
      regularCourse(wall,[endGlass+(w-endGlass)*.26,endGlass+(w-endGlass)*.76],actual,columnHead-actual,
        endGlass,w,[1,1],finish)
    }
  } else if(!frontReturn) {
    wall.surface(0,w,0,Math.max(0,y(2.55)),darkStone,0,stoneKind)
    const floor=Math.max(0,y(2.55))
    const count=Math.max(3,Math.round(w/3.9))
    const centers=Array.from({length:count},(_,i)=>(i+.53)*w/count)
    regularCourse(wall,centers,floor,columnHead-floor,0,w,[1,2,2,2,2,1],finish)
  }

  wall.fixture(0,w,columnHead-.215,columnHead+.10,-.11,.14,liner,stoneKind)
  const count=northWest?6:northMiddle?8:Math.max(2,Math.round(w/3.7))
  const centers=Array.from({length:count},(_,i)=>(i+.5)*w/count)
  const highGallery=northWest||westReturn
  const galleryStart=northWest?w*.365:0
  const galleryEnd=northWest?w:w*.72
  for(let row=2;row<elevation.length-1;row++) {
    const level=row===2?columnHead+.10:y(elevation[row])
    const next=Math.min(y(elevation[row+1]),h-.38)
    if(next-level<.31) continue
    if(highGallery && (row===4||row===5)) {
      const glassY=y(elevation[4])+.08,roofY=y(elevation[6])-.05
      if(row===4) {
        const length=galleryEnd-galleryStart
        wall.deck(galleryStart,galleryEnd,glassY,-2.65,.083,liner,stoneKind)
        wall.deck(galleryStart,galleryEnd,roofY,-2.65,.077,ceiling,stoneKind,down)
        wall.glass(galleryStart+.22,galleryEnd-.09,glassY+.09,roofY-.085,shadeGlass,4,-2.55,3.36)
        const columns=Math.round(length/3.7)
        for(let i=0;i<=columns;i++) {
          const x=galleryStart+i*length/columns
          wall.fixture(Math.max(galleryStart,x-.234),Math.min(galleryEnd,x+.234),glassY,roofY,-.61,.072,liner,stoneKind)
        }
        wall.glass(galleryStart+.44,galleryEnd-.18,glassY+.05,glassY+.91,recessBlue,1,-.022,.87)
      }
      if(galleryStart>0) regularCourse(wall,centers.filter(x=>x<galleryStart),level,next-level,0,galleryStart,[2,1],finish)
      if(galleryEnd<w) regularCourse(wall,centers.filter(x=>x>galleryEnd),level,next-level,galleryEnd,w,[2,2],finish)
      continue
    }
    regularCourse(wall,centers,level,next-level,0,w,northMiddle?[2,2,3,3,3,2,2,2]:[],finish)
  }
  wall.surface(0,w,Math.min(h-.38,y(elevation.at(-1)!)),h,finish,0,stoneKind)
  wall.fixture(0,w,h-.125,h+.013,-.17,.062,liner,stoneKind)
  return true
}

export function drawUnchouPortico(batch:GeometryBatch,geo:Geography,pave:Pave,storefrontCount:number) {
  const upFace=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=unchouPoint(u,d)
    return [x,y,z]
  }
  const floor=(u:number,d:number,lift=0):Vertex=>{
    const [x,z]=unchouPoint(u,d)
    const mix=Math.max(0,Math.min(1,(d+3.03)/2.26))
    const ground=geo.meshHeight(...unchouPoint(u,-3.03))+.17
    return [x,ground+(unchouPorticoHeight(u,d)-ground)*mix+lift,z]
  }
  const strip=(a:number,b:number,c:number,d:number,h:number,tint:Color)=>
    batch.quad(floor(a,c,h),floor(b,c,h),floor(b,d,h),floor(a,d,h),tint,up,stoneKind)
  for(let d=-3.03;d<e.back+.5;d+=.39) {
    const next=Math.min(e.back+.5,d+.39)
    strip(.31,7.11,d,next,0,pavement)
    for(const u of [.44,1.57,2.72,3.88,5.03,6.19,6.96]) strip(u,u+.104,d,next,.009,band)
  }
  for(let d=-2.56;d<e.back;d+=2.72) strip(.31,7.11,d,d+.107,.010,band)

  batch.quad(upFace(.24,0,e.soffit),upFace(.24,e.back,e.soffit),upFace(7.15,e.back,e.soffit),upFace(7.15,0,e.soffit),
    ceiling,down,65)
  for (let d=1.1;d<e.back;d+=1.97) for(const u of [1.57,4.02,6.31]) {
    tube(batch,upFace(u,d,e.soffit-.024),upFace(u,d,e.soffit+.023),.085,shadow,.084,9)
    tube(batch,upFace(u,d,e.soffit-.029),upFace(u,d,e.soffit-.025),.059,ceiling,.059,9)
  }
  const [x,z]=unchouPoint(6.64,0),[qx,qz]=unchouPoint(6.64,e.back)
  const length=Math.hypot(qx-x,qz-z)
  const side:Normal=[(qz-z)/length,0,(x-qx)/length]
  const base=e.floor
  const glassSide=new Wall(batch,[x,base,z],[qx,base,qz],side,e.soffit-base)
  const sideHeight=e.soffit-base
  glassSide.glass(.28,glassSide.width,2.41,sideHeight-.14,shadeGlass,3,.014,1.64)
  glassSide.glass(.18,3.00,.25,2.38,shadeGlass,1,.014,1.11)
  glassSide.glass(6.66,glassSide.width,.25,2.38,shadeGlass,1,.014,1.11)
  glassSide.shopfront(3.02,6.64,.245,2.39,4.68,1.69,steel,shadeGlass,.037)
  glassSide.fixture(2.95,6.73,2.33,2.49,-.012,.44,shadow)
  glassSide.fixture(3.03,3.095,.21,2.39,.02,.45,steel)
  glassSide.fixture(6.55,6.617,.21,2.39,.02,.45,steel)
  const label=plateSign(batch,4.20,6.92,unchouPorticoHeight(4.20,6.92))
  label.fixture(.02,.66,0,.98,-.13,.045,darkStone,stoneKind)
  label.signFace(anamSign('unchouEntrance',storefrontCount),.54,.32,.34,.66,.052)
  const [a,b]=unchouPoint(.31,e.back),[c,d]=unchouPoint(7.04,e.back)
  const distance=Math.hypot(c-a,d-b)
  const back=new Wall(batch,[a,base,b],[c,base,d],[(d-b)/distance,0,(a-c)/distance],sideHeight)
  for(let i=0;i<11;i++) back.surface(0,back.width,i*sideHeight/11,(i+1)*sideHeight/11,i%2===0?darkStone:liner,-.18,stoneKind)
  const [u0,v0]=unchouPoint(.16,-.84),[u1,v1]=unchouPoint(.16,e.back+.45)
  const left=new Wall(batch,[u0,base,v0],[u1,base,v1],[-side[0],0,-side[2]],sideHeight)
  for (const center of [1.05,4.1,7.18,10.74]) {
    left.fixture(center-.226,center+.227,-.42,sideHeight,-.23,.234,liner,stoneKind)
  }
  const fill=(a:number,b:number,c:number,d:number,h:number,tint:Color,kind=kuCampusBlockPavers)=>
    pave([unchouPoint(a,c),unchouPoint(b,c),unchouPoint(b,d),unchouPoint(a,d)],h,tint,kind)
  fill(-7.7,.30,-3.7,-.15,.198,pavement)
  fill(7.10,25.2,-3.70,-.18,.197,pavement)
  const darkRail=new Color('#45494a')
  for(const [begin,end] of [[-7.2,.32],[7.13,25.0]]) {
    for(let a=begin;a<end;a+=1.85) {
      const b=Math.min(end,a+1.85)
      for(const h of [.23,.52,.83]) tube(batch,floor(a,-3.26,h),floor(b,-3.26,h),.023,darkRail)
      tube(batch,floor(a,-3.26,.015),floor(a,-3.26,.89),.038,darkRail)
    }
    tube(batch,floor(end,-3.26,.015),floor(end,-3.26,.89),.038,darkRail)
  }
  for(const u of [8.6,10.4,12.3,14.7,16.35,19.92,21.36,22.65,24.12]) {
    const [x,z]=unchouPoint(u,-.78)
    const ground=geo.meshHeight(x,z)
    drawClippedCrown(batch,[x,ground+.51,z],.69,.51,Math.floor(u*5))
  }
}

function plateSign(batch:GeometryBatch,u:number,d:number,y:number) {
  const [x,z]=unchouPoint(u,d),[px,pz]=unchouPoint(u+.69,d)
  const length=Math.hypot(px-x,pz-z)
  return new Wall(batch,[x,y,z],[px,y,pz],[(pz-z)/length,0,(x-px)/length],1.05)
}

export function drawUnchouRoadside(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const paint=new Color('#a7a9a7')
  const hedge=new Color('#726b5d')
  const darkRail=new Color('#49504f')
  const bark=new Color('#625645')
  for(let i=1;i<unchouRoad.length;i++){
    const a=unchouRoad[i-1],b=unchouRoad[i]
    const first=(d:number)=>unchouRoadEdge(i-1,d)
    const last=(d:number)=>unchouRoadEdge(i,d)
    const point=(t:number,d:number):Point=>{
      const p=first(d),q=last(d)
      return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
    }
    const at=(t:number,d:number,level:number):Vertex=>{
      const [x,z]=point(t,d)
      return [x,geo.meshHeight(x,z)+level,z]
    }
    const meters=Math.hypot(b[0]-a[0],b[1]-a[1])
    for(let u=0;u<meters;u+=1.48){
      const v=Math.min(meters,u+1.48),s=u/meters,t=v/meters
      pave([point(s,3.29),point(t,3.29),point(t,5.85),point(s,5.85)],.213,paint,kuCampusBlockPavers)
      pave([point(s,3.26),point(t,3.26),point(t,3.43),point(s,3.43)],.222,pavement,stoneKind)
      pave([point(s,5.86),point(t,5.86),point(t,6.58),point(s,6.58)],.214,hedge,6)
      tube(batch,at(s,unchouRoadRail,.18),at(s,unchouRoadRail,1.06),.035,darkRail)
      for(const h of [.41,.72,1.03]) tube(batch,at(s,unchouRoadRail,h),at(t,unchouRoadRail,h),.021,darkRail)
      if(i>=2 && i<=4 && Math.floor(u/1.48)%3===1) {
        const root=at(s,6.65,.10)
        const crown=(h:number,x=0,z=0):Vertex=>[root[0]+x,root[1]+h,root[2]+z]
        const height=3.65+((i+u)%3)*.57
        tube(batch,root,crown(height,.18,.11),.092,bark,.038,8)
        for(const [j,layer] of [.52,.65,.77,.89].entries()) {
          const angle=i*1.9+j*2.4+u
          const reach=(1.3-layer*.56)
          const leaf=crown(height*layer,Math.cos(angle)*reach,Math.sin(angle)*reach)
          tube(batch,crown(height*layer-.76,.14,.04),leaf,.039,bark,.012,7)
          drawClippedCrown(batch,leaf,.91,.35,Math.floor(u+3*i+j))
        }
        drawClippedCrown(batch,crown(height,.18,.11),.83,.46,Math.floor(u)+i)
      }
    }
  }
}
