// Local metres in the main-gate row. The two addresses have separate building lines.
export const office158={front:3.94,left:-108.69,right:-96.6,roof:10.96}
export const sol158={edge:-89.36,length:12.32,sideDoor:8.68}
export const solSide={near:sol158.sideDoor-.68,far:sol158.sideDoor+.68}
export const coffeeDoor=-97.82
export const curryDoor=-104.72
export const forecourt158=[
  {u:-105.84,d:.31},{u:-105.84,d:1.19},{u:-105.84,d:2.07},{u:-105.84,d:2.95},
  {u:-101.34,d:2.05},{u:-101.34,d:2.88},{u:-96.89,d:1.21},
]
export function fixtures158(a:number,b:number,title:string){
  const bench=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
  if(title==='대학솔약국')return [
    bench(a+.18,a+.87,.96,10.26),bench(a+.21,b-.21,10.42,11.43),bench(b-.69,b-.18,2.27,7.14),
  ]
  if(title==='MEGA MGC COFFEE')return [
    bench(a+.16,b-2.01,.08,1.11),bench(a+.26,b-.26,7.61,8.79),
    bench(a+.25,a+1.16,1.75,6.97),bench(a+2.01,a+2.91,2.16,6.5),
  ]
  if(title==='고씨네')return [
    bench(b-1.04,b-.19,1.21,6.93),bench(a+.17,b-.17,7.58,8.76),
    ...[2.1,4.11,6.12].map(d=>bench(a+2.16,a+3.37,d-.83,d+.83)),
  ]
}
