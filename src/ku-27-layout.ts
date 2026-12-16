import {x25,z25,y25,down25,pigFloor,stairs25,dongDepth,dongDoor,dongFloor,dongTables,dongLevel,dongBase} from './ku-27-mom-layout'
import {quanDepth,quanBase,layoutDining27,shop27WestX,shabuZ,printZ} from './ku-27-dining-layout'
import {tigerX,tigerZ,tigerY,tigerDepth,tigerWidth,tigerDoor,tigerStair,tigerFloor,washX,washZ,washY,washDoor,washEquipment} from './ku-27-hill-layout'
import {teaX,teaZ,teaWidth,teaDepth,teaBase,nabiFloor,teaStair,cafeDoor} from './ku-27-tea-layout'
import {bridgeX,bridgeZ,bridgeBase,tables,counter} from './ku-27-phoya-layout'
import {malaX,malaZ,malaBase} from './ku-27-mala-layout'
import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export type Use='food'|'cafe'|'flowers'|'market'|'print'|'laundry'|'stairs'|'piloti'|'home'|'garage'
export type Unit={
  front:ShopFront,building:Building,w:number,depth:number,floors:number,finish:string,
  use:Use,label:string,bg:string,ink:string,upper:string,awning:string,
}
export const units27:Unit[]=[]
export const marketCut=3.38
export const milkCut=2.46
export const milkClearance=.77
export const cheolnamDoor=5.24
// Front coordinates are in metres. The first two lanes use the road-facing
// corners, while the cross street follows the diagonal to the existing zebra.
function unit(x:number,z:number,angle:number,w:number,base:number,floors:number,finish:string,
  use:Use,label:string,bg:string,ink:string,upper='',awning='',depth=7.6){
  const ax=Math.cos(angle),az=Math.sin(angle)
  const point=(u:number,d:number)=>[x+ax*u+az*d,z+az*u-ax*d]
  const name='정후 골목 · '+label
  const center=label==='철남'?cheolnamDoor:w*.48
  const front:ShopFront={x,z,ax,az,width:1,base,name,plan:{
    left:.13,right:w-.13,doorLeft:center-.72,doorRight:center+.72,depth:depth-.16,floor:0,soffit:2.67,
    obstacles:[{left:.16,right:w-.16,near:Math.max(depth-2.1,1.91),far:depth-.17},
      ...[.2,w-1.08].map(left=>({left,right:left+.88,near:1.32,far:Math.max(1.82,depth-2.5)}))],
  }}
  layoutDining27(label,front)
  if(use==='laundry'){
    front.plan.doorLeft=washDoor[0]
    front.plan.doorRight=washDoor[1]
    front.plan.obstacles=washEquipment
  }
  if(label==='한림타워 · 어흥식당'){
    front.plan.doorLeft=tigerDoor[0]
    front.plan.doorRight=tigerDoor[1]
    front.plan.basement={bottom:tigerFloor-base,floorAt:tigerStair}
    front.plan.obstacles=[]
  }
  if(use==='flowers'){
    front.plan.doorLeft=.31
    front.plan.doorRight=1.51
    front.plan.landing=flowerLanding
    front.plan.obstacles=[
      {left:.13,right:.56,near:1.36,far:4.28},
      {left:1.81,right:2.47,near:.17,far:4.24},
      {left:.13,right:2.46,near:4.64,far:5.78},
    ]
  }
  if(label==='Cafe BYEOLCHAE'){
    front.plan.doorLeft=cafeDoor[0]
    front.plan.doorRight=cafeDoor[1]
    front.plan.basement={bottom:nabiFloor-base,floorAt:teaStair}
    front.plan.obstacles=[]
  }
  if(label==='BE:BRIDGE'){
    front.plan.doorLeft=.49
    front.plan.doorRight=5.41
    const [left,right,near,far]=counter
    front.plan.obstacles=[{left,right,near,far},...tables.map(([u,d])=>({
      left:u-.72,right:u+.72,near:d-.85,far:d+.85,
    }))]
  }
  if(label==='퍼니펀플스방'){
    front.plan.doorLeft=.29
    front.plan.doorRight=2.67
    front.plan.obstacles=[]
  }
  if(label==='The Very Waffle')front.plan.obstacles=[
    {left:.14,right:w-.14,near:1.68,far:2.11},
    {left:.15,right:.62,near:.53,far:1.68},
  ]
  // Join the glass south wing to the existing west-facing shop at 42-3.
  if(label==='Waffle Alley'){
    front.plan.doorLeft=6.18
    front.plan.doorRight=7.76
    front.plan.depth=depth+.46
    front.plan.right=12.52
    front.plan.obstacles=[
      {left:.11,right:2.83,near:5.67,far:depth+.43},
      {left:4.05,right:12.55,near:5.67,far:depth+.43},
      {left:4.34,right:5.72,near:1.24,far:3.25},
      {left:8.53,right:12.41,near:1.72,far:3.51},
      {left:1.04,right:2.36,near:1.17,far:3.17},
    ]
  }
  if(label==='BIYA 부대찌개'){
    front.plan.left=3.59
    front.plan.doorLeft=10.84
    front.plan.doorRight=12.37
    front.plan.rightDoor={near:3.13,far:4.69}
    front.plan.obstacles=[
      {left:3.62,right:14.98,near:8.04,far:9.49},
      ...[5.11,7.74,13.83].flatMap(x=>[1.65,6.34].map(z=>({
        left:x-.81,right:x+.81,near:z-.72,far:z+.72,
      }))),
      {left:9.16,right:10.36,near:5.48,far:7.84},
    ]
  }
  if(use==='piloti'){
    // The central vestibules and the undercrofts follow different grades.
    if(label==='후천타워'){
      front.plan.left=6.61
      front.plan.right=8.84
      front.plan.doorLeft=6.635
      front.plan.doorRight=8.815
      front.plan.landing={depth:.33,tread:.33,riser:.15,steps:2}
    }
    front.plan.soffit=0
    front.plan.obstacles=[]
    front.plan.recesses=label==='THE CLASSIC'?[
      {left:.26,right:4.86,floor:.54,height:3.29,depth:5.94},
      {left:5.44,right:7.35,floor:0,height:2.69,depth:2.29},
      {left:7.86,right:11.75,floor:-.57,height:2.89,depth:6.04},
    ]:[
      {left:.28,right:4.47,floor:-.84,height:2.08,depth:3.29},
      {left:6.61,right:8.84,floor:0,height:2.62,depth:1.77},
    ]
  }
  const cut=use==='market'?marketCut:label==='MILK COUNTRY'?milkCut:0
  if(cut){
    front.plan.diagonalDoor={width:w,cut,halfOpening:milkClearance}
    front.plan.obstacles=[
      {left:.18,right:1.12,near:.43,far:4.88},
      {left:1.12,right:3.18,near:3.96,far:4.88},
      {left:4.7,right:5.86,near:3.46,far:5.57},
    ]
  }
  if(use==='market')front.plan.obstacles=[
    {left:.2,right:1.16,near:.25,far:7.35},
    {left:1.31,right:5.65,near:1.89,far:2.79},
    {left:1.31,right:5.65,near:4.19,far:5.09},
    {left:2.03,right:8.32,near:6.67,far:7.37},
    {left:w-1.15,right:w-.19,near:4.21,far:6.63},
    {left:6.95,right:7.82,near:.73,far:1.36},
    {left:9.03,right:9.86,near:2.79,far:3.36},
  ]
  if(label==='짜오차이족발덮밥'){
    front.plan.basement={bottom:pigFloor-y25,floorAt:stairs25}
    front.plan.doorLeft=down25.l
    front.plan.doorRight=down25.r
    front.plan.obstacles=[]
  }
  if(label==='동네'){
    front.plan.basement={bottom:dongFloor-base,floorAt:dongLevel}
    front.plan.doorLeft=dongDoor[0]
    front.plan.doorRight=dongDoor[1]
    front.plan.obstacles=[
      {left:.109,right:dongDoor[0],near:0,far:3.941},
      {left:.12,right:w-.15,near:9.5,far:10.36},
      ...dongTables.map(([u,d])=>({left:u-.697,right:u+.697,near:d-.751,far:d+.751})),
    ]
  }
  if(label==='철남')front.plan.basement={bottom:pigFloor-y25,floorAt:()=>0}
  if(label==='철남')front.plan.obstacles=[
    {left:.19,right:3.68,near:.32,far:1.78},
    {left:6.31,right:7.38,near:.36,far:2.39},
    {left:.19,right:w-.17,near:2.74,far:3.64},
  ]
  const street=cut?[...point(w-cut,0),...point(w,cut)]:point(w,0)
  const building:Building=[use==='stairs'?4.94:3.65+3.08*(floors-1),floors,0,0,name,[[...point(0,0),...street,...point(w,depth),...point(0,depth)]]]
  units27.push({front,building,w,depth,floors,finish,use,label,bg,ink,upper,awning})
}
const east=-Math.PI/2,west=Math.PI/2,north=Math.PI-.188,south=-.188
const brick='#8b493a',brown='#67423c',white='#e7e1d6',rose='#bc988b',charcoal='#292625'
const red='#b42d23',cream='#fff7e8',blue='#283851'
// Looking uphill, left bank.
unit(bridgeX,bridgeZ,east,5.9,bridgeBase,4,'#ada9a4','food','BE:BRIDGE',cream,red,'Phoya Phoya')
unit(bridgeX,bridgeZ-5.9,east,4.9,bridgeBase,4,'#ada9a4','food','퍼니펀플스방',blue,'#f9bf26')
export const flowerX=-512.38,flowerZ=267.42,flowerY=30.59
export const flowerLanding={depth:.37,tread:.32,riser:.117,steps:2}
export const flowerCrates=[[-.55,.28,-1.14,-.23],[1.58,2.55,-1.22,-.085]]
export function flowerBlocks(x:number,z:number,y:number,r:number){
  const u=flowerZ-z,d=flowerX-x
  return d<r&&d> -1.24-r&&u>-.57-r&&u<2.56+r&&y<flowerY+.96&&
    flowerCrates.some(([l,b,a,f])=>u+r>l&&u-r<b&&d+r>a&&d-r<f)
}
unit(flowerX,269.69,east,2.27,30.34,1,brick,'garage','BÁNH MÌ 362 TAKE OUT',white,charcoal,'','',6)
unit(flowerX,flowerZ,east,2.62,flowerY,4,brick,'flowers','꽃 풀 에','#dfd9f2','#423644','Flower shop','',6)
unit(-512.38,264.8,east,6.06,30.35,4,brick,'cafe','MILK COUNTRY',white,'#845633','특별식당','',6)
unit(-520.15,251.58,0,7.6,30.29,3,brown,'food','철남',cream,red,'엄마손식당','',3.82)
unit(x25,z25,east,4.3,y25,3,brown,'food','짜오차이족발덮밥',red,cream,'엄마손식당')
unit(shop27WestX,shabuZ,east,shabuZ-printZ,30.19,6,rose,'food','SHABURO 21',charcoal,cream)
unit(shop27WestX,printZ,east,4.14,30.19,6,rose,'print','PRINT CAFE',blue,cream,'','#2999ce')
unit(-513.03,219.8,east,8.1,30.32,4,'#ded9cf','home','흰 벽돌 주택',charcoal,white,'','',16.8)
unit(-512.84,209.6,east,10.3,30.32,4,'#ad795a','home','亭 宇',white,charcoal,'','',16.5)
unit(-512.9,195.45,east,10.75,30.36,5,'#795859','home','寶 成 타 워',white,charcoal,'','',15.75)
unit(-512.9,184.7,east,4.8,30.63,1,white,'garage','서측 차고',white,blue,'','',.32)
unit(-513.11,179.9,east,8.9,31.94,6,white,'home','북측 석재 건물',white,blue)
// Right bank. Leave the uphill accesses between the buildings open.
unit(teaX,teaZ,west,teaWidth,teaBase,4,rose,'cafe','Cafe BYEOLCHAE','#eee0c2',charcoal,'龍抄手','',teaDepth)
unit(-505.2,266.8,west,2.93,30.82,1,'#bcb8ae','garage','주유소','#bcb8ae',charcoal,'COFFEE FOOD')
unit(-505.2,258.94,west,7.85,30.86,4,rose,'food','동동 냉면.돈까스','#ddc6a4','#69431f','salad brick','#eddfcd')
unit(-505.45,240.6,west,10.28,31.09,3,white,'market','7-ELEVEN',white,'#264534','대박부동산','#14654c')
unit(-505.45,234.5,west,5.1,quanBase,3,brick,'food','QUAN BUI','#dfb956',charcoal,'','#3b493f',quanDepth)
unit(-505.45,226.1,west,7.72,31.25,4,'#bcb5af','food','효이당',charcoal,'#e0b664','','#efe6d9')
unit(-505.5,205.9,west,12.7,31.57,6,white,'food','백호카츠',cream,charcoal,'','#ddd0b8',10.9)
unit(-505.47,195.4,west,8.6,31.58,4,brick,'garage','녹색 천막 차고',white,blue,'','#327465')
unit(-505.4,191.1,west,4.3,31.59,1,white,'garage','줄무늬 차고',white,blue,'','',.32)
unit(tigerX,tigerZ,west,tigerWidth,tigerY,3,brick,'food','한림타워 · 어흥식당',white,'#996e38','','',tigerDepth)
unit(washX,washZ,west,7.85,washY,3,brick,'laundry','안암동빨래방',blue,cream,'24시 셀프빨래방 · 아이스크림 할인점')
// Exposed end of the uphill side street opposite the cross alley.
unit(-487.59,251.63,west,11.83,33.07,5,'#c2b5a1','home','청암원룸',white,charcoal,'','',5.17)
// Both sides of the westbound cut-through. Keep the Oozy and Compose corners.
unit(-519.89,260.69,north,3.76,30.23,3,brick,'food','BÁNH MÌ 362','#424343',cream,'','#b5a290')
unit(-523.6,261.4,north,3.58,30.23,3,brick,'food','시시마라탕',red,'#ffe492','일본 가정식 전문점')
unit(-527.14,262.08,north,3.01,30.23,1,white,'garage','22-6 셔터',white,charcoal,'','',4.1)
unit(-530.16,262.27,Math.PI,6.18,30.23,4,brick,'cafe','휴그린 프로틴 카페','#f3eceb','#597f2e','HUGREEN PROTEIN CAFE')
unit(-536.36,262.27,Math.PI,4.12,30.23,4,brick,'print','원앙 부동산 중개인 사무소','#ed662e',blue,'928-2615','',3.34)
unit(-541.25,261.6,Math.PI,3.92,30.23,4,rose,'cafe','RECORDISM',charcoal,cream,'정연빌딩','',3.34)
// Shop and 2F access tucked against the long south wall of 개운사길 22-3.
// Leave the existing OOZY corner terrace and its diagonal entry clear.
unit(-537.69,256.48,0,3.28,30.23,1,brick,'cafe','The Very Waffle','#e9b5b4',charcoal,'','',2.29)
unit(malaX,malaZ,0,2.89,malaBase,1,brick,'stairs','천라쿵푸 마라탕',red,cream,'','',3.26)
unit(-530.62,256.01,south,5.67,30.23,4,brown,'food','철판 볶음밥',cream,'#872f30','','#1d5951')
unit(-525.04,254.95,south,4.65,dongBase,3,brown,'food','동네','#f5e6bc','#871e1e','招财 猪脚饭','',dongDepth)
unit(-547.1,158.83,0,15.36,30.02,4,white,'cafe','Waffle Alley',blue,white,'CASA 1517','#293955',5.93)
unit(-531.63,158.83,0,15.62,31.81,4,'#bbb9b8','piloti','후천타워',white,blue,'','#679993',5.9)
unit(-515.5,164.32,Math.PI,12.1,31.91,5,white,'piloti','THE CLASSIC',white,blue,'','',6.55)
unit(-531.7,164.25,Math.PI,15.32,30.02,5,rose,'food','BIYA 부대찌개',charcoal,white,'','',9.64)

const replaced=new Set(['-494.9,216.9','-526.9,172.4','-497.7,172.5','-503.9,222','-493,266.1',
  '-492.9,248.3','-493.3,235.8','-522.6,232.8','-521.3,258.9','-513.8,198','-526.6,216.7','-545.3,162.1'])
export function oldRearLaneRoof([,,,,name,[ring]]:Building){
  return !name&&replaced.has(ring[0]+','+ring[1])
}
export const rooms27=new Map(units27.filter(u=>u.use!=='home'&&u.use!=='garage').map(u=>[u.front.name,u.front]))

// Keep the original atlas indices for every other storefront.
export function replaces27Frontage(x:number,z:number,name:string){
  return (name==='비야'&&Math.hypot(x+538.43,z-170.4)<.6)
    ||(name==='동동냉면돈까스'&&Math.hypot(x+497.75,z-258.94)<.6)
    ||(name==='세븐성북고대원룸점'&&Math.hypot(x+502.93,z-244.68)<.6)
    ||(name==='백호카츠'&&Math.hypot(x+500.34,z-204.11)<.6)
}

// Front garden bounds also drive the outside collision test.
export const beds27=[
  {name:'흰 벽돌 주택',left:4.07,right:7.46,depth:.484},
  {name:'亭 宇',left:.32,right:3.97,depth:.886},
  {name:'亭 宇',left:6.33,right:10.23,depth:.886},
  {name:'寶 成 타 워',left:.04,right:3.96,depth:1.219},
  {name:'寶 成 타 워',left:6.79,right:10.69,depth:1.219},
].map(b=>({...b,front:units27.find(u=>u.label===b.name)!.front}))

export function garden27Blocks(x:number,z:number,y:number,r:number){
  if(x< -514||x> -511||z<184||z>221)return false
  return beds27.some(({left,right,depth,front:f})=>y<f.base+.72&&
    x+r>f.x&&x-r<f.x+depth&&z+r>f.z-right&&z-r<f.z-left)
}
