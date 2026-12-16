import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Normal,Vertex} from './meshes'
import {tube} from './traffic-fixtures'
import {forestGrade,forestHalf,forestJunction,forestLength,forestPoint,forestTrees,gardenLamps,gardenRandom,trailLamps} from './ku-forest-layout'

const up:Normal=[0,1,0]
const greens=['#45602c','#617735','#486429','#749043','#395524'].map(c=>new Color(c))
const stone=['#80776a','#91897e','#b0a795','#807f76'].map(c=>new Color(c))
const metal=new Color('#30423d'),lampGlass=new Color('#ffedbd'),bark=new Color('#554538')
const path=new Color('#858682'),curb=new Color('#b8ad99'),mortar=new Color('#625e52')
type Point=[number,number]

// Uneven latitude rings for leafy masses, azaleas and split fieldstone.
export function cluster(batch:GeometryBatch,[x,y,z]:Vertex,w:number,h:number,d:number,
  color:Color,seed:number,kind=81,style=1.41){
  const rand=gardenRandom(seed),yaw=rand()*6.28
  function ring(j:number){
    return Array.from({length:7},(_,i):[Vertex,Normal]=>{
      const a=yaw+2*Math.PI*i/7,lat=(j/3-.5)*Math.PI
      const nx=Math.cos(a)*Math.cos(lat),nz=Math.sin(a)*Math.cos(lat),ny=Math.sin(lat)
      const r=j===0||j===3 ? 1 : .86+rand()*.33
      return [[x+w*nx*r,y+h*ny*r,z+d*nz*r],[nx,ny,nz]]
    })
  }
  let lower=ring(0)
  for(let j=1;j<=3;j++){
    const upper=ring(j)
    for(let i=0;i<7;i++){
      const k=(i+1)%7,[a,n]=lower[i],[b,m]=upper[i],[c,o]=upper[k],[e,p]=lower[k]
      batch.quad(a,b,c,e,color,[n,m,o,p],kind,style)
    }
    lower=upper
  }
}

function lantern(batch:GeometryBatch,[x,z]:Point,y:number){
  const at=(h:number):Vertex=>[x,y+h,z]
  for(const [a,b,r,q] of [[-.24,.12,.19,.19],[.12,.27,.17,.105],[.27,.87,.096,.073],
    [.87,3.21,.062,.045],[3.19,3.29,.08,.115],[3.29,3.36,.13,.16],[3.78,3.85,.27,.25],
    [3.85,4.05,.25,.033],[4.04,4.15,.045,.01]])tube(batch,at(a),at(b),r,metal,q,8)
  tube(batch,at(3.36),at(3.78),.14,lampGlass,.212,6)
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3,c=Math.cos(a),s=Math.sin(a)
    tube(batch,[x+.15*c,y+3.35,z+.15*s],[x+.224*c,y+3.8,z+.224*s],.016,metal,.016,5)
  }
}

export function drawForest(batch:GeometryBatch,geo:Geography){
  const rand=gardenRandom(9405)
  const v=(s:number,u:number,y:number):Vertex=>{
    const [x,z]=forestPoint(s,u)
    return [x,y,z]
  }
  const terrain=(s:number,d:number)=>geo.meshHeight(...forestPoint(s,d))
  const edge=forestHalf
  const n=180
  for(let i=0;i<n;i++){
    const a=i*forestLength/n,b=(i+1)*forestLength/n,s=(a+b)/2
    const ya=forestGrade(a),yb=forestGrade(b)
    batch.quad(v(a,-edge,ya),v(b,-edge,yb),v(b,edge,yb),v(a,edge,ya),path,up,47,13.31)
    for(const side of [-1,1]){
      const d=side*edge,inset=d-side*.105
      const open=forestJunction(s,side)||s<1.5||s>forestLength-1.6
      const normal:Normal=[.754*side,0,.657*side]
      const mount=(t:number,y:number)=>Math.max(y+(open?0:.065),terrain(t,d)+.034)
      const topA=mount(a,ya),topB=mount(b,yb)
      batch.quad(v(a,d,topA),v(b,d,topB),v(b,d,Math.min(yb,terrain(b,d))-.3),v(a,d,Math.min(ya,terrain(a,d))-.3),mortar,normal,20)
      if(open)continue
      batch.quad(v(a,inset,ya+.06),v(b,inset,yb+.06),v(b,d,yb+.06),v(a,d,ya+.06),curb,up,20)
      batch.quad(v(a,inset,ya),v(b,inset,yb),v(b,inset,yb+.06),v(a,inset,ya+.06),stone[i%4],normal,20)
      const h=(ya+yb)*.5,high=(topA+topB)*.5
      const rows=Math.ceil((high-h)/.31)
      if(high-h>.16)for(let j=0;j<rows;j++){
        cluster(batch,v(s+(j%2?.07:0),d,h+(j+.5)*(high-h)/rows),.35,.21,.31,stone[Math.floor(rand()*4)],i*67+j,73,0)
      }
      if(i%2===0 && !(side>0 && (Math.abs(s-21)<2.35 || Math.abs(s-80.35)<2.12))){
        const reach=side*(1.63+rand()*.35)
        cluster(batch,v(s,reach,terrain(s,reach)+.27),.67,.39+rand()*.38,.67,greens[i%5],i+193)
      }
      for(let j=0;j<4;j++){
        const t=a+rand()*(b-a),u=side*(.78+rand()*.31),y=forestGrade(t)+.012
        batch.tri(v(t-.042,u,y),v(t+.036,u+.021,y+.004),v(t+.015,u-.025,y),stone[(i+j)%4],up,6)
      }
    }
  }
  for(const s of trailLamps)lantern(batch,forestPoint(s,1.35),Math.max(forestGrade(s),terrain(s,1.35)))
  for(const p of gardenLamps)lantern(batch,p,geo.meshHeight(...p))
  for(const {x,z,h,seed} of forestTrees(geo)){
    const y=geo.meshHeight(x,z),random=gardenRandom(seed*312),phase=random()*6.28
    const at=(a:number,r:number,t:number):Vertex=>[x+Math.sin(a)*r,y+h*t,z+Math.cos(a)*r]
    const fork=at(phase,.32,.31)
    tube(batch,[x,y-.42,z],fork,.024*h,bark,.015*h,8)
    for(let j=0;j<5;j++){
      const a=phase+j*2.4,span=h*(.18+random()*.12)
      const mid=at(a,span*.46,.4+random()*.12),tip=at(a,span,.55+random()*.22)
      tube(batch,fork,mid,h*.011,bark,h*.006,6)
      tube(batch,mid,tip,h*.006,bark,.022,5)
      cluster(batch,tip,h*.23,h*.18,h*.23,greens[(seed+j)%5],seed*10+j)
    }
    cluster(batch,at(phase,.4,.82),h*.29,h*.195,h*.29,greens[seed%4],seed*31)
  }
}
