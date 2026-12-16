import { drawLawHill } from './ku-law-hill'
import { lawWayfinding } from './ku-law-wayfinding'
import { drawClippedCrown } from './ku-library-walk'
import { Color } from 'three'
import { lawGatePaint } from './ku-law-gate-paving'
import { kuRoadAsphalt, kuSidewalkPavers } from './ku-street-materials'
import { anamSign } from './anam-signs'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { kuLawBankTrees, kuLawBank, kuLawHumpPole, kuLawGateBlocks, kuLawGateNotice, kuLawGateNoParking, kuLawGatePlanters, kuLawGateLights, kuLawGateOneWayPole, kuLawGatePiers, kuLawGatePoint, kuLawGateRails, kuLawGateStops, kuLawGateUtilityPoles } from './ku-law-rear-gate-layout'

type Point = readonly [u:number,v:number]
type Pave = (outline:[number,number][],lift:number|((x:number,z:number)=>number),tint:Color,kind:number)=>void

const mortar = new Color('#817e75')
const stone = ['#a8a397','#a6a399','#9f9c92','#a8a79e','#b1ada2'].map(value=>new Color(value))
const dressed = new Color('#b6b1a4')
const inset = new Color('#8d887c')
const zinc = new Color('#aba99d')
const gravel = new Color('#92908b')
const asphalt = new Color('#928c87')
const pavers = new Color('#8d8d8d')
const brick = new Color('#ab7268')
const yellow = new Color('#d3a43b')
const white = new Color('#eee9dc')
const red = new Color('#9d4a39')
const postYellow = new Color('#c49955')
const signBlue = new Color('#216eb0')
const paintedSteel = new Color('#4e4540')
const railSteel = new Color('#a5a7a4')
const cable = new Color('#272723')
const concrete = new Color('#88867d')
const black = new Color('#30312c')

function gateVertex(u:number,v:number,y:number):Vertex {
  const [x,z]=kuLawGatePoint(u,v)
  return [x,y,z]
}

function gateFace(batch:GeometryBatch,[u,v]:Point,[a,b]:Point,y:number,h:number) {
  const start = gateVertex(u,v,y), end = gateVertex(a,b,y)
  const dx=end[0]-start[0],dz=end[2]-start[2]
  const length=Math.hypot(dx,dz)
  return new Wall(batch,start,end,[dz/length,0,-dx/length],h)
}

function box(batch:GeometryBatch,u:number,v:number,y:number,w:number,d:number,h:number,tint:Color,kind=6) {
  const face=gateFace(batch,[u-w*.5,v+d*.5],[u+w*.5,v+d*.5],y,h)
  face.fixture(0,w,0,h,0,d,tint,kind)
}

function pier(batch:GeometryBatch,u:number,v:number,y:number,h:number) {
  box(batch,u,v,y-.14,1.74,1.66,.51,gravel,21)
  box(batch,u,v,y,1.26,1.18,h-.11,mortar)
  const faces = [
    [[u-.63,v-.57],[u+.63,v-.57]],
    [[u+.63,v+.57],[u-.63,v+.57]],
    [[u-.61,v+.59],[u-.61,v-.59]],
    [[u+.61,v-.59],[u+.61,v+.59]],
  ] satisfies [Point,Point][]
  for (const [index,[start,end]] of faces.entries()) {
    const side = gateFace(batch,start,end,y,h)
    const {width:w}=side
    for (let row=0,foot=.37;foot<h-.18;row++,foot+=.242) {
      const joints = row%2 ? [0,w*.28,w*.64,w] : [0,w*.17,w*.52,w*.86,w]
      for (let k=0;k<joints.length-1;k++) {
        side.fixture(joints[k]+.006,joints[k+1]-.006,foot,Math.min(h-.17,foot+.226),
          -.036,.025+(row+k)%3*.009,stone[(row*3+k+index)%stone.length],21)
      }
    }
    for (const edge of [.17,w-.17]) {
      for (const [foot,top,w,d] of [[.36,1.42,.32,.18],[1.42,2.80,.24,.142],[2.80,h-.69,.18,.094]]) {
        side.fixture(edge-w*.5,edge+w*.5,foot,top,-.065,d,stone[index%stone.length],21)
        side.fixture(edge-w*.62,edge+w*.62,top-.075,top+.035,-.044,d+.063,dressed,21)
      }
    }
    const center=w*.50
    for (const [bottom,top] of [[.61,1.55],[1.76,h-.83]]) {
      side.fixture(center-.127,center+.127,bottom,top,-.04,.048,inset,21)
      for (const x of [center-.12,center+.12]) side.fixture(x-.025,x+.025,bottom,top,.018,.086,dressed,21)
      side.face([[center-.15,top-.04],[center+.15,top-.04],[center,top+.102],[center,top+.102]],.089,dressed)
    }
  }
  // Sliding gate folded into the parking-side pier, seen from naQNPPEIWf3OK0mFXD58pA.
  if(u<0){
    const alcove=gateFace(batch,[u+.63,v-.59],[u+.63,v+.59],y,h)
    alcove.surface(.184,.996,.01,1.78,black,.08,6)
    alcove.fixture(.135,1.045,1.76,1.87,.03,.235,dressed,21,8.2)
    for(const edge of [.16,1.02])alcove.fixture(edge-.055,edge+.055,0,1.76,.035,.21,mortar,21,8.2)
    for(let j=0;j<5;j++){
      const depth=u+.76+j*.049
      const iron=j%2===0?paintedSteel:railSteel
      const arc=(i:number)=>gateVertex(depth,v+.312*Math.cos(i*Math.PI/12),y+1.02+.312*Math.sin(i*Math.PI/12))
      for(let i=0;i<12;i++)tube(batch,arc(i),arc(i+1),.021,iron,.021,7)
      for(const s of [-1,1])tube(batch,gateVertex(depth,v+s*.312,y+.04),arc(s>0?0:12),.021,iron,.021,7)
    }
    for(let i=-3;i<=3;i++)box(batch,u+.94,v+i*.074,y+.055,.016,.016,1.23-i*i*.009,railSteel)
    box(batch,u+.968,v,y+.74,.024,.61,.03,paintedSteel)
  }else{
    const recess=gateFace(batch,[u+.63,v+.59],[u-.63,v+.59],y,h)
    recess.surface(.37,.89,.38,1.51,black,.095,6)
    recess.fixture(.31,.95,1.48,1.56,.064,.265,dressed,21)
    recess.face([[.31,1.56],[.95,1.56],[.63,1.70],[.63,1.70]],.265,dressed,21)
    for (const radius of [.226,.187]) {
      const rim=(i:number)=>gateVertex(u+radius*Math.cos(i*Math.PI/12),v+.73,y+.94+radius*Math.sin(i*Math.PI/12))
      for(let i=0;i<12;i++) tube(batch,rim(i),rim(i+1),.014,paintedSteel,.014,5)
      for(const side of [-1,1]) box(batch,u+side*radius,v+.73,y+.37,.027,.03,.57,paintedSteel)
    }
    for(let i=-2;i<=2;i++) box(batch,u+i*.061,v+.73,y+.37,.017,.02,.57+Math.sqrt(.187**2-(i*.061)**2),railSteel)
    box(batch,u,v+.73,y+.79,.46,.027,.032,paintedSteel)
  }
  box(batch,u,v,y+h-.19,1.43,1.41,.19,dressed,21)
  for (const m of [-.48,-.16,.16,.48]) {
    for (const s of [-.53,.53]) box(batch,u+m,v+s,y+h, .16,.16,.13,stone[2],21)
  }
}

type Ground = (u:number,v:number)=>number

function pedestrianRail(batch:GeometryBatch,ground:Ground) {
  for (const {u,start,end,bays} of kuLawGateRails) {
    const railPoint=(v:number,lift:number)=>gateVertex(u,v,ground(u,v)+.263+lift)
    for (let i=0; i<=bays; i++) {
      const from=start+(end-start)*i/bays
      const base=ground(u,from)+.263
      box(batch,u,from,base-.025,.17,.17,.073,concrete)
      box(batch,u,from,base,.096,.096,1.02,paintedSteel)
      box(batch,u,from,base+1.018,.113,.113,.055,postYellow)
      if (i===bays) continue
      const to=start+(end-start)*(i+1)/bays
      for (const [lift,radius] of [[.10,.016],[.16,.016],[.22,.016],[.39,.021],[.66,.022],[.92,.025]]) {
        tube(batch,railPoint(from,lift),railPoint(to,lift),radius,railSteel,radius,6)
      }
    }
  }
}

function oneWaySign(batch:GeometryBatch,ground:Ground,storefrontCount:number) {
  const [u,v]=kuLawGateOneWayPole
  const base=ground(u,v)+.265
  tube(batch,gateVertex(u,v,base),gateVertex(u,v,base+1.44),.049,zinc,.036,8)
  const face=gateFace(batch,[u+.415,v+.082],[u-.415,v+.082],base+1.03,.55)
  face.fixture(0,.83,0,.55,-.026,.021,dressed)
  face.surface(.018,.812,.227,.534,signBlue,.027,6)
  face.signFace(anamSign('kuLawGateOneWay',storefrontCount),.79,.22,.415,.115,.028)
  face.surface(.14,.57,.342,.418,white,.03,6)
  face.face([[.515,.258],[.688,.38],[.515,.503],[.515,.258]],.031,white)
}

function approachFixtures(batch:GeometryBatch,ground:Ground,storefrontCount:number) {
  const [u,v]=kuLawGateNotice
  const y=ground(u,v)+.232
  box(batch,u,v,y,.47,.38,.12,yellow)
  for(let i=-1;i<=1;i++) box(batch,u+i*.15,v,y,.072,.39,.124,black)
  for(const dx of [-.15,.15]) box(batch,u+dx,v,y+.12,.03,.03,.55,zinc)
  box(batch,u,v,y+.56,.54,.052,.98,new Color('#d77b88'))

  const notice=gateFace(batch,[u-.27,v-.031],[u+.27,v-.031],y+.56,.98)
  notice.surface(0,.54,0,.98,white,.002,6)
  notice.surface(0,.54,.76,.98,new Color('#90474a'),.006,6)
  notice.signFace(anamSign('lawGateNoEntry',storefrontCount),.49,.165,.27,.866,.009)
  notice.disc(.27,.486,.008,.182,red)
  notice.disc(.27,.486,.011,.147,white)
  notice.surface(.10,.44,.455,.517,red,.014,6)
  const [a,b]=kuLawGateBlocks
  for(let i=0;i<3;i++) box(batch,a+i*.012,b,ground(a,b)+.192+i*.111,.32,.30,.105,gravel,21)

  const [x,z]=kuLawGateNoParking
  const base=ground(x,z)+.192
  for(const side of [-1,1]) {
    const board=gateFace(batch,[x+.126*side,z],[x-.126*side,z],base,.59)
    const foot=(offset:number)=>gateVertex(x+offset*side,z+.17*side,base)
    const hinge=(offset:number)=>gateVertex(x+offset*side,z,base+.58)
    batch.quad(foot(-.126),foot(.126),hinge(.126),hinge(-.126),new Color('#fff'),
      board.normal,15,anamSign('kuLawGateParking',storefrontCount),1,1)
    for(const edge of [-.12,.12]) tube(batch,foot(edge),hinge(edge),.015,white,.015,5)
    board.fixture(0,.252,.56,.59,-.006,.015,white)
  }
  gateBank(batch,ground)
  gatePlanters(batch,ground)
  humpWarning(batch,ground)
}

// The warning plate faces the Bukaksan-ro approach at an angle to the curb.
// Three circular fillets join straight edges on each of the nested bands.
export function humpWarning(batch:GeometryBatch,ground:Ground) {
  const [u,v]=kuLawHumpPole
  const y=ground(u,v)+.258
  const axis=(lift:number)=>gateVertex(u,v,y+lift)
  tube(batch,axis(-.07),axis(2.65),.038,zinc,.034,10)
  tube(batch,axis(-.018),axis(.074),.071,railSteel,.067,10)
  for(const level of [2.24,2.52]){
    tube(batch,axis(level),axis(level+.045),.046,railSteel,.046,10)
  }
  const at=(x:number,h:number,offset:number)=>gateVertex(u+.64*x+.768*offset,v+.768*x-.64*offset,y+2.38+h)
  const normal:Vertex=[.768*.889-.64*.458,0,-.768*.458-.64*.889]
  const outline=(scale:number,depth:number)=>{
    const path:Vertex[]=[]
    for(let i=0;i<3;i++){
      const a=Math.PI/2+i*2*Math.PI/3
      for(let k=-3;k<=3;k++){
        const arc=a+k*Math.PI/9
        path.push(at((.487*Math.cos(a)+.057*Math.cos(arc))*scale,
          (.487*Math.sin(a)+.057*Math.sin(arc))*scale,depth))
      }
    }
    return path
  }
  const back=outline(1,.042), rim=outline(1,.067), border=outline(.94,.068), field=outline(.727,.069)
  const scarlet=new Color('#cf3224'),amber=new Color('#ffbd18'),aluminum=new Color('#c1bfb5')
  for(let i=0;i<rim.length;i++){
    const j=(i+1)%rim.length
    batch.tri(at(0,0,.042),back[j],back[i],zinc,[-normal[0],0,-normal[2]],6)
    batch.quad(back[i],back[j],rim[j],rim[i],zinc,normal,6)
    batch.quad(rim[i],rim[j],border[j],border[i],aluminum,normal,6)
    batch.quad(border[i],border[j],field[j],field[i],scarlet,normal,6)
    batch.tri(at(0,0,.069),field[i],field[j],amber,normal,6)
  }
  const edge=(i:number)=>{
    const a=Math.PI*i/18
    return at(.218*Math.cos(a),-.137+.134*Math.sin(a),.072)
  }
  for(let i=0;i<18;i++)batch.tri(at(0,-.137,.072),edge(i),edge(i+1),black,normal,6)
  batch.quad(at(-.246,-.16,.072),at(.246,-.16,.072),at(.246,-.137,.072),at(-.246,-.137,.072),black,normal,6)
  for(const h of [-.12,.14])tube(batch,at(-.18,h,.024),at(.18,h,.024),.018,railSteel,.018,6)
}

function gatePlanters(batch:GeometryBatch,ground:Ground){
  const earth=new Color('#372d24'), foliage=['#334323','#47552d','#586535'].map(hex=>new Color(hex))
  for(const [index,[u,v]] of kuLawGatePlanters.entries()){
    const low=index===2, y=ground(u,v)+.258
    const at=(lift:number)=>gateVertex(u,v,y+lift)
    const clay=new Color(low?'#554b44':'#685849')
    const h=low ? .26 : .66, r=low ? .56 : .432
    let last=.52
    for(const [a,b,ratio] of [[0,.09,.58],[.09,.31,.77],[.31,.63,.93],[.63,.94,1],[.94,1,1.01]]){
      tube(batch,at(a*h),at(b*h),last*r,clay,ratio*r,24)
      last=ratio
    }
    tube(batch,at(h),at(h+.026),r*1.03,paintedSteel,r*1.03,24)
    tube(batch,at(h+.025),at(h+.037),r,earth,.001,24)
    for(let i=0;i<42;i++){
      const a=i*2.4+index, spread=Math.sqrt(i/42)*r*.86
      const x=u+spread*Math.cos(a),z=v+spread*Math.sin(a)
      const base=gateVertex(x,z,y+h+.027)
      const top=gateVertex(x+.048*Math.cos(a),z+.048*Math.sin(a),y+h+.075+.067*Math.cos(i*2.21)**2)
      tube(batch,base,top,.078,foliage[i%3],.014,5)
    }
  }
}

// Short capped wall separating the two planting beds behind the sign.
function gateBank(batch:GeometryBatch,ground:Ground){
  const {outer,inner,axis,half}=kuLawBank
  const span=(outer-inner)/7
  for(let j=0;j<7;j++){
    const u=outer-(j+.5)*span,base=ground(u,axis)
    const slab=gateFace(batch,[u-span/2,axis+half],[u+span/2,axis+half],base,1.2)
    for(let k=0;k<4;k++){
      slab.fixture(.003,span-.003,.02+k*.253,.266+k*.253,0,2*half,stone[(j+k)%stone.length],21,8.2)
    }
    slab.fixture(.001,span-.001,1.027,1.122,-.034,2*half+.034,gravel,21,1)
  }
  const crown=(u:number,v:number,h:number,r:number,vertical:number,seed:number)=>
    drawClippedCrown(batch,gateVertex(u,v,ground(u,v)+h),r,vertical,seed,true)
  for(let i=0;i<14;i++){
    const v=-3.62+i*.64
    const u=outer-.47-.14*Math.sin(i*2)
    if(Math.abs(v-axis)>.47)crown(u,v,.63+.22*Math.cos(i),.69,.74,i+24)
    if(v>axis+.45)crown(u+.79,v,.47,.59,.48,i+32)
    if(v<axis-.45)crown(u-.51,v,1.19,.91,1.12,i+54)
  }
  // The upper tree row shades the sloping grass behind the pots.
  const bark=new Color('#483e33')
  for(const [i,[u,v,high]] of kuLawBankTrees.entries()){
    const root=ground(u,v)
    const stem=gateVertex(u+.23,v-.26,root+high*.58)
    tube(batch,gateVertex(u,v,root-.08),stem,.18,bark,.091,8)
    for(let j=0;j<6;j++){
      const a=i+j*2.4
      const x=u+1.53*Math.cos(a),z=v+1.47*Math.sin(a),h=high*(.58+.06*j)
      tube(batch,stem,gateVertex(x,z,ground(x,z)+h),.072,bark,.027,6)
      crown(x,z,h,1.97,1.49+.24*Math.sin(a),i*6+j+90)
    }
  }
}

function gateUtilities(batch:GeometryBatch,ground:Ground) {
  for (const [u,v] of kuLawGateLights) {
    if(u<0)continue
    const base=ground(u,v)+.24
    const side=u>0?1:-1
    const top=gateVertex(u,v,base+6.18)
    const arm=gateVertex(u+side*.93,v-1.20,base+5.99)
    box(batch,u,v,base,.29,.29,.20,concrete)
    tube(batch,gateVertex(u,v,base+.18),top,.082,paintedSteel,.049,8)
    tube(batch,top,arm,.039,paintedSteel,.023,8)
    box(batch,u+side*.99,v-1.25,base+5.90,.26,.37,.108,black)
  }

  const attachments=kuLawGateUtilityPoles.map(([u,v],index)=>{
    const groundY=ground(u,v)+.23
    const top=groundY+(index===0?8.89:8.12)
    tube(batch,gateVertex(u,v,groundY),gateVertex(u,v,top+1.34),.137,concrete,.073,10)
    if (index===0) {
      tube(batch,gateVertex(u,v,top+1.31),gateVertex(u,v,top+2.64),.022,railSteel,.011,6)
      for (const [lift,offsets] of [[3.07,[-.47,.31]],[4.12,[-.49,.06,.58]]] as const) {
        const base=groundY+lift
        box(batch,u,v+.13,base,1.63,.09,.075,paintedSteel)
        for(const dx of offsets) {
          box(batch,u+dx,v+.22,base-.19,.41,.29,.54,zinc)
          box(batch,u+dx,v+.38,base-.15,.355,.038,.45,white)
          box(batch,u+dx,v+.41,base+.13,.12,.017,.038,black)
          const link=gateVertex(u+dx*.62,v+.18,base-.49)
          tube(batch,gateVertex(u+dx,v+.25,base-.19),link,.022,cable,.022,5)
          tube(batch,link,gateVertex(u,v+.12,base-.52),.022,cable,.022,5)
        }
      }
      box(batch,u,v,top+.16,.28,.27,1.48,railSteel)
      for (const offset of [-.31,.31]) box(batch,u+offset,v,top+.27,.16,.20,.98,dressed)
      for (const lift of [.38,.95]) box(batch,u,v,top+lift,.83,.083,.06,paintedSteel)
    }
    return {u,v,top}
  })
  const [west,east]=attachments
  for (const [offset,lift] of [[-.33,.15],[.29,.06],[.55,-.64]]) {
    const point=(t:number)=>gateVertex(west.u+(east.u-west.u)*t,west.v+(east.v-west.v)*t+offset,
      west.top+(east.top-west.top)*t+lift-2.5*t*(1-t))
    for (let i=0;i<12;i++) tube(batch,point(i/12),point((i+1)/12),.015,cable,.015,5)
  }
}

export function drawKuLawRearGate(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const ground = (u:number,v:number)=>geo.meshHeight(...kuLawGatePoint(u,v))
  const shape=(points:Point[],height:number,tint:Color,kind:number) => pave(points.map(([u,v])=>kuLawGatePoint(u,v)),height,tint,kind)
  const strip=(a:number,b:number,c:number,d:number,y:number,tint:Color,kind:number) =>
    shape([[a,c],[b,c],[b,d],[a,d]],y,tint,kind)

  shape([[-5.55,-3.12],[-3.88,-3.72],[2.72,-4.08],[5.52,-3.57],[4.53,8.1],[-4.48,7.4]],.192,asphalt,kuRoadAsphalt)
  const curb: Point[] = [[3.72,-4.1],[4.46,-3.64],[4.89,-2.92],[5.22,-1.80],[5.34,-.63],[5.30,2.40],[5.57,6.25]]
  shape([...curb,[9.2,6.25],[9.0,-3.2],[8.0,-5.83],[5.52,-5.55]],.263,pavers,kuSidewalkPavers)
  strip(4.35,7.54,6.25,7.92,.263,pavers,kuSidewalkPavers)
  strip(-7.38,-4.26,6.04,6.82,.263,pavers,kuSidewalkPavers)
  shape([[-9.0,-3.40],[-5.55,-2.54],[-5.05,2.91],[-5.37,6.16],[-8.75,5.83]],.258,pavers,kuSidewalkPavers)
  for (let i=1;i<curb.length;i++) {
    const [u,v]=curb[i-1], [a,b]=curb[i]
    shape([[u,v],[a,b],[a+.16,b],[u+.16,v]],.284,dressed,6)
  }
  shape([[4.91,-1.9],[7.25,-1.9],[7.25,.90],[5.44,.90]],.272,brick,20)
  shape([[-4.50,5.12],[-4.50,6.30],[-2.56,3.17],[-3.82,3.20]],.268,new Color('#b85754'),kuRoadAsphalt)
  lawGatePaint(pave)

  for (const {u,v,height} of kuLawGatePiers) pier(batch,u,v,ground(u,v)+.24,height)
  for (const [index,[u,v]] of kuLawGateStops.entries()) {
    const y=ground(u,v)+.26
    if (index===0) {
      tube(batch,gateVertex(u,v,y),gateVertex(u,v,y+1.03),.081,railSteel,.081,10)
      for(const lift of [.86,.96]) box(batch,u,v,y+lift,.165,.165,.056,yellow)
      continue
    }
    box(batch,u,v,y,.085,.085,.78,red)
    for(const top of [.37,.56,.70]) box(batch,u,v,y+top,.09,.09,.062,postYellow)
  }

  approachFixtures(batch,ground,geo.data.storefronts?.length ?? 0)
  pedestrianRail(batch,ground)
  oneWaySign(batch,ground,geo.data.storefronts?.length ?? 0)
  drawLawHill(batch,ground,pave)
  lawWayfinding(batch,ground,geo.data.storefronts?.length ?? 0)
  gateUtilities(batch,ground)
}
