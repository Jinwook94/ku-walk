import type { GatePoint } from './ku-gate-inner-layout'

// Outer curb, plaza curb and woodland edge. Breaks in the rail coincide
// with the raised crossing and the Tiger Trail junction.
const sections:[number,number,number,number,number,number][]=[
  [-22.61,2.25,-14.53,2.17,-25,1.15],
  [-25.05,6.54,-17.72,6.69,-27.3,5.15],
  [-29.31,11.34,-22.36,11.66,-31.25,9.57],
  [-33.50,15.27,-26.45,15.54,-35.09,13.1],
  [-36.6,17.2,-32,22.8,-37.9,14.93],
  [-40.4,18.95,-38,25.55,-41.25,16.45],
  [-45.1,20,-44,26.9,-45.53,17.39],
  [-49,20.43,-49,27.4,-49,17.8],
  [-53,20.5,-53,27.5,-53,17.87],
  [-60,19.5,-60,27,-60,16.8],
  [-67,17.45,-67,25.45,-67,14.45],
  // Match the SK frontage at station 88 (depths 14.4, 6.4 and 17.4).
  [-71.3893,16.3531,-71.5132,24.3521,-71.3429,13.3534],
]
export const outer:GatePoint[]=sections.map(([a,b])=>[a,b])
export const inner:GatePoint[]=sections.map(([,,a,b])=>[a,b])
export const verge:GatePoint[]=sections.map(([,,,,a,b])=>[a,b])
export const westRails=[outer.slice(0,2),outer.slice(2,8),outer.slice(8,11),
  inner.slice(3,7),inner.slice(8,12)]
export const woodlandPaths:GatePoint[][]=[
  [[-32,-2],[-33,2],[-34.8,6.8],[-39,9.4],[-46.3,12.2],[-50.4,18]],
  [[-70,13.8],[-71,12.2],[-70.6,11.1],[-54.5,11.2],[-52,10.5],[-43,2],[-35,-1]],
]
export const westTrees=[
  [-28,18,5.4],[-31,23.8,6],[-37,27.8,5.3],[-40,30.5,6],[-43,30.4,5],[-47,31,4.3],
  [-33,28,6.1],[-25,22,5.3],[-75,32,5],[-74,37,4.7],[-74,42,5.4],[-74,47,5.1],
  [-56,15.1,6],[-64,13.7,6.4],[-69,9,7],
]
export const pines=[
  [-27,2,7.8],[-30,5.6,6.7],[-31,8,8],[-35,11.2,7.6],[-39,13.7,6.6],[-44,15,8],
  [-38,5,7],[-44,8,6],[-49,11,6.7],[-53,15,6],[-59,14.6,7.3],[-66,13,6],
  [-52,5,8],[-57,8,6],[-62,5,8],[-68,8,7],[-74,4,8],
]
export function interpolate(a:GatePoint,b:GatePoint,t:number):GatePoint{
  return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
}

export const westSurfaces:{ring:GatePoint[],kind:'road'|'walk'|'brick'|'crossing'}[]=[]
for(let i=1;i<sections.length;i++){
  westSurfaces.push({ring:[outer[i-1],outer[i],verge[i],verge[i-1]],kind:'walk'})
  if(i>3)westSurfaces.push({ring:[outer[i-1],outer[i],inner[i],inner[i-1]],kind:'road'})
  if(i>=3){
    const end=(j:number):GatePoint=>[inner[j][0],31.3]
    westSurfaces.push({ring:[inner[i-1],inner[i],end(i),end(i-1)],kind:i<=6?'brick':'walk'})
  }
}
westSurfaces.push({kind:'brick',ring:[[-22.36,14.15],[-17,14.15],[-17,31.3],[-22.36,31.3]]})
export const crossings:GatePoint[][]=[
  [[-25.05,6.54],[-27.6,9.42],[-23.6,12.84],[-20.87,10.1]],
]
for(const ring of crossings)westSurfaces.unshift({ring,kind:'crossing'})

// Low grass bank between the curved sidewalk and the higher woodland path.
// Flatten at both path junctions so the trail stays accessible.
export function bankHeight(u:number,v:number){
  const t=(-u-52)/17
  const cross=(v-12.4)/(5.4-3.4*t*t)
  if(t<=0 || t>=1 || cross<=0 || cross>=1)return 0
  return .97*Math.sin(t*Math.PI)*Math.sin(cross*Math.PI)
}
