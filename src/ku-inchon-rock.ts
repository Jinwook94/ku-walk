import { Color, Vector3 } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { inchonRockCurbHeight, inchonRockPavingHeight, inchonRockSection, inchonRockSections } from './ku-inchon-rock-layout'

type Terrain = (x:number,z:number)=>number
type Section = NonNullable<ReturnType<typeof inchonRockSection>>

const granite=new Color('#80776e')
const fractured=new Color('#766f66')
const boulder=new Color('#515654')
const shadowStone=new Color('#4c5050')
const coping=new Color('#c2bcb0')
const paving=new Color('#aaa9a9')
const lining=new Color('#608f9d')
const tiles=new Color('#6f6159')
const drain=new Color('#44474a')
const metal=new Color('#65716e')
const grass=new Color('#677534')
const up:Normal=[0,1,0]
const rockMaterial=73
const bathTile=74

function facet(batch:GeometryBatch,a:Vertex,b:Vertex,c:Vertex,color:Color,style:number,smooth=false) {
  const ab=new Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2])
  const ac=new Vector3(c[0]-a[0],c[1]-a[1],c[2]-a[2])
  const n=ab.cross(ac).normalize()
  if(smooth && n.x<0) n.lerp(new Vector3(-.91,.31,-.17),.54).normalize()
  batch.tri(a,b,c,color,[n.x,n.y,n.z],rockMaterial,style)
}

function rim(section:Section,terrain:Terrain) {
  return inchonRockCurbHeight(section.edge,section.z,terrain)
}

function cliff(batch:GeometryBatch,stations:Section[],terrain:Terrain) {
  const count=10
  const pos=(section:Section,row:number):Vertex=>{
    const {toe,z,crown}=section
    const t=row/count
    const knuckle=t<.28?-.18*Math.sin(t/.28*Math.PI):.82*t*t
    const seam=.10*Math.sin(z*1.75+t*10.6)+.047*Math.sin(z*4.25+t*8.2)
    return [toe+knuckle+seam,rim(section,terrain)+.39+crown*t+.08*Math.sin(z*2.12+t*8),z+.11*Math.sin(z*3.1+t*5.1)]
  }
  for(let i=1;i<stations.length;i++) {
    const a=stations[i-1],b=stations[i]
    for(let row=0;row<count;row++) {
      const low=pos(a,row),high=pos(a,row+1),next=pos(b,row),top=pos(b,row+1)
      const color=(i*13+row*11)%23<6?fractured:granite
      facet(batch,low,next,high,color,1,true)
      facet(batch,next,top,high,color,1,true)
    }
    const toeA=pos(a,0),toeB=pos(b,0)
    const subgrade=(toe:Vertex,s:Section):Vertex=>[toe[0]+.09,rim(s,terrain)-.40,toe[2]]
    facet(batch,subgrade(toeA,a),subgrade(toeB,b),toeA,shadowStone,0)
    facet(batch,subgrade(toeB,b),toeB,toeA,shadowStone,0)
    const aTop=pos(a,count),bTop=pos(b,count)
    const cap=(section:Section):Vertex=>{
      const x=section.toe+2.32
      return [x,terrain(x,section.z)-.08,section.z]
    }
    facet(batch,aTop,bTop,cap(a),granite,1)
    facet(batch,bTop,cap(b),cap(a),fractured,1)
  }
}

function footingRock(batch:GeometryBatch,x:number,y:number,z:number,seed:number,size:number,color:Color) {
  const points=(upper:boolean)=>Array.from({length:6},(_,i):Vertex=>{
    const angle=i*Math.PI/3+.25*seed
    const r=size*(upper?.66:1)*(.87+.19*Math.sin(seed*2.71+i*3.15))
    return [x+Math.cos(angle)*r+(upper?.11:0),y+(upper?size*(.63+.28*Math.sin(i*1.73+seed)):-.055),z+Math.sin(angle)*r]
  })
  const low=points(false),high=points(true)
  const center:Vertex=[x+.10,y+size*.82,z]
  for(let i=0;i<6;i++) {
    const j=(i+1)%6
    facet(batch,low[i],high[i],low[j],color,0)
    facet(batch,low[j],high[i],high[j],color,0)
    facet(batch,high[i],center,high[j],color,0)
  }
}

export function drawInchonRock(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const stations:Section[]=inchonRockSections.slice(1).flatMap((b,i)=>{
    const a=inchonRockSections[i],count=Math.ceil((b.z-a.z)/.54)
    return Array.from({length:count},(_,j)=>inchonRockSection(a.z+(b.z-a.z)*j/count)!)
  })
  stations.push(inchonRockSections.at(-1)!)
  const at=(s:Section,x:number,h:number):Vertex=>[x,rim(s,terrain)+h,s.z]
  const tileBack=(s:Section)=>s.toe+1.36
  const bottom=-.368
  for(let i=1;i<stations.length;i++) {
    const a=stations[i-1],b=stations[i]
    const length=Math.hypot(b.edge-a.edge,b.z-a.z)
    const outward:Normal=[-(b.z-a.z)/length,0,(b.edge-a.edge)/length]
    const inward:Normal=[-outward[0],0,-outward[2]]
    const bed=(s:Section,t:number)=>at(s,s.edge+.18+(tileBack(s)-s.edge-.18)*t,bottom)
    const cols=Math.ceil(Math.max(tileBack(a)-a.edge,tileBack(b)-b.edge)/.54)
    for(let col=0;col<cols;col++) {
      batch.quad(bed(a,col/cols),bed(b,col/cols),bed(b,(col+1)/cols),bed(a,(col+1)/cols),tiles,up,bathTile)
    }
    batch.quad(at(a,a.edge,0),at(b,b.edge,0),at(b,b.edge+.23,0),at(a,a.edge+.23,0),coping,up,21,1,length,.23)
    batch.quad(at(a,a.edge,-.29),at(b,b.edge,-.29),at(b,b.edge,0),at(a,a.edge,0),coping,outward,21,1,length,.29)
    batch.quad(at(a,a.edge+.23,0),at(b,b.edge+.23,0),at(b,b.edge+.23,bottom),at(a,a.edge+.23,bottom),
      lining,inward,21,1,length,-bottom)
    for(let across=0;across<8;across++) {
      const path=(s:Section,t:number):Vertex=>{
        const x=s.edge-4.7*t
        return [x,inchonRockPavingHeight(x,s.z,terrain) ?? terrain(x,s.z),s.z]
      }
      batch.quad(path(a,across/8),path(a,(across+1)/8),path(b,(across+1)/8),path(b,across/8),paving,up,72)
    }
    const scale=.34+.26*Math.sin(i*1.73)**2
    footingRock(batch,a.toe-.47,rim(a,terrain)+bottom,a.z,i,scale,i%3===0?shadowStone:boulder)
    if(i%2===0) footingRock(batch,a.toe+.12,rim(a,terrain)+.13,a.z+.18,i+31,.54+scale*.30,boulder)
    if(i%5===0) {
      const x=a.toe-.72,y=rim(a,terrain)+.13
      for(let j=0;j<6;j++) {
        const angle=j*1.8
        const dx=Math.cos(angle)*.18,dz=Math.sin(angle)*.18
        batch.tri([x-.021,y,a.z],[x+.024,y,a.z],[x+dx,y+.36+(j%3)*.05,a.z+dz],grass,[-1,.25,0],6)
      }
    }
    const nozzle=(s:Section,h:number)=>at(s,s.edge+.34,h)
    tube(batch,nozzle(a,bottom+.09),nozzle(b,bottom+.09),.018,metal,undefined,5)
    tube(batch,nozzle(a,bottom+.10),nozzle(a,bottom+.255),.016,metal,undefined,5)
    tube(batch,nozzle(a,bottom+.246),nozzle(a,bottom+.274),.023,metal,undefined,5)
  }
  for(const s of [stations[0],stations.at(-1)!]) {
    const width=tileBack(s)-s.edge
    batch.quad(at(s,s.edge,bottom),at(s,tileBack(s),bottom),at(s,tileBack(s),0),at(s,s.edge,0),coping,[0,0,s.z<10?-1:1],21,1,width,-bottom)
  }
  const end=inchonRockSection(5.58)!
  const pipe=(x:number,h:number,z:number):Vertex=>[x,rim(end,terrain)+h,z]
  tube(batch,pipe(end.edge+.56,bottom,end.z),pipe(end.edge+.56,.12,end.z),.071,lining,undefined,9)
  tube(batch,pipe(end.edge+.56,.12,end.z),pipe(end.edge+.58,.22,end.z+.075),.071,lining,undefined,9)
  tube(batch,pipe(end.edge+.58,.22,end.z+.075),pipe(end.edge+.83,.22,end.z+.082),.071,lining,undefined,9)
  batch.quad(pipe(end.edge+.44,bottom+.012,end.z+.50),pipe(end.edge+.44,bottom+.012,end.z+.75),
    pipe(end.edge+.74,bottom+.012,end.z+.75),pipe(end.edge+.74,bottom+.012,end.z+.50),drain,up,21)
  cliff(batch,stations,terrain)
}
