import {ramp49} from './chamsari-ramp49'
import type {Group} from 'three'
import type {Geography} from './geo'
import {createRowKit} from './ku-anam138'
import {serviceLane,lot49Stops} from './chamsari-paving-layout'

export function lot49(world:Group,geo:Geography){
  const [x,z]=serviceLane(0,0),[a,b]=serviceLane(0,1)
  const k=createRowKit(world,{x,z,ax:a-x,az:b-z,width:1})
  const {box,round,slate,grey,dark,ivory,red,silver,gold}=k
  const h=(u:number,d:number)=>geo.meshHeight(...serviceLane(u,d))+.207
  const y=h(3.515,20.363)
  box(slate,20.363,3.515,y+.55,.538,.492,1.168)
  box(silver,20.363,3.515,y+1.146,.569,.515,.077)
  box(ivory,17.343,3.515,y+.841,5.936,.089,.092)
  for(let i=0;i<13;i++)box(red,14.586+i*.427,3.515,y+.841,.229,.092,.067)
  k.surface(20.363,3.259,y+.693,.487,.74,c=>{
    k.gradient(c,.49,.74,'#28334b','#546376')
    k.lettering(c,'고려대로26길',.243,.132,.066,.455,'white')
    k.lettering(c,'49',.243,.318,.211,.414,'white')
    k.lettering(c,'주차관제',.243,.55,.089,.443,'#dedede')
  })
  for(const d of [14.379,20.06]){
    const ground=h(3.515,d)
    round(red,d,3.515,ground+.351,.056,.734)
    for(const t of [.413,.523,.633])round(gold,d,3.515,ground+t,.058,.052)
  }
  for(const u of lot49Stops){
    const ground=h(u,25.226)
    box(dark,25.226,u,ground+.061,.176,1.668,.144)
    for(const s of [-1,1])box(ivory,25.226,u+s*.511,ground+.065,.18,.227,.146)
  }
  const rear=h(21.5,17.58)
  box(k.wall,17.58,21.49,rear+.914,16.976,.298,2.338)
  box(silver,17.58,21.49,rear+2.097,17.02,.325,.063)
  for(let i=0;i<13;i++)box(grey,9.497+i*1.34,21.337,rear+.964,.015,.016,2.206)
  box(slate,17.599,21.298,rear+1.622,1.246,.072,.364)
  k.surface(17.599,21.253,rear+1.622,1.231,.354,c=>{
    k.gradient(c,1.24,.36,'#315480','#1a335e')
    k.lettering(c,'주차장',.615,.163,.212,.935,'white')
  })
  ramp49(k)
  return k
}
