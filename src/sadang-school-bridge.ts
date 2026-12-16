import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { naksLabelKeys, naksLabels, neighborhoodLabels } from './neighborhood-labels'
import {
  schoolBridgePoint, schoolBridgeSpan, schoolBridgeGirder, schoolBridgeHalfWidth,
  schoolBridgeLandings, schoolBridgeStairHalf, schoolBridgeStairEnd, schoolBridgeSteps,
  schoolBridgePiers, schoolBridgeFoot, schoolBridgeMedianRail, schoolBridgeStairPierTop,
} from './sadang-school-bridge-layout'

const steel=new Color('#32836a')
const steelShade=new Color('#285d4b')
const stainless=new Color('#aebaba')
const tread=new Color('#858881')
const concrete=new Color('#a1a19a')
const white=new Color('#ffffff')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
type At=(station:number,across:number,y:number)=>Vertex

function at(u:number,v:number,y:number):Vertex {
  const [x,z]=schoolBridgePoint(u,v)
  return [x,y,z]
}

function rail(batch:GeometryBatch,point:At,length:number,side:number,normal:Normal) {
  const line=(a:number,b:number,low:number,high:number,pigment:Color)=>{
    batch.quad(point(a,side,low),point(b,side,low),point(b,side,high),point(a,side,high),pigment,normal,6)
  }
  line(0,length,.985,1.044,stainless)
  line(0,length,.171,.209,stainless)
  const count=Math.ceil(length/.131)
  for(let i=0;i<=count;i++){
    const s=i/count*length
    const main=i%8===0||i===count
    line(Math.max(0,s-.012),Math.min(length,s+(main?.022:.012)),main?0:.20,1.02,stainless)
  }
}

export function sadangSchoolMedianRail(batch:GeometryBatch,geo:Geography) {
  const silver=new Color('#858a80')
  for(let i=1;i<schoolBridgeMedianRail.length;i++){
    const [ax,az]=schoolBridgeMedianRail[i-1],[bx,bz]=schoolBridgeMedianRail[i]
    const dx=bx-ax,dz=bz-az,length=Math.hypot(dx,dz)
    const nx=-dz/length,nz=dx/length
    const count=Math.ceil(length/2.1)
    const at=(t:number,side:number,height:number):Vertex=>{
      const x=ax+t*dx,z=az+t*dz
      return [x+side*nx,geo.meshHeight(x,z)+height,z+side*nz]
    }
    for(let j=0;j<count;j++){
      const a=j/count,b=(j+1)/count
      for(const y of [.455,.755]){
        for(const side of [-1,1]){
          const d=side*.023
          batch.quad(at(a,d,y),at(b,d,y),at(b,d,y+.036),at(a,d,y+.036),silver,[side*nx,0,side*nz],6)
        }
        batch.quad(at(a,-.023,y+.036),at(b,-.023,y+.036),at(b,.023,y+.036),at(a,.023,y+.036),silver,up,6)
      }
      const r=a+.066/length
      for(const side of [-1,1]){
        const d=side*.042
        batch.quad(at(a,d,.295),at(r,d,.295),at(r,d,.815),at(a,d,.815),silver,[side*nx,0,side*nz],6)
      }
    }
  }
}

export function sadangSchoolBridge(batch:GeometryBatch,geo:Geography,signOffset:number) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const deck=geo.schoolBridgeDeck
  const span=schoolBridgeSpan,w=schoolBridgeHalfWidth,half=schoolBridgeStairHalf
  const a=schoolBridgeLandings[0]-half,b=schoolBridgeLandings[1]+half
  const sideNormal:Normal=[.971,0,-.238]
  const endNormal:Normal=[.238,0,.971]
  batch.quad(at(-w,a,deck),at(w,a,deck),at(w,b,deck),at(-w,b,deck),tread,up,7)
  batch.quad(at(-w,b,deck-schoolBridgeGirder),at(w,b,deck-schoolBridgeGirder),
    at(w,a,deck-schoolBridgeGirder),at(-w,a,deck-schoolBridgeGirder),steelShade,down,6)
  const sign=naksLabels.sadangSchoolBridgeLettering
  const signIndex=signOffset+neighborhoodLabels.length+naksLabelKeys.indexOf('sadangSchoolBridgeLettering')
  for(const side of [-1,1]){
    const u=side*w,normal:Normal=[side*sideNormal[0],0,side*sideNormal[2]]
    batch.quad(at(u,a,deck-schoolBridgeGirder),at(u,b,deck-schoolBridgeGirder),at(u,b,deck),at(u,a,deck),steel,normal,20)
    batch.quad(at(u+side*.036,a,deck-.106),at(u+side*.036,b,deck-.106),
      at(u+side*.036,b,deck-.041),at(u+side*.036,a,deck-.041),steelShade,normal,6)
    rail(batch,(s,across,y)=>at(across,s,deck+y),span,u,normal)
    const l=span*.5+side*sign.width*.5,r=span*.5-side*sign.width*.5
    const letter=(v:number,y:number)=>at(u+side*.085,v,deck+y)
    batch.quad(letter(l,.04),letter(r,.04),letter(r,.04+sign.height),letter(l,.04+sign.height),white,normal,15,signIndex,1,1)
  }
  for(const landing of schoolBridgeLandings){
    const away=Math.sign(landing)
    const end=landing+away*half
    rail(batch,(s,v,y)=>at(s-w,v,deck+y),2*w,end,[endNormal[0]*away,0,endNormal[2]*away])
    for(const side of [-1,1]){
      const start=schoolBridgeStairEnd,run=start-w
      const bottom=schoolBridgeFoot(landing,side,ground)
      const rise=deck-bottom
      const onStair:At=(s,across,y)=>at(side*(start-s),landing+across,bottom+y)
      const lip=.027
      for(let step=0;step<schoolBridgeSteps;step++){
        const a=run*step/schoolBridgeSteps,b=run*(step+1)/schoolBridgeSteps
        const low=rise*step/schoolBridgeSteps,high=rise*(step+1)/schoolBridgeSteps
        const start=a===0?a:a-lip
        batch.quad(onStair(start,-half,high),onStair(b,-half,high),
          onStair(b,half,high),onStair(start,half,high),tread,up,7)
        batch.quad(onStair(a,-half,low),onStair(a,half,low),onStair(a,half,high),
          onStair(a,-half,high),steelShade,[side*sideNormal[0],0,side*sideNormal[2]],6)
      }
      for(const across of [-half,half]){
        const direction=Math.sign(across)
        const normal:Normal=[endNormal[0]*direction,0,endNormal[2]*direction]
        batch.quad(onStair(0,across,-.22),onStair(run,across,rise-.55),
          onStair(run,across,rise-.078),onStair(0,across,.09),steel,normal,20)
        rail(batch,(s,v,y)=>onStair(s,v,rise*s/run+y),run,across,normal)
      }
      for(const u of [-.62,.62]){
        batch.quad(onStair(0,u-.05,-.21),onStair(run,u-.05,rise-.38),onStair(run,u+.05,rise-.38),
          onStair(0,u+.05,-.21),steelShade,down,6)
      }
    }
  }
  for(const [u,v,radius] of schoolBridgePiers){
    const [x,z]=schoolBridgePoint(u,v)
    const floor=ground(x,z)
    const bottom=u?schoolBridgeFoot(v,Math.sign(u),ground):floor
    const top=u?schoolBridgeStairPierTop(u,deck,bottom):deck-schoolBridgeGirder
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,b=(i+1)*Math.PI/6,n=(a+b)*.5
      const point=(theta:number,y:number,r:number):Vertex=>[x+r*Math.cos(theta),y,z+r*Math.sin(theta)]
      const normal:Normal=[Math.cos(n),0,Math.sin(n)]
      batch.quad(point(b,floor-.1,radius),point(a,floor-.1,radius),point(a,top,radius),point(b,top,radius),steel,normal,6)
      batch.quad(point(b,floor-.09,radius+.19),point(a,floor-.09,radius+.19),
        point(a,floor+.17,radius+.19),point(b,floor+.17,radius+.19),concrete,normal,21)
    }
  }
}
