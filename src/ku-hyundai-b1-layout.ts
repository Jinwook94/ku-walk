// KUBS photographs show the furnishings and the turn in the stair, not a
// surveyed footprint. All dimensions use the same campus u/v frame as the hall.
export const kccTables=[277.5,282.5].flatMap(u=>[120.8,124.2,127.6,131].map(v=>({u,v})))
export const mentorTables=[278,283].flatMap(u=>[91.2,96.35].map(v=>({u,v})))
export const loungeDirections=[[1,0],[-1,0],[0,1],[0,-1]] as const
export const kccStair={foot:131.3,turn:135.3,back:137.7,right:287.4,corner:285,exit:280.6}

export function hyundaiB1Blocks(u:number,v:number){
  if(v>88 && v<100){
    if(Math.abs(u-275)<.34 && v>88.4 && v<99.1)return true
    if(u>285.21 && u<287.72 && v>88.5 && v<99.18)return true
    for(const t of mentorTables){
      const x=Math.abs(u-t.u),z=Math.abs(v-t.v)
      if((x<1.99 && z<.73)||(z<1.99 && x<.73)|| (x<1.01 && z<1.01))return true
    }
  }
  if(v>118 && v<133){
    if(u>287.47 && u<288 && v>120.2 && v<130.4)return true
    for(const t of kccTables){
      const x=Math.abs(u-t.u),z=Math.abs(v-t.v)
      if((x<1.71 && z<.66)||(z<1.66 && x<.66)||(x<.94 && z<.94))return true
    }
  }
  return false
}

// Both flights and the landing share one height field. Guard the exposed edges
// on both storeys, with openings only at the foot and the top landing.
export function kccHeight(u:number,v:number,base:number,top:number){
  const {foot,turn,corner,exit}=kccStair
  const clamp=(n:number)=>Math.max(0,Math.min(1,n))
  return base+(top-base)*.5*(clamp((v-foot)/(turn-foot))+clamp((corner-u)/(corner-exit)))
}

export function kccWalk(u:number,v:number,y:number,base:number,top:number) {
  const {foot,turn,back,right,corner,exit}=kccStair
  if(u<exit-.25 || u>right+.25 || v<foot-.25 || v>back+.25)return
  if(u<corner-.25 && v<turn-.25)return
  if(v<foot && u>corner+.25 && u<right-.25 && Math.abs(y-base)<.35)return base
  if(u<exit && v>turn+.25 && v<back-.25 && Math.abs(y-top)<.35)return top
  if(u>right-.25 || v>back-.25 || v<foot || u<exit ||
     (u<corner+.25 && v<turn+.25))return false
  const h=kccHeight(u,v,base,top)
  return Math.abs(y-h)<.34 ? h : false
}
