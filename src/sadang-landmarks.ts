import { Color } from 'three'
import { boundsOf, type Building, type Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Ground = [x:number,z:number]
type Pavement = (outline:Ground[],lift:number,tint:Color,kind:number) => void
const tint = (hex:string) => new Color(hex)
const up: Normal = [0,1,0]
const brick=tint('#864d3c'), cutStone=tint('#a5a79c'), grayStone=tint('#888f87')
const stoneShade=tint('#7a8079'), greenCopper=tint('#536c62'), frame=tint('#353f3d')
const deepShade=tint('#37403a'), darkGlass=tint('#445759'), lightGlass=tint('#647e82')
const tanMetal=tint('#aa9983'), bronze=tint('#785e4b'), aluminum=tint('#a9afb0')
const towerWall=tint('#9a9b95'), towerInset=tint('#697275'), blueGlass=tint('#52737a')
const paleLamp=tint('#e5bb7d'), dimGold=tint('#b29b65')
const blueLight=tint('#8ed4e5'), redLight=tint('#df947a')
export const namSeoulMuseumName = '서울시립 남서울미술관'
export const pastelCityName = '파스텔시티'
const museumFront: Ground = [1410.4,106.0]
const museumGate: Ground = [1409.6,77.8]

/** A level frame rotated from the observed building footprint. */
export class Site {
  constructor(
    readonly batch:GeometryBatch, readonly x:number, readonly z:number, readonly height:number,
    private readonly cos=1, private readonly sin=0,
  ) {}

  ground(u:number,v:number): Ground {
    return [this.x+u*this.cos-v*this.sin,this.z+u*this.sin+v*this.cos]
  }

  point(u:number,v:number,y:number):Vertex {
    const [x,z]=this.ground(u,v)
    return [x,this.height+y,z]
  }

  normal(u:number,v:number):Normal {
    return [u*this.cos-v*this.sin,0,u*this.sin+v*this.cos]
  }

  face(a:Vertex,b:Vertex,c:Vertex,d:Vertex,color:Color,normal:Normal,kind=6,style=0,u=0,v=0) {
    this.batch.quad(a,b,c,d,color,normal,kind,style,u,v)
  }

  front(l:number,r:number,v:number,lo:number,hi:number,color:Color,kind=6,style=0,repeat?:number) {
    const display = kind===15 || kind===27
    const [first,last] = display ? [r,l] : [l,r]
    this.face(this.point(first,v,lo),this.point(last,v,lo),this.point(last,v,hi),this.point(first,v,hi),
      color,this.normal(0,-1),kind,style,repeat??r-l,display ? 1 : hi-lo)
  }

  square(l:number,r:number,n:number,s:number,y:number,color:Color,kind=6) {
    this.face(this.point(l,n,y),this.point(l,s,y),this.point(r,s,y),this.point(r,n,y),color,up,kind)
  }

  box(l:number,r:number,n:number,s:number,lo:number,hi:number,color:Color,kind=6) {
    if (r<=l || s<=n || hi<=lo) return
    const p=(u:number,v:number,y:number)=>this.point(u,v,y)
    this.front(l,r,n,lo,hi,color,kind)
    this.face(p(r,s,lo),p(l,s,lo),p(l,s,hi),p(r,s,hi),color,this.normal(0,1),kind,0,r-l,hi-lo)
    this.face(p(l,s,lo),p(l,n,lo),p(l,n,hi),p(l,s,hi),color,this.normal(-1,0),kind,0,s-n,hi-lo)
    this.face(p(r,n,lo),p(r,s,lo),p(r,s,hi),p(r,n,hi),color,this.normal(1,0),kind,0,s-n,hi-lo)
    this.square(l,r,n,s,hi,color,kind)
  }

  column(u:number,v:number,bottom:number,top:number,radius:number,color:Color,kind=6) {
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6,b=(i+1)*Math.PI/6
      const at=(t:number,y:number,r:number)=>this.point(u+Math.cos(t)*r,v+Math.sin(t)*r,y)
      const normal=this.normal(Math.cos((a+b)*.5),Math.sin((a+b)*.5))
      this.face(at(a,bottom,radius),at(b,bottom,radius),at(b,top,radius*.85),at(a,top,radius*.85),color,normal,kind)
    }
  }
}

export function namSeoulMuseum(batch:GeometryBatch,geo:Geography,building:Building) {
  const [cx,cz]=museumFront
  const site=new Site(batch,cx,cz,geo.meshHeight(cx,cz)-.045,.99984,-.0184)
  const shape=building[5][0]
  const ceiling=12.22
  let signedArea=0
  for(let i=0;i<shape.length;i+=2) {
    const j=(i+2)%shape.length
    signedArea+=shape[i]*shape[j+1]-shape[j]*shape[i+1]
  }
  const outward=Math.sign(signedArea)
  for(let i=0;i<shape.length;i+=2) {
    const j=(i+2)%shape.length
    const ax=shape[i],az=shape[i+1],bx=shape[j],bz=shape[j+1]
    const width=Math.hypot(bx-ax,bz-az)
    if(width<.18)continue
    const nx=(bz-az)/width*outward,nz=(ax-bx)/width*outward
    const normal:Normal=[nx,0,nz]
    const at=(u:number,y:number,depth=0):Vertex=>[ax+(bx-ax)*u+nx*depth,site.height+y,az+(bz-az)*u+nz*depth]
    const band=(from:number,to:number,lo:number,hi:number,color:Color,depth=0,kind=6)=>
      batch.quad(at(from,lo,depth),at(to,lo,depth),at(to,hi,depth),at(from,hi,depth),
        color,normal,kind,.6,(to-from)*width,hi-lo)
    band(0,1,-.68,1.62,grayStone,0,21)
    band(0,1,1.62,ceiling,brick,0,23)
    for(const [lo,hi,depth] of [[1.50,1.87,.127],[2.53,2.73,.086],[3.72,3.89,.087],
      [5.95,6.28,.199],[6.29,6.58,.28],[7.03,7.15,.101],[8.91,9.06,.096],
      [11.17,11.35,.10],[11.88,12.20,.22],[12.19,12.33,.35]]) {
      band(0,1,lo,hi,cutStone,depth,21)
    }
    if(nz<-.89&&width>24)continue
    const bays=Math.max(1,Math.round(width/4.5))
    for(let bay=0;bay<bays;bay++){
      const u=(bay+.5)/bays
      for(const [lo,hi] of [[2.66,5.12],[7.37,10.41]]){
        const half=Math.min(.26,.88/width)
        if(width<2.9)continue
        band(u-half-.155/width,u+half+.155/width,lo-.19,hi+.24,grayStone,.25,20)
        band(u-half,u+half,lo,hi,darkGlass,.26,22)
        band(u-half,u+half,hi-.37,hi-.32,frame,.29,6)
        band(u-.020/width,u+.020/width,lo,hi,frame,.30,6)
      }
    }
  }
  const front=(l:number,r:number,v:number,lo:number,hi:number,c:Color,k=6) =>
    site.front(l,r,v,lo,hi,c,k)
  const trim=(l:number,r:number,v:number,lo:number,hi:number,detail=.16) => {
    front(l,r,v,lo,hi,grayStone,20)
    front(l+detail,r-detail,v-.013,lo+.19,hi-.235,darkGlass,22)
    front(l+detail,r-detail,v-.026,hi-.93,hi-.865,frame)
    const center=(l+r)/2
    front(center-.030,center+.030,v-.041,lo+.18,hi-.235,frame)
    front(l-.15,r+.14,v-.16,hi-.07,hi+.20,cutStone,20)
    front(l+.04,r-.04,v-.133,lo-.19,lo-.015,cutStone,20)
  }
  for(const u of [-6.82,6.82])trim(u-1.18,u+1.18,-.211,2.30,5.16)
  for(const u of [-6.82,0,6.82])trim(u-1.13,u+1.13,-.208,7.36,10.20)
  front(-1.84,1.84,-.185,1.71,5.30,grayStone,20)
  front(-1.41,1.41,-.221,1.72,4.72,frame,20)
  for(const u of [-.70,.70]) {
    front(u-.58,u+.58,-.249,2.02,4.34,darkGlass,22)
    front(u-.54,u+.54,-.265,2.86,2.94,frame)
  }
  front(-1.25,1.25,-.271,4.78,5.14,lightGlass,22)
  for(const x of [-12.92,-10.53,10.54,12.92]){
    front(x-.44,x+.44,-.16,1.58,5.85,deepShade)
  }
  const pillar=(u:number,v:number,bottom:number,top:number,r=.26)=>{
    site.box(u-r-.14,u+r+.14,v-r-.14,v+r+.14,bottom,bottom+.38,grayStone,20)
    site.box(u-r-.08,u+r+.08,v-r-.08,v+r+.08,bottom+.38,bottom+.54,cutStone,20)
    site.column(u,v,bottom+.54,top-.23,r,cutStone,20)
    site.box(u-r-.12,u+r+.12,v-r-.12,v+r+.12,top-.23,top,cutStone,20)
  }
  for(const u of [-2.4,2.4])pillar(u,-1.96,1.61,5.74,.31)
  for(const u of [-13.82,-11.95,11.95,13.82])pillar(u,-.43,1.64,5.83,.25)
  site.box(-3.06,3.06,-2.45,.09,5.73,6.37,grayStone,21)
  site.box(-3.22,3.22,-2.55,.14,6.23,6.45,cutStone,20)
  site.box(-2.75,2.75,-2.42,-2.26,7.04,7.23,cutStone,20)
  for(let u=-2.60;u<2.67;u+=.326){
    site.column(u,-2.34,6.45,7.08,.083,cutStone,20)
  }
  for(let step=0;step<9;step++){
    const v=-4.68+step*.325
    site.box(-2.87,2.87,v,v+.35,.055,.16+step*.166,grayStone,20)
  }
  site.box(-2.91,2.91,-1.75,.03,.05,1.62,grayStone,20)
  for(const u of [-3.19,3.19])site.box(u-.30,u+.30,-4.42,-1.63,0,.535,cutStone,20)

  // The pitch and chimney proportions follow the museum's published section drawing.
  for(const [offset,w,frontEdge,backEdge,peak] of [[0,14.84,-.44,20.40,14.82],[.02,8.68,17.90,25.28,14.22]]){
    const roof=[[-w,frontEdge],[w,frontEdge],[w,backEdge],[-w,backEdge]] as Ground[]
    const ridge=[[-w*.51,frontEdge+(backEdge-frontEdge)*.50],[w*.51,frontEdge+(backEdge-frontEdge)*.50]] as Ground[]
    const p=(pt:Ground,y:number)=>site.point(pt[0]+offset,pt[1],y)
    batch.quad(p(roof[0],ceiling),p(roof[1],ceiling),p(ridge[1],peak),p(ridge[0],peak),greenCopper,[0,.97,-.25],20)
    batch.quad(p(roof[2],ceiling),p(roof[3],ceiling),p(ridge[0],peak),p(ridge[1],peak),greenCopper,[0,.97,.25],20)
    batch.tri(p(roof[3],ceiling),p(roof[0],ceiling),p(ridge[0],peak),greenCopper,[-.28,.96,0],20)
    batch.tri(p(roof[1],ceiling),p(roof[2],ceiling),p(ridge[1],peak),greenCopper,[.28,.96,0],20)
  }
  site.box(-15.17,15.17,-.83,.04,12.21,12.47,greenCopper,20)
  for(let u=-14.72;u<14.80;u+=.65){
    site.front(u,u+.145,-.72,12.03,12.23,greenCopper)
  }
  for(const [u,v,y] of [[-6.56,4.81,17.25],[7.81,6.95,16.60],[4.45,16.22,15.94],[-6.01,18.40,16.39]]){
    site.box(u-.59,u+.59,v-.45,v+.45,12.05,y-.36,brick,23)
    site.box(u-.73,u+.73,v-.585,v+.585,y-.56,y-.39,grayStone,20)
    site.box(u-.67,u+.67,v-.54,v+.54,y-.19,y,cutStone,20)
  }
}

export function namSeoulForecourt(batch:GeometryBatch,geo:Geography,pave:Pavement) {
  const [x,z]=museumGate
  const yard=new Site(batch,x,z,geo.meshHeight(x,z),.99984,-.0184)
  pave([yard.ground(-2.09,-.82),yard.ground(2.09,-.82),yard.ground(2.09,24.37),yard.ground(-2.09,24.37)],.117,cutStone,8)
  const base=tint('#7b8077')
  for(const u of [-3.07,3.07]){
    yard.box(u-.56,u+.56,-.56,.56,.06,2.65,grayStone,21)
    yard.box(u-.69,u+.69,-.67,.67,2.56,2.73,cutStone,20)
    yard.box(u-.60,u+.60,-.58,.58,2.73,2.88,cutStone,20)
  }
  for(const side of [-1,1]) {
    const lo=Math.min(side*3.56,side*19.2),hi=Math.max(side*3.56,side*19.2)
    yard.box(lo,hi,-.09,.10,.06,.46,base,20)
    for(let u=lo+.14;u<hi;u+=.196){
      yard.front(u,u+.035,-.10,.44,1.38,frame)
    }
    yard.front(lo,hi,-.107,1.23,1.28,frame)
    const hinge=side*2.49
    for(let i=0;i<11;i++){
      const v=.104+i*.162
      yard.box(hinge-.055,hinge+.055,v-.012,v+.024,.18,1.89,frame)
    }
    yard.box(hinge-.064,hinge+.064,.057,1.78,1.54,1.59,frame)
  }
  const plaque=tint('#484e4c')
  yard.box(3.97,4.90,-.175,.08,.3,1.55,plaque,20)
  for(let i=0;i<4;i++)yard.front(4.11,4.75,-.181,1.37-i*.17,1.40-i*.17,aluminum)
}

export function pastelCity(batch:GeometryBatch,geo:Geography,building:Building) {
  const polygon=building[5][0]
  const [xmin,zmin,xmax,zmax]=boundsOf(polygon)
  const x=(xmin+xmax)*.5,z=(zmin+zmax)*.5
  const base=geo.meshHeight(x,z)-.20
  const site=new Site(batch,x,z,base,.99955,-.03)
  const podium=25.6
  const top=building[0]
  let signedArea=0
  for(let i=0;i<polygon.length;i+=2) {
    const j=(i+2)%polygon.length
    signedArea+=polygon[i]*polygon[j+1]-polygon[j]*polygon[i+1]
  }
  const outward=Math.sign(signedArea)

  for(let i=0;i<polygon.length;i+=2) {
    const j=(i+2)%polygon.length
    const ax=polygon[i],az=polygon[i+1],bx=polygon[j],bz=polygon[j+1]
    const width=Math.hypot(bx-ax,bz-az)
    if(width<.15)continue
    const normal:Normal=[(bz-az)/width*outward,0,(ax-bx)/width*outward]
    const at=(u:number,y:number,d=0):Vertex=>[ax+(bx-ax)*u+normal[0]*d,base+y,az+(bz-az)*u+normal[2]*d]
    const panel=(l:number,r:number,a:number,b:number,c:Color,d:number,kind:number,style=0)=>
      batch.quad(at(l,a,d),at(r,a,d),at(r,b,d),at(l,b,d),c,normal,kind,style,(r-l)*width,b-a)
    const frontage=normal[0]<-.60 || normal[2]>.55
    panel(0,1,-.4,podium,towerWall,0,21,.62)
    panel(.034,.965,.83,23.16,frontage ? darkGlass : blueGlass,.034,22,.96)
    const retail=[1.0,4.45,8.77,13.04,17.08,21.28,23.15]
    for(const y of retail)panel(.035,.969,y-.085,y+.085,frontage ? aluminum : frame,.12,6)
    const modules=Math.max(1,Math.round(width/3.12))
    for(let i=1;i<modules;i++){
      const t=i/modules
      panel(t-.041/width,t+.041/width,.77,23.16,frame,.106,6)
      if(frontage&&i%2===0){
        panel(t-.108/width,t+.108/width,9.28,22.65,aluminum,.315,6)
        panel(t-.125/width,t+.125/width,1.18,4.47,aluminum,.74,6)
      }
    }
    panel(0,1,23.20,23.56,tanMetal,.37,20)
    panel(0,1,25.0,podium,tanMetal,.48,20)
    panel(0,1,24.93,25.025,paleLamp,.51,14)
    if(frontage&&width>11) {
      for(const u of [.17,.50,.834]){
        panel(Math.max(.06,u-2.5/width),Math.min(.94,u+2.5/width),4.476,4.79,tanMetal,.68,21)
        panel(Math.max(.06,u-2.5/width),Math.min(.94,u+2.5/width),4.46,4.50,paleLamp,.74,14)
      }
    }
    batch.tri([x,base+podium,z],at(0,podium),at(1,podium),grayStone,up,20)
  }

  // The apartments sit in two separately crowned volumes over the shopping podium.
  const towerTop=top-5.9, firstFloor=podium+.64
  const towers=[[-11.70,12.00,-39.5,-11.1],[-11.80,12.38,9.55,37.86]]
  for (const [l,r,n,s] of towers) {
    site.box(l,r,n,s,podium,towerTop,towerWall,21)
    const rhythm=(towerTop-firstFloor-.58)/(building[1]-6)
    const surfaces=[
      {width:r-l,a:l,front:true,edge:n},
      {width:s-n,a:n,front:false,edge:l},
      {width:r-l,a:l,front:true,edge:s},
      {width:s-n,a:n,front:false,edge:r},
    ]
    for (const [side,{width,a,front,edge}] of surfaces.entries()) {
      const outward=side<2 ? -1 : 1
      const normal=front ? site.normal(0,outward) : site.normal(outward,0)
      const pt=(u:number,y:number,d:number)=>front
        ? site.point(u,edge+outward*d,y)
        : site.point(edge+outward*d,u,y)
      const panel=(l:number,r:number,lo:number,hi:number,tint:Color,depth:number,kind=6,style=0)=>
        batch.quad(pt(l,lo,depth),pt(r,lo,depth),pt(r,hi,depth),pt(l,hi,depth),tint,normal,kind,style,r-l,hi-lo)
      const bays=front ? 6 : 7, gap=width/bays
      for(let level=0,y=firstFloor;level<building[1]-6;level++,y+=rhythm){
        panel(a,a+width,y-.095,y+.048,aluminum,.12)
        for(let bay=0;bay<bays;bay++){
          const start=a+gap*bay
          const recess=bay===Math.floor(bays/2)
          if(recess)panel(start+.071,start+gap-.062,y+.111,y+rhythm-.221,towerInset,.041,21)
          const sill=y+(recess ? .52 : .83)
          panel(start+.38,start+gap-.37,sill,y+rhythm-.39,blueGlass,.064,22,recess ? .51 : .16)
          panel(start+.39,start+gap-.36,sill-.13,sill,aluminum,.143)
          if(recess){
            panel(start+.13,start+gap-.12,y+.30,y+.47,towerInset,.23)
            panel(start+.19,start+gap-.18,y+.50,y+.57,aluminum,.225)
          }
        }
        if(level>=building[1]-11 && level<building[1]-7) {
          const light=level%2===0 ? blueLight : redLight
          for(const u of [a+.10,a+width-.74])panel(u,u+.63,y-.055,y+.026,light,.19,14)
        }
      }
      panel(a,a+width,towerTop-.55,towerTop+.17,aluminum,.27,20)
    }
    const u=(l+r)*.5,v=(n+s)*.5
    site.box(u-4.85,u+4.85,v-3.2,v+3.25,towerTop,top-3.55,towerInset,21)
    site.box(u-2.47,u+2.47,v-2.30,v+2.30,top-3.55,top-1.93,tanMetal,20)
    const crown=(t:number,r:number,y:number)=>site.point(u+Math.cos(t)*r,v+Math.sin(t)*r,y)
    for(let i=0;i<36;i++){
      const a=i*Math.PI/18,b=(i+1)*Math.PI/18
      for(const [radius,y] of [[5.76,top-1.93],[7.12,top-.17]]) {
        const normal=site.normal(Math.cos((a+b)*.5),Math.sin((a+b)*.5))
        site.face(crown(a,radius,y-.16),crown(b,radius,y-.16),crown(b,radius,y),crown(a,radius,y),aluminum,normal)
        site.face(crown(a,radius-.22,y),crown(a,radius,y),crown(b,radius,y),crown(b,radius-.22,y),aluminum,up)
      }
      if(i%3===0){
        const a0=top-2.11,b0=top-.15
        site.face(crown(a,5.75,a0),crown(a+.024,5.75,a0),crown(a+.024,7.1,b0),crown(a,7.1,b0),aluminum,up)
        site.face(crown(a,2.67,top-2.25),crown(a+.034,2.67,top-2.25),
          crown(a+.019,7.11,b0),crown(a,7.11,b0),dimGold,up,14)
      }
    }
  }
}
