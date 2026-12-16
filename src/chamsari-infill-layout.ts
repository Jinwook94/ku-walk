import type {Building,Point} from './geo'
import type {ShopFront} from './naks-shop-layout'

// Local u increases to the observer's right, d runs into the lot.
// The back of a visible vestibule is solid. Only surveyed public doors
// receive an opening. Recessed drives have no phantom door or shop floor.
type Facing=keyof typeof axes
const slope=Math.atan2(40.5,27.6),a=Math.cos(slope),b=Math.sin(slope)
const axes={W:[0,-1],E:[0,1],N:[1,0],S:[-1,0],SE:[a,-b],NW:[-a,b]} as const
export type Detail='arcade'|'brick'|'round'|'stone'|'glass'|'metal'|'tile'
export function lot(id:string,side:Facing,x:number,z:number,width:number,depth:number,
  base:number,skin:Detail,finish:string,levels:string[],door=0,accent='#f7f2e6',ink='#272429'){
  const [ax,az]=axes[side]
  const frame={x,z,ax,az,width}
  const point=(u:number,d:number):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
  const name='안암 상가 · '+id
  const height=4.06+3.28*(levels.length-1)
  const block:Building=[height,levels.length,0,0,name,[[...point(0,0),...point(width,0),...point(width,depth),...point(0,depth)]]]
  const lobby=Math.min(4.2,depth-.2)
  const pier=id==='22길 남측 현관'?3.9:2
  const parking=id==='22길 필로티'||id==='22길 북측 차고'||id==='22길 남측 현관'
  // Recess the collision outline under the upper slab, retaining the end piers.
  if(parking)block[5][0]=[
    ...point(0,0),...point(pier,0),...point(pier,lobby),...point(width-.72,lobby),
    ...point(width-.72,0),...point(width,0),...point(width,depth),...point(0,depth),
  ]
  const shop:ShopFront|undefined=door ? {...frame,name,base,plan:{
    left:.13/width,right:1-.13/width,depth:lobby,doorLeft:(door-.74)/width,
    doorRight:(door+.74)/width,soffit:2.75,floor:0,obstacles:[
      {left:0,right:Math.max(0,door-1.13)/width,near:1.48,far:lobby},
      {left:Math.min(width,door+1.13)/width,right:1,near:1.48,far:lobby}
    ]}}:undefined
  return {frame,point,name,block,shop,parking,pier,height,lobby,depth,base,skin,finish,levels,door,accent,ink}
}
export type Lot=ReturnType<typeof lot>
export const westLots=[
  lot('대빵오락실','W',-548,535.9,14.9,14,26.17,'glass','#393e45',
    ['대빵오락실','술기로운   맥주생활','STUDIO  ANAM','','히어로 보드게임카페',''],6.4,'#f6f1e6','#29252a'),
  lot('캑티가챠','W',-547.4,556,14.1,14,26.04,'arcade','#ece4df',
    ['CACTI GACHA SHOP','찜닭','PC CAFE','PC',''],8.7,'#e15a95','#fdf5e5'),
  lot('안암부부한의원','W',-546.5,573.1,11.5,14.3,25.92,'tile','#b8b6ac',
    ['','안암부부한의원   야간진료','보드게임카페','프리미엄고시텔',''],0,'#172857','#ffcf48'),
  lot('맥도날드','W',-544.55,593.35,13.9,15,24.62,'round','#eee9df',
    ['McDonald’s','','멘토즈스터디카페','Man De Salon','GYM',''],4.3,'#232325','#ffcc32'),
  lot('올리브영','W',-543.85,620.15,17.1,12.7,24.22,'stone','#c2bdb0',
    ['OLIVE YOUNG','고대 어시장','','',''],6.4,'#77746c','#ffffff'),
  lot('쿠마키친','W',-543.2,641.75,13.4,13,24.91,'brick','#c39183',
    ['KUMA KITCHEN','유자유 김치떡볶이','','',''],8.3,'#736761','#faf5ee')
]
const sideLots=[
  lot('옆살이 북쪽 카페','E',-490.4,471.6,16.8,11.2,25.23,'stone','#c1bbae',['','CAFE','',''],4.7,'#632831','#f5ebda'),
  lot('돼야지','E',-489.4,499.6,10.6,12.6,24.9,'tile','#d6cabc',['돼야지','','',''],6.3,'#f4ecda','#262227'),
  lot('오육','E',-489.0,514.0,11.6,11.3,24.7,'glass','#626975',['56 st   korean dining & pub','','',''],7.1,'#201e20','#f2bd69'),
  lot('붉은주택','E',-488.6,528.5,7.7,10.7,24.56,'brick','#895547',['','','',''],0.0),
  lot('곱창멀티샵','E',-488.1,537.0,8.6,11.5,24.45,'brick','#69443d',['곱창멀티샵','',''],3.6,'#ece8e1','#251d1f'),
  lot('골목집','E',-487.8,549.8,9.5,11.5,24.3,'metal','#cac8c1',['골목집','','',''],5.8,'#e3dfd8','#251e19'),
  lot('다올빌','E',-486.9,561.2,10.0,11.0,24.18,'stone','#e3dfd8',['다올빌','','',''],0.0,'#322c26','#bf944e'),
  lot('고대부동산 옆동','W',-496.8,523.6,8.2,8.2,24.77,'brick','#78605b',['','','',''],0,'#f5e37c','#151619'),
  lot('옆살이 적벽돌','W',-496.4,535.3,8.8,9.1,24.67,'brick','#8f5545',['','',''],0.0),
  lot('연탄','W',-496.1,546.8,10.6,9.2,24.55,'brick','#814b3c',['막걸리','',''],6.7,'#952d21','#f2d2ac'),
  lot('희야','W',-495.2,562.4,11.4,9.5,24.36,'brick','#88483d',['IZAKAYA 喜희夜야','',''],3.7,'#9d5a29','#271b13'),
  lot('옆살이 흰 상가','W',-494.7,572.3,8.4,9.0,24.29,'metal','#c2b9af',['박군','','',''],5.8,'#e6dfcd','#322820'),
  lot('아트박스 북쪽 상가','S',-567.5,408.1,14.1,15.3,30.91,'stone','#c5beb3',['','','',''],6.3,'#635442','#f7f3e7'),
  lot('북측 후면','N',-585.8,399.2,26.1,7.3,30.75,'metal','#d6d0c6',['','','',''],0.0),
  lot('경사로 유리동','N',-583.6,491.4,15.8,11.2,31.72,'glass','#80949c',['','','','',''],0.0),
  lot('경사로 임대동','S',-569.45,500.0,13.3,11.5,31.89,'metal','#c7c6c2',['','임대문의','',''],0.0),
  lot('맥도날드 옆 서관','N',-566.5,593.2,6.5,11.5,26.72,'stone','#beb2a3',['','','','','',''],0.0),
  lot('투썸','S',-557.2,603.8,13.4,16.9,25.72,'stone','#aea69d',['A TWOSOME PLACE','','','',''],4.6,'#2c2a29','#f7f5f0'),
  lot('카페 서쪽','S',-571.4,603.7,9.8,15.6,26.89,'tile','#c8c5bd',['','','','',''],0.0),
  lot('CU 옆 상가','N',-582.2,671.4,19.4,10.5,24.46,'tile','#c2c6ca',['Waffle Alley','임대','',''],17.5,'#263877','#faf7ef'),
  lot('고려대로24가길 북면','N',-478.8,490.3,9.3,16.9,25.19,'glass','#c4c1b5',['CAFE','','',''],5.7,'#4a9cbd','#ffffff'),
  lot('동쪽 모서리','S',-467.1,499.8,9.1,10.2,25.06,'stone','#bba28b',['','','','',''],0.0),
  lot('동쪽 주택','N',-462.2,489.9,8.1,12.2,25.21,'metal','#b3aa9e',['','','','',''],0.0),
  lot('지식을 담다','N',-452.3,492.0,12.7,11.1,25.27,'brick','#c6876d',['지식을 담다','','',''],8.4,'#f4ece2','#262521'),
  lot('동측 계단','S',-438.4,504.0,11.0,10.7,25.1,'brick','#8f5845',['','','',''],0.0),
  lot('동측 연립','S',-425.8,505.6,10.2,10.3,25.17,'brick','#835447',['','','',''],0.0),
  lot('24가길 남측 연립','S',-444.1,527.9,8.9,7.3,24.85,'brick','#895447',['','','',''],0.0),
  lot('24가길 골목 남쪽','S',-454.0,525.9,5.0,11.1,24.76,'metal','#c6beb0',['','','',''],0.0),
  lot('26길 지선 북면','N',-478.45,444.3,5.95,12.0,26.3,'tile','#cfc7b8',['','','','',''],0.0),
  lot('26길 지선 남면','S',-473.9,453.8,9.0,11.8,26.0,'metal','#b7aca0',['','','','',''],0.0),
]
const rearLots=[
  lot('22길 서측 주택','W',-596.7,414.3,8.4,10.1,33.58,'tile','#d0ccbf',['','','']),
  lot('22길 서측 현관','W',-596.1,428.4,8.4,15.2,34.18,'stone','#aaa295',['','','']),
  lot('22길 서측 연립','W',-593.6,457.7,6,16.6,34.36,'tile','#d9d2cc',['','','','']),
  lot('22길 서측 계단실','W',-593.7,472.8,8.3,11.6,34.46,'stone','#c8c3bc',['','','','']),
  lot('22길 북측 차고','E',-584.0,426.8,6.4,14.8,32.88,'stone','#c7c1b7',['',''],0.0),
  lot('22길 사선 지붕','E',-584.5,434.6,13.8,15.5,33.04,'tile','#cabbae',['','','',''],0.0),
  lot('22길 동측 창살','E',-584.1,450.0,12.4,15.9,33.12,'metal','#ac9a87',['','','',''],0.0),
  lot('22길 공동현관','E',-583.8,464.7,12.4,14.4,33.18,'stone','#c2b3a4',['','','','',''],0.0),
  lot('22길 황벽돌','E',-583.8,514.6,12.2,16.9,33.48,'brick','#b6986e',['','','',''],0.0),
  lot('22길 황벽돌 남동','E',-583.2,528.1,10.1,16.6,33.31,'brick','#b2946c',['','','',''],0.0),
  lot('22길 필로티','E',-583.7,543.1,17.2,16.4,32.02,'stone','#bd9988',['','','','',''],0.0),
  lot('22길 검은 담','E',-583.3,562.4,12.3,16.9,30.59,'metal','#bfb9ad',['','','',''],0.0),
  lot('22길 벽돌 주택','E',-582.9,576.6,10.8,14.8,29.9,'brick','#854a35',['','',''],0.0),
  lot('22길 종단 창','E',-582.4,621.4,8.0,17.6,25.19,'tile','#bbb2aa',['','','','',''],0.0),
  lot('22길 차고','E',-582.4,631.2,7.7,9.2,25.19,'metal','#687477',['','',''],0.0),
  lot('22길 연립 동측','W',-560.9,639.2,9.1,10.3,25.02,'brick','#966b5a',['','','',''],0.0),
  lot('22길 남측 현관','E',-582.6,642.8,10.8,19.4,25.15,'stone','#c6bcaf',['','','',''],0.0),
  lot('24길 이면 북1','E',-522.1,425.4,11.5,11.4,26.25,'brick','#854a38',['','',''],0.0),
  lot('24길 이면 북2','E',-521.6,440.0,11.0,10.4,25.82,'metal','#443a37',['','','','',''],0.0),
  lot('24길 이면 북3','E',-521.2,454.4,12.4,9.7,25.4,'brick','#644039',['','',''],0.0),
  lot('24길 이면 남1','E',-516.5,513.8,11.8,10.2,25.01,'brick','#8b5342',['','',''],0.0),
  lot('24길 이면 남2','E',-516.6,527.3,9.6,9.5,24.95,'brick','#84523e',['','',''],0.0),
  lot('24길 이면 남3','E',-516.4,539.9,10.7,9.9,24.76,'brick','#7e4735',['','',''],0.0),
  lot('24길 이면 남4','E',-516.5,553.1,11.5,10.2,24.65,'brick','#955745',['','',''],0.0),
  lot('24길 이면 남5','E',-515.9,567.4,11.2,9.6,24.57,'brick','#7b3e35',['','','',''],0.0),
  lot('26길 북동 빌라','E',-463.6,452.0,9.7,9.2,25.91,'stone','#c4b6a8',['','','',''],0.0),
  lot('26길 철문','E',-463.2,464.0,12.0,8.5,25.5,'brick','#8a4c36',['','',''],0.0),
  lot('24가길 갈림집','S',-450.1,502.1,8.4,11.6,25.06,'tile','#c1b7a6',['','','',''],0.0),
  lot('26길 동측 계단','W',-465.2,520.7,9.3,10.7,24.83,'brick','#83513e',['','',''],0.0),
  lot('26길 동측 차고','W',-464.1,542.2,12.6,10.4,24.6,'metal','#86827c',['','','',''],0.0),
  lot('26길 동측 베란다','W',-464.1,560.7,13.9,9.3,24.34,'brick','#a77e65',['','',''],0.0),
  lot('26길 남측 셔터','E',-486.1,572.6,5.2,12.1,24.1,'metal','#bfc2bf',['',''],0.0),
]
// 24ga-gil ends at an open car park. Follow the diagonal section of 26-gil
// on either side, leaving the narrow public footpath to Anam-ro clear.
const forkLots=[
  lot('24가길 차고동','E',-456.6,540.9,7.3,5.1,24.49,'brick','#8c5041',['','','','']),
  lot('안암어울림센터','SE',-455.2,562.2,14.2,3.8,24.37,'brick','#ab5945',['','','','']),
  lot('갈림길 적벽돌 연립','SE',-445.6,547.8,17.2,5.4,24.62,'brick','#896048',['','','','','']),
  lot('갈림길 흰 타일','NW',-430.8,544.8,13.9,8.8,24.58,'tile','#d7d3cd',['','','','','','']),
  lot('갈림길 종단 창','NW',-439.4,557.7,10.2,9.3,24.41,'stone','#b3a49a',['','','','','']),
  lot('삼거리 담장집','NW',-445.9,567.3,10.7,9.4,24.3,'stone','#cfbfb8',['','','','','']),
  lot('동쪽 주차장 남동','E',-418.8,524.5,9.3,11,25.01,'brick','#905348',['','','','','']),
  lot('동쪽 주차장 북동','N',-406.4,501.8,14.5,9.6,25.18,'tile','#bdb3ac',['','','','']),
  lot('동쪽 주차장 후면','E',-391.7,503,19.8,10,25.13,'metal','#d7d4ca',['','','','']),
]
export const forkCars=[-407,-404.2,-401.4,-398.6,-395.8].flatMap((x,i)=>
  [505.9,518.1].map((z,j)=>({x,z,angle:j?Math.PI:0,model:i===2?'sportage' as const:'avante' as const,
    paint:['#efede8','#26292c','#a7afb2','#faf8f3'][(i+j)%4],followGrade:true})))
export const infillLots=[...westLots,...sideLots,...rearLots,...forkLots]
const bays=rearLots.filter(l=>l.parking)
export function parkingSurface(x:number,z:number,terrain:(x:number,z:number)=>number){
  if(x< -586||x> -577||z<426||z>654)return
  for(const {frame,base,lobby,pier} of bays){
    const u=z-frame.z,d=x-frame.x
    if(u<pier||u>frame.width-.72||d< -1.48||d>lobby)continue
    return d>=0?base:base+(terrain(frame.x-1.48,z)+.18-base)*(-d/1.48)
  }
}
const shops=new Map(infillLots.map(l=>[l.name,l.shop]))
export const infillShop=(name:string)=>shops.get(name)
const replaced=new Set(['-606.8,406','-612.1,419.5','-610.3,457.5','-605.4,464.4',
  '-439.5,575.7','-547,525','-556.5,552.8','-546.4,564.9','-559.6,593.1',
  '-480.6,485.6','-473.9,501.1','-465.2,521.2','-478,519.6','-475.9,542.6',
  '-486.2,557.7','-485.8,548','-497.6,514.8','-497.8,527','-504.8,540.2',
  '-503.4,563.1','-494.2,568.8','-568.4,416.1','-558.7,398.7','-583.3,489',
  '-569.117,510.7','-575.7,670.2','-477,484.8','-455.1,490.4','-451.8,481.1',
  '-439.6,509','-448,512.7','-426.6,510.3','-475.3,442.1',
  '-569.9,430.8','-581.4,458.9','-566.4,526.4','-582.4,528.6','-581.2,547.8',
  '-564.9,564.5','-567.5,585.9','-580.2,635.1','-561.4,630.5','-563.4,650',
  '-510.1,435','-510.9,450.2','-519.9,460.9','-516.4,527.6','-516.4,549',
  '-516.6,554.4','-515.9,568.3','-463,453','-461.5,468.9','-450.4,501.3',
  '-475.3,517.4','-472.5,540.8','-466.6,551.3','-481.6,574.2'])
export function oldInfill([,,,,name,[r]]:Building){
  return name==='고려대로24길 44'||(!name&&replaced.has(r[0]+','+r[1]))
}

// The service lane south of the subway is narrow. Keep the drain and
// overhead lines clear of the two pedestrian paths on either side.
export const westTrees:Point[]=[
  [4,-546.77,518.8,'느티나무'],[4,-545.82,558.3,'느티나무'],
  [4,-542.11,643.8,'느티나무'],[4,-584.94,517.4,'느티나무'],
  [4,-584.93,522.8,'느티나무'],[4,-584.48,528.1,'느티나무']
]
export const servicePoles=[
  [-546.23,535.3],[-544.97,572.9],[-543.31,612.1],
  [-489.21,531.4],[-487.51,563.2],[-516.12,565.1]
] as const
export function infillObstruction(x:number,z:number,r:number){
  if(x> -410&&x< -392&&z>502&&z<522&&forkCars.some(c=>Math.abs(x-c.x)<.946+r&&Math.abs(z-c.z)<2.36+r))return true
  if(x> -593.83-r&&x< -591.83+r&&z>676.4-r&&z<680.74+r)return true
  if(x> -564.32-r&&x< -556.32+r&&z>682.12-r&&z<694.35+r){
    const u=-556.32-x,d=z-682.35
    if(u<2.2+r||u>4.96-r||d>11.8-r)return true
  }
  if(x< -555&&x> -587&&z>590&&z<686){
    if(boundaries.some(b=>Math.abs(z-b.z)<.122+r&&x>b.x-r&&x<b.x+b.length+r))return true
    if(boundaryTrees.some(([,a,b])=>Math.hypot(x-a,z-b)<r+.138))return true
  }
  if(z<516-r||z>646+r||x< -586-r||x> -487+r)return false
  return westTrees.some(([,a,b])=>Math.hypot(x-a,z-b)<r+.136)||
    servicePoles.some(([a,b])=>Math.hypot(x-a,z-b)<r+.163)
}

// Along the north edge of the open lot, facing the lane west of CU.
// Segments stop short of the existing karaoke stair and uphill turn.
export const boundaries=[
  {x:-583.4,z:681.2,length:13.3,height:1.68,kind:'block'},
  {x:-567.4,z:682.3,length:3.08,height:1.74,kind:'block'},
  {x:-585.2,z:594.65,length:16.64,height:2.29,kind:'retaining'},
] as const
export const boundaryTrees:Point[]=[
  ...[-582,-578,-574,-570,-565].map((x):Point=>[4,x,683.55,'소나무']),
  ...[-582,-578,-573,-570].map((x):Point=>[4,x,592.47,'느티나무'])
]
