import { Color } from 'three'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { cable, utilityPole } from './naks-bongcheon-244'
import { samhoGate } from './naks-samho-layout'
import { gopchangShop, wowShop } from './naks-shop-layout'
import { yeokgilAnchor, yeokgilAxis, yeokgilHumpRise, yeokgilHumps, yeokgilPoint, yeokgilPoles, yeokgilRails } from './naks-yeokgil-layout'
import { naksLabelKeys, naksLabels, neighborhoodLabels } from './neighborhood-labels'
import { Site } from './sadang-landmarks'

const brick=new Color('#966658')
const rearBrick=new Color('#755048')
const darkBrick=new Color('#5d4542')
const roofTrim=new Color('#916963')
const mortar=new Color('#ad8877')
const white=new Color('#d8d4c7')
const cream=new Color('#cfc4ad')
const panel=new Color('#b2aca0')
const steel=new Color('#a4aba5')
const dark=new Color('#342f2b')
const frame=new Color('#373d38')
const glass=new Color('#4d7279')
const paleGlass=new Color('#91acaa')
const greenGlass=new Color('#65a099')
const frost=new Color('#869d92')
const wood=new Color('#93734f')
const darkWood=new Color('#55413c')
const deck=new Color('#684c50')
const gopDeck=new Color('#af8954')
const posterPurple=new Color('#842a60')
const pink=new Color('#b67c8d')
const wine=new Color('#60314d')
const orange=new Color('#c5523f')
const brightRed=new Color('#a3443a')
const warm=new Color('#ffe4b7')
const charcoal=new Color('#2c2e2a')
const tile=new Color('#aa9d80')
const terracotta=new Color('#925546')
const chrome=new Color('#a7ada7')
const paver=new Color('#b0ada4')
const curb=new Color('#9f9e94')
const driveGreen=new Color('#668c80')
const yellow=new Color('#e0b636')
const tactile=new Color('#c7a457')
const paint=new Color('#e4e0d1')
const down:Normal=[0,-1,0]
const up:Normal=[0,1,0]

type Shop=typeof wowShop|typeof gopchangShop
type Label=keyof typeof naksLabels
type Ground=[number,number]

function window(wall:Wall,left:number,right:number,low:number,high:number,panes=2,depth=.038,tint=glass) {
  const span=(right-left)/panes
  wall.fixture(left-.048,right+.049,low-.059,high+.061,-.012,depth+.014,white,21)
  for(let i=0;i<panes;i++){
    const l=left+span*i,r=l+span
    wall.surface(l+.013,r-.012,low+.023,high-.025,i%3===1?tint:paleGlass,depth+.021,22,.76)
    if(i>0) wall.fixture(l-.016,l+.017,low,high,depth+.016,depth+.055,steel)
    if(i%3===2) wall.surface(l+.032,r-.044,low+.05,high-.064,cream,depth+.036,6)
  }
}

function outdoorAC(wall:Wall,x:number,y:number,depth=.12) {
  wall.fixture(x-.358,x+.357,y,y+.581,depth-.082,depth+.21,white,21)
  wall.disc(x-.062,y+.289,depth+.219,.202,frame)
  wall.disc(x-.067,y+.291,depth+.226,.173,steel)
  for(let j=-3;j<4;j++) wall.surface(x-.215,x+.079,y+.289+j*.037-.007,y+.289+j*.037+.006,frame,depth+.232,6)
  wall.fixture(x-.294,x-.248,y-.132,y,depth-.022,depth+.214,steel)
  wall.fixture(x+.24,x+.286,y-.132,y,depth-.022,depth+.214,steel)
}

export function wowFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const front=nx>.86 && nz>.4 && w>7.75 && w<8.35
  const north=nx>.37 && nz<-.83
  wall.surface(0,w,front?3.24:-.43,h,front?brick:rearBrick,0,23)
  for(const y of [3.38,6.28,9.15]){
    wall.fixture(0,w,y-.075,y+.081,.005,.045,mortar,23)
  }
  wall.fixture(0,w,h-.125,h+.025,-.027,.163,roofTrim,21)
  if(front) {
    const pairs=[[.145,.369],[.581,.839]]
    for(const [floor,height] of [[4.12,1.50],[7.18,1.42],[h-.17,1.08]] as const){
      for(const [a,b] of pairs){
        const l=w*a,r=w*b
        const inset=floor>9.8?.31:0
        window(wall,l+inset,r-inset,floor,floor+height,2)
        const head=floor+height+.115
        for(let x=l-.061+inset;x<r+.066-inset;x+=.088) wall.surface(x,x+.061,head-.055,head+.035,darkBrick,.023,23)
      }
    }
    outdoorAC(wall,w*.756,7.137)
    wowStorefront(wall,offset,glazing)
    wowInterior(wall,offset,glazing)
  } else if(north){
    wall.surface(w*.037,w*.551,.06,3.13,white,.005,21)
    window(wall,w*.109,w*.492,.92,2.44,3,.037,greenGlass)
    wall.fixture(w*.108,w*.838,7.14,7.33,-.049,.55,white,21)
    window(wall,w*.125,w*.816,7.44,9.68,8,.231,greenGlass)
    for(const u of [.277,.475,.694]){
      const x=w*u
      wall.fixture(x-.52,x+.52,h-.07,h+.45,.125,.359,white,21)
      wall.face([[x-.52,h+.45],[x+.52,h+.45],[x+.009,h+.86],[x+.006,h+.855]],.368,cream,21)
      wall.surface(x-.29,x+.29,h+.04,h+.39,glass,.384,22,.72)
    }
    outdoorAC(wall,w*.139,7.31)
  } else {
    for(const y of [1.03,4.11,7.12]) {
      window(wall,w*.142,w*.401,y,y+1.27,w>10?3:2)
      window(wall,w*.565,w*.829,y+.05,y+1.27,w>10?3:2)
    }
  }
}

export function gopchangFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const front=nx>.87 && nz>.4 && w>7.88 && w<8.45
  const north=nx>.34 && nz<-.86
  wall.surface(0,w,front?3.28:-.43,h,front?brick:rearBrick,0,23)
  wall.fixture(-.012,w+.025,h-.34,h-.115,-.09,.178,white,21)
  wall.fixture(-.012,w+.025,h-.12,h+.052,-.15,.241,roofTrim,21)
  if(front) {
    for(const [bottom,top] of [[4.09,5.79],[7.06,8.78]]){
      window(wall,w*.156,w*.431,bottom,top,3)
      window(wall,w*.543,w*.852,bottom+.057,top+.013,3,.039,greenGlass)
    }
    wall.fixture(w*.884,w,6.89,h-.313,.018,.198,white)
    window(wall,w*.898,w*.99,7.0,8.936,1,.176,greenGlass)
    for(const x of [.137,.30,.427,.58,.732,.871]){
      const u=w*x
      wall.fixture(u-.45,u+.45,h-.061,h+.26,-.822,-.294,darkBrick,21)
      wall.leaves(u,-.58,h+.09,.48,.42)
    }
    gopchangStorefront(wall,offset,glazing)
    gopchangInterior(wall,offset)
  } else if(north){
    wall.fixture(0,w*.706,6.92,7.11,-.015,.329,white,21)
    window(wall,w*.017,w*.787,7.10,8.97,7,.142,greenGlass)
    for(const y of [2.94,5.03]) window(wall,w*.325,w*.503,y,y+1.32,2,.049,glass)
    wall.surface(w*.11,w*.473,0,1.69,frame,.099,6)
    wall.fixture(w*.12,w*.459,.69,.94,.066,.127,wood,20)
  } else {
    for(const y of [1.08,4.12,7.13]) {
      window(wall,w*.11,w*.399,y,y+1.46,3)
      window(wall,w*.583,w*.924,y,y+1.49,3,.039,greenGlass)
    }
  }
}

function openShop(wall:Wall,shop:Shop,glazing:GeometryBatch|undefined,frostHeight:number,trim:Color,signOffset:number) {
  const w=wall.width,left=w*shop.left,right=w*shop.right,a=w*shop.doorLeft,b=w*shop.doorRight
  const high=2.58,floor=shop.floor+.026
  wall.surface(0,w,-.46,shop.floor,cream,0,21)
  wall.surface(0,left,shop.floor,3.34,rearBrick,0,23)
  wall.surface(right,w,shop.floor,3.34,rearBrick,0,23)
  wall.surface(left,right,high,3.34,rearBrick,0,23)
  const gop=shop===gopchangShop
  for(const [first,last] of [[left,a],[b,right]]){
    const panes=Math.max(1,Math.round((last-first)/.77))
    for(let i=0;i<panes;i++){
      const l=first+(last-first)*i/panes,r=l+(last-first)/panes
      if(glazing) wall.translucentPane(glazing,l+.029,r-.026,frostHeight,high-.034,glass,.068,.43)
      else wall.surface(l+.026,r-.023,frostHeight,high-.034,glass,.059,22,.68)
      wall.surface(l+.027,r-.025,floor+.018,frostHeight,frost,.086,22,.43)
      wall.fixture(l-.022,l+.023,floor,high,.018,.133,trim)
      if(gop) wall.naksSign('naksGopchangVinyl',signOffset,(l+r)*.5,frostHeight-.03,.108)
    }
  }
  for(const x of [a,b,right]) wall.fixture(x-.027,x+.027,floor,high,.014,.143,trim)
  wall.fixture(left,right,high-.043,high+.043,.018,.152,trim)
  wall.side(b-.023,floor+.041,high-.051,-.73,-.051,-1,glass,22,.49)
  wall.fixture(b-.067,b-.033,floor+.86,floor+1.25,-.69,-.602,steel)
}

function wowStorefront(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor,landing}=wowShop
  const l=w*left,r=w*right
  openShop(wall,wowShop,glazing,1.30,frame,offset)
  wall.fixture(l-.061,r+.08,2.61,3.68,.028,.264,white,21)
  wall.naksSign('naksWowName',offset,w*.5,3.176,.279)
  wall.shopAwning(w*.255,w*.805,2.664,2.457,.79,orange,brightRed)
  wall.deck(l-.051,r+.117,floor,-.034,landing.depth,deck,20)
  wall.surface(l-.05,r+.116,floor-landing.riser,floor,deck,landing.depth,20)
  for(let i=1;i<=landing.steps;i++){
    const near=landing.depth+(i-1)*landing.tread
    const height=floor-landing.riser*i
    wall.deck(l-.052,r+.117,height,near,near+landing.tread,deck,20)
    wall.surface(l-.05,r+.116,height-landing.riser,height,deck,near+landing.tread,20)
  }
  wall.naksSign('naksWowGlass',offset,w*.226,.91,.151)
  wall.naksSign('naksWowMenu',offset,w*.799,.916,.155)
  wall.naksSign('naksWowMeatPoster',offset,w*(doorLeft-.091),.901,.165)
  wall.naksSign('naksWowMeatPoster',offset,w*(doorRight+.071),.886,.161)
  blade(wall,offset,'naksWowVertical',w*.092,5.34,white,.87)
  wall.fixture(w*.888,w*.989,.25,1.52,.287,.435,darkWood)
  wall.naksSign('naksWowStanding',offset,w*.938,.886,.443)
  wall.fixture(w*.023,w*.069,.23,2.16,-.031,.232,cream)
}

function blade(wall:Wall,offset:number,key:Label,center:number,y:number,tint:Color,out:number) {
  const {height}=naksLabels[key]
  wall.fixture(center-.058,center+.052,y-height*.5-.055,y+height*.5+.05,.013,out+.09,tint,21)
  for(const facing of [-1,1] as const){
    wall.sideSign(key,offset,center+facing*.061,out*.54,y,facing)
  }
}

function gopchangStorefront(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{left,right,floor,landing}=gopchangShop
  const l=w*left,r=w*right
  openShop(wall,gopchangShop,glazing,1.44,frame,offset)
  for(const x of [.068,.508,.943]) wall.fixture(w*x-.102,w*x+.10,floor,2.64,.017,.167,steel,21)
  wall.fixture(l,r,2.66,3.60,.012,.249,posterPurple)
  for(const y of [2.669,3.581]) wall.fixture(l,r,y-.014,y+.016,.021,.267,white)
  wall.naksSign('naksGopchangName',offset,w*.504,3.134,.278)
  wall.shopAwning(l-.028,r+.081,2.693,2.486,.875,pink,wine)
  for(let x=l+.033;x<r-.045;x+=.16){
    wall.face([[x,2.42],[x+.080,2.383],[x+.157,2.42],[x+.079,2.451]],.967,pink)
  }
  wall.naksSign('naksGopchangBanner',offset,w*.708,2.12,.353)
  wall.naksSign('naksGopchangDoor',offset,w*(gopchangShop.doorLeft-.038),1.43,.154)
  blade(wall,offset,'naksGopchangBlade',w*.072,5.42,wine,.92)
  blade(wall,offset,'naksGopchangBlade',w*.919,5.20,wine,.91)
  for(const x of [.093,.453,.897]){
    wall.fixture(w*x-.014,w*x+.015,2.313,2.525,.466,.496,dark)
    wall.round(w*x,.477,2.107,2.353,.105,.122,warm,cream,34)
  }
  wall.deck(l-.105,r+.106,floor,-.014,landing.depth,gopDeck,20)
  wall.ramp(l-.101,r+.110,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,gopDeck)
  for(const u of [.095,.179,.242,.712,.800,.886,.925]){
    const x=w*u
    const size=u===.242 || u===.886?.135:.199
    wall.round(x,.30,floor+.007,floor+.395,size*.78,size,terracotta)
    wall.round(x,.30,floor+.381,floor+.401,size*.79,size*.85,darkWood)
    wall.fixture(x-.013,x+.016,floor+.394,floor+.804,.281,.313,wood)
    wall.leaves(x,.295,floor+.64,.52,size*1.38)
  }
  wall.fixture(l-.46,l+.019,.131,1.27,.406,.53,wine)
  wall.naksSign('naksGopchangBoard',offset,l-.245,.733,.543)
}

function roomShell(wall:Wall,shop:Shop,floorTint:Color,ceilingTint:Color) {
  const w=wall.width,l=w*shop.left,r=w*shop.right
  wall.deck(l,r,shop.floor,-shop.depth,.015,floorTint,20)
  wall.deck(l,r,shop.soffit,-shop.depth,.016,ceilingTint,42,down)
  wall.surface(l,r,shop.floor,shop.soffit,cream,-shop.depth,42)
  wall.side(l,shop.floor,shop.soffit,-shop.depth,.014,1,cream,42)
  wall.side(r,shop.floor,shop.soffit,-shop.depth,.014,-1,cream,42)
}

function wowInterior(wall:Wall,offset:number,glazing?:GeometryBatch) {
  roomShell(wall,wowShop,tile,panel)
  const w=wall.width,{floor,soffit,kitchen,counter}=wowShop
  const l=w*counter.left,r=w*counter.right
  wall.fixture(l,r,floor,floor+.73,-counter.far,-counter.near,steel,21)
  wall.fixture(l+.07,r-.06,floor+.684,floor+.724,-counter.far+.05,-counter.near-.047,brightRed)
  if(glazing) wall.translucentPane(glazing,l+.033,r-.033,floor+.70,floor+1.13,paleGlass,-counter.near+.018,.28)
  wall.fixture(l,r,floor+1.104,floor+1.163,-counter.far-.018,-counter.near+.028,steel,20)
  for(let i=0;i<4;i++){
    const x=l+.22+(r-l-.44)*i/3
    wall.fixture(x-.15,x+.15,floor+.729,floor+.754,-counter.near-.32,-counter.near-.13,cream)
    wall.fixture(x-.12,x+.116,floor+.754,floor+.813,-counter.near-.29,-counter.near-.166,brightRed)
  }
  wall.fixture(w*kitchen.left,w*kitchen.right,floor,floor+1.035,-kitchen.far,-kitchen.near,steel,21)
  wall.fixture(w*.594,w*.925,1.10,2.70,-8.15,-7.88,frame,21)
  for(const x of [.661,.75,.854]) wall.fixture(w*x-.04,w*x+.04,1.2,2.65,-7.90,-7.79,steel)
  wall.naksSign('naksWowInsideMenu',offset,w*.342,2.452,-8.15)
  for(const table of wowShop.tables) diningTable(wall,table,floor,false)
  for(const [x,z] of [[.24,2.03],[.74,2.03],[.23,5.50],[.73,5.50]]){
    wall.round(w*x,-z,soffit-.083,soffit-.033,.115,.128,warm,warm,34)
  }
}

function gopchangInterior(wall:Wall,offset:number) {
  roomShell(wall,gopchangShop,tile,charcoal)
  const w=wall.width,{floor,soffit,service}=gopchangShop
  for(const side of [1,-1]){
    const x=w*(side===1?gopchangShop.left:gopchangShop.right)
    wall.side(x+side*.024,floor,floor+.99,-gopchangShop.depth+.06,.001,side,wood,21)
    for(let z=.39;z<gopchangShop.depth-.1;z+=.178){
      wall.side(x+side*.031,floor,floor+.97,-z-.012,-z+.010,side,darkWood)
    }
  }
  wall.fixture(w*service.left,w*service.right,floor,floor+.99,-service.far,-service.near,steel,21)
  wall.naksSign('naksGopchangMenu',offset,w*.531,2.305,-gopchangShop.depth+.021)
  const {room,roomTable}=gopchangShop
  const l=w*room.left,r=w*room.right
  const raised=floor+.082
  wall.deck(l,r,raised,-room.far,-room.near,wood,20)
  wall.surface(l,r,raised,soffit,cream,-room.far+.012,42)
  for(const boundary of gopchangShop.roomWalls){
    wall.fixture(w*boundary.left,w*boundary.right,raised,soffit,-boundary.far,-boundary.near,cream,42)
  }
  wall.fixture(l-.038,l+.045,2.26,soffit,-room.doorFar,-room.doorNear,wood,42)
  wall.fixture(w*roomTable.left,w*roomTable.right,raised+.282,raised+.335,-roomTable.far,-roomTable.near,wood,20)
  for(const u of [w*roomTable.left+.10,w*roomTable.right-.10]){
    for(const z of [-roomTable.near-.10,-roomTable.far+.10]) wall.fixture(u-.035,u+.035,raised,raised+.29,z-.049,z+.05,darkWood)
    for(const z of [-roomTable.near+.24,-roomTable.far-.245]) wall.fixture(u-.174,u+.171,raised+.003,raised+.055,z-.139,z+.15,wine,20)
  }
  for(const table of gopchangShop.tables) diningTable(wall,table,floor,true)
  for(const depth of [1.75,4.89,7.90]){
    wall.fixture(w*.38,w*.62,soffit-.072,soffit-.035,-depth-.055,-depth+.052,warm,34)
  }
}

function diningTable(wall:Wall,table:{left:number;right:number;near:number;far:number},floor:number,round:boolean) {
  const w=wall.width,l=table.left*w,r=table.right*w
  const x=(l+r)*.5,z=-(table.near+table.far)*.5
  const y=floor+.727
  if(round) wall.round(x,z,y-.062,y,.48,.49,steel,steel,20)
  else wall.fixture(l+.065,r-.055,y-.061,y,z-.409,z+.409,wood,20)
  for(const u of [l+.28,r-.293]){
    wall.fixture(u-.024,u+.024,floor,y-.025,z-.223,z-.174,charcoal)
    wall.fixture(u-.024,u+.024,floor,y-.025,z+.183,z+.236,charcoal)
  }
  if(round) wall.round(x,z,y+.004,y+.049,.203,.227,dark,dark,20)
  else wall.fixture(x-.299,x+.299,y+.001,y+.039,z-.229,z+.229,charcoal,20)
  for(const delta of [-.29,.29]){
    wall.round(x+delta,z+.22,y+.002,y+.031,.071,.087,cream)
    if(round){
      wall.round(x,z+Math.sign(delta)*.41,floor,floor+.44,.187,.173,blackSeat)
      wall.round(x,z+Math.sign(delta)*.41,floor+.442,floor+.47,.174,.183,wine)
    }else{
      const dz=z+Math.sign(delta)*.49
      wall.fixture(x-.205,x+.205,floor+.398,floor+.448,dz-.163,dz+.16,darkWood)
      wall.fixture(x-.212,x+.215,floor+.387,floor+.849,dz-.013,dz+.014,wood)
    }
  }
  if(round){
    wall.fixture(x-.007,x+.007,2.43,2.846,z-.008,z+.009,steel)
    wall.round(x,z,2.32,2.44,.067,.072,white)
  }
}
const blackSeat=new Color('#3f3530')

export function yeokgilShopStreet(batch:GeometryBatch,geo:Geography,pave:(outline:Ground[],lift:number,color:Color,kind:number)=>void,offset:number) {
  const rectangle=(l:number,r:number,near:number,far:number)=>[yeokgilPoint(l,near),yeokgilPoint(r,near),yeokgilPoint(r,far),yeokgilPoint(l,far)]
  const strip=(l:number,r:number,near:number,far:number,y:number,color:Color,kind:number)=>pave(rectangle(l,r,near,far),y,color,kind)
  strip(-11.33,-7.47,-9.85,-4.855,.151,driveGreen,20)
  strip(1.77,5.72,-9.45,-4.85,.157,paver,20)
  const last=geo.hasSamho?43.75:23.04
  if(geo.hasSamho) {
    const start=samhoGate.from-samhoGate.halfPier, end=samhoGate.to+samhoGate.halfPier
    for(const [a,b] of [[-11.58,start],[end,last]]) {
      strip(a,b,-4.86,-2.77,.197,paver,36)
      strip(a,b,-2.87,-2.73,.214,curb,21)
      strip(a,b,-2.698,-2.600,.211,yellow,5)
    }
    strip(start,end,-4.86,-2.72,.163,paver,36)
    for(let a=start+.27;a<end-.35;a+=1.35) strip(a,a+.74,-2.698,-2.600,.19,yellow,5)
    strip(start,end,-3.44,-3.13,.177,tactile,9)
    strip(-11.55,start,-3.44,-3.13,.211,tactile,9)
    strip(end,last,-3.44,-3.13,.211,tactile,9)
  }else{
    strip(-11.58,last,-4.86,-2.77,.197,paver,36)
    strip(-11.55,last,-3.44,-3.13,.211,tactile,9)
    strip(-11.57,last,-2.87,-2.73,.214,curb,21)
    strip(-11.62,last,-2.698,-2.600,.211,yellow,5)
  }
  for(const [along,across] of yeokgilRails){
    const [x,z]=yeokgilPoint(along,across)
    const post=new Site(batch,x,z,geo.meshHeight(x,z)+.205,...yeokgilAxis)
    curvedGuard(post)
  }
  const poles=yeokgilPoles.map(({along,across,height,transformer})=>{
    const [x,z]=yeokgilPoint(along,across)
    const pole=new Site(batch,x,z,geo.meshHeight(x,z)+.207,...yeokgilAxis)
    utilityPole(pole,height,.159,transformer)
    pole.column(0,0,.38,1.38,.162,yellow,20)
    return pole
  })
  for(const [a,b,sag] of [[8.72,9.87,.43],[8.35,9.50,.50],[5.54,6.33,.41],[5.30,6.11,.47],[5.18,5.94,.62]]){
    cable(batch,poles[0].point(0,.166,a),poles[1].point(0,.159,b),sag,.018)
  }
  const pole=poles[1]
  for(const [label,y] of [['naksYeokSchool',2.11],['naksYeokSchoolWarn',1.46]] as const){
    const {width,height}=naksLabels[label],index=offset+neighborhoodLabels.length+naksLabelKeys.indexOf(label)
    pole.front(-width*.5,width*.5,-.19,y-height*.5,y+height*.5,paint,15,index,1)
  }
  for(const hump of yeokgilHumps) roadHump(batch,geo,hump.center,hump.halfLength,hump.halfWidth)
  for(const [sign,along,across,direction] of [
    ['naksYeokPaintLimit',-7.92,.83,1],['naksYeokPaintZone',-5.81,.89,1],['naksYeokPaintChildren',-4.36,.93,1],
    ['naksYeokPaintLimit',20.91,-.96,-1],['naksYeokPaintZone',19.25,-.96,-1],['naksYeokPaintChildren',17.95,-.96,-1],
  ] as const){
    const {width,height}=naksLabels[sign]
    const index=offset+neighborhoodLabels.length+naksLabelKeys.indexOf(sign)
    const [a,b,c,d]=rectangle(along-height*.5,along+height*.5,across-width*.5,across+width*.5)
    const vertex=([x,z]:Ground):Vertex=>[x,geo.meshHeight(x,z)+.217,z]
    const corners=direction===1?[d,a,b,c]:[b,c,d,a]
    batch.quad(vertex(corners[0]),vertex(corners[1]),vertex(corners[2]),vertex(corners[3]),paint,up,37,index,1,1)
  }
}

function roadHump(batch:GeometryBatch,geo:Geography,center:number,halfLength:number,halfWidth:number) {
  const across=[-halfWidth,-halfWidth*.65,-halfWidth*.29,halfWidth*.08,halfWidth*.45,halfWidth*.79,halfWidth]
  const steps=12
  const point=(along:number,offset:number):Vertex=>{
    const [x,z]=yeokgilPoint(along,offset)
    return [x,geo.meshHeight(x,z)+.179+yeokgilHumpRise(x,z),z]
  }
  for(let i=0;i<steps;i++){
    const a=i/steps,b=(i+1)/steps
    const s=center-halfLength+2*halfLength*a,t=center-halfLength+2*halfLength*b
    for(let j=0;j<across.length-1;j++){
      const slantA=halfLength*.53*(a-.5),slantB=halfLength*.53*(b-.5)
      const edge=(idx:number,by:number)=>idx===0||idx===across.length-1?across[idx]:across[idx]+by
      batch.quad(point(s,edge(j,slantA)),point(s,edge(j+1,slantA)),point(t,edge(j+1,slantB)),point(t,edge(j,slantB)),
        j%2?paint:yellow,up,5,0,across[j+1]-across[j],t-s)
    }
  }
}

function curvedGuard(site:Site) {
  const path:Ground[]=[[-.453,-.024],[-.453,.355],[-.442,.421],[-.409,.469],[-.356,.495],[-.302,.501],
    [.302,.501],[.356,.495],[.409,.469],[.442,.421],[.453,.355],[.453,-.024]]
  for(let i=0;i<path.length-1;i++) {
    const [x,y]=path[i],[u,v]=path[i+1],span=Math.hypot(u-x,v-y)
    const point=(a:number,b:number,angle:number)=>site.point(a-(v-y)/span*.033*Math.cos(angle),.033*Math.sin(angle),
      b+(u-x)/span*.033*Math.cos(angle))
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,b=(j+1)*Math.PI/4
      const mid=(a+b)*.5
      const radial=site.normal(-(v-y)/span*Math.cos(mid),Math.sin(mid))
      site.face(point(x,y,a),point(u,v,a),point(u,v,b),point(x,y,b),chrome,
        [radial[0],(u-x)/span*Math.cos(mid),radial[2]])
    }
  }
  for(const x of [-.453,.453]) {
    site.column(x,0,.135,.182,.0355,yellow,20)
    site.column(x,0,.180,.197,.036,brightRed,20)
  }
}
