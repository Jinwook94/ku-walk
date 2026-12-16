type Layout={
 row:{x:number,z:number},w:number,l:number,core:number,mid:number,door:number,
 y:number,basement:number,dining:number,studio:number,start:number,end:number,landing:number,
 stair:(d:number,flight:number)=>number,cases:number[][],dance:number[][],photo:number[][],
 tables:number[][],counter:number[][],street:number[][]
}
export function stairAccess({row,w,l,core,mid,door,y,basement,dining,studio,start,end,landing,stair,cases,dance,photo,tables,counter,street}:Layout){
  function hit(rows:number[][],u:number,d:number,r:number){
   return rows.some(([a,b,c,e])=>Math.abs(a-u)<c/2+r&&Math.abs(b-d)<e/2+r)
  }
  const minU=Math.min(...street.map(([u,,width])=>u-width/2))
  const maxU=Math.max(...street.map(([u,,width])=>u+width/2))
  const minD=Math.min(...street.map(([,d,,depth])=>d-depth/2))
  const maxD=Math.max(...street.map(([,d,,depth])=>d+depth/2))
  function outside(x:number,z:number,r:number){
   const u=z-row.z,d=x-row.x
   return u>minU-r&&u<maxU+r&&d>minD-r&&d<maxD+r&&hit(street,u,d,r)
  }
  function level(x:number,z:number,previous:number){
   const u=z-row.z,d=x-row.x
   if(u<0||u>w||d<-.563||d>l)return
   if(d<0)return y-.159
   if(u>core&&d<end){
     if(d<start&&previous>studio-.342)return studio
     if(u>mid)return stair(d,previous>y+1.521?2:0)
     if(previous<basement+.372)return basement
     return stair(d,1)
   }
   if(previous<basement+.382)return basement
   if(previous>studio-.342)return studio
   return previous>dining-.342?dining:y
  }
  function allows(x:number,z:number,h:number,r:number,height:number){
   const u=z-row.z,d=x-row.x
   if(height>2.19||u<.148+r||u>w-.158-r||d>l-.157-r)return false
   const high=Math.abs(h-studio)<.269,low=Math.abs(h-basement)<.269,ground=Math.abs(h-y)<.269
   if(u>core&&d<end+.094){
     if(d<.142+r&&(!ground||Math.abs(u-mid)+r>1.043))return false
     if(d<start-.072-r)return high||ground
     if(Math.abs(u-mid)<.073+r||u<core+.072+r||low&&u<mid)return false
     return Math.abs(h-stair(d,u<mid?1:h>y+1.53?2:0))<.292
   }
   if(Math.abs(u-core)<.075+r){
     if(high)return Math.abs(d-.918)+r<.665
     if(ground||Math.abs(d-landing)+r>.716)return false
   }
   if(u>core)return !high&&!ground&&d<8.944-r
   if(d<.181+r&&(!ground||Math.abs(u-door)+r>.626))return false
   if(low)return !hit(dance,u,d,r)
   if(high)return !hit(photo,u,d,r)
   if(ground)return !hit(cases,u,d,r)&&!(d<1.264+r&&Math.abs(u-door+.569)<.052+r)
   return Math.abs(h-dining)<.29&&!hit(tables,u,d,r)&&!hit(counter,u,d,r)
  }
  return {outside,level,allows}
}
