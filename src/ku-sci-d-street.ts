import {drawLane} from './ku-natural-04'
import {sections} from './ku-sci-banners'
import {printStyle} from './ku-sci-signs'
import {Color} from 'three'
import {Wall} from './gwanak-facades'
import {kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers,kuPlazaRunningBond} from './ku-street-materials'
import type {ScienceContext} from './ku-sci-types'
import type {Vertex} from './meshes'
import {tube} from './traffic-fixtures'
import {hallTree} from './ku-hall-garden'
import {cluster} from './ku-forest'
import {face} from './ku-sci-d-buildings'
import {lettering} from './ku-sci-d-letters'
import {world,surface,type Point} from './ku-sci-d-layout'
import {cones,avenue,rails,edges,trees,stairStops,pines,exitSign,exitStops,linePoles,labScreen} from './ku-sci-d-verge'

const ink=new Color('#252c2e'),yellow=new Color('#eda927'),white=new Color('#eae6dc')
const steel=new Color('#8b8a85'),stone=new Color('#aca99f'),brick=new Color('#b16a55')
const asphalt=new Color('#626260'),paver=new Color('#bdb8ad'),green=new Color('#4d613b')

export function drawStreet(ctx:ScienceContext){
  drawLane(ctx)
  const {geo,tile,pave}=ctx
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const height=(x:number,z:number)=>surface(x,z,0,'walk',ground)??ground(x,z)
  const at=([x,z]:Point,h=0):Vertex=>[x,height(x,z)+h,z]
  const line=(a:Point,b:Point,h:number,r:number,tint:Color)=>
    tube(tile(...a),at(a,h),at(b,h),r,tint,r,4)
  for(const [i,a] of avenue.slice(0,-1).entries()){
    const b=avenue[i+1],batch=tile(a[0],a[1])
    const strip=(l:number,r:number,lift:number,color:Color,kind:number)=>{
      const at=(p:typeof a,d:number):Point=>[p[0]+p[2]*d,p[1]+p[3]*d]
      pave(batch,[at(a,l),at(a,r),at(b,r),at(b,l)],lift,color,kind)
    }
    // Generic footway ribbons reach .175 m above the terrain at D03.
    strip(-3.25,3.25,.184,asphalt,kuRoadAsphalt)
    strip(3.25,3.45,.232,stone,20)
    strip(3.45,5.63,.226,paver,kuSidewalkPavers)
    strip(-.066,.066,.196,yellow,kuRoadPaint)
    strip(2.86,2.97,.198,white,kuRoadPaint)
    strip(-2.97,-2.86,.198,white,kuRoadPaint)
    // Traffic calming visible looking south from D03 and north from D05.
    // Measure offsets along the bend so paint stays between the edge lines.
    const run=Math.hypot(b[0]-a[0],b[1]-a[1])
    const patch=(u:number,v:number,l:number,r:number,h:number,color:Color,skew=0)=>{
      const corner=(t:number,d:number):Point=>{
        const w=t/run
        return [a[0]+a[2]*d+(b[0]-a[0]+(b[2]-a[2])*d)*w,
          a[1]+a[3]*d+(b[1]-a[1]+(b[3]-a[3])*d)*w]
      }
      pave(batch,[corner(u,l),corner(u,r),corner(v,r+skew),corner(v,l+skew)],h,color,kuRoadPaint)
    }
    if(i===4||i===11){
      const t=i===4?7:run-5
      for(let j=0;j<12;j++)patch(t,t+.44,-2.85+j*.475,-2.38+j*.475,.234,j%2?ink:yellow)
    }
    if(i===9||i===14||i===16){
      const start=i===9?.25:i===16?1.2:run-11
      patch(start,start+2.6,-2.85,2.85,.21,white)
      for(let j=0;j<6;j++)patch(start,start+2.6,-2.82+j*.96,-2.36+j*.96,.22,yellow,.36)
    }
    if(i>=3&&i<=12&&run>7){
      patch(1,1.68,3,3.24,.203,ink)
      for(let j=0;j<8;j++)patch(1.04+j*.08,1.064+j*.08,3,3.24,.212,steel)
    }
    if(i===5||i===12){
      for(let k=-3;k<3;k++)strip(k+.17,k+.63,.207,white,kuRoadPaint)
    }
  }
  const orange=new Color('#de591e')
  for(const p of cones){
    const b=tile(...p)
    tube(b,at(p,.183),at(p,.23),.235,ink,.235,4)
    tube(b,at(p,.23),at(p,.91),.158,orange,.027,8)
    tube(b,at(p,.54),at(p,.67),.104,white,.078,8)
  }
  for(const i of [13,14]){
    const [x,z,n,m]=avenue[i],[X,Z,N,M]=avenue[i+1]
    for(let j=0;j<17;j++){
      const t=j/17,a=x+(X-x)*t+6.65*(n+(N-n)*t),b=z+(Z-z)*t+6.65*(m+(M-m)*t)
      cluster(tile(a,b),at([a,b],.57),1.04,.7+.12*(j%3),1.17,green,i*17+j)
    }
  }
  for(const [a,b] of rails){
    for(const h of [.4,.76])line(a,b,h,.036,ink)
    tube(tile(...a),at(a),at(a,1.04),.061,ink,.06,7)
    for(const h of [.39,.75,.94])tube(tile(...a),at(a,h),at(a,h+.063),.065,yellow,.065,7)
    for(const h of [.4,.76])tube(tile(...a),at(a,h),at([(a[0]*3+b[0])/4,(a[1]*3+b[1])/4],h),.04,yellow,.04,6)
  }
  for(const [a,b,h] of edges){
    const [x,z]=a,[X,Z]=b,w=Math.hypot(X-x,Z-z),n=Math.ceil(w/2)
    for(let i=0;i<n;i++){
      const u=x+(X-x)*i/n,v=z+(Z-z)*i/n,d=(X-x)/n,e=(Z-z)/n
      const p:Point=[u,v],q:Point=[u+d,v+e],batch=tile(...p)
      if(x> -600){
        batch.quad(at(q,-.18),at(p,-.18),at(p,h),at(q,h),stone,[e*n/w,0,-d*n/w],20,8.2,w/n,h)
        for(let j=1;j<=8;j++)line(p,q,h+j*.19,.009,green)
      }
      batch.quad(at(p,-.18),at(q,-.18),at(q,h),at(p,h),stone,[-e*n/w,0,d*n/w],20,8.2,w/n,h)
      line(p,q,h,.095,steel)
      tube(batch,at(p,h),at(p,h+1.8),.041,green)
      for(let j=0;j<4;j++)line(p,q,h+.2+j*.51,.022,green)
      for(let j=1;j<9;j++){
        const s:Point=[u+d*j/9,v+e*j/9]
        tube(batch,at(s,h),at(s,h+1.74),.011,green,.011,3)
      }
    }
  }
  // Red pavers at the high court, grey pedestrian spine and five bollards.
  const path:Point[]=[[-703,488.6],[-683,493],[-663,504],[-641,509],world(70,-6)]
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],batch=tile(a[0],a[1])
    const off=(p:Point,z:number):Point=>[p[0],p[1]+z]
    pave(batch,[off(a,-2),off(a,2),off(b,2),off(b,-2)],.127,paver,kuSidewalkPavers)
    pave(batch,[off(a,-6),off(a,-2),off(b,-2),off(b,-6)],.123,brick,kuPlazaRunningBond)
  }
  for(const a of exitStops){
    tube(tile(...a),at(a),at(a,.51),.24,steel,.19,8)
  }
  const [sx,sz]=exitSign,sy=ground(sx,sz)+.37
  const sign=new Wall(tile(sx,sz),[sx,sy,sz-.33],[sx,sy,sz+.33],[-1,0,0],2)
  sign.round(.33,0,-.6,1.34,.032,.032,steel)
  sign.fixture(0,.66,.61,1.4,.01,.056,white)
  sign.surface(0,.66,.98,1.4,new Color('#154693'),.063,6)
  sign.surface(.14,.58,1.155,1.23,white,.071,6)
  sign.face([[.09,1.19],[.27,1.05],[.27,1.32],[.09,1.2]],.072,white)
  lettering(sign,'출 구',.088,.71,.167,.071,true)
  // Island behind the exit sign, leaving the grey walk open between beds.
  for(const [x,z,n] of [[-699,485.3,6],[-696,494,9],[-679,500,8],[-675,487,8]]){
    for(let j=0;j<n;j++){
      const p:Point=[x+j*.84,z+Math.sin(j*2)*.46]
      cluster(tile(...p),at(p,.64),1.1,.89,1.08,green,j+29)
    }
  }
  for(const [x,z,h] of trees){
    const base=at([x,z])
    hallTree(tile(x,z),base,h,Math.abs(Math.round(z*11)))
    if(z>515&&z<535||z>580&&z<600||x> -600&&z>=630)for(let j=0;j<4;j++){
      const a=x+1.9*j
      cluster(tile(x,z),[x+Math.cos(a)*1.6,base[1]+h*(.47+.095*j),z+Math.sin(a)*1.6],
        1.73,1.39,1.67,new Color(j%2?'#485f32':'#354f37'),j+Math.round(z))
    }
  }
  for(const [u,v,w] of [[2,4,7],[1,11,6],[3,28,4],[9,-14,8],[14,-18,8],[32,-51,6],[34,-39,5]]){
    for(let j=0;j<w;j++){
      const pt=world(u+Math.sin(j*3),v+j*.72)
      cluster(tile(...pt),at(pt,.44),1.13,.64,.98,green,j+36)
    }
  }
  for(const [u,v] of [[-694.5,485.58],[-678.4,492],world(-.6,2),world(6,-10)]){
    const pt:Point=[u,v]
    tube(tile(...pt),at(pt),at(pt,3.8),.052,steel)
    tube(tile(...pt),at(pt,3.8),at(pt,4.05),.09,white,.21)
    tube(tile(...pt),at(pt,4.05),at(pt,4.12),.25,steel)
  }
  // D03. The pole sits within the end of the existing picnic-table footprint.
  const post=world(6,-29.68),poleBatch=tile(...post)
  tube(poleBatch,at(post),at(post,4.24),.055,steel,.045,7)
  tube(poleBatch,at(post,4.24),at(world(6.46,-29.68),4.24),.078,steel,.078,6)
  for(const side of [-1,1]){
    const tip=world(6,-29.68+side*.64)
    tube(poleBatch,at(post,3.53),at(tip,3.53),.017,steel,.017,4)
    const fabric=(t:number,right:boolean):Vertex=>{
      const bend=Math.sin(t*Math.PI)
      const [x,z]=world(6-.23*bend,-29.68+side*(.33-.15*t)+(.285-.135*t)*(right?1:-1))
      return [x,height(...post)+3.52-t*1.86,z]
    }
    for(let j=0;j<sections;j++){
      const a=j/sections,b=(j+1)/sections
      poleBatch.quad(fabric(a,false),fabric(b,false),fabric(b,true),fabric(a,true),
        white,[-.84,0,.543],15,printStyle(poleBatch.scienceSignBase,'pennant',j),1,1)
    }
  }
  const table=face(ctx,[6,-29],[6,-33],height(...world(6,-31)),2)
  const timber=new Color('#876854')
  for(let j=0;j<5;j++)table.fixture(.6,3.4,.78,.86,-.4+j*.16,-.25+j*.16,timber)
  for(const z of [-.86,.86]){
    for(const offset of [-.16,.006])table.fixture(.6,3.4,.38,.46,z+offset,z+offset+.154,timber)
    for(const x of [1,3]){
      table.fixture(x,x+.075,.295,.38,Math.min(0,z)-.12,Math.max(0,z)+.12,ink)
      table.fixture(x,x+.075,-.15,.31,z-.045,z+.045,ink)
    }
    for(const x of [1,3])table.fixture(x,x+.075,-.15,.78,z*.45-.04,z*.45+.04,ink)
  }
}

// The environmental laboratory retains the common footprint, collision and
// roof. Wrap the street elevations only, clear of the generic window trim.
export function drawLab({geo,tile,pave}:ScienceContext){
  const lab=geo.data.buildings.find(b=>b[4]==='환경실험관')
  if(!lab)return
  const r=lab[5][0],base=geo.rawHeight(-683.25,608.9)-.24
  const render=new Color('#a59d90'),rust=new Color('#824439'),pane=new Color('#3e504d')
  for(const i of [2,4,6]){
    const x=r[i],z=r[i+1],X=r[i+2],Z=r[i+3],w=Math.hypot(X-x,Z-z)
    const f=new Wall(tile(x,z),[x,base,z],[X,base,Z],[(z-Z)/w,0,(X-x)/w],lab[0])
    f.fixture(0,w,-1.9,lab[0]+.08,.01,.125,render,20,8.2)
    for(let j=0;j<4;j++){
      const y=j*3.4
      f.surface(0,w,y+.84,y+.94,rust,.143,6)
      f.glass(1.18,w-1.23,y+1.04,y+(i===4?1.87:2.45),pane,1,.155,.18)
      for(let k=3.6;k<w-1;k+=3.6)f.fixture(k,k+.17,y+.06,y+3.36,.17,.29,render)
    }
    if(i===6){
      f.glass(2.9,5.4,.08,2.36,ink,1,.24,.2)
      f.fixture(2.45,5.9,2.51,2.66,.13,1.21,steel)
    }
  }
  pave(tile(-679,596),[[-680,595],[-676,593],[-673,597],[-678,599]],.11,paver,kuSidewalkPavers)
  const [[ax,az],[bx,bz]]=labScreen
  const wall=new Wall(tile(-683,589),[ax,0,az],[bx,0,bz],[.789,0,-.614],2)
  for(let i=0;i<11;i++){
    const y=geo.meshHeight(-678-i*.614,594-i*.789)
    wall.fixture(i,i+1,y-.25,y+1,0,.17,stone)
    wall.fixture(i,i+1,y+1,y+2.29,0,.11,rust)
    wall.fixture(i,i+.055,y+.98,y+2.31,.11,.15,steel)
  }
  // D08 red screen, concrete sill and the service-side return.
  wall.fixture(.08,11.1,geo.meshHeight(ax,az)+2.28,geo.meshHeight(ax,az)+2.36,0,.21,steel)
  for(let i=0;i<5;i++){
    const x=-678.6-i*1.33,z=593.8-i*1.72,y=geo.meshHeight(x,z)
    const canopy=tile(x,z)
    const fork:Vertex=[x,y+2.65,z]
    tube(canopy,[x,y-.18,z],fork,.13,ink,.088,6)
    for(const side of [-1,1]){
      const tip:Vertex=[x+side*.85,y+4.22+i%2,z-side*.65]
      tube(canopy,fork,tip,.085,ink,.032,5)
      cluster(canopy,tip,1.96,1.78,1.78,new Color(side>0?'#34492d':'#486032'),101+i+side*6)
    }
    cluster(canopy,[x,y+.65,z],.93,.83,1.07,green,i+71)
  }
  const poles:Vertex[]=[]
  for(const [x,z] of linePoles){
    const y=geo.meshHeight(x,z)
    const batch=tile(x,z)
    if(z!==496.12){
      tube(batch,[x,y,z],[x,y+10.4,z],.16,steel,.104,9)
      for(let j=0;j<6;j++)tube(batch,[x,y+.35+j*.15,z],[x,y+.5+j*.15,z],.165,j%2?yellow:ink,.165,8)
      for(const dx of [-1,0,1])tube(batch,[x+dx,y+9.4,z],[x+dx,y+9.68,z],.075,paver,.064,6)
      if(z===644||z===542||z===425){
        tube(batch,[x-.33,y+6.3,z],[x-.33,y+7.25,z],.32,steel,.32,10)
        tube(batch,[x,y+5.6,z],[x+1.27,y+5.96,z],.049,steel)
        tube(batch,[x+1.22,y+5.96,z],[x+1.86,y+5.96,z],.124,paver)
      }
    }
    for(const h of [7.5,9.4])tube(batch,[x-1.2,y+h,z],[x+1.2,y+h,z],.053,ink)
    const last=poles.at(-1)
    if(last)for(const [offset,h] of [[-1,9.4],[0,9.4],[1,9.4],[-.46,7.5],[-.25,7.5]]){
      const point=(k:number):Vertex=>[last[0]+(x-last[0])*k+offset,last[1]+(y-last[1])*k+h-2.2*k*(1-k),last[2]+(z-last[2])*k]
      for(let k=0;k<4;k++)tube(batch,point(k/4),point((k+1)/4),.016,ink,.016,3)
    }
    if(z===644||z===565||z===425){
      for(const dh of [0,.15,.24]){
        const mid:Vertex=[x+3.5,y+6.2+dh,z-1.5]
        tube(batch,[x,y+7+dh,z],mid,.019,ink,.019,4)
        tube(batch,mid,[z===425?-580:-582,y+6.9+dh,z-3],.019,ink,.019,4)
      }
    }
    poles.push([x,y,z])
  }
  for(let j=0;j<10;j++){
    const x=-593.5,z=541+j*5,y=geo.meshHeight(x,z)
    const batch=tile(x,z)
    tube(batch,[x,y-.1,z],[x,y+5,z],.064,steel,.044)
    cluster(batch,[x,y+.46,z],1.04,.63,2.6,green,j+91)
    for(const sign of [-1,1]){
      tube(batch,[x,y+2.1,z],[x+.42,y+5.4,z+sign*.89],.053,steel,.02,5)
      cluster(batch,[x+.31,y+5.3,z+sign*.83],.94,1.54,1.08,green,j+120+sign)
    }
  }
}

export function courtside(ctx:ScienceContext){
  const {tile,geo}=ctx
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const point=(u:number,v:number,h=0):Vertex=>{
    const [x,z]=world(u,v)
    return [x,(surface(x,z,0,'walk',ground)??ground(x,z))+h,z]
  }
  const basalt=new Color('#747470'),sand=new Color('#ceb89b')
  const bay=face(ctx,[11.05,-18],[11.05,-36],32.12,3)
  bay.fixture(0,18,-1,2.89,-1.89,0,basalt,20,8.2)
  bay.fixture(-.08,18.08,2.89,3,-1.94,.05,stone)
  for(let h=.23;h<3;h+=.35)bay.surface(0,18,h,h+.02,ink,.018,6)
  for(let j=0;j<12;j++){
    const a=world(9.4+j*.41,-37.6)
    cluster(tile(...a),[a[0],35.28,a[1]],.74,.62,.92,green,j+16)
  }
  const side=face(ctx,[12.9,-9.4],[0,-9.4],31.13,4)
  side.fixture(0,12.9,-.1,2.6,-1.3,0,basalt,20,8.2)
  side.fixture(0,12.9,2.6,2.72,-1.4,.04,stone)
  // D04: pine crowns break the skyline over the retaining wall. These
  // trunks are rooted on its already solid cap, outside the stair flights.
  for(const [u,h] of [[1.4,4.1],[5.6,3.25],[9.9,3.8]]){
    const b=tile(...world(u,-10))
    const crown=(a:number,d:number,rise:number):Vertex=>{
      const [x,z]=world(u+a,-10+d)
      return [x,33.85+rise,z]
    }
    tube(b,crown(0,0,-.12),crown(.32,.02,h),.146,ink,.06,7)
    for(let j=0;j<7;j++){
      const angle=j*2.4+u,r=1.56-.17*j
      const tip=crown(.32+r*Math.cos(angle),r*Math.sin(angle),h*(.57+.071*j))
      tube(b,crown(.17,0,h*.46),tip,.054,ink,.018,5)
      cluster(b,tip,1.15,.51,1.06,green,127+j+Math.round(u*10))
    }
  }
  // Low hedges and the red-brown strip run parallel to the south side
  // of the lower steps. Keep the edge bollards and the 4.1 m flight open.
  const copper=new Color('#895442')
  for(let i=0;i<15;i++){
    const v=-1.73+i*.62
    for(const [j,u] of [-3.62,-2.58,-1.48].entries()){
      const [x,y,z]=point(u,v)
      const b=tile(x,z)
      cluster(b,[x,y+.42+j*.08,z],.65,.49,.62,j===1?copper:green,240+i*3+j)
      if(j===0)tube(b,point(-4.32,v-.31,.14),point(-4.32,v+.31,.14),.092,stone,.092,4)
    }
  }
  for(const x of [7.93,11.02]){
    const batch=tile(...world(x,-31))
    for(const [a,b,y,h] of [[29,32,32.12,33.56],[32,33,33.56,33.56],[33,36,33.56,35]]){
      const at=(v:number,H:number):Vertex=>{
        const [X,Z]=world(x,-v)
        return [X,H,Z]
      }
      batch.quad(at(a,32),at(b,32),at(b,h+.36),at(a,y+.36),basalt,[-.84,0,.543],21,8.64)
      if(x===11.02){
        const [X,Z]=world(x+.49,-(a+b)/2)
        cluster(batch,[X,(y+h)/2+.39,Z],.63,.54,.76,green,123+a)
      }
      tube(batch,at(a,y+.36),at(b,h+.36),.087,paver,.087,5)
    }
  }
  // Wide planters double as seats on either side of the narrow stairs.
  for(let i=0;i<5;i++){
    const w=face(ctx,[-2.4+i*.8,38.8],[-2.4+i*.8,34.05],28.55,2)
    w.fixture(0,4.75,-.06,.3*(1+i),-.81,0,sand,20)
    w.fixture(0,4.75,.3*(1+i),.3*(1+i)+.045,-.81,.03,paver)
    if(i===1||i===4)for(let j=0;j<7;j++)
      cluster(tile(...world(-2+i*.8,35)),point(-2+i*.8,35+j*.5,.26),.43,.35,.4,new Color('#814e41'),44+i*7+j)
  }
  for(const [u,v,h] of pines){
    const batch=tile(...world(u,v))
    tube(batch,point(u,v),point(u,v,h*.78),.12,ink,.047)
    for(let i=0;i<10;i++){
      const angle=i*2.4,s=h*(.28-.017*i)
      const top=point(u,v,h*(.52+.052*i))
      top[0]+=s*Math.sin(angle);top[2]+=s*Math.cos(angle)
      tube(batch,point(u,v,h*.4),top,.056,ink,.017,3)
      cluster(batch,top,h*.155,h*.093,h*.148,green,i+14)
    }
  }
  for(const [u,v,n] of [[-1,-1,12],[-2,8,10],[-2.4,-11,5],[1,25,6],[12,-34,12],[5,-38,7],[7,-36,5]]){
    for(let i=0;i<n;i++){
      const a=u+Math.cos(i*2.8)*.72,b=v+i*.63
      cluster(tile(...world(a,b)),point(a,b,.34),.79,.49,.81,green,i+71)
    }
  }
  for(const [u,v] of stairStops){
    const [x,y,z]=point(u,v)
    tube(tile(x,z),[x,y-.04,z],[x,y+.43,z],.186,basalt,.16,8)
  }
  const [x,y,z]=point(-4.9,-.77)
  const sign=face(ctx,[-4.9,-.45],[-4.9,-1.09],y-.68,2)
  tube(tile(x,z),[x,y,z],[x,y+1.73,z],.03,steel)
  sign.disc(.32,1.6,.04,.276,new Color('#b42b2b'))
  sign.disc(.32,1.6,.05,.225,new Color('#314c81'))
  sign.face([[.17,1.79],[.51,1.46],[.47,1.42],[.13,1.75]],.065,new Color('#b42b2b'))
}
