import { Color, ShapeUtils, Vector2 } from 'three'
import { boundsOf, polygonContains, type Building, type Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Site } from './sadang-landmarks'
import { civicLabelOffset, neighborhoodLabels } from './neighborhood-labels'
import { memorialCenter, robotCenter } from './civic-layout'

type Ground = [number,number]
type Pavement = (outline:Ground[],lift:number,tint:Color,kind:number) => void
const color = (hex:string) => new Color(hex)
const concrete = color('#b6b2a5'), granite = color('#7e827b'), cutStone = color('#9d9b8c')
const pathStone = color('#827c6c')
const metal = color('#839694'), mullion = color('#667e7b'), edge = color('#445955')
const glass = color('#468584'), spandrel = color('#4a6e69'), entryGlass = color('#304b47')
const dark = color('#273031'), soil = color('#625b48'), turf = color('#5b7043'), hedge = color('#4e6339')
const orange = color('#ef7b33'), suit = color('#f59246'), helmet = color('#f09950'), white = color('#eeeae1')
const up: Normal = [0,1,0]

export const gwanakOfficeName = '관악구청'
export const gwanakCouncilName = '관악구의회'

// OSM 181412909 and the 2007 elevations. The register does not distinguish the street wall from its rooftop equipment.
export function civicOffice(batch: GeometryBatch,geo: Geography,building: Building) {
  const [height,,, ,name,polygon] = building
  const council = name === gwanakCouncilName
  const ring = polygon[0], [xmin,zmin,xmax,zmax] = boundsOf(ring)
  const base = geo.rawHeight((xmin+xmax)/2,(zmin+zmax)/2)-.24
  const top = (z:number) => council ? height : height-3.0-3.6*(z-zmin)/(zmax-zmin)
  const points = Array.from({length:ring.length/2},(_,i)=>new Vector2(ring[i*2],ring[i*2+1]))
  for (const [a,b,c] of ShapeUtils.triangulateShape(points,[])) {
    const at = ({x,y}:Vector2):Vertex => [x,base+top(y),y]
    batch.tri(at(points[a]),at(points[b]),at(points[c]),granite,up,8)
  }
  const sign = Math.sign(ShapeUtils.area(points))
  for (let i=0;i<points.length;i++) {
    const a=points[i], b=points[(i+1)%points.length]
    const w=a.distanceTo(b)
    if (w<.08) continue
    const nx=(b.y-a.y)/w*sign, nz=(a.x-b.x)/w*sign
    const n:Normal=[nx,0,nz]
    const head=(u:number)=>top(a.y+(b.y-a.y)*u/w)
    const point=(u:number,y:number,depth:number):Vertex => [a.x+(b.x-a.x)*u/w+nx*depth,base+y,a.y+(b.y-a.y)*u/w+nz*depth]
    const strip=(lo:number,hi:number,bottom:number,upper:number,pigment:Color,depth:number,kind=6,light=0) => {
      const h0=Math.min(upper,head(lo)),h1=Math.min(upper,head(hi))
      if (Math.min(h0,h1)<=bottom+.008 || hi<=lo) return
      batch.quad(point(lo,bottom,depth),point(hi,bottom,depth),point(hi,h1,depth),point(lo,h0,depth),pigment,n,kind,light,hi-lo,h1-bottom,h0-bottom)
    }
    const front = nx>.54 || (council && (nx>-.43 || nz>-.55))
    const bays = Math.max(1,Math.round(w/(front ? 1.52 : 2.18)))
    const bay = w/bays
    const floorHeight = council ? 3.12 : 3.92
    strip(0,w,-2.55,top(zmin),front ? spandrel : concrete,0,21)
    for (let y=.68,level=0;y<Math.min(head(0),head(w))-.34;y+=floorHeight,level++) {
      const glassBottom=y+(level===0 ? .12 : .35)
      const glassTop=y+(front ? floorHeight-.34 : floorHeight*.60)
      strip(.12,w-.12,glassBottom,glassTop,level===0 ? entryGlass : glass,.028,22,.72)
      if (front) {
        strip(0,w,y,y+.29,spandrel,.064)
        strip(0,w,glassTop-.066,glassTop+.061,metal,.081)
        strip(0,w,glassBottom-.06,glassBottom+.043,metal,.067)
        strip(0,w,glassBottom+(glassTop-glassBottom)*.64,glassBottom+(glassTop-glassBottom)*.64+.039,mullion,.071)
      } else {
        strip(0,w,glassTop,glassTop+.14,concrete,.132,21)
      }
      for (let j=1;j<bays;j++) {
        const u=j*bay
        strip(u-.024,u+.024,glassBottom,glassTop,mullion,.077)
        if (front && (j*3+level*2+i)%13<3) {
          const panel=level>0 && (j+level+i)%4===0
          strip(u+.052,u+bay*.39,glassBottom+.045,glassTop-.06,panel ? metal : spandrel,.044,22,panel ? .13 : .40)
        }
      }
    }
    const parapet=Math.min(head(0),head(w))-.34
    strip(0,w,parapet,top(zmin),front ? glass : concrete,.025,front ? 22 : 21,.12)
    for (const u of [.08,w-.08]) strip(Math.max(0,u-.068),Math.min(w,u+.068),.5,top(zmin),metal,.11)
  }
  if (council) {
    const screen=new Site(batch,-1033.7,-112.45,base,.9914,.1305)
    screen.box(-6.03,6.03,-.69,.20,4.65,16.09,color('#55433d'),21)
    screen.front(-4.82,4.82,-.711,6.15,14.70,dark,20)
    screen.front(-4.52,4.52,-.724,6.46,14.39,color('#485e5d'),17)
    return
  }
  // The roof's higher edge is the inclined solar canopy, with a walkable forecourt on the street side.
  for (const [x,z,span] of [[-1046.8,-153.0,10],[-1048.4,-137.4,10],[-1069.0,-115.8,9]] as const) {
    const elevated = base+top(z-3)
    const roof=new Site(batch,x,z,elevated)
    const y=height-(elevated-base)
    for (const u of [-span*.43,span*.43]) {
      roof.box(u-.051,u+.051,-2.8,-2.7,-.42,y-.12,edge)
      roof.box(u-.051,u+.051,2.6,2.7,-.63,.76,edge)
    }
    for (const side of [-1,1]) {
      const at=(u:number,v:number,h:number)=>roof.point(u,v,h)
      const z0=side<0 ? -2.92 : -.025, z1=side<0 ? -.075 : 2.78
      const edgeY=(v:number)=>y+(v+2.92)/5.70*(.84-y)
      batch.quad(at(-span*.5,z1,edgeY(z1)),at(span*.5,z1,edgeY(z1)),at(span*.5,z0,edgeY(z0)),at(-span*.5,z0,edgeY(z0)),
        dark,[0,.96,.28],21,0,span,z1-z0)
      for(let u=-span*.5+.25;u<span*.5;u+=.81){
        batch.quad(at(u,z1,edgeY(z1)+.018),at(u+.032,z1,edgeY(z1)+.018),at(u+.032,z0,edgeY(z0)+.018),at(u,z0,edgeY(z0)+.018),
          metal,[0,.96,.28],6)
      }
    }
  }
}

function label(site:Site,index:number,u:number,v:number,y:number,firstSign:number) {
  const {width,height} = neighborhoodLabels[civicLabelOffset+index]
  site.front(u-width/2,u+width/2,v,y-height/2,y+height/2,white,15,firstSign+civicLabelOffset+index,1)
}

export function officeForecourt(batch:GeometryBatch,geo:Geography,pave:Pavement,firstSign:number) {
  const [x,z]=[-1026.2,-135.8]
  const gate=new Site(batch,x,z,geo.meshHeight(x,z),.12,.993)
  pave([[-1034.3,-159.8],[-1009.3,-155.6],[-1010.7,-120.1],[-1022.3,-110.8],[-1048.2,-122.2]],.145,concrete,8)
  for (const u of [-13,-9.7,8.2,11.5]) {
    const [bx,bz]=gate.ground(u,7.9)
    const planter=new Site(batch,bx,bz,geo.meshHeight(bx,bz),.12,.993)
    planter.box(-1.52,1.52,-.97,.97,-.24,.38,granite,21)
    planter.square(-1.41,1.41,-.86,.86,.395,soil)
    for(const side of [-1,1]) rounded(planter,side*.89,0,.62,.48,.52,.31,hedge,1,8,5,29)
  }
  const [nx,nz]=gate.ground(4.4,-4.6)
  const sign=new Site(batch,nx,nz,geo.meshHeight(nx,nz),.12,.993)
  sign.box(-2.91,2.91,-.185,.185,.20,1.50,granite,21)
  for(const u of [-2.52,2.52]) sign.box(u-.13,u+.13,-.14,.14,-.19,.32,granite)
  label(sign,0,0,-.189,.86,firstSign)
  const entry=new Site(batch,-1049.1,-118.7,geo.meshHeight(-1049.1,-118.7),.136,.9907)
  entry.box(-5.09,5.09,-4.16,-.02,3.49,3.91,edge,21)
  entry.box(-5.14,5.14,-4.26,-.04,3.85,3.99,metal,21)
  for (const u of [-4.58,4.58]) {
    entry.column(u,-3.77,-.29,3.48,.102,metal)
  }
  for (const [bx,bz] of [[-1020.0,-150.2],[-1025.1,-120.5]] as const) {
    const pole=new Site(batch,bx,bz,geo.meshHeight(bx,bz),-.12,-.993)
    pole.column(0,0,-.08,6.1,.069,metal)
    pole.box(-.077,.077,-.83,.10,5.94,6.08,metal)
    pole.box(-.20,.20,-.93,-.59,5.85,5.98,edge)
    pole.square(-.16,.16,-.90,-.62,5.85,white,14)
  }
}

// OSM 419595024. The 2 m stele is documented by Gwanak-gu.
export function gamchanMemorial(batch:GeometryBatch,geo:Geography,pave:Pavement,firstSign:number) {
  const outline:Ground[]=[[-215.3,236.6],[-237.3,223.1],[-253.1,236.5],[-231.8,262.2]]
  const [x,z] = memorialCenter
  const asSite=(a:number,b:number)=>new Site(batch,a,b,geo.meshHeight(a,b),.995,.0998)
  const monument=asSite(x,z)
  pave(outline,.059,turf,1)
  // The path enters from Nakseongdae-ro 3-gil and bends to the carved stele.
  const path:Ground[]=[[-236.6,225.3],[-234.3,225.7],[-234.0,234.9],[-231.9,242.75],[-234.23,243.85],[-236.5,235.0]]
  pave(path,.103,pathStone,30)
  monument.box(-.79,.79,-.63,.63,-.13,.20,granite,20)
  monument.box(-.61,.61,-.47,.47,.20,.35,concrete,21)
  monument.box(-.31,.31,-.235,.235,.35,1.73,color('#68685e'),20)
  monument.box(-.405,.405,-.305,.305,1.68,1.78,granite,20)
  const rind=color('#a9a797')
  for (let i=0;i<8;i++) {
    const u=-.39+i*.102, y=1.84+Math.sin((i+.5)*Math.PI/8)*.09
    monument.box(u,u+.117,-.25,.285,1.74,y,rind,20)
    monument.box(u+.012,u+.090,-.285,-.213,y-.10,y+.053,concrete,19)
  }
  const entry=asSite(-235.2,226.5)
  for(const u of [-.49,.49]) entry.box(u-.04,u+.04,-.06,.06,-.09,.76,edge)
  entry.box(-.68,.68,-.092,.087,.58,1.04,dark)
  label(entry,1,0,-.094,.809,firstSign)
  for (const [a,b,c,d] of [[-237.0,227.9,-239.4,237.0],[-233.1,229.5,-232.0,235.1],[-238.6,239.8,-235.6,256.9],
    [-229.9,237.8,-220.9,239.8],[-232.1,250.9,-228.0,250.2]] as const) {
    const count=Math.ceil(Math.hypot(a-c,b-d)/.98)
    for (let i=0;i<count;i++) {
      const px=a+(c-a)*i/count,pz=b+(d-b)*i/count
      if (!polygonContains([outline.flat()],px,pz)) continue
      const bush=asSite(px,pz)
      rounded(bush,0,0,.27,.62,.64,.42,hedge,1,8,5,29)
    }
  }
  const juniper=asSite(-240.7,244.9)
  juniper.column(0,0,-.12,2.85,.165,color('#68533d'))
  for(const [u,v,y,r,h] of [[0,0,3.42,1.62,2.10],[-1.12,-.28,2.37,1.20,1.28],[.94,.28,2.56,1.15,1.10],[.35,-.68,4.60,.94,1.22]]) {
    rounded(juniper,u,v,y,r,r,h,hedge,1,13,8,29)
  }
}

// Smooth ellipsoids and superellipsoids, merged with the surrounding tile.
export function rounded(site:Site,u:number,v:number,y:number,rx:number,rz:number,ry:number,ink:Color,
  power=1,columns=20,rows=12,kind=6,lean=0) {
  const exp=(t:number)=>Math.sign(t)*Math.abs(t)**power
  const ring=(i:number,j:number):[Vertex,Normal]=>{
    const lon=i*2*Math.PI/columns, lat=Math.PI*(j/rows-.5)
    const a=exp(Math.cos(lon))*exp(Math.cos(lat)), b=exp(Math.sin(lon))*exp(Math.cos(lat)), c=exp(Math.sin(lat))
    const dx=Math.sign(a)*Math.abs(a)**(2/power-1)/rx
    const dz=Math.sign(b)*Math.abs(b)**(2/power-1)/rz
    const dy=Math.sign(c)*Math.abs(c)**(2/power-1)/ry
    const [nx,,nz]=site.normal(dx,dz)
    const length=Math.hypot(nx,dy,nz)
    return [site.point(u+rx*a+lean*c,v+rz*b,y+ry*c),[nx/length,dy/length,nz/length]]
  }
  const grid=Array.from({length:rows+1},(_,j)=>Array.from({length:columns+1},(_,i)=>ring(i,j)))
  for(let j=0;j<rows;j++) for(let i=0;i<columns;i++) {
    const [a,na]=grid[j][i], [b,nb]=grid[j+1][i], [c,nc]=grid[j+1][i+1], [d,nd]=grid[j][i+1]
    site.batch.quad(a,b,c,d,ink,[na,nb,nc,nd],kind)
  }
}

export function sadangMeetingPark(batch:GeometryBatch,geo:Geography,pave:Pavement,firstSign:number) {
  const [x,z]=robotCenter
  const robot=new Site(batch,x,z,geo.meshHeight(x,z),-.8417,.54)
  pave([[1490,24.5],[1507,22.6],[1523.3,23.6],[1533.4,20.2],[1541.3,14.3],[1547.2,13.4],
    [1543,20.1],[1531.7,29.4],[1522.7,31.8],[1508.1,29.1],[1490,30.9]],.141,concrete,8)
  pave([[1516,15.8],[1523.7,16.4],[1525.4,23],[1515,23.3]],.155,turf,1)
  robot.box(-.84,.84,-.70,.65,.01,.20,dark,21)
  label(robot,2,0,-.705,.139,firstSign)
  const paint=(u:number,v:number,y:number,rx:number,rz:number,ry:number,ink:Color,power=1,lean=0)=>
    rounded(robot,u,v,y,rx,rz,ry,ink,power,18,10,28,lean)
  for (const side of [-1,1]) {
    paint(side*.303,-.18,.40,.26,.40,.22,orange,.75)
    paint(side*.295,.0,.705,.207,.21,.42,suit,.88,-side*.069)
    paint(side*.29,-.174,.787,.102,.052,.125,white,.9)
    paint(side*.51,.033,1.43,.195,.214,.31,orange,.9,-side*.08)
    paint(side*.67,-.086,1.12,.204,.227,.19,suit,.79)
    paint(side*.84,-.105,1.18,.08,.16,.09,orange,.87)
    paint(side*.489,-.017,1.58,.18,.204,.092,white,1)
    paint(side*.577,.001,2.268,.093,.175,.24,white,.7)
  }
  paint(0,.012,1.246,.467,.305,.47,orange,.78)
  paint(0,.008,1.802,.21,.194,.103,dark,.9)
  paint(0,-.018,2.263,.628,.46,.583,helmet,.69)
  paint(0,-.340,2.263,.563,.175,.501,dark,.67)
  paint(0,-.454,2.263,.492,.090,.438,color('#1c302d'),.8)
  robot.front(-.324,.324,-.551,2.042,2.492,color('#66818a'),27,0,1)
  robot.box(-.085,.085,-.304,-.261,1.418,1.489,color('#9bccbf'),28)
  for (const [a,b] of [[1502,25.3],[1511.9,30.2],[1532.2,20.1]] as const) {
    const bench=new Site(batch,a,b,geo.meshHeight(a,b),-.995,-.10)
    bench.box(-.89,.89,-.30,.30,-.094,.41,granite,21)
    for(let v=-.26;v<.28;v+=.092) bench.box(-.94,.94,v,v+.081,.412,.462,color('#826f5d'),20)
  }
  for(const [a,b] of [[1508.8,14.7],[1533.9,14.9]] as const) {
    const mast=new Site(batch,a,b,geo.meshHeight(a,b),-.94,-.342)
    mast.box(-.17,.17,-.17,.17,-.15,3.97,edge)
    mast.box(-.28,.28,-.197,.19,1.19,3.21,dark)
    mast.front(-.246,.246,-.207,1.28,3.12,entryGlass,22,1)
    mast.front(-.228,.228,-.209,2.89,3.06,glass,14)
    mast.box(-.11,.11,-.87,.14,3.79,3.98,metal)
  }
  for (const [i,[a,b,c,d]] of [[1507.1,16.1,1493.4,19.5],[1513.9,14.1,1524.1,14.2],[1526.4,27.8,1536.2,22.7]].entries()) {
    for(let j=0;j<12;j++){
      const t=j/11, gap=Math.sin(j*7.38+i)*.33
      const px=a+(c-a)*t,pz=b+(d-b)*t+gap
      const bush=new Site(batch,px,pz,geo.meshHeight(px,pz))
      rounded(bush,0,0,.19,.57,.44,.32,hedge,1,8,5,29)
      if (j%4===0) rounded(bush,.23,.44,.025,.38,.29,.23,cutStone,.65,8,5,20)
    }
  }
}
