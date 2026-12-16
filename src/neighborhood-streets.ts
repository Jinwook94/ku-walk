import { Color } from 'three'
import type { Geography, RoadSegment, Storefront } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { neighborhoodLabels, snuLabelOffset } from './neighborhood-labels'
import { inheonInfoBoard,inheonSculpture } from './inheon-layout'

const up: Normal = [0,1,0]
const paint = (color: string) => new Color(color)
const charcoal = paint('#3a4142'), silver = paint('#adb2ad'), black = paint('#313133')
const glass = paint('#42534f'), pebble = paint('#827b6b'), rail = paint('#4f5350')
const trimmedStone = paint('#817572')
const amber = paint('#d49953'), lamp = paint('#e8c48d'), foam = paint('#d2d0c0')
const white = paint('#fff')
const awningTones = ['#3e4441','#253f38','#343b4b','#483734','#394748'].map(paint)
const casing = paint('#7e8580'), caseSilver = paint('#a3a9a8'), caseRed = paint('#943b35')
const foodTones = ['#aa5753','#c27365','#c59978','#963f42'].map(paint)
const fishTones = [caseSilver,paint('#729198'),foam]
const fixtureLight = paint('#ffe0a1')
const canopyClearance = .92
const fruitTones = ['#d98938','#bd7041','#bba049','#849251','#aab16b'].map(paint)
const crateTones = ['#54594d','#684f38','#596250','#a17642'].map(paint)

export const sarosuPaving = paint('#767778')
export const inheonPaving = paint('#696966')

export function neighborhoodRoad(road: RoadSegment, geo: Geography) {
  if (road.road[3] || geo.data.id !== 'nakseongdae') return 0
  if (road.road[5] === '관악로14길' && road.road[0] === 4) return 24
  if (road.road[5] === '남부순환로248길' && Math.min(road.ax,road.bx)<205 &&
    Math.min(road.az,road.bz)<339 && Math.max(road.az,road.bz)>177) return 25
  return 0
}

class Front {
  readonly normal: Normal
  private readonly tangent: Normal

  constructor(readonly batch: GeometryBatch, readonly origin: Vertex, nx:number,nz:number,private readonly firstSign=0) {
    this.normal=[nx,0,nz]
    this.tangent=[nz,0,-nx]
  }

  at(along:number,y:number,depth:number): Vertex {
    const [x,h,z]=this.origin
    return [x+along*this.tangent[0]+depth*this.normal[0],h+y,z+along*this.tangent[2]+depth*this.normal[2]]
  }

  panel(lo:number,hi:number,bottom:number,top:number,depth:number,color:Color,kind=6,style=0) {
    if(hi<=lo || top<=bottom) return
    this.batch.quad(this.at(lo,bottom,depth),this.at(hi,bottom,depth),this.at(hi,top,depth),this.at(lo,top,depth),
      color,this.normal,kind,style,kind===15 ? 1 : hi-lo,kind===15 ? 1 : top-bottom)
  }

  sign(index:number,center:number,y:number,depth:number) {
    const {width,height}=neighborhoodLabels[index]
    this.panel(center-width*.5,center+width*.5,y-height*.5,y+height*.5,depth,white,15,this.firstSign+index)
  }

  box(lo:number,hi:number,bottom:number,top:number,back:number,front:number,color:Color) {
    const p=(x:number,y:number,z:number)=>this.at(x,y,z)
    this.panel(lo,hi,bottom,top,front,color)
    const [nx,,nz]=this.normal
    const [tx,,tz]=this.tangent
    this.batch.quad(p(hi,bottom,back),p(lo,bottom,back),p(lo,top,back),p(hi,top,back),color,[-nx,0,-nz],6)
    this.batch.quad(p(lo,bottom,back),p(lo,bottom,front),p(lo,top,front),p(lo,top,back),color,[-tx,0,-tz],6)
    this.batch.quad(p(hi,bottom,front),p(hi,bottom,back),p(hi,top,back),p(hi,top,front),color,[tx,0,tz],6)
    this.batch.quad(p(lo,top,front),p(hi,top,front),p(hi,top,back),p(lo,top,back),color,up,6)
  }
}

function beam(batch:GeometryBatch,start:Vertex,end:Vertex,radius:number,color:Color) {
  const dx=end[0]-start[0], dz=end[2]-start[2]
  const length=Math.max(.001,Math.hypot(dx,dz))
  const x=dz*radius/length, z=-dx*radius/length
  const off=(p:Vertex,a:number,y:number):Vertex=>[p[0]+x*a,p[1]+y,p[2]+z*a]
  batch.quad(off(start,-1,0),off(end,-1,0),off(end,1,0),off(start,1,0),color,up,6)
  batch.quad(off(start,0,-radius),off(end,0,-radius),off(end,0,radius),off(start,0,radius),
    color,[x/radius,0,z/radius],6)
}

export function inheonAwning(batch: GeometryBatch,geo: Geography,a: Vertex,b: Vertex,normal: Normal) {
  const [x,,z] = a, [bx,,bz] = b
  const centerX=(x+bx)*.5,centerZ=(z+bz)*.5
  const [nx,,nz]=normal
  if(centerX<180 || centerX>205 || centerZ<190 || centerZ>337 || Math.abs(nx)<.84 ||
    Math.min(z,bz)<181 || Math.max(z,bz)>340) return
  const near = geo.nearest(centerX,centerZ,true)
  if (!near || near.segment.road[5]!=='남부순환로248길' ||
    (near.x-centerX)*nx+(near.z-centerZ)*nz<1.05 || near.distance>12) return

  const span=Math.hypot(bx-x,bz-z), pieces=Math.ceil(span/8.6)
  if(span<2.2) return
  const ground=geo.meshHeight(centerX,centerZ)+.10
  const tone=awningTones[Math.abs(Math.floor(centerZ*.37+centerX))%awningTones.length]
  const mart=centerX>198 && centerZ>285 && centerZ<313
  const projection=Math.min(mart?5.6:5.0,near.distance-canopyClearance)
  const pitch=mart ? .16 : .24 + (Math.floor(centerZ)%3)*.025
  const brackets=mart ? 1 : 0
  for(let i=0;i<pieces;i++) {
    const t=(i+.5)/pieces
    const px=x+(bx-x)*t,pz=z+(bz-z)*t
    const height=ground+3.51+((Math.floor(centerZ)+i)%3)*.12
    const half=span/(pieces*2)-.057
    const roof=new Front(batch,[px,height,pz],nx,nz)
    const end=-projection*pitch
    const edge=Math.max(end,geo.meshHeight(px+nx*projection,pz+nz*projection)+2.39-height)
    const rise=-edge
    const tilt=Math.hypot(rise,projection)
    const shade:Normal=[nx*rise/tilt,projection/tilt,nz*rise/tilt]
    const l=roof.at(-half,0,.005),r=roof.at(half,0,.005)
    const farL=roof.at(-half,edge,projection),farR=roof.at(half,edge,projection)
    batch.quad(l,farL,farR,r,mart?amber:tone,shade,26,brackets,tilt,half*2)
    batch.quad(farL,l,r,farR,mart?amber:tone,[-shade[0],-shade[1],-shade[2]],26,brackets,tilt,half*2)
    roof.box(-half,half,-.055,.038,0,.108,rail)
    roof.panel(-half,half,edge-.16,edge+.024,projection+.015,tone,26,brackets)
    beam(batch,farL,farR,.034,silver)
    for (const along of [-half*.73,half*.73]) {
      const hinge=roof.at(along,-.30,.12),joint=roof.at(along*.72,edge-.085,projection*.61)
      beam(batch,hinge,joint,.027,caseSilver)
      beam(batch,joint,roof.at(along,edge-.028,projection-.10),.027,caseSilver)
    }
  }
}

const clinicBrick=paint('#8e5e50'), clinicWindow=paint('#5b8190'), clinicFrame=paint('#b8bbb7')
export function inheonClinicWall(batch:GeometryBatch,a:Vertex,b:Vertex,normal:Normal,top:number,floors:number) {
  const [nx,,nz]=normal
  const span=Math.hypot(b[0]-a[0],b[2]-a[2])
  const height=top-a[1]
  const front=new Front(batch,[(a[0]+b[0])*.5,a[1],(a[2]+b[2])*.5],nx,nz)
  const half=span*.5
  const row=height/floors
  front.panel(-half,half,0,height,.014,clinicBrick,23)
  front.box(-half,half,0,.52,0,.055,pebble)
  if (span<2.55) return
  const bays=Math.max(1,Math.round(span/3.6))
  const spacing=span/bays
  for(let i=0;i<floors;i++) {
    const sill=i*row
    front.box(-half,half,sill+.43,sill+.52,.01,.084,trimmedStone)
    for(let j=0;j<bays;j++) {
      const u=-half+spacing*j+.32,v=u+spacing-.65
      front.box(u,v,sill+.55,sill+row-.35,.018,.075,clinicFrame)
      front.panel(u+.044,v-.044,sill+.63,sill+row-.421,.080,clinicWindow,22,.7)
      for(const across of [u+(v-u)*.38,u+(v-u)*.68]){
        front.panel(across-.018,across+.018,sill+.62,sill+row-.408,.090,clinicFrame)
      }
      front.panel(u+.041,v-.041,sill+row*.61,sill+row*.61+.036,.091,clinicFrame)
    }
  }
}

function marketBall(front: Front,along: number,y: number,depth: number,rx: number,ry: number,rz: number,tint: Color) {
  const [nx,,nz]=front.normal
  const sample=(h:number,v:number):[Vertex,Normal]=>{
    const alongNormal=Math.cos(h)*Math.cos(v), depthNormal=Math.sin(h)*Math.cos(v), yNormal=Math.sin(v)
    const ax=alongNormal/rx,d=depthNormal/rz,dy=yNormal/ry
    const length=Math.hypot(ax,d,dy)
    return [front.at(along+alongNormal*rx,y+yNormal*ry,depth+depthNormal*rz),[(nz*ax+nx*d)/length,dy/length,(-nx*ax+nz*d)/length]]
  }
  for(let i=0;i<6;i++) for(let j=0;j<12;j++) {
    const low=-Math.PI/2+i*Math.PI/6,high=low+Math.PI/6
    const left=j*Math.PI/6,right=left+Math.PI/6
    const [a,na]=sample(left,low),[b,nb]=sample(left,high),[c,nc]=sample(right,high),[d,nd]=sample(right,low)
    front.batch.quad(a,b,c,d,tint,[na,nb,nc,nd],6)
  }
}

function marketLandmarks(geo: Geography,tile:(x:number,z:number)=>GeometryBatch,firstSign:number) {
  const create=({x,z,nx,nz}:typeof inheonInfoBoard)=>new Front(tile(x,z),[x,geo.meshHeight(x,z)+.17,z],nx,nz,firstSign)
  const map=create(inheonInfoBoard)
  const dark=paint('#2c2d2f'),wood=paint('#62432f'),yellow=paint('#e9bc29')
  const beige=paint('#ebbc8f'),red=paint('#b53f36'),green=paint('#598464')
  map.box(-.56,.56,.055,1.97,-.19,.20,dark)
  map.panel(-.475,.475,.16,1.86,.212,green)
  map.sign(18,0,1.66,.222)
  for(let i=0;i<13;i++) {
    const y=.27+i*.094
    for (const side of [-1,1]) {
      const bend=.03*Math.sin(i*.65)
      const left=side<0 ? -.435 : .105+bend
      const right=side<0 ? -.083+bend : .436
      map.panel(left,right,y,y+.066,.220,i%3===0?foam:paint('#8eb17c'))
    }
  }
  const route=(u:number,y:number)=>map.at(u,y,.225)
  map.batch.quad(route(-.035,.22),route(.056,.22),route(.104,1.53),route(.008,1.53),foam,map.normal,6)
  for(const y of [.54,1.03,1.31]) map.panel(-.38,.37,y,y+.034,.226,foam)
  map.box(-.09,.09,1.93,3.08,-.065,.055,dark)
  for(const [left,right,tone] of [[-.43,.14,'#3e6a75'],[-.15,.35,'#77395b'],[.11,.62,'#2d597c']] as const) {
    const at=(x:number,y:number)=>map.at(x,y,.093)
    map.batch.quad(at(left,1.96),at(right,1.96),at(right+.16,2.53),at(left+.11,2.91),paint(tone),map.normal,6)
  }
  map.box(-.65,.65,2.91,3.27,-.065,.125,dark)
  map.sign(17,0,3.085,.136)
  // A shallow relief on the colored part of the map frame.
  marketBall(map,-.34,2.27,.13,.24,.29,.10,red)
  marketBall(map,-.34,2.55,.169,.17,.19,.099,beige)
  marketBall(map,-.34,2.72,.148,.21,.082,.103,charcoal)
  map.panel(-.46,-.22,2.44,2.49,.258,dark)

  const plaza=create(inheonSculpture)
  plaza.box(-2.08,2.08,.04,.17,-.71,.73,wood)
  plaza.box(-1.95,1.93,.17,.44,-.51,.50,wood)
  const peaks=[[-1.87,.44],[-1.40,1.22],[-.97,1.83],[-.69,1.96],[-.37,1.68],[-.06,1.22],
    [.28,1.53],[.54,1.60],[.80,1.41],[1.02,.98],[1.17,.44]]
  for(let i=1;i<peaks.length;i++){
    const [u,y]=peaks[i-1],[v,h]=peaks[i]
    plaza.batch.quad(plaza.at(u,.44,.15),plaza.at(v,.44,.15),plaza.at(v,h,.15),plaza.at(u,y,.15),
      wood,plaza.normal,30,1,v-u,1.52)
    beam(plaza.batch,plaza.at(u,y,.192),plaza.at(v,h,.192),.044,yellow)
  }
  plaza.sign(19,-.85,1.14,.178)
  plaza.sign(23,.07,1.04,.179)
  plaza.sign(24,-.78,1.58,.180)
  const blue=paint('#258fcf')
  const wave=(t:number)=>plaza.at(-1.15+1.78*t,.82-.18*Math.sin(Math.PI*t*1.15),.205)
  for(let i=0;i<12;i++) beam(plaza.batch,wave(i/12),wave((i+1)/12),.047,blue)
  const star=(cx:number,cy:number,r:number)=>{
    const center=plaza.at(cx,cy,.235)
    for(let i=0;i<10;i++){
      const point=(j:number)=>{
        const a=j*Math.PI/5+Math.PI/2
        const v=r*(j%2?.43:1)
        return plaza.at(cx+Math.cos(a)*v,cy+Math.sin(a)*v,.238)
      }
      plaza.batch.tri(center,point(i),point(i+1),yellow,plaza.normal,6)
    }
  }
  star(.28,1.97,.21)
  star(-.86,.65,.10)
  marketBall(plaza,1.48,.81,.035,.35,.42,.31,red)
  marketBall(plaza,1.48,1.28,.055,.45,.45,.37,beige)
  marketBall(plaza,1.48,1.64,.051,.52,.14,.41,yellow)
  marketBall(plaza,1.48,1.75,.034,.375,.118,.315,charcoal)
  marketBall(plaza,1.48,1.10,.382,.225,.093,.060,charcoal)
  marketBall(plaza,1.28,1.36,.371,.068,.082,.025,charcoal)
  marketBall(plaza,1.68,1.36,.371,.068,.082,.025,charcoal)
  for(const u of [1.29,1.65]) marketBall(plaza,u,.47,.16,.15,.105,.19,charcoal)

  const medicine=new Front(tile(175.49,179.28),[175.49,geo.meshHeight(175.49,179.28)+.075,179.28],.42792,-.90382,firstSign)
  medicine.box(-3.29,3.29,2.44,3.21,.03,.20,foam)
  medicine.sign(21,0,2.85,.220)
  medicine.box(-2.20,2.19,4.86,5.55,.025,.165,black)
  medicine.sign(20,0,5.20,.185)
}

// The city pole is at OA-15067's 21330 coordinate. The two shuttle poles
// follow the boarding order in the university's guides, with surveyed gaps
// unavailable for the university signs.
const snuCurb: [number,number][] = [[-970.3,-414],[-971.9,-399.6],[-974.1,-381],[-976.1,-362],[-977.7,-349]]

export function snuSidewalk(geo: Geography, tile: (x:number,z:number)=>GeometryBatch,
  surface:(batch:GeometryBatch,outline:[number,number][],height:number,tint:Color,kind:number)=>void) {
  const pavers=paint('#8e8b81'), curbColor=paint('#a3a097')
  for (let i=1;i<snuCurb.length;i++) {
    const a=snuCurb[i-1], b=snuCurb[i]
    const batch=tile((a[0]+b[0])*.5,(a[1]+b[1])*.5)
    const inset=(p:[number,number],d:number):[number,number]=>[p[0]-d,p[1]]
    surface(batch,[a,b,inset(b,13.5),inset(a,13.5)],.166,pavers,8)
    surface(batch,[a,b,inset(b,.26),inset(a,.26)],.185,curbColor,8)
    const at=(p:[number,number],y:number):Vertex=>[p[0],geo.meshHeight(...p)+y,p[1]]
    batch.quad(at(a,.045),at(b,.045),at(b,.18),at(a,.18),curbColor,[.994,0,.109],6)
  }
}

function snuCurbFixtures(geo:Geography,tile:(x:number,z:number)=>GeometryBatch,firstSign:number) {
  const stops = [[-976.716,-399.619,7],[-976.9,-384.9,8],[-986.9,-332.1,9]] as const
  const routeBlue=paint('#156d9e'), shuttleBlue=paint('#293971'), glassBlue=paint('#596e7b')
  for (const [x,z,stop] of stops) {
    const pole=new Front(tile(x,z),[x,geo.meshHeight(x,z)+.15,z],.994,.109,firstSign)
    const city=stop===7
    const panelWidth=city ? .77 : .45
    pole.box(-.048,.048,0,2.90,-.055,.055,silver)
    pole.box(-.108,.108,.03,.185,-.11,.11,charcoal)
    pole.box(-panelWidth,panelWidth,2.46,3.08,-.065,.083,city ? routeBlue : shuttleBlue)
    pole.sign(snuLabelOffset+stop,0,2.77,.089)
    pole.box(-.28,.28,1.10,2.28,-.08,.080,charcoal)
    pole.panel(-.24,.24,1.14,2.22,.086,foam)
    pole.panel(-.24,.24,2.03,2.22,.091,city ? routeBlue : shuttleBlue)
    for (let y=1.24;y<1.99;y+=.083) pole.panel(-.135,.191,y,y+.012,.092,glassBlue)
  }

  // Low black and brass median barrier visible south of the pedestrian crossing.
  const stripe=paint('#c2a264'), post=paint('#343639')
  let previous: Front | undefined
  for (let z=-407;z<=-350;z+=2.42) {
    const x=-957.1-(z+407)*.111
    const height=geo.meshHeight(x,z)+.138
    const frame=new Front(tile(x,z),[x,height,z],.994,.110)
    frame.box(-.065,.065,.0,.90,-.075,.075,post)
    frame.box(-.071,.071,.54,.61,-.079,.079,stripe)
    frame.box(-.070,.070,.78,.89,-.079,.079,stripe)
    frame.box(-.087,.087,.01,.068,-.10,.10,post)
    if (previous) for (const y of [.31,.68]) beam(frame.batch,previous.at(0,y,0),frame.at(0,y,0),.031,post)
    previous=frame
  }
}

export function neighborhoodFixtures(geo:Geography,tile:(x:number,z:number)=>GeometryBatch,firstSign:number) {
  snuCurbFixtures(geo,tile,firstSign)
  // The surviving Gate A design appears at the west mouth in the 2020 inspection and 2025 photographs.
  const x=-966.3,z=-239.1
  const gate=new Front(tile(x,z),[x,geo.meshHeight(x,z)+.09,z],-.994,-.109,firstSign)
  gate.box(-.28,.28,0,3.29,-.12,.15,charcoal)
  gate.sign(1,0,2.86,.156)
  gate.box(-.31,.32,3.29,3.48,-.13,.15,silver)
  gate.batch.quad(gate.at(-.26,3.36,.16),gate.at(.23,3.36,.16),gate.at(.08,3.98,.16),gate.at(-.44,3.98,.16),silver,gate.normal,6)
  gate.box(-.53,2.12,3.89,4.08,-.18,.17,silver)
  gate.box(-.05,2.17,4.03,4.79,-.11,.20,black)
  gate.sign(0,1.03,4.40,.204)
  const disc = gate.at(-.40,4.36,.19)
  for (let i=0;i<16;i++) {
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8
    gate.batch.tri(disc,gate.at(-.40+Math.cos(a)*.30,4.36+Math.sin(a)*.30,.195),
      gate.at(-.40+Math.cos(b)*.30,4.36+Math.sin(b)*.30,.195),silver,gate.normal,20)
  }
  gate.panel(-.47,2.03,3.949,4.006,.178,paint('#c7d9cf'),19,1)

  marketLandmarks(geo,tile,firstSign)

  // The roadside Inheon Market marker stands at the 1944 Nam-busunhwan-ro corner.
  const marketX=109.55,marketZ=72.08
  const marker=new Front(tile(marketX,marketZ),[marketX,geo.meshHeight(marketX,marketZ)+.11,marketZ],-.915,-.403,firstSign)
  marker.box(-.52,.06,0,4.92,-.14,.21,black)
  marker.box(.06,.62,.13,2.90,-.18,.14,paint('#88415c'))
  marker.batch.quad(marker.at(.04,1.21,.16),marker.at(.61,1.87,.16),marker.at(.90,3.72,.16),marker.at(.25,3.30,.16),
    paint('#266263'),marker.normal,6)
  for(let i=0;i<4;i++){
    const y=4.55-i*.64
    marker.sign(2+i,-.23,y,.218)
    marker.sign(6+i,.36,y+.69,.218)
  }

  // The basement business still has an entrance sign on Gwanak-ro 14-gil.
  const accessX=-822.69,accessZ=-200.45
  const access=new Front(tile(accessX,accessZ),[accessX,geo.meshHeight(accessX,accessZ),accessZ],.38363,-.92349,firstSign)
  access.box(-.78,.79,0,2.86,0,.15,charcoal)
  access.panel(-.58,.62,.08,2.32,.159,black)
  access.panel(-.47,.48,.20,.88,.164,pebble)
  access.sign(10,0,2.54,.17)

  // Bundles follow the surveyed alley alignment. Individual pole setbacks are approximate.
  const chain: Vertex[]=[]
  for (const [sx,sz] of [[-928,-231.5],[-884,-225.5],[-839,-212.0],[-796,-198.0],[-749,-184.5],
    [-707,-169.6],[-661,-156.2],[-619,-142.8],[-575,-127.2],[-533,-111.1],[-490,-89.2]]) {
    const road=geo.nearest(sx,sz,true)
    if(!road || neighborhoodRoad(road.segment,geo)!==24) continue
    const {dx,dz,length}=road.segment
    const offset=road.segment.road[1]*.5+.18
    const px=road.x+dz/length*offset
    const pz=road.z-Math.abs(dx)/length*offset
    if(!geo.walkable(px,pz)) continue
    const h=geo.meshHeight(px,pz)
    const pole=new Front(tile(px,pz),[px,h,pz],0,1)
    pole.box(-.12,.12,0,7.08,-.12,.12,pebble)
    pole.box(-.17,.17,.26,1.08,-.17,.17,charcoal)
    pole.box(-.66,.66,6.75,6.83,-.057,.057,rail)
    chain.push([px,h+6.75,pz])
  }
  for(let i=1;i<chain.length;i++) {
    const a=chain[i-1],b=chain[i]
    const gap=Math.hypot(b[0]-a[0],b[2]-a[2])
    if(gap>80) continue
    const lines=tile((a[0]+b[0])*.5,(a[2]+b[2])*.5)
    for(const offset of [-.52,-.14,.31]) {
      const along=(t:number):Vertex=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*gap*.013,a[2]+(b[2]-a[2])*t+offset]
      for(let j=0;j<10;j++) beam(lines,along(j/10),along((j+1)/10),.014,black)
    }
  }
}

export function isBasementShop(shop:Storefront) {
  return shop[7]==='세컨스페이스' && Math.hypot(shop[0]+822.69,shop[1]+200.45)<2
}

export function sarosuStorefront(batch:GeometryBatch,geo:Geography,shop:Storefront,firstSign:number) {
  if (geo.data.id!=='nakseongdae') return false
  const [x,z,nx,nz,width,,,name]=shop
  const traditional=name==='정통집' && Math.hypot(x+648.07,z+154.30)<2
  const tavern=name==='화룡주점' && Math.hypot(x+571.86,z+120.16)<2
  if(!traditional && !tavern) return false
  const front=new Front(batch,[x,geo.meshHeight(x,z)+.03,z],nx,nz,firstSign)
  const widthLimit=width*.477
  const tintedWood=paint(traditional ? '#886659' : '#593e37')
  const trim=paint(traditional ? '#c4b59a' : '#5b4f44')
  front.box(-widthLimit,widthLimit,.02,3.68,0,.093,traditional ? trimmedStone : charcoal)
  front.panel(-widthLimit+.16,widthLimit-.14,.27,2.48,.118,glass,22,1)
  for(let n=0;n<=5;n++) {
    const u=-widthLimit+.18+n*(widthLimit*2-.34)/5
    front.panel(u-.03,u+.03,.22,2.53,.14,trim)
  }
  front.panel(-widthLimit+.16,widthLimit-.13,.25,.88,.144,tintedWood,21,.4)
  front.panel(-widthLimit+.14,widthLimit-.13,1.05,1.12,.146,trim)
  front.box(-widthLimit,widthLimit,2.66,3.55,.095,.21,traditional ? trimmedStone : charcoal)
  front.sign(traditional ? 14 : 15,0,3.105,.218)
  front.box(-widthLimit,widthLimit,3.53,3.64,.10,.65,rail)
  for(const u of [-widthLimit*.74,-widthLimit*.27,widthLimit*.27,widthLimit*.74]) {
    front.panel(u-.092,u+.092,3.49,3.55,.609,lamp,19,.32)
  }
  if(traditional) {
    const red=paint('#a43c32')
    for(const u of [-widthLimit+.43,widthLimit-.49]) {
      front.box(u-.16,u+.16,.36,.40,.46,.76,red)
      front.box(u-.13,u-.08,.015,.37,.481,.54,red)
      front.box(u+.08,u+.13,.015,.37,.69,.746,red)
    }
  }
  return true
}

export function inheonStorefront(batch:GeometryBatch,geo:Geography,shop:Storefront,index:number,firstSign:number) {
  const [x,z,nx,nz,width,storey,,name]=shop
  if(geo.data.id!=='nakseongdae' || z<184 || z>339 || x<180 || x>207 || Math.abs(nx)<.82) return false
  const near=geo.nearest(x,z,true)
  if(!near || near.segment.road[5]!=='남부순환로248길' || near.distance>11) return false
  const front=new Front(batch,[x,geo.meshHeight(x,z)+.108,z],nx,nz,firstSign)
  const half=width*.477
  const fascia=Math.min(2.84,storey*.84)
  const butcher=/(정육|축산|명품한우)/.test(name)
  const fish=name.includes('수산')
  const produce=/(과일|식품|채소|두부)/.test(name)
  const service=butcher || produce || fish
  const mart=name==='원마트정육점'
  const gold=name==='황금축산'
  const bright=mart || /떡집|베이커리/.test(name)
  const facade=bright ? paint('#b7a087') : service ? paint('#7c7360') : casing
  const frame=service ? caseSilver : charcoal
  front.box(-half,half,.022,fascia+.42,0,.11,facade)
  front.panel(-half+.12,half-.12,.22,fascia-.40,.124,service?paint('#383329'):glass,service?34:22,service?.28:.55)
  front.panel(-half+.04,half-.04,.085,.22,.158,trimmedStone)
  for(const frac of [-.96,-.58,.09,.60,.96]) {
    const u=half*frac
    front.box(u-.037,u+.037,.16,fascia-.13,.117,.191,frame)
  }
  front.panel(-half+.15,half-.14,fascia-.47,fascia-.40,.173,frame)
  const signPick=name==='미도명품한우푸드시스템' ? firstSign+11 :
    name==='대박축산' ? firstSign+22 : mart ? firstSign+13 : index
  front.box(-half,half,fascia-.39,fascia+.18,.117,.267,service?paint('#34322b'):rail)
  if(gold) {
    front.panel(.075,half-.065,fascia-.38,fascia+.114,.275,white,15,index)
    front.sign(12,-1.57,fascia-.12,.286)
    front.panel(-.14,.03,.22,fascia-.39,.179,charcoal)
  } else {
    front.panel(-half+.07,half-.07,fascia-.38,fascia+.11,.276,white,15,signPick)
  }
  const shelf=Math.min(service ? 1.76 : .58,near.distance-1.72)
  if(shelf<.32) return true
  front.box(-half,half,fascia-.57,fascia-.44,.14,shelf*.62,rail)
  for(let u=-half+.39;u<half-.13;u+=.93) {
    front.box(u-.10,u+.10,fascia-.60,fascia-.54,shelf*.51,shelf*.62,frame)
    front.panel(u-.078,u+.078,fascia-.619,fascia-.572,shelf*.628,fixtureLight,34,1.18)
    if(service) front.panel(u-.18,u+.18,fascia-1.41,fascia-1.04,.193,paint('#806c43'),34,.32)
  }
  if(!service) {
    const door=-.27*half
    front.panel(door-.055,door+.055,.86,1.15,.206,silver)
    if (bright) {
      for(const u of [-half*.55,half*.39]) {
        front.box(u-.26,u+.26,.08,.58,.18,shelf,crateTones[1])
        front.panel(u-.19,u+.19,.445,.535,shelf+.008,foam)
      }
    }
    return true
  }

  const low=gold ? .18 : -half+.20
  const high=gold ? half-.18 : half*.60
  const span=high-low
  const units=Math.max(1,Math.round(span/(butcher?2.38:.78)))
  const stride=span/units
  for(let n=0;n<units;n++) {
    const l=low+n*stride,r=l+stride-.05
    if(butcher || fish) {
      const plinth=butcher?caseRed:casing
      front.box(l,r,.057,.56,.17,shelf,plinth)
      front.panel(l+.047,r-.047,.14,.46,shelf+.012,caseSilver,35)
      front.box(l,r,.56,.68,.15,shelf+.034,caseSilver)
      front.box(l,r,.681,.735,.24,shelf+.047,frame)
      front.box(l,r,.71,.758,.48,shelf-.061,butcher?paint('#93766c'):foam)
      const stock=butcher ? foodTones : fishTones
      for(let tray=0;tray<3;tray++) {
        const tl=l+.07+tray*(r-l-.14)/3,tr=tl+(r-l-.19)/3
        if(tr-tl<.08) continue
        front.box(tl,tr,.755,.791,.53,shelf-.10,stock[(n+tray)%stock.length])
        front.box(tl+.032,tr-.04,.788,.815,.62,Math.max(.64,shelf-.15),stock[(n+tray+1)%stock.length])
        front.panel(tl+.04,tr-.038,.794,.826,shelf-.077,foam)
      }
      for(const u of [l+.024,r-.025]) {
        front.box(u-.018,u+.018,.68,1.07,.22,.266,caseSilver)
        beam(batch,front.at(u,1.055,.23),front.at(u,.86,shelf+.065),.022,caseSilver)
      }
      beam(batch,front.at(l,.86,shelf+.065),front.at(r,.86,shelf+.065),.027,caseSilver)
      front.panel(l+.04,r-.04,.796,.825,shelf+.073,butcher?paint('#f0b4a1'):foam,34,.55)
    } else {
      const tone=crateTones[(index+n)%crateTones.length]
      front.box(l,r,.05,.62,.22,shelf,tone)
      front.panel(l+.03,r-.028,.38,.55,shelf+.012,foam)
      for(const u of [l+.04,r-.045]) front.box(u-.026,u+.026,.10,.61,shelf-.023,shelf+.031,casing)
      front.box(l+.04,r-.04,.62,.73,.29,shelf-.041,fruitTones[(n+index)%fruitTones.length])
      for(let row=0;row<2;row++) for(let col=0;col<4;col++){
        const along=l+.115+col*(r-l-.23)/3
        const depth=shelf-.14-row*Math.min(.20,shelf*.21)
        if(depth<.26 || r-l<.32) continue
        const tint=fruitTones[(index+n+Math.floor(col/2)+row)%fruitTones.length]
        front.box(along-.043,along+.043,.72,.79+(col%2)*.02,depth-.045,depth+.045,tint)
      }
    }
  }
  return true
}
