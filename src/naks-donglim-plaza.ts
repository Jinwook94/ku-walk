import { Color } from 'three'
import { rounded } from './civic-sites'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { donglimStreet, donglimStreetPoint, naksFuelDirection } from './naks-station-layout'
import { Site } from './sadang-landmarks'

type Pavement = (outline:[number,number][],lift:number,tint:Color,kind:number) => void

const paving=new Color('#a49d8a'), joints=new Color('#878171'), soil=new Color('#635a43')
const stone=new Color('#959485'), cutstone=new Color('#aaa99a')
const leaves=['#405432','#4e6439','#5a703b','#4d5b32'].map(hex=>new Color(hex))
const undergrowth=['#657340','#6a7743','#58653a'].map(hex=>new Color(hex))
const steel=new Color('#656d63'), darkSteel=new Color('#454d47')
const fireRed=new Color('#a9443b'), cap=new Color('#752a28'), bolts=new Color('#aaa99b')

export function naksDonglimForecourt(batch:GeometryBatch,geo:Geography,pave:Pavement) {
  const {curb,pavement,beds,rack,hydrant}=donglimStreet
  const outline=(l:number,r:number,n:number,s:number)=>[
    donglimStreetPoint(l,n),donglimStreetPoint(r,n),donglimStreetPoint(r,s),donglimStreetPoint(l,s),
  ]
  const site=(u:number,v:number,lift=.17)=>{
    const [x,z]=donglimStreetPoint(u,v)
    return new Site(batch,x,z,geo.meshHeight(x,z)+lift,...naksFuelDirection)
  }
  pave(outline(pavement.left,pavement.right,curb,pavement.back),.165,paving,36)
  for(let u=pavement.left+.26;u<pavement.right;u+=1.46) {
    pave(outline(u,u+.016,curb+.13,-3.14),.170,joints,6)
  }
  for(let v=curb+1.12;v<-3.14;v+=1.12) {
    pave(outline(pavement.left+.04,pavement.right-.04,v,v+.018),.170,joints,6)
  }
  for(let u=pavement.left;u<pavement.right;u+=.96) {
    const end=Math.min(pavement.right,u+.96)
    const at=(along:number,across:number,lift:number):Vertex=>{
      const [x,z]=donglimStreetPoint(along,across)
      return [x,geo.meshHeight(x,z)+lift,z]
    }
    const edge=site(u,curb)
    const front=curb-.079,inside=curb+.070,top=.210
    batch.quad(at(u,front,-.030),at(end-.011,front,-.030),
      at(end-.011,front,top),at(u,front,top),stone,edge.normal(0,-1),20)
    batch.quad(at(u,front,top),at(u,inside,top),
      at(end-.011,inside,top),at(end-.011,front,top),cutstone,[0,1,0],20)
  }
  for(const [index,bed] of beds.entries()) {
    pave(outline(bed.left,bed.right,bed.roadside,bed.inside),.185,soil,1)
    for(let u=bed.left+.31,i=0;u<bed.right-.22;u+=.53,i++) {
      const along=u+.077*Math.sin(i*4.7)
      const bush=site(along,bed.roadside+.43+.065*Math.cos(i*4.2),.183)
      const low=index===0 && u<-9.35
      const rise=low ? .16+(i%3)*.018 : .278+(i%4)*.036
      rounded(bush,.032,0,.69*rise,.418,.35,rise,leaves[(i*3+index)%leaves.length],.71,10,6,29)
      for(let cluster=0;cluster<5;cluster++) {
        const angle=cluster*2.399+i*.73
        const lean=.17+.065*Math.sin(cluster*6.7+i)
        rounded(bush,Math.cos(angle)*lean,Math.sin(angle)*lean,
          rise*(.88+.37*Math.sin(cluster*2.1+i)),.176,.162,rise*.64,
          leaves[(i+cluster)%leaves.length],.94,7,4,29)
      }
      if(i%2===0) rounded(bush,.14,.19,.093,.29,.29,.14,undergrowth[(i+index)%undergrowth.length],1,7,4,29)
    }
  }

  const rail=site(rack.left,rack.front)
  const length=rack.right-rack.left
  rail.box(0,length,-.027,.027,.051,.096,darkSteel)
  for(let u=.23;u<length;u+=.78) {
    rail.column(u,0,.07,.442,.024,steel)
    rail.column(u,.59,.04,.45,.021,steel)
    rail.box(u-.022,u+.023,0,.59,.414,.460,steel)
    rail.box(u-.075,u+.077,-.065,.063,.014,.055,darkSteel)
  }

  const outlet=site(hydrant.u,hydrant.v,.185)
  outlet.column(0,0,.007,.066,.144,cap)
  outlet.column(0,0,.057,.602,.091,fireRed)
  outlet.column(0,0,.256,.318,.108,cap)
  outlet.column(0,0,.571,.683,.117,fireRed)
  outlet.column(0,0,.667,.729,.075,cap)
  outlet.box(-.031,.032,-.032,.032,.705,.757,bolts,20)
  outlet.box(-.066,.069,-.154,-.049,.411,.536,fireRed)
  outlet.box(-.055,.057,-.171,-.144,.424,.522,cap)
  outlet.box(.086,.143,-.058,.056,.434,.532,cap)
}
