import {roadwork27} from './ku-27-roadwork'
import {paintUpperLane} from './ku-27-paving'
import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import type { GeometryBatch,Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { kuGateLaneBond as blocks,kuRoadAsphalt,kuRoadPaint } from './ku-street-materials'
import { gateBoards,laneAt,laneBars,laneEnd,laneNodes,lanePosts } from './ku-pedestrian-lane-layout'
import { politicalGatePoint } from './ku-political-gate-layout'

type Point=[number,number]
type Pave=(points:Point[],lift:number,tint:Color,kind:number)=>void
const c=(hex:string)=>new Color(hex)
const block=c('#77767c'),red=c('#c14349'),faded=c('#ad5257'),slate=c('#9c9996'),chalk=c('#d7d4c9')
const amber=c('#ecb133'),patched=c('#696867'),steel=c('#8b8983'),black=c('#292725'),iron=c('#66574e')
const white=c('#ffffff'),orange=c('#df542b'),cream=c('#f5eee2'),plastic=c('#b83821')

function paving(pave:Pave){
  // Split every strip at the same mitres, including short dashes that cross
  // a bend. Terrain clipping also removes the portions under raised shop decks.
  const band=(start:number,finish:number,l:number,r:number,y:number,tint:Color,side=0,kind=blocks)=>{
    const edge=(s:number,a:number)=>{
      const frame=laneAt(s)
      return frame.point(side?side*(frame.width+a):a*frame.width)
    }
    let from=start
    for(const node of laneNodes){
      if(node.s<=from)continue
      const to=Math.min(node.s,finish)
      if(to>from)pave([edge(from,l),edge(to,l),edge(to,r),edge(from,r)],y,tint,kind)
      if(to===finish)break
      from=to
    }
  }
  band(6.78,laneEnd,-1,1,.204,block)
  for(const side of [-1,1]){
    band(6.78,laneEnd,0,1.12,.182,slate,side)
    band(6.78,laneEnd,0,.49,.197,c('#a7a4a3'),side)
    band(6.78,laneEnd,-.039,.038,.209,chalk,side)
    for(let i=0;i<25;i++){
      const start=7.92+i*4.22+(side===1?0:1.13)
      if(side===1 && start>48 && start<61)continue
      if(side===-1 && start<18)continue
      band(start,Math.min(laneEnd,start+2.61),.36,.49,.208,amber,side)
    }
  }
  for(const {at,side,ratio} of laneBars){
    band(at,at+.64,side*(1-ratio),side*.976,.213,ratio<.57?faded:red)
  }
  const patch=(s:number,a:number,b:number,h:number)=>{
    const left=laneAt(s),right=laneAt(s+h)
    pave([left.point(a+.19),left.point(b-.26),laneAt(s+.14).point(b),
      laneAt(s+h-.19).point(b-.035),right.point(b-.25),right.point(a+.17),
      laneAt(s+h-.18).point(a),laneAt(s+.2).point(a+.022)],.21,patched,kuRoadAsphalt)
  }
  patch(55.91,.24,2.19,1.69)
  patch(71.26,-.61,1.36,1.14)
  patch(88.56,-1.67,.43,1.42)
  patch(94.41,-.92,1.18,2.16)
  // A narrow cement strip by the shop-side grates and a diagonal cut
  // at the university steps cross the regular rows of paving.
  band(73.88,86.08,.03,.36,.205,c('#c9c6bd'),1,kuRoadAsphalt)
  pave([laneAt(55.12).point(-1.8),laneAt(56.62).point(-1.8),laneAt(57.52).point(2.25),
    laneAt(55.76).point(2.05)],.216,c('#77736e'),kuRoadAsphalt)
}

function fixtures(batch:GeometryBatch,geo:Geography){
  const offset=geo.data.storefronts?.length??0
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  for(const [u,d] of gateBoards){
    const [x,z]=politicalGatePoint(u,d)
    const [bx,bz]=politicalGatePoint(u+1,d)
    const dx=bx-x,dz=bz-z,y=ground(x,z)+.223
    const w=new Wall(batch,[x,y,z],[bx,y,bz],[-dz,0,dx],1)
    for(const a of [-.461,.461]){
      w.stairRail(a,.237,.0,.012,.643,cream)
      w.stairRail(a,-.237,.0,.012,.643,cream)
      w.fixture(a-.038,a+.038,0,.041,-.26,.26,steel)
    }
    w.fixture(-.493,.493,.264,.63,-.055,.055,cream)
    for(const back of [false,true])w.signFace(anamSign('laneNoParking',offset),.914,.317,0,.445,back?-.061:.061,false,back)
  }
  for(const {x,z,radius:r,height:h,at} of lanePosts){
    const section=laneAt(at),y=ground(x,z)+.201
    const w=new Wall(batch,[x,y,z],[x+section.nx,y,z+section.nz],[-section.nz,0,section.nx],h)
    w.round(0,0,0,.046,r,r,plastic)
    if(r<.12){
      w.round(0,0,.046,h,.047,.042,orange)
      for(const k of [.44,.58,.72])w.round(0,0,k,k+.052,.051,.051,cream)
    }else if(h<.76){
      w.round(0,0,.045,h,r*.89,.023,orange)
      w.round(0,0,.29,.404,.102,.078,cream)
    }else{
      w.round(0,0,.046,h*.57,r*.92,.037,orange)
      w.round(0,0,h*.57,h-.13,.04,.079,orange)
      for(const face of [w,w.segment([1,0],[-1,0])]){
        const u=face===w?0:1
        face.disc(u,h-.151,.03,.157,plastic)
        face.disc(u,h-.151,.036,.141,orange)
        face.signFace(anamSign('lanePost',offset),.271,.082,u,h-.151,.046)
      }
    }
  }
}

export function paintPedestrianLane(batch:GeometryBatch,geo:Geography,pave:Pave){
  paving(pave)
  paintUpperLane(pave)
  roadwork27(batch,geo,pave)
  const point=(s:number,v:number)=>laneAt(s).point(v)
  const at=(s:number,v:number,dy:number):Vertex=>{
    const [x,z]=point(s,v)
    return [x,geo.meshHeight(x,z)+dy,z]
  }
  const labels=geo.data.storefronts?.length??0
  for(const [s,dir] of [[16.08,1],[69.09,-1],[101.11,-1]]){
    for(const [i,key] of (['politicalPedestrians','politicalPriority'] as const).entries()){
      const a=s+dir*(.82-i*1.64)
      const v=(u:number,d:number)=>at(a+dir*d,dir*u,.238)
      batch.quad(v(-1.43,-.706),v(1.43,-.706),v(1.43,.706),v(-1.43,.706),white,[0,1,0],15,anamSign(key,labels),1,1)
    }
  }
  // The arrow points back toward Anam station, away from the four-way junction.
  const south=(u:number,d:number):Vertex=>{
    const x=-508.95-u,z=261.54+d
    return [x,geo.meshHeight(x,z)+.241,z]
  }
  batch.quad(south(-1.67,-1.43),south(1.67,-1.43),south(1.67,1.43),south(-1.67,1.43),
    white,[0,1,0],15,anamSign('anamInward',labels),1,1)
  // Terrain clipping fans each polygon from one vertex. A single concave
  // outline would fill the two notches between the stem and the arrowhead.
  pave([[-509.07,263.31],[-508.83,263.31],[-508.83,266.02],[-509.07,266.02]],.235,chalk,kuRoadPaint)
  pave([[-509.43,266.02],[-508.47,266.02],[-508.95,267.52]],.235,chalk,kuRoadPaint)
  for(const [s,v,r] of [[12.31,.23,.314],[45.16,-1.01,.186]]){
    const disk=(radius:number,y:number,tint:Color)=>{
      const vertices=Array.from({length:24},(_,i)=>point(s+radius*Math.sin(i*Math.PI/12),v+radius*Math.cos(i*Math.PI/12)))
      pave(vertices,y,tint,6)
    }
    disk(r+.041,.226,black)
    disk(r+.029,.229,steel)
    disk(r,.232,iron)
    for(let j=-4;j<=4;j++){
      const t=j*r*.2,half=Math.sqrt(r*r*.85-t*t)
      const strip=(a:number,b:number,l:number,h:number,y:number,tint:Color)=>
        pave([point(s+a,v+l),point(s+b,v+l),point(s+b,v+h),point(s+a,v+h)],y,tint,6)
      strip(t-.009,t+.009,-half,half,.235,steel)
      strip(-half,half,t-.009,t+.009,.237,black)
    }
    if(s===12.31){
      // Concentric ribs of the cast cover by CU and the gate corner.
      for(let i=0;i<3;i++){
        disk(r*(.8-i*.19),.239+i*.004,steel)
        disk(r*(.75-i*.19),.241+i*.004,iron)
      }
      for(let j=0;j<12;j++){
        const xy=(a:number,depth:number)=>point(s+depth*Math.cos(a),v+depth*Math.sin(a))
        const angle=j*Math.PI/6
        pave([xy(angle,r*.46),xy(angle,r*.75),xy(angle+.045,r*.75),xy(angle+.045,r*.46)],.251,black,6)
      }
    }
    disk(r*.18,.253,steel)
  }
  for(const [s,side] of [[19.18,-1],[38.67,1],[46.88,-1],[65.02,1],[75.78,-1],[77.72,1],[86.32,-1]]){
    const v=side*(laneAt(s).width+.69)
    const grate=(a:number,b:number,l:number,r:number,y:number,tint:Color)=>
      pave([point(s+a,v+l),point(s+b,v+l),point(s+b,v+r),point(s+a,v+r)],y,tint,6)
    grate(-.46,.46,-.17,.17,.21,iron)
    grate(-.435,.435,-.145,.145,.213,black)
    for(let k=-8;k<=8;k++)grate(k*.051-.009,k*.051+.009,-.148,.148,.218,steel)
    grate(-.433,.433,-.009,.009,.22,steel)
  }
  fixtures(batch,geo)
}
