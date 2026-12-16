// In the campus frame the front of Business Main is u=230.6. The walk
// crosses ABOVE the enclosed POSCO B1 corridor (ceiling at 35.65).
export const passage={start:218,rise:230,portal:262.32,level:270,turn:266,end:276,near:74.15,far:78.65,landing:80.1,back:85.25}
export function passageY(u:number){
  const t=Math.min(1,Math.max(0,(u-passage.rise)/(passage.level-passage.rise)))
  return 32.39+4.16*t
}
export function onPassage(u:number,v:number,r=0){
  const {start,turn,end,near,far,landing,back}=passage
  if(u<start || u>end || v<near+r || v>back-r)return false
  if(v<=far-r && u<turn+r)return true
  return u>=turn+r && (u<=275-r || v>=landing+r)
}
export function passageEdgeBlocks(u:number,v:number,r:number){
  const {near,far,portal,start}=passage
  if(u<start-r || u>portal+r || v<near-3-r || v>far+r)return false
  if(u>=222-r && v<near+.08+r && v>=73.58-(u-222)*.052-r)return true
  if(u>=258.52-r && Math.abs(v-far)<.06+r)return true
  return u>=241.5-r && u<=246.7+r && v>=far-.08-r
}
export function passageAllows(u:number,v:number,y:number,r:number,head:number){
  return onPassage(u,v,r) && Math.abs(y-passageY(u))<.18 && y+head<40.35
}
