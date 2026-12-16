import {w5Rack,laneBuildings,laneShops,replacedLane,laneApron} from './gaeunsa-lanes-layout'
import {infillLots,infillShop,oldInfill} from './chamsari-infill-layout'
import { exit2Buildings,exit2Rooms,oldExit2Roof } from './ku-exit2-shops-layout'
import {units27,rooms27,oldRearLaneRoof} from './ku-27-layout'
import {pochaBlock,pocha} from './chamsari-pocha-layout'
import {shop87,block87} from './chamsari-87-layout'
import {shop85,block85} from './chamsari-85-layout'
import {kongShop,kongBlock} from './chamsari-kong-layout'
import {yard86} from './chamsari-86-layout'
import {terraceShop,terraceBlock} from './chamsari-terrace-layout'
import {shop81,block81} from './chamsari-81-layout'
import {shop83,block83} from './chamsari-83-layout'
import {butcherShop,butcherBlock} from './chamsari-butcher-layout'
import {salmonShop,salmonBlock,oldSalmon} from './chamsari-26-55-layout'
import {shop50,blocks50,soupShop,old50} from './chamsari-50-layout'
import {shop49,block49,old49} from './chamsari-49-layout'
import {woonShop,woonBlock} from './chamsari-woon-layout'
import {shop39,block39} from './chamsari-39-layout'
import {dollShop,dollBlock,oldDoll} from './chamsari-doll-layout'
import {octShop,octBlock,oldOct} from './chamsari-octopus-layout'
import {hotShop,hotBlock,oldHot} from './chamsari-hoyeon-layout'
import {curryShop,curryBlock,oldCurry} from './chamsari-curry-layout'
import {shop45,block45,old45} from './chamsari-45-layout'
import {pubBlock,yeokjeon,oldPub} from './chamsari-yeokjeon-layout'
import {block24,shop24,old24} from './chamsari-insaeng-layout'
import {block20,shop20} from './chamsari-moirita-layout'
import {indiyaBlock,indiyaShop,oldIndiya} from './chamsari-indiya-layout'
import {palosBlock,palos} from './chamsari-palos-layout'
import {block9,shop9,old9} from './chamsari-baguette-layout'
import {block11,shop11,old11} from './chamsari-ttoryeot-layout'
import {block15,shop15,old15} from './chamsari-polaris-layout'
import {block17,shop17,old17} from './chamsari-tea-layout'
import {block1,shop1} from './chamsari-cherry-layout'
import {block5,shop5,old5} from './chamsari-jipsin-layout'
import {block7,shop7,old7} from './chamsari-town-layout'
import {block8,shop8,old8} from './chamsari-hub-layout'
import {block6,shop6,old6} from './chamsari-squid-layout'
import {block23,shop23,old23} from './chamsari-photolab-layout'
import {block25,shop25,old25} from './chamsari-preppers-layout'
import {block27,shop27,old27} from './chamsari-mattacco-layout'
import {block31,shop31,old31} from './chamsari-baskin-layout'
import {block35,shop35,old35} from './chamsari-ediya-layout'
import {block37,shop37} from './chamsari-frank-layout'
import {isaacShop,isaacBlock,oldIsaac} from './chamsari-isaac-layout'
import {shop47,block47} from './chamsari-47-layout'
import {shop51,block51,old51} from './chamsari-51-layout'
import {sevenShop,sevenBlock,oldSeven} from './chamsari-seven-layout'
import {monthlyShop,monthBlock} from './chamsari-monthliv-layout'
import {langShop,langBlock} from './chamsari-lang-layout'
import {samsung,samsungBlock} from './chamsari-samsung-layout'
import {coffeeBlocks,coffeeShops,oldCoffee} from './chamsari-coffee-layout'
import {center,centerBlocks} from './chamsari-center-layout'
import {fiveBlocks,fiveShop,printShop} from './chamsari-five-layout'
import {bonBlock,lens90} from './chamsari-90-layout'
import {artBlock,artbox,oldArtbox} from './chamsari-artbox-layout'
import {cornerBlocks,oldCorner,pub,seven} from './chamsari-corner-layout'
import {jeje,replaceHyein,hyeinBuilding,shutterBuilding} from './gaeunsa-hyein-layout'
import { gukbapDoor } from './ku-gukbap-layout'
import { salonDoor } from './ku-vivas-layout'
import {wonyoung,suiteBuilding} from './gaeunsa-wonyoung-layout'
import {suhwoo} from './ku-anam160-layout'
import { stationSignPosts } from './ku-anam-median'
import {hardware164} from './ku-anam164-layout'
import {office158,sol158,forecourt158} from './ku-anam158-layout'
import { jegiBuildings,jegiPaving,jegiPosts as jegiShopPosts,jegiShop } from './ku-jegi2-layout'
import {row162,posts162,trees162} from './ku-anam162-layout'
import { lensBuildings,lensPaving,lensPosts,lensShop,oldLensRoof } from './ku-goryeodae-92-layout'
import { corner24, binaName, yardStacks } from './ku-anam24-layout'
import { exitThreePosts } from './ku-anam-exit3-layout'
import {dinersBuildings,dinersReplace,kimbap,noodles} from './gaeunsa-diners-layout'
import {junctionShops,stopBuildings} from './gaeunsa-stop-layout'
import {towers,replaceCheongpyeong} from './gaeunsa-towers-layout'
import {haEun,textileParking,westBuildings,westReplaced} from './gaeunsa-west-layout'
import {stationNorth,replacedNorthRoof,northLanding} from './anam-station-north-layout'
import { chickenBuildings,chickenPaving,chickenPosts,chickenShop,oldChickenRoof } from './ku-anam122-layout'
import { jegiPosts } from './ku-jegi-island-layout'
import { bankBuildings,bankPaving,bankPosts,diner,oldBankRoof } from './ku-goryeodae-114-layout'
import {northUnits,northApron,oldNorthRoof} from './gaeunsa-north-layout'
import { bollards56,point56,row56,store56,laundry56,paving56 } from './anam-56-layout'
import { iceBuildings,icePaving,icePosts,iceShop } from './ku-goryeodae-104-layout'
import { exitSixIslands,forecourtFixtures,sixPosts,sixRack } from './ku-exit-six-layout'
import { oldTacoRoof,tacoBuildings,tacoPaving,tacoPosts,tacoShop } from './ku-goryeodae-100-layout'
import { mkOffice,mkPosts,mkPaving } from './ku-mk-layout'
import { oldRoadRoof,roadFront,roadPoles,roadUnits,ranges } from './ku-anam-station-road-layout'
import { cafeFront,sealEntrance,oldSealRoof,sealBuildings,sealPaving,sealPosts } from './ku-goryeodae-117-layout'
import { cornerBuildings,cornerPaving,cornerPosts,cornerShop } from './ku-anam130-layout'
import { southBuildings,oldSouthRoof,southPosts,southPaving,southShop } from './ku-anam134-layout'
import { row138Buildings,old138Roof,row138Posts,row138Paving,row138Shop } from './ku-anam138-layout'
import { kebyBuildings,kebyPaving,kebyPosts,kebyShop,oldKebyRoof } from './ku-keby-layout'
import type { Building,Point } from './geo'
import type { ShopFront } from './naks-shop-layout'

// u grows towards Anam Station. Depth starts at the glass line, positive indoors.
export const width=Math.hypot(18.1,21)
export const ax=-18.1/width,az=21/width
export const gateFloor=20.21
export function gateRowPoint(u:number,d=0):[number,number] {
  return [-85.1+ax*u+az*d,191.2+az*u-ax*d]
}
export function gateRowView(u:number,d:number){
  return [...gateRowPoint(u,d),Math.atan2(az,-ax)] as const
}
const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const gateUnits=[
  {name:'안암로 정문 맞은편 무간판 점포',a:0,b:10.2,h:4.48,depth:7,door:0,obstacles:[]},
  {name:'제일문화사',a:10.2,b:19.2,h:6.14,depth:7,door:11.12,obstacles:[
    fixture(12.35,16.94,2.36,3.14),fixture(10.44,11.46,4,5.7),fixture(13,16.75,5.4,6.54),fixture(17.39,19.2,0,7)]},
  {name:'인형뽑기샵',a:19.2,b:23.7,h:4.09,depth:13.95,door:21.45,obstacles:[
    fixture(19.31,20.32,.6,7.02),fixture(22.58,23.59,.6,7.02),fixture(19.31,23.59,8,13.95)]},
  {name:'아르떼헤어',a:23.7,b:width,h:4.09,depth:13.95,door:24.65,obstacles:[
    fixture(26.18,27.57,.89,6.36),fixture(23.8,25.52,4.81,5.58),fixture(23.8,27.6,8,13.95)]},
]
// The curb turns just beyond the hair salon. Keep the narrow alley clear.
export const bend=.092
const bx=ax*Math.cos(bend)+az*Math.sin(bend),bz=az*Math.cos(bend)-ax*Math.sin(bend)
export const rowEnd=53.42
export function printLanePoint(u:number,d=0):[number,number]{
  const [x,z]=gateRowPoint(width)
  return [x+bx*(u-width)+bz*d,z+bz*(u-width)-bx*d]
}
export function printLaneFrame(){
  const [x,z]=printLanePoint(0)
  return {x,z,ax:bx,az:bz,width:1}
}
export function printLaneView(u:number,d:number){
  return [...printLanePoint(u,d),Math.atan2(bz,-bx)] as const
}
export const printLaneUnits=[
  {name:'한울타리',a:30.1,b:37.9,h:5.98,depth:12.1,door:36.63,obstacles:[
    fixture(30.43,35.13,2.26,3.04),fixture(31.15,35.45,5.17,6.5)]},
  {name:'치즈밥있슈',a:37.9,b:45.24,h:10.67,depth:15.32,door:41.54,obstacles:[
    ...[38.42,43.04].flatMap(x=>[1.28,3.92].map(z=>fixture(x,x+1.62,z,z+1.92))),
    fixture(38.1,45.05,6.36,7.36)]},
  {name:'어글리머그',a:46.46,b:49.6,h:10.67,depth:13.4,door:48.71,obstacles:[
    fixture(46.63,47.94,.4,4.35),fixture(46.64,49.42,5.46,6.48)]},
  {name:'일미리 금계찜닭',a:49.6,b:rowEnd,h:10.67,depth:13.4,door:51.58,obstacles:[
    fixture(49.78,50.74,.8,5.61),fixture(52.37,53.22,1.06,4.83),fixture(49.8,53.24,6.52,7.43)]},
]
// Across from the main gate, looking towards Korea University Station.
export const northFrame={x:-85.1,z:191.2,ax,az,width:1}
export const stationUnits=[
  {name:'GS25 안암로22길',a:-40.6,b:-33,h:15.2,depth:12,door:-36.86},
  {name:'고명문화사',a:-33,b:-29.3,h:4.1,depth:7,door:-32.08},
  {name:'대일문구',a:-29.3,b:-23.6,h:4.1,depth:7,door:0},
  {name:'나히차 고려대점',a:-23.6,b:-16.1,h:10.95,depth:8,door:-17.44},
  {name:'감미디저트',a:-16.1,b:-12.48,h:10.95,depth:8,door:-15.18},
  {name:'다손김밥',a:-11.96,b:-8.34,h:6.38,depth:7,door:-11.04},
  {name:'HAMMER COFFEE ROASTERS',a:-8.34,b:-4.54,h:6.38,depth:7,door:-7.37},
  {name:'유성사 안암로',a:-4.54,b:0,h:6.38,depth:7,door:-3.51},
].map(unit=>{
  const {a,b,door,depth}=unit
  const side=door<(a+b)/2
  return {...unit,obstacles:!door?[]:[
    fixture(side?b-1.27:a+.26,side?b-.26:a+1.27,1.48,4.35),
    fixture(a+.2,b-.2,depth-1.45,depth-.38),
    ...(unit.name==='다손김밥'||unit.name==='HAMMER COFFEE ROASTERS'
      ?[fixture(door+.85,b-.24,.18,1.21)]:[]),
    ...(a===-40.6?[fixture(a+.35,a+1.47,1.31,5.6),fixture(a+2.2,a+5.35,6,6.86)]:[]),
  ]}
})
export const stationPosts=[{u:-12.23,d:-4.89,r:.19,h:10},{u:-5.9,d:-4.92,r:.09,h:7.6},
  {u:-37.48,d:-5.13,r:.19,h:10.2},{u:-24.96,d:-3.74,r:.057,h:2.77},{u:-27.3,d:-4.81,r:.09,h:4.1}]
  .map(post=>({...post,point:gateRowPoint(post.u,post.d)}))
export const gateRowBuildings=[...stationUnits,...gateUnits,...printLaneUnits].map<Building>(({a,b,h,depth,name})=>{
  const at=a<width?gateRowPoint:printLanePoint
  return [h,h>14?4:h>9?3:h>5?2:1,0,0,name,[[...at(a),...at(b),...at(b,depth),...at(a,depth)]]]
})
function forecourtBlock(name:string,u:number,d:number,w:number,l:number){
  const p=(i:number,j:number)=>gateRowPoint(u+i*w/2,d+j*l/2)
  gateRowBuildings.push([3.42,1,0,0,'안암로 주유소 '+name,[[...p(-1,-1),...p(1,-1),...p(1,1),...p(-1,1)]]])
}
for(const {u,d,w,l,name} of forecourtFixtures)forecourtBlock(name,u,d,w,l)
forecourtBlock('자전거 거치대',sixRack.u,sixRack.d,sixRack.w,sixRack.l)
for(const {u,d} of exitSixIslands)forecourtBlock('기둥 '+u,u,d,1.29,5.1)
for(const x of [-197,-184,-174])forecourtBlock('사무실 '+x,x,16.74,2.05,6.52)
forecourtBlock('후벽',-185.55,19.91,25,.15)
for(const {a,b,name,h,depth,floors,setback} of roadUnits){
  gateRowBuildings.push([h,floors,0,0,name,[[...gateRowPoint(a,setback),...gateRowPoint(b,setback),...gateRowPoint(b,setback+depth),...gateRowPoint(a,setback+depth)]]])
}
{
  const {left,right,partition,rear,height}=corner24
  gateRowBuildings.push([height,5,0,0,binaName,[[...gateRowPoint(left,partition),...gateRowPoint(right,partition),
    ...gateRowPoint(right,rear),...gateRowPoint(left,rear)]]])
}
gateRowBuildings.push(w5Rack.building,...laneBuildings.map(b=>b.building))
gateRowBuildings.push(...northUnits.map(unit=>unit.building))
gateRowBuildings.push(...exit2Buildings,...row56,...kebyBuildings,...row138Buildings,...southBuildings,...cornerBuildings,...sealBuildings,mkOffice,...tacoBuildings,...iceBuildings,...bankBuildings,...chickenBuildings,...lensBuildings,...jegiBuildings)
gateRowBuildings.push([10.67,3,0,0,'안암로 144 계단',[[...printLanePoint(45.24),...printLanePoint(46.46),...printLanePoint(46.46,13.4),...printLanePoint(45.24,13.4)]]])
gateRowBuildings.push(hyeinBuilding,shutterBuilding,suiteBuilding,...stopBuildings,...towers.map(t=>t.building),...westBuildings,...dinersBuildings,...stationNorth.map(unit=>unit.building))
gateRowBuildings.push(...infillLots.map(l=>l.block))
gateRowBuildings.push(...cornerBlocks,artBlock,bonBlock,...fiveBlocks,...centerBlocks,...coffeeBlocks,samsungBlock,langBlock,yard86,block85,block87,kongBlock,sevenBlock,terraceBlock,block81,block83,butcherBlock,salmonBlock,...blocks50,block49,woonBlock,block39,dollBlock,octBlock,hotBlock,curryBlock,pochaBlock,block24,block20,indiyaBlock,pubBlock,palosBlock,block9,block11,block15,block17,block1,block5,block7,block8,block6,block23,block25,block27,block31,block35,block37,isaacBlock,block45,block47,block51,monthBlock)
gateRowBuildings.push(...units27.map(unit=>unit.building))
export function oldGateRoof(building:Building) {
  if(replacedLane(building)||oldNorthRoof(building))return true
  if(oldExit2Roof(building) || oldRearLaneRoof(building))return true
  if(oldInfill(building))return true
  if(oldSalmon(building)||old50(building)||old49(building)||oldDoll(building)||oldOct(building)||oldHot(building)||oldCurry(building)||building[4]===shop47.name||oldPub(building)||old24(building)||oldIndiya(building)||old9(building)||old11(building)||old15(building)||old17(building)||old5(building)||old7(building)||old8(building)||old6(building)||old23(building)||old25(building)||old27(building)||old31(building)||old35(building)||oldIsaac(building)||old45(building)||old51(building)||oldSeven(building)||oldCoffee(building)||oldCorner(building)||oldArtbox(building))return true
  if(replaceHyein(building)||replaceCheongpyeong(building)||westReplaced(building)||dinersReplace(building)||replacedNorthRoof(building))return true
  const [h,,,,name,[r]]=building
  if(!name && r.length===8 && ((h===10.2 && ((r[0]===-71.3 && r[1]===173) || (r[0]===-72.2 && r[1]===187))) ||
    (h===4 && r[0]===-61.5 && r[1]===170.7)))return true
  return oldLensRoof(building) || oldChickenRoof(building) || oldBankRoof(building) || oldTacoRoof(building) || oldRoadRoof(building) || oldSealRoof(building) || oldSouthRoof(building) || old138Roof(building) || oldKebyRoof(building) || !name && h===10.2 && r.length===8 && ((r[0]===-103.2 && r[1]===240.4) || (r[0]===-92.3 && r[1]===221.4) || (r[0]===-91.4 && r[1]===209.3))
}
export function gateRowShop(name:string):ShopFront|undefined {
  const infill=infillShop(name)
  if(infill)return infill
  const entrance=exit2Rooms.find(s=>s.name===name)
  if(entrance)return entrance
  const room=rooms27.get(name)
  if(room)return room
  if(name===pocha.name)return pocha
  if(name===yeokjeon.name)return yeokjeon
  if(name===shop20.name)return shop20
  if(name===shop24.name)return shop24
  if(name===indiyaShop.name)return indiyaShop
  if(name===palos.name)return palos
  if(name===shop9.name)return shop9
  if(name===shop11.name)return shop11
  if(name===shop15.name)return shop15
  if(name===shop17.name)return shop17
  if(name===shop1.name)return shop1
  if(name===shop5.name)return shop5
  if(name===shop7.name)return shop7
  if(name===shop8.name)return shop8
  if(name===shop6.name)return shop6
  if(name===shop23.name)return shop23
  if(name===shop25.name)return shop25
  if(name===shop27.name)return shop27
  if(name===shop31.name)return shop31
  if(name===shop35.name)return shop35
  if(name===shop37.name)return shop37
  if(name===isaacShop.name)return isaacShop
  if(name===shop45.name)return shop45
  if(name===shop83.name)return shop83
  if(name===terraceShop.name)return terraceShop
  if(name===shop81.name)return shop81
  if(name===butcherShop.name)return butcherShop
  if(name===shop85.name)return shop85
  if(name===shop87.name)return shop87
  if(name===kongShop.name)return kongShop
  if(name===salmonShop.name)return salmonShop
  if(name===shop50.name)return shop50
  if(name===soupShop.name)return soupShop
  if(name===shop49.name)return shop49
  if(name===woonShop.name)return woonShop
  if(name===shop39.name)return shop39
  if(name===dollShop.name)return dollShop
  if(name===octShop.name)return octShop
  if(name===hotShop.name)return hotShop
  if(name===curryShop.name)return curryShop
  if(name===shop47.name)return shop47
  if(name===shop51.name)return shop51
  if(name===sevenShop.name)return sevenShop
  if(name===monthlyShop.name)return monthlyShop
  if(name===langShop.name)return langShop
  if(name===samsung.name)return samsung
  const coffee=coffeeShops.find(s=>s.name===name)
  if(coffee)return coffee
  if(name===center.name)return center
  if(name===fiveShop.name)return fiveShop
  if(name===printShop.name)return printShop
  if(name===lens90.name)return lens90
  if(name===artbox.name)return artbox
  if(name===seven.name)return seven
  if(name===pub.name)return pub
  if(name===jeje.name)return jeje
  if(name===wonyoung.name)return wonyoung
  const stop=junctionShops.find(s=>s.name===name)
  if(stop)return stop
  const tower=towers.find(t=>t.shop.name===name)
  if(tower)return tower.shop
  if(name===haEun.name)return haEun
  if(name===textileParking.name)return textileParking
  if(name===kimbap.name)return kimbap
  if(name===noodles.name)return noodles
  const north=stationNorth.find(unit=>unit.shop.name===name)
  if(north)return north.shop
  const alley=laneShops.find(s=>s.name===name)
  if(alley)return alley
  const northUnit=northUnits.find(u=>u.name===name)
  if(northUnit)return northUnit.shop
  if(name===store56.name)return store56
  if(name===laundry56.name)return laundry56
  if(name===gukbapDoor.name)return gukbapDoor
  if(name===salonDoor.name)return salonDoor
  if(name===sealEntrance.name)return sealEntrance
  if(name===cafeFront.name)return cafeFront
  const unit=stationUnits.find(shop=>shop.name===name) ?? gateUnits.find(shop=>shop.name===name) ?? printLaneUnits.find(shop=>shop.name===name)
  if(!unit?.door)return roadFront(name,northFrame) ?? kebyShop(name) ?? row138Shop(name) ?? southShop(name) ?? cornerShop(name) ?? tacoShop(name) ?? iceShop(name) ?? chickenShop(name) ?? lensShop(name) ?? jegiShop(name) ?? (name===diner.name?diner:undefined)
  const {a,b,door,obstacles,depth}=unit
  const second=a>=width
  const [x,z]=second?printLanePoint(0):gateRowPoint(0)
  return {name,x,z,ax:second?bx:ax,az:second?bz:az,width:1,base:gateFloor,plan:{
    left:a+.11,right:b-.11,depth:(a<0?depth:Math.min(depth,8))-.1,doorLeft:door-.64,doorRight:door+.64,
    floor:0,soffit:2.3,obstacles,
  }}
}

export const gatePosts=[
  {u:13.38,d:-4.58,r:.19,h:9.2},
  {u:20.57,d:-4.91,r:.105,h:8.4},
  {u:14.68,d:-4.44,r:.12,h:.61},
].map(post=>({...post,point:gateRowPoint(post.u,post.d)}))
export const printPosts=[
  {u:39.58,d:-4.56,r:.09,h:4.16},
  {u:42.36,d:-4.95,r:.16,h:8.55},
  {u:50.26,d:-4.76,r:.195,h:9.42},
  {u:52.57,d:-5.13,r:.12,h:.61},
].map(post=>({...post,point:printLanePoint(post.u,post.d)}))
export const roadside162=trees162.map<Point>(u=>[4,...gateRowPoint(u,-4.23),'가로수'])
const forecourtPosts=[...[...hardware164,...posts162,...sixPosts].map(({u,d,r})=>({point:gateRowPoint(u,d),r})),...forecourt158.map(({u,d})=>({point:gateRowPoint(u,d),r:.15})),...[-175.45,-191.67].map(u=>({point:gateRowPoint(u,-13.68),r:.17})),
  {point:gateRowPoint(-190.24,-13.39),r:.24}]
export const allGatePosts=[...yardStacks.map(({u,d,r})=>({point:gateRowPoint(u,d),r})),...bollards56.map(u=>({point:point56(u,-2.96),r:.071})),...forecourtPosts,...roadPoles.map(p=>({...p,point:gateRowPoint(p.u,p.d)})),...stationPosts,...gatePosts,...printPosts,...kebyPosts,...row138Posts,...southPosts,...cornerPosts,...sealPosts,...mkPosts,...tacoPosts,...icePosts,...bankPosts,...jegiPosts,...chickenPosts,...exitThreePosts,...lensPosts,...jegiShopPosts,...stationSignPosts]
export const printSlope=(u:number)=>.028+.044*(u-width)/(rowEnd-width)
export function gatePaving(x:number,z:number){
  const landing=northLanding(x,z)
  if(landing!==undefined)return landing
  const paving=laneApron(x,z) ?? northApron(x,z) ?? paving56(x,z) ?? kebyPaving(x,z) ?? row138Paving(x,z) ?? southPaving(x,z) ?? cornerPaving(x,z) ?? sealPaving(x,z) ?? mkPaving(x,z) ?? tacoPaving(x,z) ?? icePaving(x,z) ?? bankPaving(x,z) ?? chickenPaving(x,z) ?? lensPaving(x,z) ?? jegiPaving(x,z)
  if(paving!==undefined)return paving
  if(x>10 && x<62 && z>23 && z<82){
    const u=(x+85.1)*ax+(z-191.2)*az,d=-(x+85.1)*az+(z-191.2)*ax
    if(u>=-172.55 && u<=-166.88 && d>=-15 && d<=5.65)return gateFloor
    if(u>=-194 && u<=-172.91 && d>=5 && d<=(u>=-178.98||u<=-188.95?14.77:11.94))return 20.172
  }
  if(x>=-61 && x<=25 && z>=60 && z<=157){
    const t=-(x+85.1)*ax-(z-191.2)*az,d=(x+85.1)*az-(z-191.2)*ax
    if(t>=-row162.right && t<=-row162.left && d>=0 && d<=row162.front)return gateFloor
    if(t>=-suhwoo.right && t<=-suhwoo.left && d>=0 && d<=suhwoo.front)return gateFloor
    if(t>=-office158.right && t<=-office158.left && d>=0 && d<=office158.front)return gateFloor
    if(t>=-sol158.edge-.56 && t<=-sol158.edge && d>=0 && d<=sol158.length)return gateFloor
    if(t>=-corner24.right && t<=-corner24.left+.55 && d>=0 && d<=corner24.front)return gateFloor
    if(t> -corner24.left && t<=-corner24.left+.55 && d>=0 && d<=corner24.rear)return gateFloor
    if(d>=-5.6 && d<0 && ranges.some(([l,r])=>t>=l && t<=r))return gateFloor-.028*d
  }
  if(x>=-90 && x<=-58 && z>156 && z<=192){
    const u=(x+85.1)*ax+(z-191.2)*az,d=(x+85.1)*az-(z-191.2)*ax
    if(u>=stationUnits[0].a && u<0 && d>=-5.6 && d<0)return gateFloor-.028*d
  }
  if(x< -124 || x> -85 || z<187 || z>234)return
  if(z>207){
    const [px,pz]=gateRowPoint(width)
    const u=width+(x-px)*bx+(z-pz)*bz,d=(x-px)*bz-(z-pz)*bx
    if(u>=width && u<=rowEnd && d>=-5.6 && d<0)return gateFloor-printSlope(u)*d
  }
  const u=(x+85.1)*ax+(z-191.2)*az,d=(x+85.1)*az-(z-191.2)*ax
  if(u>=0 && u<=width && d>=-5.6 && d<0)return gateFloor-.028*d
}
