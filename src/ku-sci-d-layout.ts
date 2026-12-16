import {parkingSurface} from './chamsari-infill-layout'
import {vergeBlock,stairStops,pines} from './ku-sci-d-verge'
import type {Building} from './geo'
import type {ScienceCut} from './ku-sci-types'

export type Point=[number,number]
type Height=(x:number,z:number)=>number
const c=.84,s=Math.sqrt(1-c*c)
export const world=(u:number,v:number):Point=>[-683.4+c*u+s*v,556.8-s*u+c*v]
export const local=(x:number,z:number):Point=>[c*(x+683.4)-s*(z-556.8),s*(x+683.4)+c*(z-556.8)]
export function rect(a:number,b:number,d:number,e:number):Point[]{
  return [[a,b],[d,b],[d,e],[a,e]]
}
// Clockwise on the map. The deep western canopy is open up to the glass line.
export const future:Point[]=[[5,0],[63,0],[63,5],[68,5],[68,17],[64,17],[64,21],[16,21],[16,17],[5,17]]
export const woo:Point[]=[[71,-25],[96,-25],[96,17],[82,17],[82,-.5],[71,-.5]]
export const jung:Point[]=[[8.4,24],[73,24],local(-596,541),local(-596,599),local(-649,599),[8.4,47]]
export const posts:Point[]=[[6,26],[3.85,30.95],[3.65,38.75],[3.45,47.15]]
export const campus=[future,woo,jung]

const old:[string,number,number,number][]=[
  ['우정정보관',-614.8,532.5,8],['미래융합기술관',-673.7,571.9,22],
  ['정보전산처',-598,587.2,20],['실험관',-603.5,537,8],['',-647.4,579.5,8],
]
export function replaces([,,,,name,rings]:Building){
  return old.some(([id,x,z,n])=>name===id&&rings.length===1&&rings[0].length===n&&
    rings[0].some((a,i)=>i%2===0&&x===a&&z===rings[0][i+1]))
}
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
export function cut(a:number,b:number,d:number,e:number):ScienceCut{
  const p=rect(a,b,d,e).map(([u,v])=>world(u,v))
  return {bounds:[p[0][0],p[1][1],p[2][0],p[3][1]],planes:p.map(([x,z],i)=>{
    const [X,Z]=p[(i+1)%4],nx=z-Z,nz=X-x
    return [nx,nz,x*nx+z*nz]
  })}
}
// Step the excavation back as the approach curves east at D03.
// The terrain painter clips road markings against these same openings.
export const courts=[[-5.36,-15,70,52],[1,-32,70,-15],[5,-42,25,-32]] as const
export function inCourt(u:number,v:number){
  return courts.some(([a,b,c,d])=>u>=a&&u<=c&&v>=b&&v<=d)
}
export const flights=[
  {u:-4.35,end:-1.95,left:-7,right:-2.9,base:30.05,top:31.13,n:6},
  {u:13,end:19,left:-7.6,right:-2.5,base:31.13,top:35,n:23},
  {north:true,u:29,end:32,left:8,right:11,base:32.12,top:33.56,n:9},
  {north:true,u:33,end:36,left:8,right:11,base:33.56,top:35,n:9},
  {u:-2.5,end:1.5,left:31,right:34,base:28.55,top:30.05,n:10},
  {u:-2.5,end:1.5,left:39,right:46,base:28.55,top:30.05,n:10},
]
export const stairXY=(f:typeof flights[number],a:number,b:number):Point=>f.north?[b,-a]:[a,b]
export function stairAt(u:number,v:number){
  return flights.find(f=>{
    const a=f.north?-v:u,b=f.north?u:v
    return a>=f.u&&a<f.end&&b>=f.left&&b<=f.right
  })
}
export function tread(f:typeof flights[number],u:number){
  return f.base+(f.top-f.base)*Math.min(f.n,1+Math.floor(f.n*clamp((u-f.u)/(f.end-f.u))))/f.n
}
export function floor(u:number,v:number,ground:Height){
  const [x,z]=world(u,v),raw=ground(x,z)
  const extension=Math.min((u-5)/3,(25-u)/4,(v+42)/5)
  const fade=clamp(Math.min((u+5.36)/.51,Math.max((u-1)/3,(v+15)/5),Math.max(extension,(v+32)/3),(52-v)/4,(70-u)/4))
  if(!fade)return raw
  const west=31.13+3.87*clamp((u-13)/6)-1.08*clamp((-1.95-u)/2.4)
  const north=32.12+Math.max(2.88*clamp((u-11)/2),1.44*clamp((u-7.87)/.13)*(clamp((-v-29)/3)+clamp((-v-33)/3)))
  const ramp=28.55+1.5*clamp((u+2.5)/4)
  const south=ramp+(28.55+1.5*clamp((u+4.7)/6.8)-ramp)*clamp((v-46)/2)
  const a=west+(north-west)*clamp((-v-9)/11)
  const b=a+(south-a)*clamp((v-1)/22)
  return raw+fade*(b-raw)
}
const lines=(list:number[])=>[...new Set(list)].sort((x,y)=>x-y)
export const us=lines([-5.36,-4.85,-3,0,1,2.1,3,4,5,7.3,7.87,8,10,11,13,16,21,25,27,38,50,60,66,70,...flights.filter(f=>!f.north).flatMap(f=>[f.u,f.end])])
export const vs=lines([-42,-37,-36,-33,-32,-29,-27,-20,-15,-10,-9,-1,0,1,5,12,17,21,23,27,36,48,52,...flights.filter(f=>!f.north).flatMap(f=>[f.left,f.right])])
export function surface(x:number,z:number,_previous:number,_mode:'walk'|'drive',terrain:Height){
  if(x> -595)return parkingSurface(x,z,terrain)
  if(x< -710||z<491||z>605)return
  const [u,v]=local(x,z)
  if(!inCourt(u,v))return
  const f=stairAt(u,v)
  if(f)return tread(f,f.north?-v:u)
  // Sample the same diagonal as the emitted triangles, including the DEM tie-in.
  const i=us.findIndex(a=>a>=u),j=vs.findIndex(a=>a>=v)
  if(i<1||j<1)return terrain(x,z)
  const a=us[i-1],b=us[i],d=vs[j-1],e=vs[j]
  const p=(u-a)/(b-a),q=(v-d)/(e-d)
  const B=floor(a,e,terrain),D=floor(b,d,terrain)
  return p+q<=1 ? floor(a,d,terrain)*(1-p-q)+B*q+D*p : floor(b,e,terrain)*(p+q-1)+B*(1-p)+D*(1-q)
}

export function touches(r:Point[],u:number,v:number,radius:number){
  let inside=false
  for(let i=0,j=r.length-1;i<r.length;j=i++){
    const [a,b]=r[j],[x,z]=r[i],dx=x-a,dz=z-b
    const t=clamp(((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz))
    if((u-a-t*dx)**2+(v-b-t*dz)**2<=radius**2)return true
    if((b>v)!==(z>v)&&u<a+(v-b)*dx/dz)inside=!inside
  }
  return inside
}
export function blocks(x:number,z:number,_y:number,r:number){
  if(x< -713||x> -582||z<395||z>668)return false
  if(vergeBlock(x,z,r))return true
  if(z<475||z>605)return false
  const [u,v]=local(x,z)
  if(stairStops.some(([a,b])=>(a-u)**2+(b-v)**2<(r+.186)**2))return true
  if(pines.some(([a,b])=>(a-u)**2+(b-v)**2<(r+.12)**2))return true
  if(u>=7.87-r&&u<=8+r&&v>=-37.1-r&&v<=-29+r)return true
  if(u>=4.98-r&&u<=7.02+r&&v>=-32.4-r&&v<=-29.6+r)return true
  if((u+4.9)**2+(v+.77)**2<(r+.03)**2||(u+.6)**2+(v-2)**2<(r+.052)**2)return true
  if(u>=11.05-r&&u<=12.94+r&&v>=-35.94-r&&v<=-18+r)return true
  if(u>=-.1-r&&u<=12.9+r&&v>=-10.7-r&&v<=-9.4+r)return true
  if(u>=-2.4-r&&u<=1.4+r&&v>=34.05-r&&v<=38.8+r)return true
  for(const f of flights)if(f.u===13||f.left===39){
    if(u>f.u-r&&u<f.end+r&&(Math.abs(v-f.left+.08)<r+.03||Math.abs(v-f.right-.08)<r+.03))return true
  }
  return (v>=46.3-r&&v<=47+r&&u>=6.15-r&&u<=8.4+r)||
    (v>=24-r&&v<=26.6+r&&u>=6.15-r&&u<=8.4+r)||
    (v>=37.35-r&&v<=38.95+r&&u>=5.76-r&&u<=6.25+r)||
    campus.some(ring=>touches(ring,u,v,r))||
    posts.some(([a,b])=>(a-u)**2+(b-v)**2<(r+.49)**2)
}
