import { Color } from 'three'
import { wisteriaFixtures } from './ku-wisteria-fixtures'
import { plazaTreeWells } from './ku-plaza-planes'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { benchEnds, postDepth, rootBeds, trellisPosts, wisteriaBenches, wisteriaPoint } from './ku-wisteria-layout'

const green=new Color('#22563b'), iron=new Color('#233e32')
const granite=new Color('#bcbdb5'), soil=new Color('#816844')
const bark=new Color('#503b2b'), ridge=new Color('#806245')
const slats=['#69513d','#79604a','#624a37','#73543a'].map(c=>new Color(c))
const leaves=['#416223','#5e852a','#7c9b35','#92ae42','#a3b94e','#38561c'].map(c=>new Color(c))

export function drawWisteria(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  plazaTreeWells(batch,terrain)
  let seed=417
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const floor=(u:number,d:number)=>terrain(...wisteriaPoint(u,d))+.104
  const center=floor(0,0)
  // Grade the roof continuously. Each post and bench foot meets the local paving.
  const roof=(u:number,d:number)=>center+2.83-.024*u-.025*d
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=wisteriaPoint(u,d)
    return [x,y,z]
  }
  const top=(u:number,d:number,h=0)=>at(u,d,roof(u,d)+h)
  const [x,z]=wisteriaPoint(0,0),[a,b]=wisteriaPoint(1,0)
  const wall=new Wall(batch,[x,0,z],[a,0,b],[z-b,0,a-x],4)
  wisteriaFixtures(batch,wall,floor)
  for(const side of benchEnds) {
    const d=postDepth*side
    tube(batch,top(-8.39,d),top(8.39,d),.076,green)
    for(const u of trellisPosts) {
      const y=floor(u,d)
      tube(batch,at(u,d,y-.13),top(u,d),.069,green)
      tube(batch,at(u,d,y-.07),at(u,d,y+.105),.092,iron)
      for(const dir of [-1,1]) tube(batch,top(u,d,-.36),top(u+.36*dir,d),.035,green,.035,6)
    }
    for(const u of wisteriaBenches) {
      const low=side<0?-2.52:.63,high=side<0?-.63:2.52
      const seat=floor(u,(low+high)/2)+.44
      for(const s of [low,high-.19]) wall.fixture(u-.223,u+.223,seat-.61,seat,s,s+.19,granite,20)
      wall.fixture(u-.195,u+.195,seat-.105,seat-.038,low+.17,high-.17,iron)
      for(const [i,color] of slats.entries()) {
        const edge=u-.215+i*.109
        wall.fixture(edge,edge+.102,seat-.039,seat+.009,low,high,color)
      }
    }
  }
  for(let i=-15;i<=15;i++) {
    const u=i*.55
    tube(batch,top(u,-2.76,.07),top(u,2.76,.07),.032,iron,.032,6)
  }
  for(let i=-3;i<=3;i++) tube(batch,top(-8.28,i*.61),top(8.28,i*.61),.029,iron,.029,5)

  for(const u of rootBeds) {
    const y=floor(u,0)
    wall.deck(u-.62,u+.62,y+.046,-2.18,2.18,soil,6)
    for(const s of benchEnds) {
      wall.fixture(u-.71,u+.71,y-.16,y+.09,2.23*s-.06,2.23*s+.06,granite,20)
      wall.fixture(u+s*.66-.054,u+s*.66+.054,y-.16,y+.09,-2.18,2.18,granite,20)
      const d=s*1.65,phase=random()*6.28
      // Interlocking woody stems spread out across the grid at the eaves.
      for(let j=0;j<4;j++) {
        const stem=(t:number)=>{
          const angle=phase+j*1.57+t*5.2
          return at(u+.16*Math.sin(angle)+.09*Math.sin(t*7)-Math.sign(u)*.26*t,
            d+.13*Math.cos(angle)-s*.15*t,y-.09+t*(roof(u,d)-y+.3))
        }
        for(let i=0;i<10;i++) tube(batch,stem(i/10),stem((i+1)/10),(.12-i*.006)*(j===0?1.35:1),
          j===1?ridge:bark,(.114-i*.006)*(j===0?1.35:1),7)
        let prev=stem(1)
        for(let i=1;i<=9;i++) {
          const next=top(u-Math.sign(u)*i*(.48+j*.15),d+(j-1.5)*.38*Math.sin(i*.79)-s*i*.135,.13+.08*Math.sin(i+j))
          tube(batch,prev,next,.089-i*.007,bark,.082-i*.007,6)
          prev=next
        }
      }
    }
  }

  // Layered, scalloped crown. Keep the dark underside separate from the
  // sunlit shoots so the trellis and radial branches remain visible below.
  const crown=(u:number,d:number,rx:number,rz:number,ry:number,h:number)=>{
    const phase=random()*6.28
    const ring=(i:number,j:number):[Vertex,Normal]=>{
      const angle=i*Math.PI/4,lat=j*Math.PI/4
      const r=Math.cos(lat)*(1+.14*Math.sin(phase+angle*3+lat*2))
      const du=r*Math.cos(angle),dv=r*Math.sin(angle),dy=Math.sin(lat)
      return [top(u+rx*du,d+rz*dv,h+ry*dy+.11*du+.082*Math.cos(angle*3+phase)*r),[(a-x)*du-(b-z)*dv,dy,(b-z)*du+(a-x)*dv]]
    }
    let row=Array.from({length:8},(_,i)=>ring(i,-2))
    for(let j=-1;j<=2;j++) {
      const next=Array.from({length:8},(_,i)=>ring(i,j))
      for(let i=0;i<8;i++) {
        const k=(i+1)%8
        const [p,n]=row[i],[q,m]=next[i],[r,o]=next[k],[s,l]=row[k]
        batch.quad(p,q,r,s,leaves[j<0?5:Math.floor(random()*2)+j],[n,m,o,l],81,1.25)
      }
      row=next
    }
  }
  for(let i=-9;i<=9;i++) for(let j=-3;j<=3;j++) {
    const edge=Math.abs(j)===3 || Math.abs(i)===9
    crown(i*.912+random()*.32-.16,j*.81+random()*.32-.16,.85+random()*.26,.76+random()*.18,
      .36+random()*.19,(edge?.17:.41)+random()*.27)
  }
  for(const side of benchEnds) {
    for(let i=0;i<52;i++) crown(i*.34-8.65,side*(2.88+random()*.32),.4,.37,.22+random()*.20,.18+random()*.42)
  }
  // Pendant compound leaves with paired leaflets along each flexible shoot.
  const shoot=(u:number,d:number,du:number,dd:number)=>{
    const len=.37+random()*.61
    const base=roof(u,d)+.30+random()*.15
    const phi=random()*6.28,dx=Math.sin(phi),dz=Math.cos(phi)
    const stem=(t:number)=>at(u+du*Math.sqrt(t),d+dd*Math.sqrt(t),base-t*len)
    for(let i=0;i<3;i++) tube(batch,stem(i/3),stem((i+1)/3),.009,leaves[0],.007,3)
    for(let i=0;i<6;i++) {
      const t=i/6,spread=.075+.12*(1-t)
      const px=u+du*Math.sqrt(t),pz=d+dd*Math.sqrt(t),py=base-t*len
      for(const side of benchEnds) {
        const color=leaves[1+Math.floor(random()*4)]
        const endX=px+dx*side*spread,endZ=pz+dz*side*spread
        const midX=(px+endX)*.5,midZ=(pz+endZ)*.5
        batch.quad(at(px,pz,py),at(midX+dz*.048,midZ-dx*.048,py-.055),
          at(endX,endZ,py-.16),at(midX-dz*.048,midZ+dx*.048,py-.074),
          color,[.6*dx*side,.8,.6*dz*side],81)
      }
    }
  }
  for(const s of benchEnds) {
    for(let i=0;i<155;i++) shoot(random()*17.6-8.8,s*(2.52+random()*.52),random()*.24-.12,s*.34)
    for(let i=0;i<44;i++) shoot(s*(8.34+random()*.44),random()*5.6-2.8,s*.37,random()*.26-.13)
  }
}
