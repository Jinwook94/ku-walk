// Relative to the atrium. The KUBS photo shows a three-by-three arrangement
// with tables turned by different amounts on the same patterned carpet.
export const leeTables=[275.68,280,284.32].flatMap((u,i)=>
  [104.58,109,113.42].map((v,j)=>({u,v,angle:[.52,.38,.61,.12,.25,.13,-.2,-.15,-.27][i*3+j]})))
export const namchonBays=[276.2,283.8].flatMap(u=>[120.35,127.3].map(v=>({u,v})))
export const lockerPitch=.419
// Four tiers. The total (1,032) and floors are documented, their split is estimated.
export const lockerBanks=[0,1,4,5,6].flatMap((floor,index)=>[
  {floor,u:280,v:138.25,columns:26,side:-1},
  {floor,u:276.23,v:135.46,columns:13,side:1},
  {floor,u:283.77,v:135.46,columns:index<3?13:12,side:1},
])

export function lowerHallBlocks(floor:number,u:number,v:number){
  if(v>134.89 && lockerBanks.some(b=>b.floor===floor && Math.abs(u-b.u)<b.columns*lockerPitch/2+.25 &&
    Math.abs(v-b.v)<.52))return true
  if(floor===0 && v>102 && v<116){
    if(Math.abs(Math.abs(u-280)-5)<.41 && Math.abs(Math.abs(v-109)-6)<.43)return true
    for(const t of leeTables){
      const c=Math.cos(t.angle),s=Math.sin(t.angle)
      const x=Math.abs((u-t.u)*c+(v-t.v)*s),z=Math.abs((v-t.v)*c-(u-t.u)*s)
      if((x<.94 && z<.88)||(x<1.71 && z<.63)||(z<1.65 && x<.63))return true
    }
  }
  if(floor===1 && v>116 && v<131){
    if(Math.abs(u-281.52)<.65 && Math.abs(v-130.16)<.56)return true
    for(const t of namchonBays){
      const x=Math.abs(u-t.u),z=Math.abs(v-t.v)
      if((z<2.12 && z>.57 && x<1.93)||(x<2.29 && x>.86 && z<1.17)||(x<1.05 && z<.64))return true
    }
  }
  return false
}
