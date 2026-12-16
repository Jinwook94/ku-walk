import { Color } from 'three'
import { campusWorld } from './ku-campus-layout'
import { driveCabin, driveIslands, drivePots, driveRails, driveRoad, driveSection, driveSections,
  driveWalk, museumBowls } from './ku-centennial-drive-layout'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { drawClippedCrown } from './ku-library-walk'
import { kuGateHerringbone, kuGateAsphalt, kuGatePaint } from './ku-street-materials'
import { oldLawSignIndex } from './anam-signs'

type Pave=(points:[number,number][],lift:number,tint:Color,kind:number)=>void
const grey=new Color('#a19b96'),stone=new Color('#aaa8a3'),white=new Color('#e1ded6')
const zinc=new Color('#858885'),steel=new Color('#50504d'),black=new Color('#292723')
const tile=new Color('#926e5c'),wood=new Color('#895741'),gold=new Color('#eec652')
const ivory=new Color('#eeeade'),mint=new Color('#54908a'),glass=new Color('#366563')
const foliage=['#60691c','#60692a','#768333','#576124'].map(t=>new Color(t))

export function drawCentennialDrive(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const at=(u:number,v:number,lift:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  const strip=(a:number,b:number,l:number,r:number,ll:number,rr:number,y:number,c:Color,k:number)=>
    pave([campusWorld(a,l),campusWorld(b,ll),campusWorld(b,rr),campusWorld(a,r)],y,c,k)
  const rect=(a:number,b:number,l:number,r:number,y:number,c:Color,k=kuGatePaint)=>strip(a,b,l,r,l,r,y,c,k)
  const wall=(u:number,v:number,lift:number)=>{
    const origin=at(u,v,lift),end=at(u+1,v,lift),out=at(u,v-1,lift)
    return new Wall(batch,origin,end,[out[0]-origin[0],0,out[2]-origin[2]],3)
  }

  // Match both shoulders and taper to the narrower section at the upper booth.
  for(let i=1;i<driveSections.length;i++){
    const [a,r,m,l]=driveSections[i-1], [b,s,n,h]=driveSections[i]
    strip(a,b,r,l,s,h,driveRoad,grey,kuGateAsphalt)
    strip(a,b,l,31.54,h,31.54,driveWalk,tile,kuGateHerringbone)
    strip(a,b,l-.36,l-.215,h-.36,h-.215,driveRoad+.014,white,kuGatePaint)
    if(a>=78)strip(a,b,16.19,r,16.19,s,driveWalk,tile,kuGateHerringbone)
    for(const sign of [-1,1]){
      const d=sign*.117
      strip(a,b,m+d-.045,m+d+.045,n+d-.045,n+d+.045,driveRoad+.012,white,kuGatePaint)
      if(sign<0 && a<78)continue
      const before=sign>0?l:r,after=sign>0?h:s
      const count=Math.ceil((b-a)/.84)
      const along=(j:number)=>a+(b-a)*j/count
      const side=(j:number)=>before+(after-before)*j/count
      for(let j=0;j<count;j++){
        const u=along(j),v=side(j),x=along(j+.989),z=side(j+.989)
        const drain=sign>0 && j%12===3
        strip(u,x,v-.11*sign,v+.17*sign,z-.11*sign,z+.17*sign,driveWalk+.012,stone,6)
        const p=at(u,v-.11*sign,driveRoad),q=at(x,z-.11*sign,driveRoad)
        batch.quad(p,q,at(x,z-.11*sign,driveWalk+.012),at(u,v-.11*sign,driveWalk+.012),
          stone,[sign*.751,0,sign*.661],6)
        if(drain){
          strip(u,x,v-.53,v-.12,z-.53,z-.12,driveRoad+.021,black,6)
          for(let k=0;k<11;k++){
            const f=j+(k+.25)/11
            strip(along(f),along(f+.047),side(f)-.52,side(f)-.13,side(f+.047)-.52,side(f+.047)-.13,driveRoad+.025,zinc,6)
          }
        }
      }
    }
  }
  for(const offset of [-.14,.14])rect(32.2,49.35,23.88+offset,23.96+offset,.226,white)
  rect(56.46,57.08,19.67,28.86,driveRoad+.019,white)
  for(const [start,end,side] of driveRails){
    const count=Math.ceil((end-start)/1.96)
    const pos=(i:number,h:number)=>{
      const u=start+(end-start)*i/count,[r,,l]=driveSection(u)
      return at(u,side>0?l+.13:r-.18,driveWalk+h)
    }
    for(let i=0;i<=count;i++){
      if(i || start!==49.35){
        tube(batch,pos(i,-.02),pos(i,.965),.047,steel,.042,9)
        tube(batch,pos(i,.939),pos(i,.982),.048,gold,.048,9)
        tube(batch,pos(i,.982),pos(i,1.014),.051,zinc,.036,9)
      }
      if(i)for(const h of [.19,.526,.86])tube(batch,pos(i-1,h),pos(i,h),.022,zinc,.022,7)
    }
  }

  for(const [i,u] of drivePots.entries()){
    const v=driveSection(u)[1], base=u<49.35 ? .21 : driveRoad
    const box=wall(u,v,base)
    box.fixture(-.463,.463,-.048,.342,-.272,.272,wood)
    box.fixture(-.475,.475,.322,.361,-.285,.285,steel)
    box.fixture(-.43,.43,.359,.366,-.24,.24,black)
    for(const side of [-1,1]){
      for(let j=-4;j<=4;j++){
        const d=side*.273
        box.fixture(j*.099-.006,j*.099+.006,.004,.32,d-.006,d+.006,steel)
      }
      for(const j of [-.21,.21]){
        const x=side*.464
        box.fixture(x-.011,x+.011,.003,.322,j-.011,j+.011,steel)
      }
    }
    drawClippedCrown(batch,at(u,v,base+.736),.51,.559+i%3*.03,i,false,foliage,1)
  }

  for(const [i,u] of museumBowls.entries()){
    const v=driveSection(u)[2]+.73
    const p=(h:number)=>at(u,v,driveWalk+h)
    tube(batch,p(-.075),p(.09),.25,black,.41,16)
    tube(batch,p(.09),p(.315),.41,steel,.553,16)
    tube(batch,p(.315),p(.366),.568,black,.556,16)
    drawClippedCrown(batch,p(.94),.69,.764,i,false,foliage,1)
  }

  // Both lanes point uphill. Reuse the surveyed Korean stencil at its original aspect.
  for(const center of [22.05,26.68]){
    const ink=oldLawSignIndex(geo.data.storefronts?.length??0)+2
    for(let i=0;i<6;i++)for(let j=0;j<4;j++){
      const p=(x:number,y:number)=>at(75.88+y*2.23,center+(.5-x)*3.35,driveRoad+.03)
      const l=i/6,r=(i+1)/6,b=j/4,t=(j+1)/4
      batch.tri(p(l,b),p(r,b),p(r,t),white,[0,1,0],15,ink,[[l,b],[r,b],[r,t]])
      batch.tri(p(l,b),p(r,t),p(l,t),white,[0,1,0],15,ink,[[l,b],[r,t],[l,t]])
    }
  }

  // Three striped concrete splitter islands with two upright barrier arms.
  for(const [i,[a,b,v,w]] of driveIslands.entries()){
    const base=wall(a,v,driveRoad),n=9
    base.fixture(0,b-a,-.025,.124,-w,w,black)
    for(let j=0;j<n;j+=2){
      const x=j*(b-a)/n
      const width=(b-a)/n
      const top=(u:number,d:number)=>at(u,v+d,driveRoad+.127)
      batch.quad(top(a+x,-w),top(a+x+width,-w),top(a+x+width+.16,w),top(a+x+.16,w),gold,[0,1,0],6)
      for(const s of [-w,w])base.fixture(x,x+width,0,.128,s-.009,s+.009,gold)
    }
    base.fixture(.64,1.14,.128,.739,-.18,.18,zinc)
    base.fixture(.625,1.155,.731,.786,-.198,.198,stone)
    base.fixture(1.55,2.34,.129,.456,-.22,.22,ivory)
    base.fixture(1.55,2.34,.448,.47,-.225,.225,zinc)
    if(i===2)continue
    const x=b-a-.48
    base.fixture(x-.238,x+.238,.127,1.128,-.226,.226,ivory)
    base.fixture(x-.245,x+.245,1.114,1.163,-.23,.23,zinc)
    base.fixture(x-.254,x-.235,.775,.942,-.1,.1,black)
    base.fixture(x-.044,x+.044,.862,4.032,-.287,-.201,ivory)
    for(let h=1.55;h<3.92;h+=.56)base.fixture(x-.051,x+.051,h,h+.217,-.292,-.195,new Color('#a93931'))
  }

  const [a,b,c,d]=driveCabin, cabin=wall(a,c,driveWalk)
  const w=b-a,depth=d-c
  cabin.fixture(0,w,-.118,.71,-depth,0,steel)
  cabin.fixture(.03,w-.03,.71,2.17,-depth+.036,-.035,glass,16)
  cabin.fixture(-.08,w+.08,2.16,2.413,-depth-.085,.092,steel)
  cabin.fixture(-.22,w+.22,2.41,2.467,-depth-.16,.23,black)
  cabin.fixture(.031,w-.031,1.38,2.13,-depth+.031,-.024,mint)
  for(let i=0;i<=4;i++)for(const k of [0,-depth])
    cabin.fixture(w*i/4-.034,w*i/4+.034,.068,2.24,k-.039,k+.039,zinc)
  for(const x of [0,w])cabin.fixture(x-.027,x+.027,.61,2.21,-depth*.5-.027,-depth*.5+.027,zinc)
}
