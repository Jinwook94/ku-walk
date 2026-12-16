import { Color } from 'three'
import type { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { bankAlleyPoint, bankBlackCone, politicalBankStops, seoksilFloor, seoksilPassage } from './ku-political-lane-layout'

type Labels=(key:Parameters<typeof anamSign>[0])=>number
type Ground=(x:number,z:number)=>number
const silver=new Color('#c3c4c2'),steel=new Color('#969a9e'),cladding=new Color('#949091')
const ivory=new Color('#efede4'),slate=new Color('#4d4a47'),rubber=new Color('#252326')
const cobalt=new Color('#1975d0'),navy=new Color('#164688'),sky=new Color('#419de0')
const enamel=new Color('#d8432f'),sand=new Color('#bab4a9'),teal=new Color('#91b0ab')

// The same framed campaign appears on the road return and beside the service door.
export function bankPoster(wall:Wall,sign:Labels,u:number,width:number,base:number) {
  const h=base
  const a=u-width/2,b=u+width/2
  wall.panel(a-.084,b+.084,h-.084,h+2.467,silver,.058)
  wall.surface(a,b,h,h+2.39,navy,.065,6)
  wall.surface(a+.024,b-.024,h+.016,h+2.18,cobalt,.07,6)
  for(const x of [a-.04,b+.04]) for(const y of [.04,1.16,2.34]) wall.disc(x,h+y,.069,.016,slate)
  for(const x of [u-width*.344,u+width*.344]) wall.surface(x,x+.011,h+1.22,h+2.04,ivory,.076,6)
  // Fine tower silhouettes on the lower half of the posters.
  for(const [offset,span,height] of [[-.47,.18,.39],[-.28,.15,.27],[-.103,.22,.87],[.12,.096,.74],[.23,.22,.31]]) {
    const l=u+offset*width,r=l+span*width,t=h+height
    wall.surface(l,r,h+.02,t,navy,.074,6)
    for(let x=l+.018;x<r-.022;x+=.039) wall.surface(x,x+.018,h+.02,t,sky,.077,6)
    wall.face([[l,t],[l+(r-l)*.36,t+.075],[r,t+.02],[r,t]],.075,navy)
  }
  wall.signFace(sign('politicalBankPosterTop'),width*.715,.19,u,h+1.97,.082)
  wall.signFace(sign('politicalBankPosterCountry'),width*.78,.34,u,h+1.69,.082)
  wall.signFace(sign('politicalBankPosterBank'),width*.78,.34,u,h+1.37,.082)
  wall.disc(u-width*.304,h+.201,.081,.065,ivory)
  wall.disc(u-width*.304,h+.213,.084,.052,sky)
  wall.signFace(sign('politicalBankPosterFooter'),width*.67,.14,u+.056,h+.206,.088)
}

export function seoksilAlley(batch:GeometryBatch,wall:Wall,sign:Labels,ground:Ground,base:number) {
  const {left,right,end,head}=seoksilPassage
  const floor=seoksilFloor(ground)-base
  const at=(u:number,y:number,out:number):Vertex=>{
    const [x,z]=bankAlleyPoint(u,-out)
    return [x,y+base,z]
  }
  wall.surface(0,left,-.6,head,sand,0,21,1)
  wall.surface(0,right,head,3.55,sand,0,21,1)
  wall.signFace(sign('seoksilStone'),.86,.36,1.52,3.24,.027)
  wall.deck(left,right,floor,-end,.18,slate,21)
  wall.deck(left,right,head,-end,0,slate,6,[0,-1,0])
  wall.side(left,floor,head,-end,0,1,steel,21)
  wall.side(right,floor,head,-end,0,-1,slate,21)
  wall.surface(left,right,floor,head,rubber,-end,6)
  for(let i=0;i<5;i++) {
    const d=-.09-i*.955
    wall.side(left+.014,floor+.19,head-.08,d-.91,d,1,i===0?sand:cladding,21)
    wall.deck(1.35,1.69,head-.023,d-.4,d-.28,ivory,14,[0,-1,0])
    wall.deck(left,right,floor+.004,d-.023,d,rubber,6)
  }
  wall.side(right-.015,floor+.35,head-.24,-end+.16,-.42,-1,navy,6)
  wall.side(right-.024,floor+.34,head-.14,-.81,-.07,-1,rubber,6)
  for(let i=0;i<6;i++) {
    const h=floor+.49+i*.27
    wall.side(right-.031,h,h+.013,-.75,-.12,-1,silver,6)
    wall.side(right-.032,h+.07,h+.108,-.68,-.35,-1,sand,6)
  }
  wall.surface(right,wall.width,-.76,3.55,cladding,0,20)
  for(let u=right;u<wall.width;u+=.88) {
    wall.surface(u,u+.012,-.35,3.54,slate,.008,6)
    wall.surface(u+.012,u+.024,-.35,3.54,silver,.009,6)
  }
  const sill=ground(...bankAlleyPoint(3.94,0))-base+.265
  wall.panel(3.37,4.51,sill-.045,sill+2.52,silver,.061)
  wall.surface(3.423,4.46,sill,sill+2.45,rubber,.068,6)
  wall.surface(3.445,4.42,sill+.018,sill+2.09,new Color('#858c99'),.079,20)
  for(const y of [.23,1.78]) wall.fixture(3.403,3.478,sill+y,sill+y+.17,.076,.112,slate)
  wall.surface(3.445,4.42,sill+2.12,sill+2.44,slate,.079,6)
  wall.disc(3.56,sill+2.28,.091,.083,ivory)
  wall.disc(3.56,sill+2.295,.094,.066,cobalt)
  wall.signFace(sign('seoksilDoor'),.71,.176,4.03,sill+2.28,.093)
  wall.fixture(4.304,4.365,sill+.92,sill+1.21,.079,.126,rubber)
  wall.fixture(4.16,4.35,sill+.98,sill+1.016,.127,.185,rubber)
  wall.fixture(3.355,3.433,sill+1.03,sill+1.24,.085,.14,slate)
  wall.fixture(3.32,4.61,sill-.18,sill,-.02,.745,slate,21)
  wall.deck(3.38,4.56,sill+.006,.088,.70,rubber,6)
  for(let i=0;i<17;i++) wall.deck(3.40,4.54,sill+.008,.11+i*.034,.122+i*.034,slate,6)
  wall.signFace(sign('politicalBankAddress'),.32,.20,2.99,sill+1.65,.035)
  wall.panel(2.83,3.15,sill+1.21,sill+1.51,ivory,.024)
  wall.signFace(sign('seoksilSecurity'),.30,.26,2.99,sill+1.36,.03)
  const top=sill+2.58
  wall.deck(3.25,4.59,top,.05,.945,teal,22)
  wall.fixture(3.23,4.61,top-.048,top,.91,.963,silver)
  for(const u of [3.34,4.51]) {
    tube(batch,at(u,3.65,.008),at(u,top,.89),.014,silver)
    tube(batch,at(u,top,.03),at(u,top,.89),.022,steel)
  }
  bankPoster(wall,sign,5.51,1.92,sill+.067)
  const blade=wall.segment([2.42,.13],[2.42,.99])
  wall.fixture(2.38,2.46,3.45,3.51,.005,.81,steel)
  tube(batch,at(2.34,3.02,.58),at(2.50,3.02,.58),.391,steel,.391,24)
  for(const side of [-1,1]) {
    const face=side>0 ? blade : wall.segment([2.42,.99],[2.42,.13])
    const mid=side>0 ? .45 : .41
    face.disc(mid,3.02,.085,.381,ivory)
    face.disc(mid,3.09,.089,.233,sky)
    face.face([[mid-.26,3.12],[mid+.25,3.11],[mid+.18,2.94],[mid-.18,2.93]],.095,enamel)
    face.signFace(sign('seoksilBlade'),.185,.113,mid,2.795,.10)
  }
}

export function seoksilStops(batch:GeometryBatch,ground:Ground,sign:Labels) {
  const foot=([x,z]:readonly number[],h:number):Vertex=>[x,ground(x,z)+.196+h,z]
  const cone=(h:number)=>foot(bankBlackCone,h)
  tube(batch,cone(0),cone(.058),.197,rubber,.19,12)
  for(const [a,b,tint] of [[.058,.22,rubber],[.22,.30,ivory],[.30,.42,rubber],[.42,.48,ivory],[.48,.61,rubber]] as const) {
    tube(batch,cone(a),cone(b),.162-a*.19,tint,.162-b*.19,12)
  }
  tube(batch,cone(.61),cone(.62),.046,rubber,0,12)
  for(const [i,center] of politicalBankStops.entries()) {
    const p=(h:number)=>foot(center,h)
    tube(batch,p(0),p(.11),.207,enamel,.197,16)
    tube(batch,p(.11),p(.40),.197,enamel,.075,16)
    tube(batch,p(.40),p(.75),.075,enamel,.107,16)
    const [x,y,z]=p(.83)
    const angle=i===0 ? -.35 : 1.01,dx=Math.cos(angle),dz=Math.sin(angle)
    const axis=(u:number):Vertex=>[x-u*dz,y,z+u*dx]
    tube(batch,axis(-.033),axis(.033),.202,enamel,.202,24)
    for(const side of [-1,1]) {
      const face=new Wall(batch,p(.83),[x+dx*side,y,z+dz*side],[-dz*side,0,dx*side],.44)
      face.disc(0,0,.035,.20,enamel)
      face.disc(0,0,.038,.17,ivory)
      face.surface(-.16,.16,-.056,.056,enamel,.041,6)
      face.signFace(sign('politicalNoParking'),.297,.083,0,0,.045)
    }
  }
  const [a,b]=politicalBankStops
  const link=(t:number):Vertex=>foot([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],.75-1.47*t*(1-t))
  for(let i=0;i<36;i++) tube(batch,link(i/36),link((i+1)/36),.011,i%2?teal:ivory,.011,5)
}
