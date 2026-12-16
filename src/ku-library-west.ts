import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'
import { libraryParking, libraryServiceDoor, libraryWestLiftAt, libraryWestLocal, libraryWestPoint, libraryWestPosts,
  libraryWestSigns, type LibraryWestFace } from './ku-library-west-layout'

const stone = new Color('#b6b0a3')
const granite = new Color('#a8a59a')
const pale = new Color('#c5bcaa')
const plinth = new Color('#9c998c')
const bronze = new Color('#333b3b')
const glass = new Color('#637476')
const opaque = new Color('#8e9997')
const asphalt = new Color('#827e73')
const walk = new Color('#a9a69a')
const blue = new Color('#285786')
const white = new Color('#dfdfd6')
const yellow = new Color('#d0a32e')
const metal = new Color('#92948f')
const red = new Color('#9a4035')
const orange = new Color('#bf522e')
const board = new Color('#294361')
const repair = new Color('#545650')
const blueShade = new Color('#3d6480')
const blueFaded = new Color('#50728e')
const up:Normal=[0,1,0]

export function libraryWestWall(wall:Wall,mode:LibraryWestFace,cornerAtStart:boolean) {
  const {width:w,height:h}=wall
  const fromCorner=(s:number)=>cornerAtStart ? s : w-s
  const span=(a:number,b:number)=>[Math.min(fromCorner(a),fromCorner(b)),Math.max(fromCorner(a),fromCorner(b))] as const
  const crown=h-.76
  if(mode==='back') {
    wall.surface(0,w,0,h,stone,0,21,1)
    wall.surface(0,w,0,1.13,plinth,.028,21,1)
    for(let level=0;level<4;level++) {
      const y=1.66+level*4.10
      const a=1.04,b=w-1.13
      wall.fixture(a-.048,b+.042,y-.068,y+1.64,-.045,.038,bronze)
      const pane=(b-a)/9
      for(let i=0;i<9;i++) {
        const start=a+i*pane,end=start+pane
        wall.glass(start+.037,end-.035,y+.074,y+1.57,i%3===1 ? opaque : glass,1,.057,.48)
        wall.surface(start+.037,end-.035,y+.26,y+.315,bronze,.064,6)
        wall.fixture(start-.017,start+.018,y+.032,y+1.61,.029,.079,bronze)
      }
      wall.fixture(a-.12,b+.12,y-.095,y-.036,-.054,.107,pale,21,1)
    }
    wall.fixture(.93,w-1.04,1.40,1.62,-.16,.47,bronze)
    wall.deck(.93,w-1.04,1.40,-.11,.47,bronze,6,[0,-1,0])
    for(let i=0;i<4;i++) wall.glass(1.31+i*.62,1.64+i*.62,h-2.51,h-1.70,glass,1,.018,.27)
    wall.fixture(0,w,h-.24,h+.08,-.14,.108,stone,21,1)
    return
  }
  const plinthTop=mode==='road' ? 1.85 : 1.18
  wall.surface(0,w,0,plinthTop,plinth,.02,21,1)
  if(mode==='road') {
    wall.ramp(0,w,-.14,.43,plinthTop+.25,plinthTop-.03,pale)
    wall.fixture(0,w,plinthTop-.16,plinthTop-.03,-.11,.44,pale,21,1)
    const inset=-.58
    const bays=9, margin=1.76, pitch=(w-2*margin)/bays
    const storey=(crown-plinthTop)/4
    wall.fixture(0,margin,plinthTop,h,-.59,.16,stone,21,8)
    wall.fixture(w-margin,w,plinthTop,h,-.59,.16,stone,21,8)
    wall.surface(margin,w-margin,plinthTop,crown,granite,inset-.06,21,1)
    for(let i=0;i<bays;i++) {
      const center=margin+pitch*(i+.5),a=center-pitch*.281,b=center+pitch*.28
      const next=margin+pitch*(i+1.5)-pitch*.281
      if (i===0) wall.fixture(margin,a,plinthTop,crown,-.57,.15,stone,21,8)
      wall.fixture(b,Math.min(w-margin,next),plinthTop,crown,-.58,.15,stone,21,8)
      for(let level=0;level<4;level++) {
        const bottom=plinthTop+level*storey
        const open=bottom+(level===0 ? .115 : .38)
        const top=bottom+storey*(level===0 ? .74 : .63)
        wall.fixture(a,b,bottom,open,inset-.067,inset+.065,pale,21,1)
        wall.fixture(a,b,top,bottom+storey,inset-.07,inset+.112,pale,21,1)
        wall.glass(a+.08,b-.08,open+.048,top-.032,level===0 && i%2 ? opaque : glass,3,inset+.056,.48)
        wall.fixture((a+b)/2-.034,(a+b)/2+.034,open,top,inset-.027,inset+.081,bronze)
        wall.fixture(a-.021,b+.021,top-.075,top+.015,inset+.008,inset+.151,bronze)
      }
    }
    wall.fixture(margin,w-margin,crown,h,-.60,.172,stone,21,8)
  } else {
    const centers=[3.55,7.70,11.84,15.98,20.13,24.27,28.40,32.55]
    const storey=(crown-plinthTop)/4
    for(let level=0;level<4;level++) {
      const y=plinthTop+level*storey,low=y+(level===0 ? .37 : 1.40)
      const top=Math.min(crown-.36,y+(level===0 ? 2.88 : 3.25))
      const apertures=centers.map((center,i)=>{
        const door=level===0 && i===5
        const s=door ? libraryServiceDoor.station : center
        return {a:s-(door ? libraryServiceDoor.width*.5 : .58),b:s+(door ? libraryServiceDoor.width*.5 : .58),door}
      })
      let start=0
      for(const {a,b,door} of apertures) {
        const [l,r]=span(a,b)
        wall.surface(...span(start,a),y,y+storey,stone,.02,21,8)
        wall.surface(l,r,y,low,stone,.02,21,8)
        wall.surface(l,r,top,y+storey,stone,.02,21,8)
        wall.fixture(l-.054,l+.051,low,top,-.52,.036,plinth,21,1)
        wall.fixture(r-.051,r+.054,low,top,-.52,.036,plinth,21,1)
        wall.fixture(l,r,top-.059,top+.007,-.52,.037,granite,21,1)
        wall.ramp(l,r,-.51,.02,low+.16,low-.02,pale)
        if(door) {
          wall.panel(l+.052,r-.049,low+.061,top-.08,metal,-.442)
          wall.fixture(r-.237,r-.191,low+.89,low+1.12,-.455,-.407,bronze)
          wall.panel(l+.12,l+.35,low+1.74,low+1.95,white,-.421)
        } else {
          wall.glass(l+.071,r-.07,low+.15,top-.077,level===0 ? opaque : glass,3,-.445,.35)
          wall.fixture((l+r)/2-.022,(l+r)/2+.022,low+.165,top-.076,-.452,-.403,bronze)
        }
        start=b
      }
      wall.surface(...span(start,w),y,y+storey,stone,.02,21,8)
    }
    wall.surface(0,w,crown,h,stone,.02,21,8)
  }
  wall.fixture(0,w,h-.24,h+.07,-.17,.119,granite,21,1)
}

type Point=[number,number]
type Surface=(outline:Point[],lift:number|((x:number,z:number)=>number),pigment:Color,kind:number)=>void

export function drawLibraryWestCourt(batch:GeometryBatch,geo:Geography,surface:Surface,sign:number) {
  const park=libraryParking, end=park.start+park.count*park.pitch
  const project=(s:number,d:number,y=0):Vertex=>{
    const [x,z]=libraryWestPoint(s,d)
    return [x,geo.meshHeight(x,z)+y,z]
  }
  const fill=(points:Point[],lift:number,tint:Color,kind:number)=>
    surface(points.map(([s,d])=>libraryWestPoint(s,d)),lift,tint,kind)
  const rect=(a:number,b:number,l:number,r:number,lift:number,tint:Color,kind:number)=>
    fill([[a,l],[a,r],[b,r],[b,l]],lift,tint,kind)
  for(const [a,b] of [[-.74,-.43],[-.43,1.12],[1.12,34.96]]) {
    const datum=(s:number)=>libraryWestLiftAt(s,8.0) ?? .24
    const [x,z]=libraryWestPoint(a,0),[ux,uz]=libraryWestPoint(a+1,0)
    const gradient=(datum(b)-datum(a))/(b-a)
    surface([[a,.07],[a,13.22],[b,13.22],[b,.07]].map(([s,d])=>libraryWestPoint(s,d)),
      (px,pz)=>datum(a)+gradient*((px-x)*(ux-x)+(pz-z)*(uz-z)),asphalt,kuRoadAsphalt)
  }
  rect(-.68,park.start,.10,4.81,.266,walk,kuSidewalkPavers)
  rect(-.70,34.98,13.19,14.43,.251,walk,kuSidewalkPavers)
  rect(park.start,end,park.inside,park.outside,.224,blue,kuRoadPaint)
  // Preserve the scuffed repairs and repainted edges visible along the wall.
  fill([[1.23,.23],[1.28,2.71],[2.93,3.39],[4.12,2.76],[3.45,.22]],.226,blueShade,kuRoadPaint)
  fill([[8.42,.23],[8.88,.77],[9.76,.63],[10.44,.86],[11.06,.35],[10.59,.20]],.227,repair,kuRoadAsphalt)
  for(let i=0;i<park.count;i++) {
    const s=park.start+i*park.pitch
    for(let j=0;j<7;j++) {
      const a=s+.18+((i*31+j*17)%27)*.099,d=park.inside+.14+((i*7+j*5)%24)*.18
      fill([[a,d],[a+.15,d-.043],[a+.24,d+.09],[a+.02,d+.12]],.227,blueFaded,kuRoadPaint)
    }
  }
  // Follow the raised sidewalk at the first stall and taper its small step into the lane.
  rect(park.start,end,park.outside-.048,park.outside+.051,.230,white,kuRoadPaint)
  rect(park.start,end,park.inside,park.inside+.094,.230,white,kuRoadPaint)
  for(let i=0;i<=park.count;i++) {
    const s=park.start+i*park.pitch
    rect(s-.046,s+.046,park.inside,park.outside,.230,white,kuRoadPaint)
  }
  rect(1.48,33.01,13.08,13.18,.218,white,kuRoadPaint)
  rect(park.start,end,park.aisle-.074,park.aisle,.221,yellow,kuRoadPaint)
  for(let s=park.start+.17;s<end-.80;s+=.74) {
    fill([[s,park.outside],[s+.24,park.outside],[s+.74,park.aisle],[s+.51,park.aisle]],.224,yellow,kuRoadPaint)
  }
  for(let d=5.76;d<12.94;d+=.69) {
    const shape=[[.15,d],[.15,d+.28],[1.39,d+.69],[1.39,d+.39]].map(([s,u])=>libraryWestPoint(s,u))
    surface(shape,(x,z)=>(libraryWestLiftAt(...libraryWestLocal(x,z)) ?? .202)+.014,yellow,kuRoadPaint)
  }

  // Each accessible bay repeats the same upright symbol, facing into the stall.
  for(let i=0;i<park.count;i++) {
    const s=park.start+(i+.5)*park.pitch,d=2.42
    const line=(a:Point,b:Point,width:number)=>{
      const dx=b[0]-a[0],dz=b[1]-a[1],scale=width*.5/Math.hypot(dx,dz)
      const nx=-dz*scale,nz=dx*scale
      fill([[s+a[0]+nx,d+a[1]+nz],[s+b[0]+nx,d+b[1]+nz],[s+b[0]-nx,d+b[1]-nz],[s+a[0]-nx,d+a[1]-nz]],.238,white,kuRoadPaint)
    }
    const disk=(center:Point,r:number)=>fill(Array.from({length:15},(_,k)=>{
      const a=k*Math.PI*2/15
      return [s+center[0]+r*Math.cos(a),d+center[1]+r*Math.sin(a)]
    }),.238,white,kuRoadPaint)
    const arc=(a:number):Point=>[-.21+.46*Math.cos(a),.11+.46*Math.sin(a)]
    for(let k=0;k<15;k++) line(arc(.46+k*.29),arc(.46+(k+1)*.29),.105)
    disk([.17,-.59],.119)
    line([.15,-.43],[.22,.13],.104)
    line([.192,-.21],[.53,-.21],.101)
    line([.22,.13],[.57,.12],.109)
    line([.57,.12],[.80,.46],.104)
    line([.80,.46],[.94,.40],.101)
  }

  for(const [s,d] of libraryWestSigns) {
    const a=project(s,d,.17),head=project(s,d,1.39),tip=project(s,d,1.52)
    tube(batch,a,tip,.027,metal,.027,8)
    const b=project(s+.50,d,1.39)
    const nx=b[2]-head[2],nz=head[0]-b[0],len=Math.hypot(nx,nz)
    const post=new Wall(batch,head,b,[nx/len,0,nz/len],.56)
    post.fixture(-.26,.25,-.10,.46,-.025,.04,board)
    post.signFace(sign,.47,.51,-.005,.173,.049)
  }
  for(const [index,[s,d]] of libraryWestPosts.entries()) {
    const at=(y:number)=>project(s,d,y)
    const cone=index===1||index===2
    if(cone) {
      tube(batch,at(.228),at(.262),.23,bronze,.23,4)
      tube(batch,at(.25),at(.83),.155,orange,.033,12)
      tube(batch,at(.59),at(.67),.088,white,.066,12)
    } else {
      tube(batch,at(.18),at(1.50),.154,red,.153,8)
      tube(batch,at(1.47),at(1.53),.265,bronze,.22,8)
    }
  }
  rect(.72,1.49,4.98,5.59,.280,plinth,6)
  const [x,z]=libraryWestPoint(1.10,5.26)
  const hub=project(1.10,5.26,.286),ring=(a:number):Vertex=>[x+Math.cos(a)*.254,hub[1],z+Math.sin(a)*.254]
  for(let i=0;i<18;i++) batch.tri(hub,ring(i*Math.PI/9),ring((i+1)*Math.PI/9),bronze,up,6)
}
