import type {Point} from './ku-sci-d-layout'
const road:Point[]=[[-708.9,490],[-708.6,495.1],[-707.3,506.5],[-705.5,519.1],[-704.5,528.2],[-703.3,539.4],[-701,544.6],[-699.45,552.6],[-698.7,555.5],[-697.8,558],[-695.7,561.2],[-677.1,582.5],[-668.7,596.6],[-661.4,609.2],[-652.6,628.7],[-641,653],[-639.6,656],[-635.6,664.5]]
export const avenue=road.map(([x,z],i)=>{
  const [a,b]=road[Math.max(i-1,0)],[c,d]=road[Math.min(i+1,road.length-1)],w=Math.hypot(c-a,d-b)
  return [x,z,(d-b)/w,(a-c)/w] as const
})
// D06 and D09: cones sit just inside the white edge stripe.
export const cones:Point[]=[12,13,14,16].flatMap(i=>{
  const [x,z,n,m]=avenue[i],[X,Z,N,M]=avenue[i+1]
  return (i===12||i===16?[.12,.72]:[.12,.42,.72]).map((t):Point=>[
    x+(X-x)*t+2.69*(n+(N-n)*t),z+(Z-z)*t+2.69*(m+(M-m)*t)])
})
export const rails:[Point,Point][]=[]
for(let i=3;i<13;i++){
  if([4,5,8,9,12].includes(i))continue
  const [x,z,n,m]=avenue[i],[X,Z,N,M]=avenue[i+1]
  const count=Math.ceil(Math.hypot(x-X,z-Z)/1.65)
  const at=(j:number):Point=>[x+3.37*n+(X-x+3.37*(N-n))*j/count,z+3.37*m+(Z-z+3.37*(M-m))*j/count]
  for(let j=0;j<count;j++)if(!(i===10&&j===0)&&!(i===11&&j>=6))rails.push([at(j),at(j+1)])
}
export const edges:[Point,Point,number][]=[
  // Public side of 22-gil. The hill kit owns the retaining wall at 474–516.
  [[-596.2,429.2],[-594.1,451.25],1.52],
  [[-594,458],[-593.8,464],1.28],
  [[-594.222,516.216],[-592.3,523],1.78],
  [[-592.3,523],[-591.9,536],1.3],
  [[-592.6,574],[-592.2,601],.64],
  [[-592.2,601],[-591.7,637],.46],
  [[-591.7,637],[-591.1,667],.32],
  [[-629,610],[-633,625],1.35],[[-633,625],[-629,650],1.6],
]
export const trees:[number,number,number][]=[
  [-689,486.1,8.9],[-685,486,8],[-690,496,7],[-679,501,8],[-674,493,10],
  [-659,511,7],[-660,518,6],[-672,523,7],[-692,521,9],[-694,531,11],
  [-680,557,4],[-676,562,4.5],[-671,567,4],[-668,579,4],[-668,574,4],
  [-599,431,7],[-599,440,8.5],[-598,447,9],[-598,461,7],
  [-595,479,9],[-595,488,8],[-595,496,9],[-595,511,10],[-594,528,7],
  [-594,589,6],[-595,599,8],[-594,606,10],[-595,613,9],[-594,622,8],
  [-594,630,10],[-594,638,9],[-593,645,10],[-594,652,8],[-593,661,7],
  [-596,641,11],[-595,648,9],[-593.3,656,9],[-595,664,8],
  [-654,607,7],[-651,614,8],[-648,621,9],[-644,628,9],[-640,635,10],[-636,642,10],
  [-676,590,10],[-681.4,586,9],[-684,592,10],[-681,597,8],[-671.6,604,10],
  [-634,618,11],[-630,629,10],[-630,637,11],[-629,646,10],[-626,656,11],
]

export const exitSign:Point=[-701.15,486.81]
export const exitStops=Array.from({length:5},(_,i):Point=>[-689.5,490.8+i*.89])
// Clear the centerline and parked cars. The hill mast at 496 joins these spans.
export const linePoles:Point[]=[
  [-596.8,396],[-595.4,425],[-593.76,450.3],[-593.45,478],[-593.625,496.12],
  [-592.68,519],[-591.63,542],[-591.86,565],[-591.46,594],
  [-590.91,619],[-590.6,644],[-590.31,664],
]
export const labScreen:[Point,Point]=[[-678,594],[-685,585]]
export const stairStops:Point[]=[-6.65,-4.9,-3.12].map(v=>[-5.26,v])
export const pines=[[1,-13,5.6],[4,-16,7],[6,-21,6],[10,-13,6],[3,29.5,5.2],[8,-39,8]]
const fixed=[...cones,exitSign,...exitStops,...linePoles,[-694.5,485.58],[-678.4,492]]
export function nearSegment(x:number,z:number,a:Point,b:Point,r:number){
  const dx=b[0]-a[0],dz=b[1]-a[1]
  const k=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)))
  return (x-a[0]-k*dx)**2+(z-a[1]-k*dz)**2<r*r
}
export const houseWalls=[
  [562.4,574.7,-584.55,1.23,0x514c4a],
  [576.6,587.4,-584.35,1.76,0x944f3d],
  [644,646.7,-583.65,1.25,0x514c4a],
  [651.8,653,-583.65,1.25,0x514c4a],
] as const
export function vergeBlock(x:number,z:number,r:number){
  if(x> -586&&x< -582&&houseWalls.some(([start,end,u])=>
    Math.hypot(x-u,z-Math.max(start,Math.min(end,z)))<r+.096))return true
  return nearSegment(x,z,...labScreen,r+.17)||edges.some(([a,b])=>nearSegment(x,z,a,b,r+.09))||
    rails.some(([a,b])=>nearSegment(x,z,a,b,r+.06))||
    trees.some(([a,b,h])=>(a-x)**2+(b-z)**2<(r+.024*h)**2)||
    fixed.some(([a,b])=>(a-x)**2+(b-z)**2<(r+.21)**2)
}
