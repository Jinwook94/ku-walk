import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Site } from './sadang-landmarks'
import { bongcheon244Axis, bongcheon244Center, bongcheon244Poles } from './naks-bongcheon-244-layout'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,color:Color,kind:number)=>void
const up:Normal=[0,1,0]
const paving=new Color('#a29d92'), curb=new Color('#a6a59d'), asphalt=new Color('#56585b')
const buff=new Color('#d2a832'), edge=new Color('#c7a02c'), soil=new Color('#5b5343'), iron=new Color('#4c4c47')
const concrete=new Color('#8b8a7b'), steel=new Color('#898d89'), shadow=new Color('#484a47')
const rubber=new Color('#282926'), can=new Color('#719444'), porcelain=new Color('#c4c0af')

export function bongcheon244Street(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const site=new Site(batch,...bongcheon244Center,0,...bongcheon244Axis)
  const area=(polygon:Ground[],raise:number,tint:Color,kind:number)=>pave(polygon.map(([u,v])=>site.ground(u,v)),raise,tint,kind)
  const strip=(a:number,b:number,c:number,d:number,raise:number,tint:Color,kind:number)=>
    area([[a,c],[b,c],[b,d],[a,d]],raise,tint,kind)
  // The wider paved shoulders flank the centreline on both sides of the junction.
  area([[-23,-7.55],[-17.2,-7.32],[-12.52,-10.40],[-6.47,-10.43],[-5.05,-10.53],[3.95,-10.16],[5.7,-9.05],
    [11.3,-8.92],[14.1,-7.43],[20.0,-7.70],[26.5,-7.28],[26.5,4.53],[12.35,4.94],[6.03,5.04],[4.68,6.35],[3.32,10.0],
    [-3.76,10.0],[-4.76,7.1],[-6.73,4.72],[-12.4,4.04],[-23,3.75]],.163,asphalt,4)
  area([[-3.62,-22.9],[3.95,-23.6],[3.95,-10.16],[-5.05,-10.53],[-3.83,-11.70]],.162,asphalt,4)
  for(let v=-22.75;v< -12.1;v+=1.34) {
    strip(3.57,3.658,v,v+.71,.188,edge,5)
  }

  const corners:Ground[][]=[
    [[-23,-7.55],[-17.2,-7.32],[-12.52,-10.40],[-6.47,-10.43],[-5.05,-10.53],[-3.83,-11.70],[-3.62,-22.9],
      [-6.27,-23.1],[-6.34,-12.80],[-8.31,-11.93],[-23,-11.05]],
    [[3.95,-23.6],[3.95,-10.16],[5.7,-9.05],[11.3,-8.92],[14.1,-7.43],[20.0,-7.70],[26.50,-7.28],[26.50,-13.75],
      [4.32,-14.18],[4.45,-23.6]],
    [[-23,3.75],[-12.4,4.04],[-6.73,4.72],[-4.76,7.1],[-3.76,10.0],[-5.48,10.45],
      [-7.57,7.85],[-13.60,7.36],[-23,7.20]],
    [[3.32,10.0],[4.68,6.35],[6.03,5.04],[12.35,4.94],[26.50,4.53],[26.50,7.80],[8.37,8.47],
      [6.47,9.20],[5.10,11.62]],
  ]
  for(const [index,corner] of corners.entries()) {
    area(corner,.219,paving,36)
    const curbSegments=[6,6,4,4][index]
    const orientation=index<2 ? -1 : 1
    for(let i=0;i<curbSegments;i++) {
      const [a,b]=[corner[i],corner[i+1]]
      const segment=Math.hypot(b[0]-a[0],b[1]-a[1])
      const du=orientation*(a[1]-b[1])/segment,dv=orientation*(b[0]-a[0])/segment
      area([a,b,[b[0]+du*.17,b[1]+dv*.17],[a[0]+du*.17,a[1]+dv*.17]],.234,curb,20)
      area([[a[0]-du*.20,a[1]-dv*.20],[b[0]-du*.20,b[1]-dv*.20],
        [b[0]-du*.28,b[1]-dv*.28],[a[0]-du*.28,a[1]-dv*.28]],.187,edge,5)
    }
  }

  strip(-20.8,-13.05,-10.96,-10.66,.241,buff,9)
  strip(-13.05,-8.65,-11.25,-10.94,.241,buff,9)
  strip(-12.42,-6.57,-10.88,-10.47,.242,buff,11)
  strip(5.31,10.56,-9.64,-9.21,.240,buff,11)
  strip(4.35,4.69,-12.65,-9.42,.242,buff,9)
  strip(-13.82,-10.18,4.34,4.74,.241,buff,11)
  strip(-13.94,-8.19,5.30,5.61,.240,buff,9)
  strip(5.82,9.86,5.29,5.73,.241,buff,11)

  for(const [u,v] of [[6.82,-9.67],[-13.02,-10.98],[-5.17,7.82],[14.29,-7.89],[19.84,-8.38],[-17.15,-7.96],[10.46,6.35],[16.95,6.17]]) {
    strip(u-.60,u+.60,v-.52,v+.52,.241,curb,20)
    strip(u-.48,u+.48,v-.405,v+.405,.244,soil,10)
  }
  for(const [u,v] of [[-11.74,-10.17],[8.55,-8.49],[12.43,4.71]]) {
    strip(u-.47,u+.47,v-.17,v+.16,.182,iron,20)
    for(let i=-5;i<=5;i++) strip(u+i*.075-.015,u+i*.075+.015,v-.122,v+.12,.184,rubber,20)
  }

  const anchors=bongcheon244Poles.map(({position:[x,z],height,radius,transformer})=>{
    const pole=new Site(batch,x,z,geo.meshHeight(x,z)+.14,...bongcheon244Axis)
    utilityPole(pole,height,radius,transformer)
    return pole
  })
  for(const [a,b,ya,yb,sag] of [[0,1,8.38,8.79,.57],[2,0,8.94,8.26,.34],[0,1,7.94,7.09,.60],[2,0,6.14,5.48,.34]]) {
    cable(batch,anchors[a].point(.23,.05,ya),anchors[b].point(.12,.07,yb),sag,.022)
  }
  for(const height of [5.82,6.03]) {
    const near=anchors[0].point(-.067,.23,height)
    const [x,z]=[-18.48,77.37]
    cable(batch,near,[x,geo.meshHeight(x,z)+5.57,z],.44,.019)
  }

  const bin=new Site(batch,...site.ground(-8.95,-11.49),geo.meshHeight(...site.ground(-8.95,-11.49))+.21,...bongcheon244Axis)
  bin.box(-.25,.25,-.20,.20,0,.45,shadow,20)
  bin.box(-.26,.26,-.21,.21,.43,.91,can,20)
  bin.box(-.23,.23,-.18,.18,.91,.99,can,20)
  bin.front(-.178,.178,-.216,.655,.771,rubber)
}

export function utilityPole(pole:Site,height:number,radius:number,transformer:boolean,reflectiveBase=true) {
  pole.column(0,0,-.17,height,radius,concrete,20)
  pole.column(0,0,-.12,.43,radius*1.20,concrete,20)
  for(const rise of [1.88,2.97,4.22,5.37,6.75,8.07]) {
    pole.column(0,0,rise,rise+.049,radius*1.03,steel)
  }
  for(const [u,low,high,d] of [[.105,.48,4.62,.031],[-.108,1.03,7.25,.024],[.153,3.14,6.88,.024]]) {
    pole.column(u,.135,low,high,d,rubber)
  }
  pole.box(-.12,.11,.13,.192,1.33,1.53,porcelain,20)
  pole.box(-.124,.125,.16,.232,2.05,2.42,shadow,20)
  for(let i=0;i<5;i++) pole.box(-.073,.077,.229,.246,2.12+i*.042,2.133+i*.042,steel)
  pole.box(-.54,.55,-.083,.078,height-.72,height-.60,steel)
  for(const u of [-.43,-.22,.21,.43]) {
    pole.column(u,0,height-.60,height-.43,.041,shadow)
    for(let layer=0;layer<3;layer++) {
      const y=height-.592+layer*.048
      pole.column(u,0,y,y+.027,.055,porcelain)
    }
  }
  if(transformer) {
    pole.box(-.76,.78,-.19,.195,7.50,7.64,steel)
    for(const [u,r] of [[-.47,.24],[.04,.225],[.50,.243]]) {
      pole.column(u,-.015,7.62,8.44,r,steel,20)
      pole.column(u,-.015,8.37,8.51,r*1.025,shadow,20)
      pole.column(u,-.015,8.50,8.76,.051,porcelain)
    }
    pole.box(-.16,.14,-.23,-.106,5.11,5.64,steel,20)
    pole.box(-.17,.15,-.256,-.221,5.53,5.64,porcelain)
  }
  if(!reflectiveBase) return
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/6,b=(i+1)*Math.PI/6
    const wrap=(t:number,y:number)=>pole.point(radius*Math.cos(t)*1.018,radius*Math.sin(t)*1.018,y)
    pole.face(wrap(a,.49),wrap(b,.49),wrap(b,1.06),wrap(a,1.06),i%3===0?edge:shadow,
      pole.normal(Math.cos((a+b)*.5),Math.sin((a+b)*.5)))
  }
}

export function cable(batch:GeometryBatch,a:Vertex,b:Vertex,sag:number,width:number) {
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2]
  const length=Math.hypot(dx,dz)
  const count=Math.ceil(length/2)
  const nx=-dz/length,nz=dx/length
  for(let i=0;i<count;i++) {
    const at=(step:number,side:number,axis:Normal):Vertex=>{
      const t=step/count,lift=width*side
      return [a[0]+dx*t+axis[0]*lift,a[1]+dy*t-4*sag*t*(1-t)+axis[1]*lift,a[2]+dz*t+axis[2]*lift]
    }
    for(const axis of [up,[nx,0,nz] as Normal]) {
      const c=at(i,-1,axis),d=at(i+1,-1,axis),e=at(i+1,1,axis),f=at(i,1,axis)
      batch.quad(c,d,e,f,rubber,axis,6)
      batch.quad(d,c,f,e,rubber,[-axis[0],-axis[1],-axis[2]],6)
    }
  }
}
