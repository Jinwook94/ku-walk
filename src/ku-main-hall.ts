import {drawHallSide,drawHallWindows,drawHallAttic} from './ku-hall-windows'
import { Color, ShapeUtils, Vector2 } from 'three'
import type { Building, Geography } from './geo'
import { Wall } from './gwanak-facades'
import { campusLocal, campusWorld } from './ku-campus-layout'
import { drawMainHallDormers, drawMainHallTowerRoof, mainHallCopper, mainHallRoofMaterial } from './ku-main-hall-roof'
import { drawHallApron, drawHallArch } from './ku-hall-entrance'
import { drawMainLawn } from './ku-main-hall-lawn'
import { tube } from './traffic-fixtures'
import { drawMainHallRearApproach, drawMainHallRearTower, drawMainHallRearWing } from './ku-main-hall-rear'
import { sideDoors, hallSideLanding, mainHallBack, mainHallFront, mainHallStepHeight, mainHallSteps, mainHallTowerHalf, mainHallTowerU, rearHallSill } from './ku-main-hall-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const granite=new Color('#b7ad9e')
const cutStone=new Color('#b9b5a8')
const sill=new Color('#8e8b81')
const stiles=new Color('#322e2b')
const glass=new Color('#344252')
const gutter=new Color('#424b52')
const wingEaves=12.35
const roofRise=3.72
const towerHeight=20.65
const towerHalf=mainHallTowerHalf
const towerBack=mainHallBack
const [jx,jz]=campusWorld(1,0).map((v,i)=>v-campusWorld(0,0)[i])
const [fx,fz]=campusWorld(0,1).map((v,i)=>v-campusWorld(0,0)[i])

function gothicWindow(wall:Wall,u:number,low:number,high:number,half:number,ogive:boolean) {
  const cap=ogive ? .64 : 0
  const spring=high-cap
  wall.surface(u-half-.11,u+half+.11,low-.085,spring+.09,cutStone,.037,21)
  wall.surface(u-half,u+half,low,spring,stiles,.049,6)
  wall.glass(u-half+.032,u+half-.032,low+.051,spring-.022,glass,2,.06,2)
  wall.fixture(u-half-.14,u+half+.14,low-.125,low-.062,.02,.145,sill,21)
  // Black steel casements. A deep transom separates the two banks of small panes.
  for(const d of [-.5,0,.5]){
    const x=u+d*half
    wall.surface(x-.012,x+.012,low+.05,spring-.02,stiles,.082,6)
  }
  for(const t of [.24,.48,.52,.76]){
    const y=low+(spring-low)*t
    wall.surface(u-half,u+half,y-.014,y+.014,stiles,.084,6)
  }
  for(const x of [u-half-.066,u+half+.066])
    wall.fixture(x-.058,x+.058,low-.055,spring,.029,.159,cutStone,21)
  if (!ogive) return
  const at=(x:number)=>spring+cap*(1-Math.abs(x)/half)**.63
  for (let i=0;i<14;i++) {
    const a=-half+2*half*i/14,b=-half+2*half*(i+1)/14
    const y=at(a),Y=at(b)
    wall.face([[u+a,y],[u+b,Y],[u+b,Y+.118],[u+a,y+.118]],.055,cutStone,21)
    wall.face([[u+a,spring],[u+b,spring],[u+b,Y],[u+a,y]],.069,glass,22,2)
  }
  wall.surface(u-.023,u+.023,low+.05,high-.059,stiles,.081,6)
}

type GroundPoint=[number,number]
function worldNormal(nx:number,nz:number,h:number):Normal {
  const length=Math.hypot(nx,nz,h)
  return [(nx*jx+nz*fx)/length,h/length,(nx*jz+nz*fz)/length]
}

export function kuMainHall(batch:GeometryBatch,geo:Geography,building:Building) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const frontSill=mainHallStepHeight(mainHallSteps.count,ground)
  const base=frontSill-.12
  const at=(u:number,v:number,h:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,base+h,z]
  }
  const wall=(a:GroundPoint,b:GroundPoint,h:number,sign:number)=>{
    const va=at(a[0],a[1],0),vb=at(b[0],b[1],0)
    const dx=vb[0]-va[0],dz=vb[2]-va[2],span=Math.hypot(dx,dz)
    return new Wall(batch,va,vb,[dz*sign/span,0,-dx*sign/span],h)
  }
  const [ring]=building[5]
  const shell=Array.from({length:ring.length/2},(_,i)=>{
    const [u,v]=campusLocal(ring[i*2],ring[i*2+1])
    return new Vector2(u,v)
  })
  const sign = Math.sign(ShapeUtils.area(shell)) * -1
  const ridgeV=214.12
  const wings=[{left:-40.53,ridge:-33.91,right:-27.23},{left:22.73,ridge:28.46,right:34.22}]
  const mainRoof=(p:Vector2)=>roofRise*(1-Math.abs(p.y-ridgeV)/7.16)
  const wingRoof=(p:Vector2)=>Math.max(...wings.map(({left,ridge,right})=>
    4.76*Math.min((p.x-left)/(ridge-left),(right-p.x)/(right-ridge))))
  const roofAt=(p:Vector2)=>wingEaves+Math.max(0,mainRoof(p),wingRoof(p))
  const clip=(poly:Vector2[],distance:(p:Vector2)=>number)=>poly.flatMap((p,i)=>{
    const next=poly[(i+1)%poly.length],a=distance(p),b=distance(next)
    return [...(a>=0 ? [p] : []),...(a*b<0 ? [p.clone().lerp(next,a/(a-b))] : [])]
  })
  // Split at each ridge and where the wings intersect the long roof.
  const split=[...wings.flatMap(({left,ridge,right})=>[left,ridge,right]),0].sort((a,b)=>a-b)
  const flat=()=>0
  const wingPlane=(p:Vector2,mid:number)=>{
    const {left,ridge,right}=mid<0 ? wings[0] : wings[1]
    return 4.76*(mid<ridge ? (p.x-left)/(ridge-left) : (right-p.x)/(right-ridge))
  }
  for (const [ia,ib,ic] of ShapeUtils.triangulateShape(shell,[])) {
    const triangle=[shell[ia],shell[ib],shell[ic]]
    for (let i=1;i<split.length;i++) {
      const a=split[i-1],b=split[i],mid=(a+b)*.5
      const strip=clip(clip(triangle,p=>p.x-a),p=>b-p.x)
      for (const side of [-1,1]) {
        const part=clip(strip,p=>side*(p.y-ridgeV))
        const slopes=[flat,mainRoof,(p:Vector2)=>wingPlane(p,mid)]
        for (const plane of slopes) {
          const patch=slopes.reduce((poly,other)=>other===plane ? poly : clip(poly,p=>plane(p)-other(p)),part)
          const center=patch[0]
          if (!center) continue
          const vertex=(p:Vector2)=>at(p.x,p.y,wingEaves+plane(p))
          const h=plane(center)
          const normal=worldNormal((h-plane(new Vector2(center.x+.01,center.y)))/.01,
            (h-plane(new Vector2(center.x,center.y+.01)))/.01,1)
          const uv=(p:Vector2):[number,number]=>[p.x+40.53,p.y-202.30]
          for (let j=1;j+1<patch.length;j++) {
            const a=patch[j],b=patch[j+1]
            batch.tri(vertex(center),vertex(a),vertex(b),mainHallCopper,normal,mainHallRoofMaterial,plane===mainRoof?0:1,
              [uv(center),uv(a),uv(b)])
          }
        }
      }
    }
  }

  for (const [i,a] of shell.entries()) {
    const b=shell[(i+1)%shell.length]
    if (a.distanceTo(b)<1.15) continue
    const parts=[0,1]
    const crossing=(x:number)=> (x-a.x)/(b.x-a.x)
    if (Math.abs(a.y-b.y)<.70) {
      for (const u of [mainHallTowerU-towerHalf,mainHallTowerU+towerHalf]) {
        const t=crossing(u)
        if(t>.02 && t<.98) parts.push(t)
      }
    }
    parts.sort((l,r)=>l-r)
    for(let j=1;j<parts.length;j++) {
      const p=a.clone().lerp(b,parts[j-1]),q=a.clone().lerp(b,parts[j])
      const façade=wall([p.x,p.y],[q.x,q.y],wingEaves,sign)
      const w=façade.width
      if (Math.abs((p.x+q.x)*.5-mainHallTowerU)<towerHalf-.09) continue
      const isRear=Math.min(p.y,q.y)>220.16
      const gable=([p,q].every(point=>Math.abs(point.x+33.91)<8.91)
        || [p,q].every(point=>Math.abs(point.x-28.46)<7.20)) && Math.abs(p.y-q.y)<.6
      const attic=!isRear && gable && w>8
      const frontWing=!isRear && Math.abs(p.y-q.y)<.6 && w>15
      const sideDoor=sideDoors.find(d=>Math.abs(d.u-p.x)<.2 && Math.abs(d.u-q.x)<.2 && w>18)
      if (!isRear && !frontWing && !attic && !sideDoor) façade.surface(0,w,-2.4,wingEaves,granite,0,21,8.64)
      const silhouette=[0,1,...(attic?[.5-1.2/w,.5+1.2/w]:[]),...[...split.map(x=>(x-p.x)/(q.x-p.x)),(ridgeV-p.y)/(q.y-p.y)]
        .filter(t=>t>0 && t<1)].sort((l,r)=>l-r)
      const outline=silhouette.flatMap((t,index)=>{
        if (index===0) return [t]
        const from=silhouette[index-1]
        const mode=(f:number)=>p.clone().lerp(q,f)
        const a=mode(from),b=mode(t)
        const corrections=[] as number[]
        for (const plane of [mainRoof,wingRoof]) {
          const other=plane===mainRoof ? wingRoof : mainRoof
          const left=plane(a),right=plane(b)
          if (left*right<0) corrections.push(from+(t-from)*left/(left-right))
          const diffA=left-other(a),diffB=right-other(b)
          if (plane===mainRoof && diffA*diffB<0) corrections.push(from+(t-from)*diffA/(diffA-diffB))
        }
        return [...corrections.sort((l,r)=>l-r),t]
      })
      for(let k=1;k<outline.length;k++) {
        const l=outline[k-1],r=outline[k]
        const bottom=attic && Math.abs((l+r)*.5-.5)*w<1.2?14.62:wingEaves
        façade.face([[l*w,bottom],[r*w,bottom],[r*w,roofAt(p.clone().lerp(q,r))],[l*w,roofAt(p.clone().lerp(q,l))]],0,granite,21,8.64)
      }
      if (isRear) {
        drawMainHallRearWing(façade,gable && w>8?'gable':w<6?'return':'wing',wingEaves)
        continue
      }
      façade.fixture(0,w,wingEaves-.27,wingEaves-.11,0,.21,cutStone,21)
      façade.fixture(0,w,.23,.39,0,.16,sill,21)
      if(sideDoor){
        drawHallSide(façade,sideDoor.sign,Math.abs(p.y-sideDoor.v),hallSideLanding(sideDoor,ground)-base,sideDoor.count)
        continue
      }
      if (w<2.3) continue
      if (attic || frontWing) {
        drawHallWindows(façade,attic?'gable':'wing')
        if(attic)drawHallAttic(façade)
        continue
      }
      const bays=Math.max(1,Math.round(w/3.9))
      for(let bay=0;bay<bays;bay++) {
        const u=w*(bay+.5)/bays
        const half=Math.min(.48,w/bays*.15)
        for (const d of [-half*1.24,half*1.24]) {
          gothicWindow(façade,u+d,.91,3.38,half,false)
          gothicWindow(façade,u+d,4.60,7.58,half,true)
          gothicWindow(façade,u+d,8.58,11.30,half,false)
        }
      }
    }
  }

  drawMainHallDormers(batch,at,ridgeV,(u,v)=>roofAt(new Vector2(u,v)))
  for(const [left,right,front,back] of [
    [-25.18,mainHallTowerU-towerHalf,207.89,220.55],
    [mainHallTowerU+towerHalf,21.41,207.73,220.32],
  ] as const) {
    tube(batch,at(left,ridgeV,wingEaves+roofRise+.025),at(right,ridgeV,wingEaves+roofRise+.025),.071,gutter)
    for(const [v,side] of [[front,-1],[back,1]]) {
      const row=v+side*.086
      tube(batch,at(left,row,wingEaves+.015),at(right,row,wingEaves+.015),.056,gutter)
      tube(batch,at(left+.10,row,wingEaves),at(left+.10,row,1.18),.031,gutter)
      tube(batch,at(right-.10,row,wingEaves),at(right-.10,row,1.18),.031,gutter)
    }
  }

  const min=mainHallTowerU-towerHalf,max=mainHallTowerU+towerHalf
  const outline:GroundPoint[]=[[min,mainHallFront],[max,mainHallFront],[max,towerBack],[min,towerBack]]
  for (const [i,p] of outline.entries()) {
    const façade=wall(p,outline[(i+1)%outline.length],towerHeight,-1)
    const w=façade.width
    const front=i===0,rear=i===2
    if(!rear && !front) façade.surface(0,w,-1,towerHeight,granite,0,21,8.64)
    façade.fixture(0,w,19.77,19.95,0,.24,cutStone,21)
    façade.fixture(0,w,20.25,20.44,0,.16,cutStone,21)
    const battlements=Math.round(w/1.08),span=w/battlements
    for(let n=0;n<battlements;n++){
      const u=(n+.5)*span
      façade.fixture(u-span*.31,u+span*.31,towerHeight,towerHeight+.40,-.29,.19,cutStone,21)
    }
    if(rear) {
      drawMainHallRearTower(façade,rearHallSill(ground)-base,towerHeight)
      continue
    }
    for(const u of [.30,w-.57]) {
      for(const [lo,hi,depth] of [[.10,5.03,.60],[5.03,9.1,.49],[9.1,13.46,.38],[13.46,19.51,.29],[19.51,20.92,.41]]) {
        façade.fixture(u-.28,u+.29,lo,hi,0,depth,granite,21,8.64)
        façade.fixture(u-.33,u+.33,hi-.116,hi+.02,0,depth+.08,sill,21)
      }
    }
    const entranceHeight=.12
    if(front) {
      drawHallArch(batch,façade,at(mainHallTowerU,mainHallFront,0),entranceHeight,granite,cutStone,4.68)
      drawHallWindows(façade,'tower')
      façade.fixture(w*.5-.145,w*.5+.145,entranceHeight+4.31,19.69,0,.20,cutStone,21)
      continue
    }
    for(const y of [5.3,8.9,12.5,16.05]) {
      const centers=[w*.27,w*.50,w*.73]
      for(const u of centers) gothicWindow(façade,u,y,y+2.58,.51,y>=8.9)
    }
  }
  drawMainHallTowerRoof(batch,at,towerHeight,geo.data.storefronts?.length ?? 0)
}

export function kuMainHallForecourt(batch:GeometryBatch,geo:Geography,
  pave:(outline:GroundPoint[],lift:number,pigment:Color,kind:number)=>void) {
  drawMainLawn(batch,geo,pave)
  drawMainHallRearApproach(batch,geo)
  drawHallApron(batch,geo)
}
