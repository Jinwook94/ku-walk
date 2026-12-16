import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {laneAt} from './ku-pedestrian-lane-layout'
import {kuGateLaneBond,kuLaneCover,kuRoadPaint,kuRoadAsphalt} from './ku-street-materials'

type Point=[number,number]
type Pave=(p:Point[],lift:number,c:Color,kind:number)=>void
const grey=new Color('#b6b3ae'),pale=new Color('#bebbb8'),dark=new Color('#858381')
const sawCut=new Color('#938f8a')
const chalk=new Color('#e7e5d8'),brass=new Color('#d8aa3c'),iron=new Color('#655951')

// Southbound traffic sees a 3 and the bottom of the 0. The long dark
// resurfaced area covers the rest. Follow the bend even within each stroke.
function speedPaint(pave:Pave){
  const pt=(u:number,v:number)=>laneAt(110.72-v).point(-u)
  for(const h of [-.934,.756]){
    pave([pt(-1.78,h),pt(.23,h),pt(.23,h+.645),pt(-1.78,h+.645)],.217,new Color('#b76b70'),kuGateLaneBond)
  }
  const stroke=(x:number,y:number,a:number,b:number,rx:number,ry:number)=>{
    const edge=(angle:number,t:number)=>pt(x+(rx+t)*Math.cos(angle),y+(ry+t)*Math.sin(angle))
    const count=Math.ceil((b-a)*8)
    for(let j=0;j<count;j++){
      const left=a+(b-a)*j/count,right=a+(b-a)*(j+1)/count
      pave([edge(left,-.073),edge(left,.073),edge(right,.073),edge(right,-.073)],.232,chalk,kuRoadPaint)
    }
  }
  stroke(-.398,.648,-Math.PI/2,Math.PI+.12,.292,.645)
  stroke(-.398,-.644,-Math.PI-.06,Math.PI/2,.292,.645)
  stroke(.413,0,-Math.PI*.94,-Math.PI*.06,.292,1.292)
  // The new asphalt also clips the right edge of the numeral.
  pave([pt(-.07,-1.228),pt(1.917,-1.178),pt(1.998,1.53),pt(.82,1.681),pt(-.034,1.623)],.236,dark,kuRoadAsphalt)
}

// Measurements are visual estimates in map coordinates. Cross sections are
// separate convex polygons so the terrain fan never fills a re-entrant corner.
export const trench27=[
  [254.7,-509.58,-508.42],[251.1,-509.55,-508.47],[248.56,-509.44,-508.52],
  [244.56,-509.42,-508.35],[240.33,-509.69,-508.46],[235.54,-509.71,-508.08],
  [232.66,-509.96,-508.08],[230.91,-509.97,-508.13],[227.41,-509.78,-508.04],
  [224.17,-509.76,-508.59],[220.73,-509.77,-508.62],[219.17,-509.71,-508.41],
  [218.86,-509.9,-508.39],[216.04,-509.98,-508.62],[212.1,-510.06,-508.58],
  [210.3,-510.02,-508.54],[209.91,-509.62,-508.43],[206.37,-509.56,-508.36],
  [201.89,-509.27,-508.26],[199.7,-509.37,-508.24],[195.7,-510.1,-508.38],[192.44,-510.12,-508.41],
] as const

// x, z, radius, radial tread (otherwise diamond), painted collar
export const covers27=[
  [-509.48,253.39,.323,1,0],[-508.83,256.36,.316,0,0],[-510.68,243.56,.264,1,1],
  [-508.95,232.85,.324,0,0],[-509.55,231.61,.174,1,0],[-507.46,229.83,.262,0,1],
  [-509.08,201.44,.307,0,0],[-509.15,178.03,.319,1,0],[-509.39,166.84,.339,1,0],
  [-546.38,159.81,.293,1,0],[-545.79,261.52,.295,1,0],
] as const

export function roadwork27(batch:GeometryBatch,geo:Geography,pave:Pave){
  speedPaint(pave)
  for(let i=1;i<trench27.length;i++){
    const [z,l,r]=trench27[i-1],[b,u,v]=trench27[i]
    pave([[l,z],[u,b],[v,b],[r,z]],.221,i<3||i>=10&&i<16?grey:pale,kuRoadAsphalt)
    for(const [a,c] of [[l,u],[r,v]])
      pave([[a-.009,z],[c-.009,b],[c+.009,b],[a+.009,z]],.222,sawCut,kuRoadAsphalt)
  }
  for(const [z,x,end,w] of [[223.81,-508.78,-505.97,.92],[211.04,-508.94,-506.38,1.12],
    [198.37,-510.98,-508.75,.94],[181.32,-510.16,-506.88,.82]]){
    pave([[x,z],[end,z-.14],[end,z+w],[x,z+w+.041]],.225,pale,kuRoadAsphalt)
  }
  const cover=(x:number,z:number,r:number,radial:number,collar:number)=>{
    const pos=(u:number,v:number):Vertex=>[x+r*u,geo.meshHeight(x+r*u,z+r*v)+.242,z+r*v]
    if(collar)pave(Array.from({length:32},(_,i)=>[x+(r+.074)*Math.cos(i*Math.PI/16),z+(r+.074)*Math.sin(i*Math.PI/16)]),.233,brass,kuRoadPaint)
    const at=(n:number):Point=>[Math.cos(n*Math.PI/16),-Math.sin(n*Math.PI/16)]
    const center=pos(0,0)
    for(let i=0;i<32;i++){
      const a=at(i),b=at(i+1)
      batch.tri(center,pos(...a),pos(...b),iron,[0,1,0],kuLaneCover,radial,[[0,0],a,b])
    }
  }
  for(const [x,z,r,t,b] of covers27)cover(x,z,r,t,b)
  for(const [s,v,r] of [[56.91,.48,.282],[60.88,2.06,.323],[78.63,.41,.301]]){
    const [x,z]=laneAt(s).point(v)
    cover(x,z,r,1,0)
  }
}
