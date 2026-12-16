import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { bukaksan31Point, bukaksan31Posts } from './ku-bukaksan-31-crossing-layout'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const asphalt=new Color('#767372')
const concrete=new Color('#a4a193')
const base=new Color('#85827a')
const greenPavers=new Color('#859383')
const greyPavers=new Color('#b2a99a')
const ochre=new Color('#d2ab43')
const iron=new Color('#5f5d53')
const ironEdge=new Color('#969083')
const cable=new Color('#42413e')
const steel=new Color('#767571')
const white=new Color('#dcd8c9')
const noParking=new Color('#26578a')
const red=new Color('#a84649')

const corners:{
  curb:Ground[]; walk:Ground[]; pavers:Color
}[]=[
  {
    curb:[[-10.0,2.71],[-7.17,2.72],[-5.49,2.83],[-4.42,3.27],[-3.56,4.03],[-3.18,5.25],[-3.24,8.18]],
    walk:[[-10.0,4.45],[-7.17,4.54],[-5.36,4.53],[-4.64,4.88],[-4.12,5.45],[-4.09,6.32],[-4.09,8.18]],
    pavers:greenPavers,
  },
  {
    curb:[[10.1,2.86],[7.14,2.96],[5.51,3.02],[4.41,3.43],[3.51,4.09],[2.88,5.25],[2.06,8.03]],
    walk:[[10.08,4.21],[7.12,4.34],[5.70,4.47],[5.11,4.84],[4.45,5.37],[3.83,6.28],[3.17,8.03]],
    pavers:greyPavers,
  },
  {
    curb:[[-10.8,-2.63],[-6.81,-2.65],[-5.39,-2.85],[-4.21,-3.29],[-3.46,-4.06],[-3.21,-5.17],[-3.24,-8.50]],
    walk:[[-10.8,-3.56],[-6.77,-3.54],[-5.41,-3.82],[-4.90,-4.23],[-4.31,-4.83],[-4.12,-5.62],[-4.19,-8.5]],
    pavers:greyPavers,
  },
  {
    curb:[[10.1,-2.83],[7.29,-2.80],[5.45,-2.88],[4.42,-3.27],[3.57,-3.93],[3.21,-5.13],[3.25,-8.55]],
    walk:[[10.1,-3.72],[7.27,-3.77],[5.66,-3.88],[4.94,-4.26],[4.32,-4.85],[4.17,-5.68],[4.18,-8.55]],
    pavers:greyPavers,
  },
]

export function drawBukaksan31Junction(batch:GeometryBatch,geo:Geography,storefrontCount:number,pave:Pave) {
  const ground=(points:Ground[],lift:number,tint:Color,kind:number)=>
    pave(points.map(([e,n])=>bukaksan31Point(e,n)),lift,tint,kind)
  const at=(e:number,n:number,lift:number):Vertex=>{
    const [x,z]=bukaksan31Point(e,n)
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  const surface=[
    ...corners[0].curb,...corners[1].curb.slice().reverse(),
    ...corners[3].curb,...corners[2].curb.slice().reverse(),
  ]
  for(const face of ShapeUtils.triangulateShape(surface.map(([e,n])=>new Vector2(e,n)),[]))
    ground(face.map(index=>surface[index]),.193,asphalt,kuRoadAsphalt)
  const lerp=(a:Ground,b:Ground,t:number):Ground=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
  for(const {curb,walk,pavers} of corners) {
    for(let i=1;i<curb.length;i++) {
      const a=curb[i-1],b=curb[i],c=walk[i],d=walk[i-1]
      const edgeA=lerp(a,d,.17),edgeB=lerp(b,c,.17)
      ground([edgeA,edgeB,c,d],.202,pavers,kuSidewalkPavers)
      ground([a,b,edgeB,edgeA],.221,concrete,21)
      ground([lerp(a,d,-.13),lerp(b,c,-.13),lerp(b,c,-.035),lerp(a,d,-.035)],.225,ochre,kuRoadPaint)
    }
  }
  for(const [e,n] of [[-6.97,3.43],[5.40,3.80],[5.26,-3.57]]) {
    ground([[e-.48,n-.28],[e+.48,n-.28],[e+.48,n+.28],[e-.48,n+.28]],.222,ochre,45)
  }

  for(const [e,n,r] of [[-.82,4.93,.36],[1.01,.89,.32],[-.82,-3.86,.37],[3.81,-.24,.28],[-3.91,-5.69,.25]]) {
    const center=at(e,n,.241)
    for(let i=0;i<24;i++) {
      const a=i*Math.PI/12,b=(i+1)*Math.PI/12
      const rim=(q:number,scale:number)=>at(e+r*scale*Math.cos(q),n+r*scale*Math.sin(q),.241)
      batch.tri(center,rim(a,1),rim(b,1),iron,[0,1,0],21)
      batch.quad(rim(a,1.03),rim(b,1.03),rim(b,.93),rim(a,.93),ironEdge,[0,1,0],6)
    }
    for(let offset=-.15;offset<=.15;offset+=.075) {
      ground([[e-.14,n+offset],[e+.14,n+offset],[e+.14,n+offset+.017],[e-.14,n+offset+.017]],.246,ironEdge,6)
    }
  }

  for(const {east:e,north:n,height,radius} of bukaksan31Posts) {
    tube(batch,at(e,n,.045),at(e,n,height),radius,concrete,radius*.68,12)
    tube(batch,at(e,n,.07),at(e,n,.65),radius+.018,base,radius+.009,12)
    for(const y of [2.1,4.43,5.10,5.88,6.63]) {
      tube(batch,at(e,n,y),at(e,n,y+.064),radius+.016,steel,radius+.015,9)
    }
  }
  const [south,second,north]=bukaksan31Posts
  tube(batch,at(south.east-.73,south.north,7.82),at(south.east+.81,south.north,7.82),.032,steel,.032,6)
  for(const e of [south.east-.68,south.east-.25,south.east+.27,south.east+.68]) {
    tube(batch,at(e,south.north,7.82),at(e,south.north,7.99),.052,iron,.037,7)
  }
  const line=(from:Ground,to:Ground,start:number,end:number,sag:number,thickness:number)=>{
    const a=at(...from,start),b=at(...to,end)
    const point=(t:number):Vertex=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-4*sag*t*(1-t),a[2]+(b[2]-a[2])*t]
    for(let i=0;i<9;i++) tube(batch,point(i/9),point((i+1)/9),thickness,cable,thickness,5)
  }
  for(const [start,end,drop] of [[7.92,7.7,.38],[7.28,7.12,.50],[6.68,6.44,.56],[6.36,6.20,.41]]) {
    line([south.east,south.north],[north.east,north.north],start,end,drop,.017)
  }
  for(const y of [6.43,6.67,7.31]) {
    line([second.east,second.north],[14.66,3.71],y,y-.17,.57,.014)
    line([south.east,south.north],[-15.8,3.83],y-.27,y+.14,.44,.013)
  }

  const pole=south
  const plate=new Wall(batch,at(pole.east+.09,pole.north-.14,0),at(pole.east+1.72,pole.north-.14,0),[-.2786,0,-.9604],5)
  plate.fixture(0,plate.width,3.99,4.35,-.032,.025,steel)
  plate.signFace(anamSign('bukaksan31NamePlate',storefrontCount),1.60,.32,.81,4.168,.031)
  plate.signFace(anamSign('bukaksan31NamePlate',storefrontCount),1.60,.32,.81,4.168,-.037,false,true)

  const roadSign=new Wall(batch,at(pole.east-.28,pole.north+.13,0),at(pole.east+.28,pole.north+.13,0),[.2786,0,.9604],4)
  roadSign.disc(.29,2.92,.041,.268,white)
  roadSign.disc(.29,2.92,.046,.25,red)
  roadSign.disc(.29,2.92,.051,.218,noParking)
  roadSign.face([[.103,3.08],[.135,3.11],[.473,2.77],[.439,2.737]],.060,red)
}
