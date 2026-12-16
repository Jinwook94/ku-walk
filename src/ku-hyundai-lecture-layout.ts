// B308 is listed on B3. These dimensions fit the KUBS horseshoe classroom
// photograph into the space ahead of the Lee lounge, pending a measured plan.
export const lecture={u:286,v:89.2,front:86.24,back:100.86,half:10.53,rise:.18}
export const lectureRows=[3.22,5.02,6.82,8.62].map((r,i)=>({
  r,h:lecture.rise*i,start:Math.asin(.91/r),end:1.26,seats:4+3*i,
}))
export const tierStarts=[4.46,6.26,8.06]
export const lectureFrontSteps=[89.44,89.84,90.24]
export const lectureBackSteps=[100.39,99.99,99.59]

export function lectureWalk(u:number,v:number) {
  const {u:cx,v:cz,half,front,back,rise}=lecture
  const x=Math.abs(u-cx)
  if(x>half+.36 || v<front-.36 || v>back+.36)return
  if(v<front+.36)return false
  if(x>half-.36)return u<cx && Math.abs(v-87.96)<.75?0:false
  if(v>back-.36)return x<.84?0:false
  if(Math.abs(u-287.44)<1.05 && Math.abs(v-88.53)<.73)return false
  const r=Math.hypot(x,v-cz)
  const theta=Math.atan2(x,v-cz)
  for(const row of lectureRows){
    if(r<row.r-.53 || r>row.r+1.12)continue
    if(theta>row.start-.24/r && theta<row.end+.24/r)return false
  }
  let h=0
  for(let i=0;i<tierStarts.length;i++){
    const edge=Math.min(r-tierStarts[i],v-lectureFrontSteps[i],lectureBackSteps[i]-v)
    h+=rise*Math.min(1,Math.max(0,.5+edge/.36))
  }
  return h
}
