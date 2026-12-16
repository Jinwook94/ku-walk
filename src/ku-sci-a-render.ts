import {northLanding} from './ku-sci-a-north'
import {junction} from './ku-sci-a-junction'
import {gatePier} from './ku-sci-a-gate'
import {garden} from './ku-sci-a-garden'
import {streetFront} from './ku-sci-a-street'
import {letters} from './ku-sci-a-lettering'
import type {ScienceContext} from './ku-sci-types'
import {drawHalls} from './ku-sci-a-halls'
import {drawBridge} from './ku-sci-a-bridge'
import {checkpoint} from './ku-sci-a-checkpoint'
import {cjDoorX,cjFence,eastDoor,halls,center,eastPots,hasKerbRail,islandOffset,stripeStart} from './ku-sci-a-layout'
import {tube} from './traffic-fixtures'
import {frame,panel,pigment} from './ku-sci-a-shapes'

export function draw(ctx:ScienceContext){
  const {tile,pave,geo}=ctx
  drawHalls(ctx)
  // A07. The brick flare joins the east walk below the corner trees.
  const sideBed=tile(-702,467)
  // Follow the stone beds out to the side court. The paving behind the
  // trees is inferred from the strip visible to the right of the E0 frame.
  const corner:[number,number][]=[[-702.95,463],[-700.96,466.22],[-700.18,468.73],[-697.54,473.65]]
  for(let i=1;i<corner.length;i++){
    const [x,z]=corner[i-1],[X,Z]=corner[i]
    pave(sideBed,[[center(z)+7.58,z],[x,z],[X,Z],[center(Z)+7.58,Z]],.18,pigment('#ac705e'),60)
    pave(sideBed,[[x,z],[x+.15,z],[X+.15,Z],[X,Z]],.201,pigment('#bab3a8'),6)
    pave(sideBed,[[x+.15,z],[-690+(z-463)*.47,z],[-690+(Z-463)*.47,Z],[X+.15,Z]],.15,pigment('#988883'),47)
  }
  for(let j=0;j<eastPots.count;j++){
    const {start,step,offset,radius}=eastPots
    const z=start+j*step,x=center(z)+offset,h=geo.meshHeight(x,z)
    const at=(v:number):[number,number,number]=>[x,h+v,z]
    tube(sideBed,at(.187),at(.472),.105,pigment(j%3?'#ccc8bc':'#c7c3b6'),radius-.008,8)
    tube(sideBed,at(.46),at(.495),radius,pigment('#d9d4cb'),radius,8)
    tube(sideBed,at(.487),at(.496),radius-.009,pigment('#594a39'),0,8)
  }
  // Brick court widens beyond the canopy. Both borders follow the DEM.
  const court=tile(...eastDoor.point(0,8))
  for(const [l,r,L,R,color] of [
    [-3.5,3.5,-4.75,4.75,'#af7058'],
    [-3.69,-3.5,-4.94,-4.75,'#bcb3a2'],[3.5,3.69,4.75,4.94,'#bcb3a2']
  ] as const){
    pave(court,[eastDoor.point(l,1.47),eastDoor.point(r,1.47),eastDoor.point(R,15.6),eastDoor.point(L,15.6)],.245,pigment(color),60)
  }
  // West rear door, inferred at the inside corner from the 2025 KU photo.
  // Keep the survey wall closed and the walk beside the service door clear.
  const [x0,z0,x1,z1]=halls[1].ring,len=Math.hypot(x1-x0,z1-z0)
  const rear=frame(tile(x0,z0),x0,z0,(x1-x0)/len,(z1-z0)/len)
  const u=len*.25,y=geo.meshHeight(...rear.point(u,.31))
  // Project the vestibule in front of the original repetitive wall.
  rear.box('#c3c0b9',u,.068,y-.28,3.53,.158,3.45)
  for(const h of [.71,1.48,2.25,3]){
    for(const d of [-1,1])rear.face('#a29f98',u+d*1.34,.156,y+h,.84,.018)
  }
  rear.face('#3f4749',u,.16,y,1.78,2.39)
  pave(rear.batch,[rear.point(u-1.34,.15),rear.point(u+1.34,.15),
    rear.point(u+1.34,5.55),rear.point(u-1.34,5.55)],.15,pigment('#ac735b'),60)
  pave(rear.batch,[rear.point(u-1.34,1.06),rear.point(u+1.34,1.06),
    rear.point(u+1.34,1.21),rear.point(u-1.34,1.21)],.18,pigment('#696965'),20)
  for(const d of [-1,1]){
    rear.face('#898d89',u+d*.4,.18,y+.08,.77,2.18)
    rear.box('#c3c7c0',u+d*.095,.215,y+.89,.044,.061,.42)
  }
  rear.box('#a8a69b',u,.54,y+2.39,2.29,1.13,.22)
  rear.box('#707476',u,1.1,y+2.41,2.36,.09,.086)
  northLanding(ctx)
  drawBridge(ctx)
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  gatePier(ctx)
  junction(ctx)
  // Granite plinth and fence behind the pavement, with a break at the door.
  const door=frame(tile(cjDoorX,398),cjDoorX,399.23,-.99986,.017)
  pave(door.batch,[door.point(-2.6,0),door.point(2.6,0),door.point(2.6,3.1),door.point(-2.6,3.1)],.179,pigment('#a79c8f'),60)
  pave(door.batch,[door.point(-1.42,0),door.point(1.42,0),door.point(1.42,2.56),door.point(-1.42,2.56)],.199,pigment('#73554d'),6)
  for(const [a,b] of cjFence){
    for(let x=a;x<b;x+=2){
      const z=398.68-(x+812)*.017
      const mesh=tile(x,z),k=frame(mesh,x,z,.99986,-.017)
      const span=Math.min(2,b-x),h=ground(x,z),H=ground(...k.point(span,0))
      const rail=(y:number,w:number,color:string)=>panel(mesh,color,
        k.at(0,0,h+y),k.at(span,0,H+y),k.at(span,0,H+y+w),k.at(0,0,h+y+w))
      rail(-.12,.74,'#9a9187')
      for(const y of [.68,1.12,1.58])rail(y,.039,'#3d4442')
      const bars=Math.ceil(span/.19)
      for(let i=0;i<bars;i++)k.box('#3e4643',i*span/bars,0,h+(H-h)*i/bars+.56,i===0?.082:.026,.052,1.09)
      if(x+span>=b)k.box('#3e4643',span,0,H+.56,.082,.082,1.09)
    }
  }
  // pave clips the strips against every DEM triangle. Split at paint
  // changes and near tile boundaries, independently of the 2 m post rhythm.
  const breaks=[404,stripeStart[1],420,432,442,446,448.6,454.4,456,460,468,476,480]
  for(let i=1;i<breaks.length;i++){
    const z=breaks[i-1],Z=breaks[i],x=center(z),X=center(Z),mesh=tile(x,z)
    const strip=(l:number,r:number,h:number,color:string,kind=6)=>
      pave(mesh,[[x+l,z],[X+l,Z],[X+r,Z],[x+r,z]],h,pigment(color),kind)
    strip(-4.36,4.36,.138,z>=460&&z<476?'#a55e54':'#777775',4)
    if(z>=stripeStart[1]&&z!==448.6){
      const start=z===stripeStart[1]?stripeStart[0]:x
      const line=(a:number,b:number)=>pave(mesh,[[a-.072,z],[b-.072,Z],[b+.072,Z],[a+.072,z]],.202,pigment('#eab749'),5)
      if(z===446||z===454.4){
        for(const side of [-1,1]){
          const d=islandOffset+side*.84
          line(z===446?start:start+d,z===446?X+d:X)
        }
      }else line(start,X)
    }
    for(const side of [-1,1]){
      if(z===442&&side>0)continue
      strip(4.36*side,7.58*side,.203,z>=456&&side>0?'#ac6958':'#aa9a8d',8)
      strip(4.34*side,4.53*side,.226,'#d2cfc6')
      strip(4.05*side,4.16*side,.159,'#eee9db')
    }
  }
  for(let z=414;z<476;z+=2){
    const x=center(z),X=center(z+2),b=tile(x,z)
    for(const side of [-1,1]){
      if(!hasKerbRail(z,side))continue
      const px=x+side*4.45,base=ground(px,z),k=frame(b,px,z,.10049,.99494)
      k.face('#433b33',0,0,base+.15,.086,1.01)
      panel(b,'#433b33',k.at(0,-.05,base),k.at(0,.05,base),k.at(0,.05,base+1.16),k.at(0,-.05,base+1.16))
      const end=ground(X+side*4.45,z+2)
      for(const h of [.5,.85,1.08])panel(b,'#57483c',k.at(0,0,base+h),k.at(2.01,0,end+h),k.at(2.01,0,end+h+.068),k.at(0,0,base+h+.068))
    }
  }
  for(const z of [461.4,474.3]){
    const x=center(z),b=tile(x,z)
    const lane=frame(b,x,z,.99494,-.10049)
    const mark=(u:number,v:number,w:number,d:number,color:string)=>
      pave(b,[lane.point(u,v),lane.point(u+w,v),lane.point(u+w,v+d),lane.point(u,v+d)],.181,pigment(color),5)
    mark(-4,0,7.98,.2,'#f3eade')
  }
  checkpoint(ctx)
  const exitBatch=tile(-612,394)
  const exit=frame(exitBatch,-611.9,394.5,.998789,-.049201)
  const ey=geo.rawHeight(-611.9,394.5)
  for(const sign of [-1,1]){
    // The stair datum is level, whereas the road drops to the east.
    // Close the exposed plinth against the surveyed terrain on each side.
    const v=sign*1.245
    for(let i=0;i<10;i++){
      const u=i*.66
      const low=(t:number)=>exit.at(t,v,Math.min(ey,ground(...exit.point(t,v))-.07))
      panel(exitBatch,i%2?'#aaa59d':'#bab6af',low(u+.018),low(u+.66),exit.at(u+.66,v,ey+.72),exit.at(u+.018,v,ey+.72))
      panel(exitBatch,'#686663',low(u),low(u+.018),exit.at(u+.018,v,ey+.72),exit.at(u,v,ey+.72))
    }
    for(let i=0;i<=20;i++){
      const u=i*.33
      exit.face('#303638',u,sign*1.115,ey+.7,.041,.52)
      for(const direction of [-1,1]){
        const t=u+direction*.146
        if(t<0||t>6.6)continue
        panel(exitBatch,'#4b5354',exit.at(u,sign*1.115,ey+.78),exit.at(u+.021,sign*1.115,ey+.78),
          exit.at(t+.021,sign*1.115,ey+1.14),exit.at(t,sign*1.115,ey+1.14))
      }
    }
    for(const h of [.77,1.15])exit.box('#252928',3.3,sign*1.115,ey+h,6.65,.061,.076)
    exit.box('#b1afaa',0,sign*1.115,ey-.05,.36,.34,1.33)
  }
  exit.box('#292e2e',-3.45,-1.3,ey-.32,.17,.17,4.72)
  exit.box('#224c50',-3.45,-1.3,ey+1.44,.55,.39,2.96)
  exit.box('#edb536',-3.45,-1.3,ey+3.98,.56,.41,.43)

  const sign=frame(tile(-615,393),...exit.point(-3.45,-1.3),-.998789,.049201)
  letters(sign,'4',0,.215,ey+4.19,.35,'#161817')
  letters(sign,'안암역',0,.205,ey+3.65,.29,'#f2eddc',true)
  garden(ctx)
  streetFront(ctx)
}
