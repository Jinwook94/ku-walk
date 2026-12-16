import { Color } from 'three'
import type { Geography } from './geo'
import { cable, utilityPole } from './naks-bongcheon-244'
import { Site } from './sadang-landmarks'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import type { naksLabels } from './neighborhood-labels'
import { dongaAima, dongaCore, dongaEastWing, dongaFloor, dongaLobby,
  dongaMarket, dongaPoint, dongaPoles, dongaSoffit, dongaUdon } from './naks-shop-layout'

const panelBlue=new Color('#85aebd')
const panelJoint=new Color('#668c99')
const archBlue=new Color('#9abdc8')
const towerWhite=new Color('#d1d0cb')
const whiteShade=new Color('#aaa89f')
const silver=new Color('#839391')
const rib=new Color('#737978')
const ribLight=new Color('#929794')
const trim=new Color('#405253')
const glass=new Color('#4d7477')
const windowTints=['#406561','#679b8d','#74ae9b','#64988a','#517f79','#80ae9f'].map(color=>new Color(color))
const glassDark=new Color('#284547')
const sidewalk=new Color('#b2aea2')
const plinth=new Color('#848173')
const green=new Color('#1f613d')
const awningGreen=new Color('#26904e')
const awningStripe=new Color('#a8c970')
const scarlet=new Color('#913c34')
const ochre=new Color('#e7ae36')
const paper=new Color('#ddd8cb')
const black=new Color('#30302c')
const cream=new Color('#d7c8a8')
const ceiling=new Color('#bdb7a7')
const light=new Color('#ffedc6')
const timber=new Color('#97764e')
const stainedWood=new Color('#654339')
const steel=new Color('#a3aaa3')
const palePink=new Color('#c56d59')
const metalTable=new Color('#8e8e7e')
const stool=new Color('#b53e30')
const cupGreen=new Color('#376850')
const amberLamp=new Color('#ffc373')
const down:Normal=[0,-1,0]
const marks=['naksDongaSpine','naksDongaJaw','naksDongaShoulder','naksDongaKnee'] as const

type Sign=keyof typeof naksLabels
type Shop=typeof dongaAima|typeof dongaUdon|typeof dongaMarket|typeof dongaLobby

export function dongaTownFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[,,nz]}=wall
  const front=nz<-.88 && w>61
  if(!front) {
    wall.surface(0,w,-.75,h,panelBlue,0,21)
    tileJoints(wall,-.8,h,1.44)
    for(let x=1.22;x<w-2.25;x+=3.85) window(wall,x,x+2.34,4.39,6.55,0,2)
    wall.fixture(0,w,h-.16,h+.06,-.02,.14,panelJoint,21)
    return
  }
  wall.surface(0,w,-.75,dongaFloor,plinth,0,21)
  wall.surface(0,w,3.04,h,panelBlue,0,21)
  tileJoints(wall,3.04,h,1.43)
  wall.fixture(0,w,h-.15,h+.08,-.018,.125,archBlue,21)
  for(const [l,r] of [[.030,.156],[.178,.286],[.303,.405],[.532,.644],[.674,.825],[.861,.974]]){
    window(wall,w*l,w*r,4.36,6.36,.038,Math.round(w*(r-l)/1.17))
  }
  for(const [i,x] of [.061,.186,.279,.356].entries()){
    wall.naksSign(marks[i],offset,w*x,5.52,.157)
  }
  for(const [key,x,y] of [
    ['naksDongaForum',.112,8.19],['naksDongaDental',.281,8.22],['naksDongaMoses',.20,7.01],
    ['naksDongaAcademia',.393,7.2],['naksDongaClinicUpper',.532,7.25],['naksDongaEnglish',.604,8.19],
    ['naksDongaLaw',.912,8.22],['naksDongaLegalDetails',.910,7.0],['naksDongaEnglishWindows',.605,5.27],
  ] as const) wall.naksSign(key,offset,w*x,y,.173)
  portalArch(wall,w*.463,offset)
  const stepped=[{left:0,right:.018},{left:.406,right:.425},{left:.503,right:.554},{left:.639,right:.731},{left:.858,right:1}]
  for(const {left,right} of stepped) wall.surface(w*left,w*right,dongaFloor,3.04,trim,0,21)
  market(wall,offset,glazing)
  residenceLobby(wall)
  restaurantFront(wall,dongaAima,offset,'naksDongaAima',black,scarlet,glazing)
  restaurantFront(wall,dongaUdon,offset,'naksDongaUdon',scarlet,paper,glazing)
  closedShop(wall,.509,.551,'naksDongaSauna',stainedWood,offset,glazing)
  closedShop(wall,.647,.722,'naksDongaPharmacy',ochre,offset,glazing)
  closedShop(wall,.886,.970,'naksDongaClinic',trim,offset,glazing)
  wall.naksSign('naksDongaPharmacyTall',offset,w*.973,2.20,.169)
  aimaRoom(wall)
  udonRoom(wall,offset)
  for(const u of [.370,.388,.407,.420,.490,.508,.523,.542,.860,.874]) airUnit(wall,w*u,3.34,.195)
}

function tileJoints(wall:Wall,low:number,high:number,courseWidth:number) {
  const w=wall.width
  for(let x=courseWidth;x<w-.09;x+=courseWidth) wall.surface(x-.010,x+.010,low,high,panelJoint,.018,6)
  for(let y=low+.52;y<high-.08;y+=.69) wall.surface(0,w,y-.009,y+.009,panelJoint,.019,6)
}

function window(wall:Wall,l:number,r:number,low:number,high:number,setback:number,panes:number,index=0,transom=.38) {
  const step=(r-l)/panes
  const middle=low+(high-low)*transom
  wall.surface(l,r,low-.027,high+.018,trim,setback+.024,6)
  for(let i=0;i<panes;i++){
    const x=l+i*step, color=windowTints[(index+i*5)%windowTints.length]
    wall.surface(x+.021,x+step-.025,low+.029,high-.022,color,setback+.037,22,.83)
    wall.fixture(x-.019,x+.018,low,high,setback+.022,setback+.076,silver)
  }
  wall.fixture(r-.020,r+.020,low,high,setback+.024,setback+.080,silver)
  wall.fixture(l,r,middle-.018,middle+.020,setback+.022,setback+.081,trim)
  wall.fixture(l,r,low-.032,low+.019,setback+.020,setback+.103,silver)
  wall.fixture(l,r,high-.015,high+.032,setback+.021,setback+.094,silver)
}

function portalArch(wall:Wall,c:number,offset:number) {
  const spring=7.35,inner=3.53,outer=4.51,base=5.93
  wall.fixture(c-outer,c+outer,base-.14,base+.06,.063,.431,panelBlue,21)
  for(const sign of [-1,1]){
    const signed=sign*(outer+inner)*.5
    wall.fixture(c+signed-.48,c+signed+.48,base,spring,.065,.387,archBlue,21)
  }
  window(wall,c-inner,c+inner,base,spring,.191,6,0,.40)
  const at=(angle:number,radius:number):[number,number]=>[c+Math.cos(angle)*radius,spring+Math.sin(angle)*radius]
  for(let segment=0;segment<24;segment++){
    const a=segment*Math.PI/24,b=(segment+1)*Math.PI/24
    const gap=.0025
    wall.face([at(a,inner),at(b,inner),at(b-gap,outer),at(a+gap,outer)],.383,archBlue,21)
    wall.face([at(a,inner-.11),at(b,inner-.11),at(b,inner+.018),at(a,inner+.018)],.405,trim)
    wall.face([at(a,.34),at(b,.34),at(b,inner-.087),at(a,inner-.087)],.239,windowTints[Math.floor(segment/3)%windowTints.length],22,.75)
  }
  for(let i=1;i<8;i++){
    const angle=i*Math.PI/8
    wall.face([at(angle-.012,1.03),at(angle+.012,1.03),at(angle+.009,inner),at(angle-.009,inner)],.266,trim)
  }
  wall.disc(c,spring+.061,.312,1.11,trim)
  wall.disc(c,spring+.061,.319,1.019,windowTints[2])
  const {width:w}=wall
  for(const x of [w*.429,w*.501]){
    wall.fixture(x-.42,x+.42,0,base,.023,.45,silver,21)
    for(let i=-5;i<=5;i++) wall.surface(x+i*.058-.013,x+i*.058+.012,.33,base-.10,trim,.454,6)
    wall.fixture(x-.45,x+.45,0,.54,.023,.485,plinth,21)
  }
  wall.fixture(w*.422,w*.509,2.55,3.32,.022,.97,glassDark)
  wall.naksSign('naksDongaEntry',offset,w*.464,2.933,.982)
  wall.naksSign('naksDongaNumber',offset,w*.501,.914,.493)
}

function lobbyShell(wall:Wall,shop:Shop,floorColor:Color,interior:Color,roofColor:Color=ceiling) {
  const w=wall.width,l=w*shop.left,r=w*shop.right
  wall.deck(l,r,dongaFloor,-shop.depth,.009,floorColor,20)
  wall.deck(l,r,dongaSoffit,-shop.depth,.028,roofColor,42,down)
  wall.side(l,dongaFloor,dongaSoffit,-shop.depth,.019,1,interior,42)
  wall.side(r,dongaFloor,dongaSoffit,-shop.depth,.019,-1,interior,42)
  wall.surface(l,r,dongaFloor,dongaSoffit,interior,-shop.depth,42)
  for(const door of shop.doors) wall.ramp(w*door.left,w*door.right,0,.72,dongaFloor,.17,plinth)
}

function frontageGlass(wall:Wall,shop:Shop,frame:Color,glazing?:GeometryBatch) {
  const w=wall.width,left=w*shop.left,right=w*shop.right
  const from=dongaFloor+.02,to=2.53
  let cursor=left
  const jamb=(x:number)=>wall.fixture(x-.024,x+.022,from,to,.013,.153,frame)
  const pane=(a:number,b:number)=>{
    if(b-a<.037) return
    const count=Math.max(1,Math.round((b-a)/1.04))
    for(let i=0;i<count;i++){
      const l=a+(b-a)*i/count,r=a+(b-a)*(i+1)/count
      if(glazing) wall.translucentPane(glazing,l+.025,r-.026,from+.11,to-.04,glass,.086,.35)
      else wall.surface(l+.028,r-.025,from+.11,to-.04,glass,.071,22,.54)
      wall.fixture(l,r,from,from+.122,.018,.145,frame)
      jamb(l)
    }
  }
  for(const door of shop.doors){
    const l=w*door.left,r=w*door.right
    pane(cursor,l)
    jamb(l);jamb(r)
    wall.side(r-.038,from+.03,to-.053,-.59,.016,-1,glass,22,.44)
    wall.fixture(r-.079,r-.046,1.10,1.41,-.55,-.482,steel)
    cursor=r
  }
  pane(cursor,right)
  jamb(right)
  wall.fixture(left,right,to-.036,to+.033,.012,.155,frame)
}

function market(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,l=w*dongaMarket.left,r=w*dongaMarket.right
  lobbyShell(wall,dongaMarket,plinth,cream)
  frontageGlass(wall,dongaMarket,green,glazing)
  wall.fixture(l,r,2.54,3.86,.028,.249,green,21)
  wall.naksSign('naksDongaGS',offset,w*.228,3.275,.270)
  wall.naksSign('naksDongaAlways',offset,w*.096,3.257,.269)
  wall.naksSign('naksDongaGSEntry',offset,w*.370,3.257,.269)
  wall.shopAwning(l+.078,r-1.34,2.93,2.60,1.48,awningGreen,green,awningStripe)
  for(const [index,stand] of dongaMarket.displays.entries()){
    const left=w*stand.left+.06,right=w*stand.right-.04
    const produce=index<2
    const depth=produce?-.27:-stand.near
    const far=produce?-stand.far+1:-stand.far
    wall.fixture(left,right,dongaFloor,dongaFloor+(produce?.85:.22),far,depth,produce?black:trim,20)
    if(!produce) {
      wall.fixture((left+right)*.5-.031,(left+right)*.5+.031,dongaFloor+.19,dongaFloor+1.54,far,depth,silver)
      for(const z of [far+.031,depth-.031]){
        for(const x of [left+.030,right-.029]) wall.fixture(x-.022,x+.022,dongaFloor,dongaFloor+1.53,z-.021,z+.024,silver)
      }
    }
    for(const level of produce?[.86]:[.44,.76,1.09,1.43]){
      wall.fixture(left-.032,right+.026,dongaFloor+level-.026,dongaFloor+level,far-.019,depth+.032,paper,20)
      for(let j=0;j<15;j++) {
        const x=left+.16+(right-left-.30)*(j+.35)/15
        if(produce){
          for(let row=0;row<3;row++){
            const paint=[ochre,palePink,awningStripe,cream][(Math.floor(j/4)+index+row)%4]
            wall.round(x,depth-.14-row*.21,dongaFloor+.86,dongaFloor+.95,.049,.079,paint)
          }
        }else{
          const positions=5
          const x=j%2===0 ? left+.105 : right-.106
          const dz=depth-.09-(depth-far-.20)*(j%positions)/(positions-1)
          wall.fixture(x-.057,x+.065,dongaFloor+level,dongaFloor+level+.16,dz-.091,dz+.081,
            [paper,ochre,scarlet,awningStripe,archBlue][(j+index*2)%5])
        }
      }
    }
  }
  for(let i=0;i<10;i++){
    const x=l+.75+(r-l-1.5)*i/10
    wall.fixture(x-.53,x+.53,dongaFloor,2.44,-dongaMarket.depth,-dongaMarket.depth+.31,glassDark,22,.61)
    wall.fixture(x-.56,x-.51,dongaFloor,2.53,-dongaMarket.depth,-dongaMarket.depth+.37,steel)
    wall.fixture(x-.40,x+.40,2.35,2.38,-dongaMarket.depth+.31,-dongaMarket.depth+.37,light,34)
  }
  wall.naksSign('naksDongaGSPay',offset,w*.235,1.00,.09)
  for(let i=0;i<10;i++){
    const x=l+.75+(r-l-1.58)*i/9
    wall.fixture(x-.69,x+.69,2.943,2.998,-6.03,-5.94,light,34)
    wall.fixture(x-.69,x+.69,2.943,2.998,-2.11,-2.02,light,34)
  }
}

function residenceLobby(wall:Wall) {
  lobbyShell(wall,dongaLobby,plinth,whiteShade,trim)
  const w=wall.width,l=w*dongaLobby.left,r=w*dongaLobby.right
  wall.fixture(l,w*dongaLobby.doors[0].left,dongaFloor,2.55,.022,.18,trim,21)
  wall.fixture(w*dongaLobby.doors[0].right,r,dongaFloor,2.55,.022,.18,trim,21)
  wall.surface(l+.33,r-.24,dongaFloor+.2,2.51,glassDark,-dongaLobby.depth+.018,22,.69)
  for(const z of [1.14,2.69,4.20]) wall.fixture(l+.82,r-.82,2.943,2.993,-z-.041,-z+.04,light,34)
}

function restaurantFront(wall:Wall,shop:Shop,offset:number,name:Sign,frame:Color,cloth:Color,glazing?:GeometryBatch) {
  const w=wall.width,l=w*shop.left,r=w*shop.right
  frontageGlass(wall,shop,frame,glazing)
  wall.fixture(l,r,2.52,3.38,.020,.27,frame===scarlet?paper:frame)
  wall.naksSign(name,offset,(l+r)*.5,2.962,.283)
  wall.shopAwning(l+.09,r-.085,2.61,2.48,frame===scarlet?.85:.64,
    frame===scarlet?scarlet:cloth,stainedWood,frame===scarlet?cloth:undefined)
  wall.deck(l,r,dongaFloor,-.06,.64,stainedWood,20)
  wall.surface(l,r,.17,dongaFloor,black,.644,20)
}

function closedShop(wall:Wall,a:number,b:number,name:Sign,accent:Color,offset:number,glazing?:GeometryBatch) {
  const l=wall.width*a,r=wall.width*b,x=(l+r)*.5
  wall.fixture(l,r,2.42,3.36,.018,.219,accent)
  wall.naksSign(name,offset,x,2.941,.232)
  wall.surface(l,r,dongaFloor,2.44,glassDark,.029,22,.68)
  if(glazing) wall.translucentPane(glazing,l+.032,r-.03,dongaFloor+.11,2.42,glass,.063,.51)
  for(const u of [l,x-.51,x+.51,r]) wall.fixture(u-.022,u+.022,dongaFloor,2.45,.017,.138,accent)
  wall.fixture(l,r,dongaFloor,dongaFloor+.13,.021,.142,accent)
}

function aimaRoom(wall:Wall) {
  lobbyShell(wall,dongaAima,plinth,cream)
  const w=wall.width,b=dongaAima.displays[0],l=w*b.left,r=w*b.right
  wall.fixture(l,r,dongaFloor,dongaFloor+.84,-b.far,-b.near,timber,20)
  wall.fixture(l-.06,r+.075,dongaFloor+.82,dongaFloor+.90,-b.far-.035,-b.near+.04,stainedWood,20)
  wall.fixture(l+.32,r-.32,dongaFloor+.90,dongaFloor+.985,-b.far+.115,-b.near-.08,steel,20)
  for(let i=0;i<24;i++){
    const depth=-b.near-.18-i*.188
    const plate=[scarlet,cream,awningGreen,black][i%4]
    const x=(l+r)*.5+Math.sin(i*.6)*.14
    wall.round(x,depth,1.296,1.313,.047,.086,plate)
    wall.fixture(x-.047,x+.043,1.311,1.337,depth-.032,depth+.034,paper)
    wall.fixture(x-.046,x+.048,1.337,1.353,depth-.032,depth+.032,i%3===0?goldFish:palePink)
  }
  // Timber plate rack and black noren above the preparation side.
  wall.fixture(l+.05,r-.27,1.41,1.47,-6.41,-5.98,timber,20)
  wall.fixture(l+.05,r-.27,1.71,1.77,-6.41,-5.98,timber,20)
  wall.fixture(l+.035,l+.087,1.39,1.96,-6.42,-5.96,timber,20)
  wall.fixture(r-.29,r-.24,1.39,1.96,-6.42,-5.96,timber,20)
  for(let i=0;i<4;i++){
    const plateX=l+.26+i*.32
    for(let j=0;j<6;j++) wall.round(plateX,-6.13,1.77+j*.018,1.782+j*.018,.09,.101,i%2?cream:steel)
  }
  for(let i=0;i<8;i++){
    const z=-2.3-i*.52
    wall.side(l+.25,2.24,2.81,z-.499,z-.013,1,black,42)
    wall.side(l+.254,2.48,2.52,z-.36,z-.17,1,cream,6)
  }
  for(let i=0;i<5;i++){
    const z=-2.13-i*.91
    wall.round(r+.30,z,dongaFloor,dongaFloor+.52,.13,.066,black)
    wall.round(r+.30,z,dongaFloor+.52,dongaFloor+.56,.167,.168,black)
    wall.fixture(l+.21,r+.73,2.95,3.0,z-.038,z+.042,light,34)
    wall.round(r-.004,z+.18,1.209,1.387,.032,.034,steel)
    wall.round(r-.177,z+.193,1.209,1.323,.041,.045,black)
  }
}
const goldFish=new Color('#ce9653')

function udonRoom(wall:Wall,offset:number) {
  lobbyShell(wall,dongaUdon,plinth,scarlet)
  const w=wall.width,left=w*dongaUdon.left,right=w*dongaUdon.right
  for(const facing of [1,-1]){
    const x=facing===1?left+.024:right-.024
    wall.side(x,1.07,2.65,-dongaUdon.depth+.07,-.123,facing,metalTable,21)
    for(let d=0;d<dongaUdon.depth-.11;d+=.154){
      wall.side(x+facing*.014,2.68,2.95,-d-.095,-d-.038,facing,paper)
    }
  }
  for(const table of dongaUdon.displays.slice(0,-1)){
    const l=w*table.left+.20,r=w*table.right-.14
    const z=(table.near+table.far)*.5
    const x=(l+r)*.5
    wall.round(x,-z,dongaFloor+.69,dongaFloor+.74,.48,.49,metalTable,steel,20)
    wall.fixture(x-.043,x+.043,dongaFloor,dongaFloor+.71,-z-.043,-z+.043,black)
    for(const depth of [-z-.58,-z+.57]){
      wall.fixture(x-.166,x+.166,dongaFloor+.387,dongaFloor+.435,depth-.145,depth+.145,stool)
      for(const u of [x-.129,x+.129]){
        for(const d of [depth-.11,depth+.11]) wall.fixture(u-.031,u+.031,dongaFloor,dongaFloor+.392,d-.030,d+.031,stool)
      }
    }
    wall.round(x-.11,-z,dongaFloor+.74,dongaFloor+.767,.074,.109,cupGreen)
    wall.round(x+.21,-z+.14,dongaFloor+.74,dongaFloor+.82,.033,.042,cupGreen)
    wall.round(x,-z,2.61,2.80,.156,.068,scarlet)
    wall.round(x,-z,2.592,2.615,.097,.128,amberLamp,amberLamp,34)
  }
  const service=dongaUdon.displays.at(-1)!
  wall.fixture(w*service.left,w*service.right,dongaFloor,dongaFloor+1.03,-service.far,-service.near,trim,20)
  wall.naksSign('naksDongaUdonMenu',offset,w*.809,2.40,-dongaUdon.depth+.027)
}

function airUnit(wall:Wall,u:number,y:number,depth:number) {
  wall.fixture(u-.294,u+.294,y,y+.60,depth,depth+.21,paper,21)
  wall.disc(u-.034,y+.29,depth+.219,.216,trim)
  wall.disc(u-.034,y+.29,depth+.224,.188,silver)
  for(let i=-4;i<=4;i++) wall.surface(u-.196,u+.118,y+.29+i*.032-.007,y+.29+i*.032+.007,trim,depth+.231,6)
}

export function dongaUpperFacade(name:string,wall:Wall,floors:number) {
  const {width:w,height:h,normal:[,,nz]}=wall
  wall.surface(0,w,0,h,towerWhite,0,21)
  const road=nz<-.84
  const rear=nz>.73
  const level=h/floors
  if(name===dongaCore){
    wall.fixture(0,w,h-.23,h+.08,.006,.45,whiteShade,21)
    if(!road) for(let i=1;i<floors-1;i++) window(wall,w*.33,w*.72,i*level+.17,i*level+.79,.034,1,i)
    return
  }
  wall.fixture(0,w,h-.20,h+.08,.010,.144,whiteShade,21)
  if(name===dongaEastWing && road){
    wall.surface(w*.357,w*.667,.025,h-.17,panelJoint,.016,21)
    wall.surface(w*.043,w*.074,.025,h-.17,rib,.016,21)
    for(let i=0;i<floors;i++) {
      const low=i*level+level*.52
      window(wall,w*.111,w*.94,low,low+.73,.034,Math.max(2,Math.round(w*.83/.86)),i,.61)
    }
    roofGuard(wall,.29,w-.29,h)
    return
  }
  const lanes=road?[.045,.231,.297,.711,.784,.945]:rear?[.03,.296,.366,.629,.696,.961]:[.095,.362,.423,.62,.676,.915]
  for(let j=0;j<lanes.length;j+=2){
    const l=w*lanes[j],r=w*lanes[j+1]
    wall.fixture(l-.07,r+.07,.024,h-.19,.016,.084,road?rib:whiteShade,21)
    for(let i=0;i<floors;i++){
      const bottom=i*level
      const type=(j/2+i)%7
      const low=bottom+level*(road?.078:rear && j!==2?.184:.53)
      const high=Math.min(h-.24,bottom+level*(road?.92:rear && j!==2?.87:.87))
      if(high-low<.25)continue
      window(wall,l+.07,r-.061,low,high,.105,Math.max(2,Math.round((r-l)/(.85+(road?0:.32)))),type,.34)
      if(rear && j!==2) balcony(wall,l,r,bottom+level*.14,high)
      if(rear && j===2 && (i+j)%3===0) airUnit(wall,l+.76,bottom+level*.13,.16)
    }
    if(j<lanes.length-2){
      const start=r+.11,end=w*lanes[j+2]-.13
      for(let x=start+.06;x<end;x+=.118) wall.surface(x,x+.019,.046,h-.24,ribLight,.098,6)
    }
  }
  roofGuard(wall,.24,w-.24,h)
}

function balcony(wall:Wall,l:number,r:number,low:number,high:number) {
  wall.fixture(l,r,low-.08,low,.053,.374,silver,21)
  const end=Math.min(low+.71,high)
  for(let x=l+.09;x<r-.04;x+=.18) wall.surface(x-.013,x+.014,low,end,silver,.386,6)
  wall.fixture(l,r,end-.026,end+.013,.35,.398,silver)
}

function roofGuard(wall:Wall,l:number,r:number,y:number) {
  for(let x=l;x<r;x+=.82) wall.fixture(x-.019,x+.019,y,y+.624,.025,.079,steel)
  wall.fixture(l,r,y+.606,y+.642,.022,.084,steel)
  wall.fixture(l,r,y+.108,y+.146,.022,.084,steel)
}

type GroundPoint=[number,number]
export function dongaForecourt(batch:GeometryBatch,geo:Geography,pave:(outline:GroundPoint[],lift:number,pigment:Color,kind:number)=>void) {
  const a=dongaPoint(.006,-.027),b=dongaPoint(.996,-.022)
  const c=dongaPoint(.996,-4.55),d=dongaPoint(.006,-3.99)
  pave([a,b,c,d],.084,sidewalk,36)

  const poles=dongaPoles.map(({position:[x,z],height,transformer})=>{
    const pole=new Site(batch,x,z,geo.meshHeight(x,z)+.11)
    utilityPole(pole,height,.143,transformer)
    return {pole,height}
  })
  for(let i=1;i<poles.length;i++){
    const a=poles[i-1],b=poles[i]
    for(const [riser,sag,thickness] of [[.61,.76,.015],[1.06,.69,.015],[3.48,.71,.023],[4.03,.55,.026]]){
      cable(batch,a.pole.point(.11,0,a.height-riser),b.pole.point(.10,0,b.height-riser),sag,thickness)
    }
  }
}
