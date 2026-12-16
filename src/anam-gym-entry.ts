import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import { gymPoint as at,gymDoor,gymRails,hwajeongRun,hwajeongStairLevels } from './anam-gym-layout'
import type { Geography } from './geo'
import type { GeometryBatch,Vertex } from './meshes'

type Surface=(outline:[number,number][],lift:number,tint:Color,kind:number)=>void
const stone=new Color('#b5aea0'),trim=new Color('#cdcfc6'),bronze=new Color('#414443')
const glass=new Color('#376667'),light=new Color('#ffe9bd'),shade=new Color('#273537')
const pavers=new Color('#b1a89c'),border=new Color('#797875')

export function gymEntry(batch:GeometryBatch,geo:Geography,surface:Surface){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const strip=(a:number,b:number,c:number,d:number,y:number,tint:Color)=>
    surface([at(a,c),at(b,c),at(b,d),at(a,d)],y,tint,8)
  strip(-15,9.8,gymDoor-2,.1,.133,pavers)
  for(const u of [-9,-5.7,5.4,9])strip(u,u+.29,gymDoor,0,.145,border)
  for(let d=-28;d<0;d+=4)strip(-15,9.8,d,d+.16,.144,border)
  const y=ground(...at(0,gymDoor))+.14
  const vertex=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=at(u,d)
    return [x,h,z]
  }
  const [x,z]=at(0,0),[a,b]=at(0,1)
  const wall=new Wall(batch,vertex(-12,gymDoor,y),vertex(12,gymDoor,y),[a-x,0,b-z],14)
  wall.surface(0,24,-2,14,stone,0,21)
  for(const u of [0,24]){
    const side=wall.segment([u,u?-8:0],[u,u?0:-8])
    side.surface(0,8,-2,14,stone,0,21)
  }
  wall.deck(0,24,14,-8,0,stone,6)
  // Deep eaves and continuous green glazing in the university's night photograph.
  wall.ramp(-.6,24.6,-1,4.9,14,15.25,trim)
  wall.ramp(-.6,24.6,-1,4.9,13.8,15.05,bronze,-1)
  wall.surface(-.6,24.6,15.05,15.25,trim,4.9,6)
  for(let i=0;i<16;i++){
    const u=1.4*i+.8
    for(let j=0;j<7;j++){
      const h=3.55+j*1.4
      wall.surface(u,u+1.37,h,h+1.36,j===3?shade:glass,.09,6)
    }
    wall.panel(u-.04,u+.018,3.4,13.5,bronze,.15)
    if(i%2===0){
      wall.ramp(u,u+.08,0,4.85,13.72,15,trim,-1)
      wall.surface(u+.23,u+1.22,8.42,8.56,light,.112,13)
    }
  }
  wall.panel(.6,23.4,3.04,3.4,bronze,3.1)
  wall.panel(.6,23.4,3.38,3.52,trim,3.15)
  for(let i=0;i<12;i++){
    const u=i*1.8+1.2
    wall.surface(u,u+1.77,0,3.04,shade,.06,6)
    wall.panel(u,u+.075,0,3.04,trim,.105)
    wall.panel(u,u+1.8,2.37,2.46,trim,.115)
    if(i>=2&&i<10){
      const handle=u+(i%2?.19:1.59)
      wall.panel(handle,handle+.043,.82,1.36,trim,.18)
      wall.surface(u+.03,u+1.77,1.38,1.46,stone,.13,6)
    }
    wall.deck(u+.43,u+1.37,3.025,.9,1.25,light,13,[0,-1,0])
  }
  wall.signFace(anamSign('gymHall',geo.data.storefronts?.length??0),6.4,.89,12,4.48,.24)
  const {upper,lower}=hwajeongStairLevels(ground)
  for(const u of gymRails){
    const side=new Wall(batch,vertex(u,0,upper),vertex(u,hwajeongRun,upper),[b-z,0,x-a],1)
    const drop=lower-upper
    for(let i=0;i<=9;i++){
      const t=i/9,d=t*hwajeongRun
      side.panel(d-.037,d+.037,t*drop-.25,t*drop+.94,trim,.07)
    }
    for(const h of [.48,.94]){
      const points:[number,number][]=[[0,h],[hwajeongRun,h+drop],[hwajeongRun,h+drop+.06],[0,h+.06]]
      side.face([points[0],points[1],points[2],points[3]],.07,trim,6)
      side.face([points[3],points[2],points[1],points[0]],0,trim,6)
    }
  }
}
