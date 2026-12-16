import {drawEastApproach} from './ku-natural-01'
import {Color} from 'three'
import {tube} from './traffic-fixtures'
import {cluster} from './ku-forest'
import type {ScienceContext} from './ku-sci-types'
import {eastMirror,gate,gateNeighbors,axes,segment,monument,posts,planters,type Point} from './ku-sci-f-layout'
import {frame,white,black,stone,metal,silver,brick,red,glass,yellow,asphalt,joint} from './ku-sci-f-shapes'

export function drawGates({geo,tile,pave,buildingTile}:ScienceContext){
  const batch=tile(...gate.at(0,0)),ground=(p:Point)=>geo.meshHeight(...p)
  const center=ground(gate.at(0,0))
  const f=frame(batch,gate.at,center)
  const rock=new Color('#958f86')
  for(const a of [-6.53,5.36]){
    const h=ground(gate.at(a,0))
    const {box:stoneBox,bar,vertex:v}=frame(batch,(u,d)=>gate.at(a+(u-a)*.84,d),h-.12)
    const box=(l:number,r:number,d:number,e:number,y:number,t:number,c:Color,k:number)=>
      stoneBox(.84*l,.84*r,d,e,y,t,c,k,8.64)
    box(a-1,a+1,-1,1,-.3,.71,stone,21)
    box(a-.86,a+.86,-.86,.86,.71,4.22,joint,21)
    for(let j=0;j<16;j++){
      const y=.71+j*.22
      for(let i=0;i<3;i++){
        const u=a-.875+i*.585
        box(u,u+.575,-.89,.89,y,y+.214,(j+i)%3===0?stone:rock,21)
      }
    }
    for(const du of [-.73,.73])for(const d of [-.73,.73]){
      const u=a+du
      box(u-.29,u+.29,d-.29,d+.29,.7,3.44,stone,21)
      for(const y of [1.46,2.44,3.43]){
        box(u-.36,u+.36,d-.36,d+.36,y,y+.115,white,21)
        for(let j=0;j<4;j++){
          const w=.36-.045*j
          box(u-w,u+w,d-w,d+w,y+.115+j*.058,y+.173+j*.058,stone,21)
        }
      }
      for(const s of [-1,1])bar(v(u+s*.31,d+Math.sign(d)*.33,3.52),v(u,d+Math.sign(d)*.33,3.83),.05,white)
    }
    box(a-.99,a+.99,-.99,.99,4.22,4.37,stone,21)
    for(let i=0;i<7;i++)box(a-.96+i*.28,a-.79+i*.28,-1.04,1.04,4.37,4.46,white,21)
    for(let i=1;i<10;i++){
      const y=ground(gate.at(Math.sign(a)*5.55,i*1.8))
      const p=frame(batch,(u,d)=>gate.at(u-a+Math.sign(a)*5.55,d),y)
      p.box(a-.18,a+.18,i*1.8-.91,i*1.8+.91,-.26,1.36,joint,21)
      p.box(a-.24,a+.24,i*1.8-.91,i*1.8+.91,1.36,1.47,stone)
    }
  }
  const foliage=[new Color('#505c39'),new Color('#736d44'),new Color('#384e32')]
  for(const sign of [-1,1])for(let i=0;i<16;i++){
    const [x,z]=gate.at(sign*(6.28+.16*Math.sin(i)),2+i*.93)
    cluster(tile(x,z),[x,ground([x,z])+1.48,z],.75,.54+.23*Math.cos(i),.87,foliage[i%3],242+i*sign)
  }
  for(const {l,r,a,b,levels} of gateNeighbors){
    const height=levels*3.1,wall=l>0?new Color('#b47563'):new Color('#d2cbc4')
    f.box(l,r,a,b,-1,height,wall,21)
    f.box(l-.1,r+.1,a-.1,b+.1,height,height+.2,joint)
    const side=l>0?f.face(l,b,l,a):f.face(r,a,r,b)
    const front=f.face(l,a,r,a)
    for(const face of [side,front]){
      const count=Math.floor(face.width/3.25),bay=face.width/count
      for(let i=0;i<count;i++){
        for(let j=0;j<levels;j++){
          const x=i*bay+.63,y=1.27+j*3.1
          face.fixture(x-.1,x+bay-1.16,y-.11,y+1.35,0,.06,metal)
          face.glass(x,x+bay-1.26,y,y+1.25,glass,1,.077,.28)
          face.fixture(x-.14,x+bay-1.12,y-.18,y-.09,-.01,.19,stone)
        }
      }
    }
    if(l<0){
      f.box(l,r,a-.4,a,-.35,3.26,metal)
      for(let j=0;j<10;j++)f.box(l+.34*j,l+.34*j+.13,a-.67,a-.4,3.35,height,red)
    }
  }
  function mirror(origin:Point,angle:number){
    const b=tile(...origin),m=frame(b,axes(...origin,angle).at,ground(origin)),v=m.vertex
    m.bar(v(0,0,0),v(0,0,1.68),.046,red)
    tube(b,v(0,0,1.8),v(0,-.09,1.8),.51,yellow,.5,22)
    tube(b,v(0,-.09,1.8),v(0,-.16,1.8),.476,silver,.001,22)
    // Convex cap with radially varying normals inside the safety rim.
    const rim=(a:number)=>v(.455*Math.cos(a),-.164,1.8+.455*Math.sin(a))
    for(let i=0;i<24;i++){
      const step=Math.PI/12,a=(i+.5)*step
      const u=.39*Math.cos(a),up=.39*Math.sin(a),out=Math.sqrt(1-.39**2)
      b.tri(v(0,-.244,1.8),rim(i*step),rim((i+1)*step),silver,
        [u*Math.cos(angle)-out*Math.sin(angle),up,u*Math.sin(angle)+out*Math.cos(angle)],22,3)
    }
    m.box(-.17,.17,-.11,0,.42,1.38,yellow)
    m.box(-.17,.17,-.115,0,1.08,1.39,red)
  }
  mirror(gate.at(4.02,-1.15),-.62)
  mirror(eastMirror,1.47)
  function lane(a:Point,b:Point){
    const edge=segment(a,b),L=edge.length,bat=tile(...a)
    const strip=(l:number,r:number,t:number,q:number,h:number,c:Color,k:number)=>
      pave(bat,[edge.at(t,l),edge.at(q,l),edge.at(q,r),edge.at(t,r)],h,c,k)
    strip(-3.3,3.3,0,L,.187,asphalt,47)
    strip(-4.57,-3.3,0,L,.207,brick,49)
    strip(3.3,4.68,0,L,.245,stone,49)
    for(const d of [-3.29,3.19])strip(d,d+.12,0,L,.25,white,48)
    return strip
  }
  for(const [a,d] of [[4.9,9],[-5.12,14.6]]){
    const [x,z]=gate.at(a,d),y=ground([x,z])
    const b=frame(batch,gate.at,y)
    b.bar(b.vertex(a,d,0),b.vertex(a,d,4.86),.053,metal)
    b.bar(b.vertex(a-.39,d,4.48),b.vertex(a+.39,d,4.48),.045,metal)
    for(const u of [a-.34,a+.34]){
      b.box(u-.11,u+.11,d-.11,d+.11,4.07,4.45,white,22)
      b.box(u-.14,u+.14,d-.14,d+.14,4.45,4.55,metal)
    }
  }
  const strip=lane(gate.at(-1.1,-8),gate.at(-1.1,24))
  for(const d of [-3,-.09,.09,3])strip(d,d+.094,4,29,.2,yellow,48)
  for(const [u,w,offset] of [[4.07,.431,0],[22.5,.208,1.05]]){
    for(let i=0;i<14;i++)strip(offset+(i-7)*w,offset+(i-6)*w,u,u+1.12,.249,i%2?black:yellow,48)
  }
  lane(gate.at(-1.1,23.95),[-677.3,774.9])
  const approach=lane([-677.3,774.9],[-702.5,788.7])
  approach(2.1,4.65,0,28.7,.255,brick,49)
  approach(2,2.1,0,28.7,.262,white,48)
  for(let j=0;j<6;j++)approach(-2.75+j*.88,-2.36+j*.88,5.1,7.6,.217,white,48)
  const curb=lane([-702.5,788.7],[-752,817.3])
  curb(1.9,4.73,0,54,.255,brick,49)
  curb(1.81,1.94,0,54,.263,white,48)
  for(let j=0;j<7;j++)curb(-2.6+j*.7,-2.25+j*.7,50,52,.22,white,48)
  drawEastApproach({geo,tile,pave,buildingTile})
  const east=tile(...monument)
  pave(east,[[-669,691],[-638,670],[-613,660],[-614,678],[-663,698]],.19,stone,60)
  // Curve away from the pedestrian exit before reaching D's east road.
  const path=segment([-670.1,693.1],[-640.1,674.3])
  const band=(a:number,b:number,l:number,r:number,h:number,c:Color,k:number)=>
    pave(east,[path.at(a,l),path.at(b,l),path.at(b,r),path.at(a,r)],h,c,k)
  band(0,path.length,-3,2.75,.224,asphalt,47)
  // Meet D on the campus side of the bend, leaving the exit paved for walkers.
  pave(east,[path.at(path.length,2.75),path.at(path.length,-3),[-636.1,672.3],[-638.7,665],[-641.7,671]],.226,asphalt,47)
  // F05–06: scored sidewalk, tactile guide and dark gutter along the curb.
  band(8,path.length,-4.76,-3.21,.237,stone,60)
  band(9,path.length,-3.37,-3.21,.252,joint,49)
  band(11,path.length,-4.09,-3.79,.26,new Color('#cfab72'),49)
  for(let t=9;t<path.length-.04;t+=.86)band(t,t+.023,-4.76,-3.37,.251,joint,49)
  for(const [x,z] of posts){
    const b=frame(tile(x,z),axes(x,z,1.04).at,ground([x,z]))
    b.box(-.245,.245,-.19,.19,.185,.59,stone)
    b.box(-.207,.207,-.231,-.197,.243,.543,yellow)
    for(const u of [-.134,.038])for(const h of [.262,.521])
      b.bar(b.vertex(u,-.245,h),b.vertex(u+.095,-.245,.393),.035,black)
  }
  band(0,path.length,-3.19,-3,.24,white,48)
  band(.8,7,-2.79,-2.68,.251,yellow,48)
  band(6.8,7.25,-2.82,2.71,.249,white,48)
  for(let i=0;i<6;i++)band(28,30.8,i*.87-2.53,i*.87-2.11,.251,white,48)
  for(const [x,z] of planters){
    const y=ground([x,z])+.13,r=.53
    const b=tile(x,z)
    tube(b,[x,y,z],[x,y+.63,z],r,joint,r,14)
    tube(b,[x,y+.63,z],[x,y+.65,z],r,white,.001,14)
    tube(b,[x,y+.51,z],[x,y+.56,z],r+.006,yellow,r+.006,14)
  }
  const [x,z]=monument,y=ground(monument)
  tube(east,[x,y-.1,z],[x,y+.27,z],3,metal,3,40)
  tube(east,[x,y+.27,z],[x,y+.28,z],3,metal,.001,40)
  tube(east,[x,y+.28,z],[x,y+1.42,z],.62,black,.62,24)
  cluster(east,[x,y+1.42,z],.63,.19,.63,metal,7,21)
  // Photo KU 2305. Fine circular joints intersect the radial stone cuts.
  for(const r of [1.42,2.21,2.96]){
    const point=(i:number):[number,number,number]=>[x+r*Math.cos(i*Math.PI/24),y+.286,z+r*Math.sin(i*Math.PI/24)]
    for(let i=0;i<48;i++)tube(east,point(i),point(i+1),.009,joint,.009,4)
  }
  for(let k=0;k<24;k++){
    const a=k*Math.PI/12
    const v=(r:number):[number,number,number]=>[x+r*Math.cos(a),y+.29,z+r*Math.sin(a)]
    tube(east,v(.67),v(2.98),.012,silver,.012,4)
  }
}
