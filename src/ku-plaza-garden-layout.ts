// KU 120th anniversary bench plan, north up (Main Hall).
// https://give.korea.ac.kr/give/1173/subview.do
// The numbers and groups follow the plan. Spacing is fitted to the campus
// paths at v=62 and 116, keeping the two underground stair approaches open.
export const plazaBenches:{id:number,u:number,v:number,width:number}[]=[]
function row(id:number,u:number,positions:number[],width:number){
  positions.forEach((v,i)=>plazaBenches.push({id:id+i,u,v,width}))
}
const interval=(n:number,start:number,step:number)=>Array.from({length:n},(_,i)=>start-i*step)
row(1,-26,[57.4,52.1,46.8],5.7)
row(4,26,[57.4,52.1,46.8],5.7)
row(7,34,interval(12,111,3.57),4.55)
row(19,41.4,[104,100.43,89.72,86.15,75.44,71.87],4.15)
row(25,-40,interval(11,108.6,3.57),5.35)
row(36,26.55,interval(12,111,3.57),5.8)

export const plazaSaplings:[number,number][]=[]
for(let i=0;i<7;i++){
  const v=70+6.8*i
  plazaSaplings.push([-27.7+Math.sin(i*2.3)*1.38,v])
}
for(const u of [26.55,34,-40]){
  const first=u<0?108.6:111
  for(let i=0;i<6;i++)plazaSaplings.push([u,first-(2*i+1.5)*3.57])
}
for(const u of [-26,26])for(const v of [49.45,54.75])plazaSaplings.push([u,v])

export function gardenLift(u:number,v:number){
  if(v<31.3 || v>115.5 || Math.abs(u)>44)return
  if(v<58 && (Math.abs(u)<13 || Math.abs(u)>31))return
  if(v>=58 && v<65 && Math.abs(u)>39)return
  if(v>=65 && Math.abs(u)<20.3)return
  return .242
}

export function plazaGardenBlocks(u:number,v:number,r:number){
  if(Math.abs(u)<22-r || Math.abs(u)>44+r || v<45-r || v>113+r)return false
  return plazaBenches.some(p=>Math.abs(p.v-v)<.49+r && Math.abs(p.u-u)<p.width/2+r) ||
    plazaSaplings.some(([a,b])=>(a-u)**2+(b-v)**2<(.14+r)**2)
}
