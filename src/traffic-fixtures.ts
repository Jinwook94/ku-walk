import { Color } from 'three'
import type { Material, Group } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import fixtures from './assets/traffic/fixtures.json'
import { surveyedSignalPoles, type SignalPlan, type SurveyedSignalPole } from './traffic-signals'
import { campusWorld } from './ku-campus-layout'
import { tugariTrafficPost } from './naks-shop-layout'

const inArea = ([cx,cz,radius]: number[],[x,z]: readonly number[]) =>
  Math.hypot(x-cx,z-cz) <= radius


const galvanized = new Color('#8d9a9e')
const collar = new Color('#657277')
const housing = new Color('#25292b')
const hood = new Color('#313739')
const frame = new Color('#14191b')
const lamplight = [new Color('#fa160c'),new Color('#ffc12b'),new Color('#1df36b')]
const unlit = [new Color('#371614'),new Color('#44341a'),new Color('#123126')]
const up: Normal = [0,1,0]
const metal = 6
const plate = 40
const led = 41

export function tube(batch: GeometryBatch, a: Vertex, b: Vertex, radius: number, color: Color,
              topRadius = radius, sides = 10) {
  const x = b[0]-a[0], y = b[1]-a[1], z = b[2]-a[2]
  const span = Math.hypot(x,y,z)
  if (span < .005) return
  const flat = Math.hypot(x,z)
  const first: Normal = flat < .001 ? [1,0,0] : [-z/flat,0,x/flat]
  const second: Normal = [y/span*first[2],(z*first[0]-x*first[2])/span,-y/span*first[0]]
  const ring = (angle: number): Normal => [
    first[0]*Math.cos(angle)+second[0]*Math.sin(angle),
    first[1]*Math.cos(angle)+second[1]*Math.sin(angle),
    first[2]*Math.cos(angle)+second[2]*Math.sin(angle),
  ]
  const rim = (point: Vertex, direction: Normal, r: number): Vertex =>
    [point[0]+direction[0]*r,point[1]+direction[1]*r,point[2]+direction[2]*r]
  for (let i=0;i<sides;i++) {
    const start = i*Math.PI*2/sides, end = (i+1)*Math.PI*2/sides
    const left = ring(start), right = ring(end)
    batch.quad(rim(a,left,radius),rim(a,right,radius),rim(b,right,topRadius),rim(b,left,topRadius),
      color,[left,right,right,left],metal)
  }
}

function post(batch: GeometryBatch, x: number, y: number, z: number, height: number, radius: number) {
  const at = (h: number): Vertex => [x,y+h,z]
  tube(batch,at(-.13),at(height),radius,galvanized,radius*.87)
  tube(batch,at(-.03),at(.105),radius*1.55,collar)
  tube(batch,at(height-.19),at(height-.11),radius*1.035,collar)
}

function localFrame(x: number, y: number, z: number, fx: number, fz: number) {
  const rightX = fz, rightZ = -fx
  const point = (across: number, lift: number, depth: number): Vertex =>
    [x+rightX*across+fx*depth,y+lift,z+rightZ*across+fz*depth]
  const front: Normal = [fx,0,fz], side: Normal = [rightX,0,rightZ], back: Normal = [-fx,0,-fz]
  return {point,front,side,back}
}

function caseMesh(batch: GeometryBatch, origin: Vertex, fx: number, fz: number,
                  width: number, height: number, depth: number) {
  const {point:p,front,side,back} = localFrame(...origin,fx,fz)
  const w = width*.5, h = height*.5, d = depth*.5
  const a = p(-w,-h,d), b = p(w,-h,d), c = p(w,h,d), e = p(-w,h,d)
  const f = p(-w,-h,-d), g = p(w,-h,-d), j = p(w,h,-d), k = p(-w,h,-d)
  batch.quad(a,b,c,e,housing,front,metal)
  batch.quad(g,f,k,j,housing,back,metal)
  batch.quad(b,g,j,c,hood,side,metal)
  batch.quad(f,a,e,k,hood,[-side[0],0,-side[2]],metal)
  batch.quad(e,c,j,k,hood,up,metal)
  batch.quad(f,g,b,a,housing,[0,-1,0],metal)
}

function lens(batch: GeometryBatch, origin: Vertex, fx: number, fz: number, radius: number,
              paint: number, style: number, icon?: 'stand' | 'walk' | 'arrow') {
  const {point:p,front,side} = localFrame(...origin,fx,fz)
  const rim = (angle: number, r: number, depth: number) => p(Math.cos(angle)*r,Math.sin(angle)*r,depth)
  for (let i=0;i<12;i++) {
    const a = i*Math.PI/6, b = (i+1)*Math.PI/6
    batch.tri(p(0,0,.025),rim(a,radius,.025),rim(b,radius,.025),
      icon ? unlit[paint] : lamplight[paint],front,icon ? metal : led,style)
    batch.quad(rim(a,radius,.024),rim(b,radius,.024),rim(b,radius*1.12,0),rim(a,radius*1.12,0),
      frame,front,metal)
    if (i<7) {
      const angle=(a+b)*.5, hoodNormal:Normal = [side[0]*Math.cos(angle),Math.sin(angle),side[2]*Math.cos(angle)]
      const edge = .077+Math.max(0,Math.sin(angle))*.084
      batch.quad(rim(a,radius*1.14,0),rim(b,radius*1.14,0),rim(b,radius*1.14,edge),rim(a,radius*1.14,edge),
        hood,hoodNormal,metal)
    }
  }
  if (!icon) return
  const dot = (x:number,y:number) => p(x*radius,y*radius,.029)
  const ink = lamplight[paint]
  const stroke = (x:number,y:number,u:number,v:number,width=.11) => {
    const length = Math.hypot(u-x,v-y), nx=(y-v)/length*width, ny=(u-x)/length*width
    batch.quad(dot(x-nx,y-ny),dot(u-nx,v-ny),dot(u+nx,v+ny),dot(x+nx,y+ny),ink,front,led,style)
  }
  if (icon === 'arrow') {
    stroke(.61,0,-.52,0,.11)
    batch.tri(dot(-.7,0),dot(-.17,-.34),dot(-.17,.34),ink,front,led,style)
    return
  }
  for (let i=0;i<8;i++) {
    const a=i*Math.PI/4,b=(i+1)*Math.PI/4
    batch.tri(dot(0,.63),dot(Math.cos(a)*.16,.63+Math.sin(a)*.16),
      dot(Math.cos(b)*.16,.63+Math.sin(b)*.16),ink,front,led,style)
  }
  stroke(0,.42,icon === 'walk' ? -.13 : 0,-.15,.15)
  if (icon === 'walk') {
    stroke(.01,.32,.48,-.01)
    stroke(.01,.31,-.39,.09)
    stroke(-.12,-.12,-.53,-.61)
    stroke(-.13,-.12,.38,-.54)
  } else {
    stroke(-.17,.31,-.25,-.13)
    stroke(.17,.31,.25,-.13)
    stroke(-.11,-.10,-.16,-.66)
    stroke(.11,-.10,.16,-.66)
  }
}

export function signalHead(batch: GeometryBatch, origin: Vertex, fx: number, fz: number, kind: number,
                           plan:SignalPlan, x:number,z:number) {
  const pedestrian = kind === 7, horizontal = [1,2,3,21,22].includes(kind)
  const four = kind === 3 || kind === 6
  const lamps = four ? 4 : [2,5,10,20,22,23].includes(kind) ? 3 : 2
  const spacing = pedestrian ? .235 : .265
  const width = horizontal ? spacing*lamps+.046 : pedestrian ? .236 : .256
  const height = horizontal ? .312 : spacing*lamps+.045
  const depth = .19
  caseMesh(batch,origin,fx,fz,width,height,depth)
  const {point:p} = localFrame(...origin,fx,fz)
  for (let lamp=0;lamp<lamps;lamp++) {
    const shift = (lamp-(lamps-1)*.5)*spacing
    const isArrow = four && lamp === 2
    const color = lamp === 0 ? 0 : lamp === lamps-1 || isArrow ? 2 : 1
    const center = p(horizontal ? shift : 0,horizontal ? 0 : -shift,depth*.5+.003)
    lens(batch,center,fx,fz,pedestrian ? .090 : .104,color,
      plan.lens(x,z,fx,fz,color,pedestrian,isArrow),pedestrian ? lamp === 0 ? 'stand' : 'walk' : isArrow ? 'arrow' : undefined)
  }
  if (!pedestrian) return
  const countdown=plan.countdown(x,z,fx,fz)
  if (countdown===undefined) return
  const y=-height*.5-.109
  caseMesh(batch,p(0,y,0),fx,fz,.242,.222,depth)
  caseMesh(batch,p(0,y,.096),fx,fz,.212,.187,.036)
  const {front}=localFrame(...origin,fx,fz)
  batch.quad(p(-.096,y-.081,.116),p(.096,y-.081,.116),p(.096,y+.081,.116),p(-.096,y+.081,.116),
    frame,front,led,countdown,1,1)
}

export function pedestrianSignalPole(batch:GeometryBatch,geo:Geography,plan:SignalPlan,x:number,z:number) {
  const head=plan.pedestrianHead(x,z)
  if(!head?.fx&&!head?.fz) return
  const {fx,fz}=head
  const y=geo.meshHeight(x,z)
  const height=2.80, bracket=.17
  post(batch,x,y,z,height+.29,.075)
  const px=x+fx*bracket,pz=z+fz*bracket
  tube(batch,[x,y+height,z],[px,y+height,pz],.040,collar)
  signalHead(batch,[px,y+height,pz],fx,fz,7,plan,x,z)
}

function signalPoles(batch: GeometryBatch,geo: Geography,signals: SurveyedSignalPole[],plan:SignalPlan) {
  for (const {position:[x,z],heads,height:heightOverride,sleeve} of signals) {
    const y = geo.meshHeight(x,z)
    const overhead = heads.some(([ax,az])=>Math.hypot(ax,az)>.85)
    const hasVehicle = heads.some(head=>head[4]!==7)
    const level = heightOverride ?? (overhead ? 5.8 : hasVehicle ? 4.30 : 2.78)
    const radius = overhead || sleeve===true ? .116 : .075
    post(batch,x,y,z,level+.16,radius)
    if(sleeve) {
      const top = typeof sleeve === 'number' ? sleeve : 2.16
      tube(batch,[x,y+.125,z],[x,y+top,z],radius+.014,new Color('#edbb38'))
      for(const start of [.17,.45,.73]) {
        tube(batch,[x,y+start,z],[x,y+start+.125,z],radius+.017,frame)
      }
    }
    for (const [armX,armZ,fx,fz,kind,count,back,backCount] of heads) {
      const arm = Math.hypot(armX,armZ)
      const mounted = arm>.85
      const height = kind===7 ? 2.48 : mounted || heightOverride ? level-.29 : Math.min(level,4.18)-.37
      if (mounted) {
        tube(batch,[x,y+level,z],[x+armX,y+level,z+armZ],.076,galvanized,.047)
        if (arm>5.6) {
          tube(batch,[x,y+level+.81,z],[x+armX*.91,y+level+.045,z+armZ*.91],.014,collar)
          tube(batch,[x,y+level-.05,z],[x,y+level+.89,z],.09,galvanized,.08)
        }
      }
      const install = (kind:number,count:number,nx:number,nz:number) => {
        for (let i=0;i<count;i++) {
          const along = mounted ? 1-(count-1-i)*Math.min(.24,3.1/arm) : 0
          const bracket = (mounted ? .008 : .175)+(back ? .11 : 0)
          const px=x+armX*along+nx*bracket, pz=z+armZ*along+nz*bracket
          if (mounted) tube(batch,[px,y+height+.10,pz],[px,y+level,pz],.040,collar)
          else tube(batch,[x,y+height,z],[px,y+height,pz],.041,collar)
          signalHead(batch,[px,y+height,pz],nx,nz,kind,plan,x,z)
        }
      }
      install(kind,count,fx,fz)
      if (back) install(back,backCount,-fx,-fz)
    }
  }
}

interface GuideMount {
  span: number[]
  height: number
  posts: number[]
}

interface RoadSign {
  position: number[]
  front: number[]
  panels: number[][]
  mount?: GuideMount
}

function observedGuide(batch: GeometryBatch,geo: Geography,entry: RoadSign,mount: GuideMount) {
  const [x,z] = entry.position, [fx,fz] = entry.front
  const ground = geo.meshHeight(x,z)
  const {point:p,front} = localFrame(x,ground,z,fx,fz)
  const {span:[leftEnd,rightEnd],height,posts} = mount
  for (const across of posts) {
    const [px,,pz] = p(across,0,0)
    const footing = geo.meshHeight(px,pz)
    post(batch,px,footing,pz,ground+height-footing+.15,leftEnd===rightEnd ? .087 : .143)
  }
  if (leftEnd !== rightEnd) {
    tube(batch,p(leftEnd,height,0),p(rightEnd,height,0),.106,galvanized,.081)
    if (posts.length === 1) {
      const postAt = posts[0]
      const end = Math.abs(postAt-leftEnd)>Math.abs(postAt-rightEnd) ? leftEnd : rightEnd
      tube(batch,p(postAt,height-.80,0),p(postAt+(end-postAt)*.21,height,0),.043,collar)
    }
  }
  for (const [u,h,w,d,cell] of entry.panels) {
    const left=u-w*.5,right=u+w*.5,bottom=h-d*.5,top=h+d*.5
    if (leftEnd !== rightEnd) {
      const attaches = h >= height ? bottom+.09 : top-.09
      for (const across of [u-w*.29,u+w*.29]) {
        tube(batch,p(across,height,0),p(across,attaches,.112),.025,collar)
      }
    }
    batch.quad(p(left,bottom,.146),p(right,bottom,.146),p(right,top,.146),p(left,top,.146),
      galvanized,front,plate,cell,1,1)
  }
}

function tugariLamp(batch:GeometryBatch,point:ReturnType<typeof localFrame>['point'],front:Normal) {
  const silver=new Color('#a1a8a8'), panel=new Color('#35475a')
  const vase=new Color('#7d6457'), petals=[new Color('#d4cac7'),new Color('#be7d9a'),new Color('#dac0a5')]
  tube(batch,point(0,-.13,0),point(0,6.95,0),.103,silver,.071)
  tube(batch,point(0,6.18,0),point(.38,6.80,-.48),.051,silver,.045)
  tube(batch,point(.38,6.80,-.48),point(.53,6.83,-.74),.056,silver,.050)
  batch.quad(point(.38,6.786,-.54),point(.60,6.781,-.55),point(.65,6.805,-.79),point(.45,6.807,-.80),
    new Color('#eeeadd'),[0,-1,0],14)
  for(const y of [3.01,3.71]) {
    batch.quad(point(-.285,y+.017,.060),point(.285,y+.017,.060),point(.285,y+.166,.384),point(-.285,y+.166,.384),
      panel,[-front[0]*.42,.908,-front[2]*.42],6)
    for(const u of [-.285,-.185,-.079,.027,.134,.238,.281]) {
      batch.quad(point(u,y+.020,.053),point(u+.010,y+.020,.053),point(u+.011,y+.173,.387),point(u,y+.173,.387),silver,front,6)
    }
  }
  tube(batch,point(-.22,1.34,.01),point(.22,1.34,.01),.036,silver)
  for(const u of [-.222,.221]) {
    tube(batch,point(u,1.20,.055),point(u,1.39,.055),.119,vase,.235,12)
    for(let i=0;i<11;i++){
      const a=i*2.4,p=u+Math.cos(a)*(.13+i*.005),d=.052+Math.sin(a)*(.10+i*.009)
      tube(batch,point(p,1.367,d),point(p,1.435+(i%3)*.026,d+.003),.023,petals[i%3],.041,7)
    }
  }
}

function signPlates(batch: GeometryBatch,geo: Geography,signs: RoadSign[],poles: number[][]) {
  const installed = new Set<string>()
  for (const item of signs) {
    if (item.mount) {
      observedGuide(batch,geo,item,item.mount)
      continue
    }
    const [x,z] = item.position, [fx,fz] = item.front
    const y = geo.meshHeight(x,z)
    const {point:p,front} = localFrame(x,y,z,fx,fz)
    const [offset,center,width,height] = item.panels[0]
    const overhead = Math.abs(offset)>.75
    const supportHeight = center+height*.5+(overhead ? .20 : .07)
    const key = x.toFixed(1)+'/'+z.toFixed(1)
    if (!installed.has(key)) {
      const existing = Math.abs(offset)<.1 && poles.some(([px,pz])=>Math.hypot(px-x,pz-z)<.85)
      if (geo.data.id==='nakseongdae' && Math.hypot(x-tugariTrafficPost[0],z-tugariTrafficPost[1])<.02) tugariLamp(batch,p,front)
      else if (!existing) post(batch,x,y,z,supportHeight+(overhead && item.panels.length>1 ? .20 : 0),overhead ? .134 : .052)
      if (overhead) {
        const end = offset+Math.sign(offset)*(width*.5+.13)
        tube(batch,p(-Math.sign(offset)*.16,supportHeight,0),p(end,supportHeight,0),.093,galvanized,.067)
        for (const u of [offset-width*.28,offset+width*.28]) {
          tube(batch,p(u,center+height*.39,.008),p(u,supportHeight+.02,0),.028,collar)
        }
      }
      installed.add(key)
    }
    for (const [u,h,w,d,cell] of item.panels) {
      const left = u-w*.5, right = u+w*.5, bottom = h-d*.5, top = h+d*.5
      if (overhead && h>supportHeight) {
        for (const anchor of [u-w*.31,u+w*.31]) {
          tube(batch,p(anchor,supportHeight-.02,0),p(anchor,h+d*.16,.11),.028,collar)
        }
      }
      const depth = overhead ? .126 : .103
      batch.quad(p(left,bottom,depth),p(right,bottom,depth),p(right,top,depth),p(left,top,depth),
        galvanized,front,plate,cell,1,1)
    }
  }
}

function naksSpeedCamera(batch: GeometryBatch,geo: Geography) {
  const {position:[x,z],plate:index} = fixtures.naksCamera
  const y = geo.meshHeight(x,z)
  const amber = new Color('#c28a31')
  const box = new Color('#ced0c9')
  const fx = -.8988, fz = -.4383
  const {point:p,front} = localFrame(x,y,z,fx,fz)
  tube(batch,p(0,-.10,0),p(0,6.84,0),.122,amber,.091)
  tube(batch,p(0,.03,0),p(0,.14,0),.181,collar)
  tube(batch,p(0,5.80,0),p(-9.46,5.80,0),.071,amber,.047)
  tube(batch,p(0,6.67,0),p(-8.55,5.83,0),.023,amber)
  const sign = -9.33
  batch.quad(p(sign-.30,5.50,.102),p(sign+.30,5.50,.102),
    p(sign+.30,6.10,.102),p(sign-.30,6.10,.102),galvanized,front,plate,index,1,1)
  for (const u of [-4.64,-6.33]) {
    tube(batch,p(u,5.8,0),p(u,5.58,0),.028,collar)
    caseMesh(batch,p(u,5.51,0),fx,fz,.32,.17,.35)
    const ledFace = .183
    batch.quad(p(u-.139,5.446,ledFace),p(u+.139,5.446,ledFace),p(u+.139,5.565,ledFace),
      p(u-.139,5.565,ledFace),box,front,metal)
  }
}

export function kuGateTrafficSigns(batch:GeometryBatch,geo:Geography) {
  // A064 support 02-0000185076 is on the rounded tip of the east island.
  // Its source bearing showed the backs of both plates to entering traffic.
  // Cell 80 has no lettering and is displaced into the middle of the apron.
  // Its surveyed replacement (including the back clamps) lives in ku-gate-warning.
  const signs=fixtures.kuSafety.filter(item=>item.panels[0][4]!==80).map(item=>{
    const [x,z]=item.position
    if(x!==-101.59 || z!==172.11) return item
    return {...item,position:campusWorld(10.99,-22.13),front:[-.58,.815],
      panels:item.panels.map(([u,h,,,cell])=>[u,h+.23,.665,.665,cell])}
  })
  signPlates(batch,geo,signs,[])
}

export function surveyTrafficFixtures(group: Group,geo: Geography,material: Material,createBatch: ()=>GeometryBatch,plan:SignalPlan) {
  const surveyed = surveyedSignalPoles(geo.data.id)
  if (geo.data.id === 'korea-university') {
    const batch = createBatch()
    signalPoles(batch,geo,surveyed,plan)
    batch.finish(group,material,'Korea University surveyed signal fixtures')
    return
  }
  const signs: RoadSign[] = [...fixtures.guides,...fixtures.safety]
  for (const [i,area] of fixtures.surveyAreas.entries()) {
    const batch = createBatch()
    const signals = surveyed.filter(item=>inArea(area,item.position))
    signalPoles(batch,geo,signals,plan)
    signPlates(batch,geo,signs.filter(sign=>inArea(area,sign.position)),signals.map(item=>item.position))
    if (inArea(area,fixtures.naksCamera.position)) naksSpeedCamera(batch,geo)
    batch.finish(group,material,'Surveyed traffic fixtures '+(i+1))
  }
}
