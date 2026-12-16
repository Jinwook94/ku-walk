import {row162 as r,salonBasement,salonFixtures,decorFixtures,dinerFixtures} from './ku-anam162-layout'
import {suhwoo,print160,printDesks,galleryWalls,galleryBasement} from './ku-anam160-layout'
import {office158,sol158,solSide,coffeeDoor,curryDoor,fixtures158} from './ku-anam158-layout'
import { corner24, binaDoor, binaFixtures, binaName, cuAisles } from './ku-anam24-layout'
import {shops164 as s,printerRow,fruitRow,tables164} from './ku-anam164-layout'
import { goraeFixtures, goraeDoorOffset, goraeRight } from './ku-gorae-layout'
import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// Distances measured along the shop line, increasing toward the station.
// Leave the gaps for Anam-ro 22, 24 and 26-gil and the two narrow passages.
type Use='meal'|'shop'|'print'|'office'|'cafe'|'closed'|'entry'
type Bay=[from:number,to:number,title:string,bg:string,fg:string,use:Use,doorOffset:number]
type Block={height?:number,floors:number,finish:string,depth:number,bays:Bay[]}
export const blocks:Block[]=[
  {floors:3,height:9.43,finish:'metal',depth:13,bays:[
    [47,54.35,'투투식당','#423933','#ed8d69','meal',2.93],
    [54.35,-goraeRight,'호박부동산','#c44928','#fff3db','office',.872]]},
  {floors:3,finish:'metal',depth:13,bays:[
    [-goraeRight,64.4,'고래돈까스','#332f31','#ffecbf','meal',goraeDoorOffset]]},
  {floors:3,finish:'stone',depth:10,bays:[
    [64.4,68.1,'고시텔홈위드','#ded8c8','#a65c45','entry',0],
    [68.1,77.68,'Nice to CU','#693493','#bada4d','shop',4.23]]},
  {floors:5,finish:'rose',depth:corner24.partition-corner24.front,bays:[
    [-corner24.right,-corner24.left,'수유리닭집','#fdf6ea','#96232b','meal',1.47]]},
  {floors:1,finish:'white',depth:sol158.length,bays:[
    [-sol158.edge,92.92,'대학솔약국','#8c3927','#fff5dd','shop',1.57]]},
  {floors:1,finish:'white',depth:7,bays:[
    [92.92,96.6,'WE VAPE','#b9b29f','#ffe794','shop',2.52]]},
  {floors:3,height:office158.roof,finish:'tower',depth:9,bays:[
    [96.6,101.41,'MEGA MGC COFFEE','#d3cfbf','#ffca19','cafe',-coffeeDoor-96.6],
    [101.41,106.1,'고씨네','#363437','#ebd9c4','meal',-curryDoor-101.41],
    [106.1,108.69,'158-1','#b8b4af','#283751','entry',0]]},
  {floors:2,height:5.92,finish:'blue',depth:7.4,bays:[
    [111.15,-print160.right,'임대문의','#724632','#f7e693','closed',0],
    [-print160.right,-print160.left,'밤새출력 24','#ecd431','#282526','print',print160.right-print160.door]]},
  {floors:3,height:10.93,finish:'gallery',depth:suhwoo.depth,bays:[
    [-suhwoo.right,-suhwoo.left,suhwoo.name,'#dedcd6','#292827','entry',suhwoo.right-suhwoo.door]]},
  {floors:3,height:r.height,finish:'anam162',depth:r.depth,bays:[
    [-r.right,-r.salonRight,'코오롱토탈 인테리어','#ede1c3','#514982','office',r.right-r.decorDoor],
    [-r.salonRight,-r.salonLeft,'BEAUTY STUDIO','#b42f26','#f9f4ea','shop',r.salonRight-r.salonDoor],
    [-r.salonLeft,-r.left,'서울식당  가정식 백반','#602e26','#fffaf5','meal',r.salonLeft-r.dinerDoor]]},
  {floors:2,height:7.11,finish:'siding',depth:8,bays:[
    [-s.right,-s.shutter,'162-1 셔터','#e6e4dd','#5c4d42','closed',0],
    [-s.shutter,-s.fruit,'달쥬 과일상점','#e4e0d6','#262424','shop',s.shutter-s.fruitDoor],
    [-s.fruit,-s.brickEnd,'PRINT CAFE 24','#174f97','#f8f9fa','print',s.fruit-s.printDoor]]},
  {floors:2,height:6.16,finish:'brick',depth:8.2,bays:[
    [-s.brickEnd,-s.phone,'bhc  CHICKEN · BEER · PLATE','#312627','#ecb734','meal',s.brickEnd-s.beerDoor],
    [-s.phone,-s.left,'蚂蚁通讯 마이통신','#e1dfe2','#362538','closed',0]]},
]
export const ranges=[[47,82.63],[89.36,108.69],[111.15,117.63],[119.47,126.08],[-r.right,-r.left],[145.54,166.88]]
export const roadUnits=blocks.flatMap(({depth:defaultDepth,finish,floors,bays,height})=>bays.map(([from,to,title,bg,fg,use,offset])=>{
  const depth=finish==='anam162' && use==='meal'?r.dinerDepth:defaultDepth
  const a=-to,b=-from,door=b-offset,w=b-a
  const side=door<(a+b)/2?b-1.22:a+.22
  const obstacles=finish==='brick'?(use==='meal'?tables164:[]):finish==='siding'?(use==='print'?printerRow:use==='shop'?fruitRow:[]):
    finish==='anam162'?(use==='meal'?dinerFixtures:use==='office'?decorFixtures:salonFixtures):
    finish==='gallery'?galleryWalls:finish==='blue' && use==='print'?printDesks:fixtures158(a,b,title)??(title==='Nice to CU'?cuAisles:title==='고래돈까스'?goraeFixtures(a).obstacles:[{left:side,right:side+1,near:1.26,far:4.67},
    {left:a+.17,right:b-.17,near:depth-1.63,far:depth-.24}])
  if(w>6 && finish!=='brick' && finish!=='anam162' && finish!=='gallery' && title!=='고래돈까스' && title!=='Nice to CU')for(const l of [a+.34,b-1.71]){
    if(Math.abs(l+.68-door)>1.55)obstacles.push({left:l,right:l+1.36,near:5.01,far:6.37})
  }
  return {a,b,door,title,setback:finish==='anam162'?r.front:finish==='gallery'?suhwoo.front:finish==='rose'?corner24.front:finish==='tower'?office158.front:0,name:'안암로 '+title,bg,fg,use,depth,finish,floors,h:height??floors*3.22+.56,obstacles,open:offset!==0}
}))
export function roadFront(name:string,frame:Pick<ShopFront,'x'|'z'|'ax'|'az'|'width'>):ShopFront|undefined{
  if(name===binaName){
    const {ax,az}=frame
    return {name,x:frame.x+ax*corner24.left,z:frame.z+az*corner24.left,ax:-az,az:ax,width:1,base:20.21,plan:{
      left:-corner24.rear+.12,right:-corner24.partition-.12,depth:corner24.right-corner24.left-.12,
      doorLeft:-binaDoor-.64,doorRight:-binaDoor+.64,floor:0,soffit:2.32,obstacles:binaFixtures,
    }}
  }
  const unit=roadUnits.find(s=>s.name===name)
  if(!unit?.open)return
  const {a,b,door,depth,obstacles}=unit
  return {...frame,x:frame.x+frame.az*unit.setback,z:frame.z-frame.ax*unit.setback,name,base:20.21,plan:{left:a+.1,right:b-.1,doorLeft:door-.64,doorRight:door+.64,
    basement:unit.finish==='anam162' && unit.use==='shop'?salonBasement:unit.finish==='gallery'?galleryBasement:undefined,
    rightDoor:unit.title==='대학솔약국'?solSide:undefined,depth:depth-.12,floor:0,soffit:2.32,obstacles}}
}
const oldRings=[[13.3,-45.2,140.4],[11.2,-16.1,123.5],[10.2,-3.4,106.5],[10.2,-6.8,100.3],[10.2,14.6,73.2]]
export function oldRoadRoof([h,,,,name,[r]]:Building){
  return !name && r.length===8 && oldRings.some(([height,x,z])=>h===height&&r[0]===x&&r[1]===z)
}
export const roadPoles=[-48.2,-65.3,-70.52,-89.85,-94.21,-101.76,-124.4,-134.18,-150.14,-154.56,-164.86]
  .map((u,i)=>{
    const utility=u===-150.14||u===-164.86||(i<8&&i%3===0)
    return {u,d:i>7?-5.01:-4.61,r:utility?.18:.094,h:utility?9.4:6.33}
  })
