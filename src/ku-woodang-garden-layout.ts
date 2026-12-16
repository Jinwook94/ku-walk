const origin = [-363.55,306.98] as const
const length = Math.hypot(10.7,9.2)
const ax=-10.7/length
const az=-9.2/length
const nx=-az
const nz=ax

export function woodangGardenPoint(u: number,depth: number): [number,number] {
  return [origin[0]+ax*u+nx*depth,origin[1]+az*u+nz*depth]
}

export const woodangEntranceView = woodangView(-1.46,18.48,.25)

export const woodangPlanting = [
  {left:-28.8,right:-6.52,near:3.63,far:5.93},
  {left:7.05,right:25.5,near:3.65,far:6.18},
] as const

export const woodangCanopies = [
  {u:-27.4,depth:4.6,height:9.2},
  {u:-22.7,depth:4.62,height:9.9},
  {u:-15.8,depth:4.8,height:10.2},
  {u:-9.6,depth:4.7,height:9.3},
  {u:9.7,depth:4.93,height:13.1},
  {u:15.2,depth:4.58,height:9.5},
  {u:21.1,depth:4.72,height:9.3},
] as const

// Three folding boards along the brick edge, leaving the central path clear.
export const woodangBoards=[-9.8,-4.2,4.4] as const
export const boardDepth=23.26
export const boardHalfWidth=.88
export const boardFoot=.46

export function woodangPlantingBlocks(x: number,z: number,radius=0) {
  if (x< -400-radius || x> -336+radius || z<269-radius || z>335+radius) return false
  const dx=x-origin[0],dz=z-origin[1]
  const u=dx*ax+dz*az,v=dx*nx+dz*nz
  if(Math.abs(v-boardDepth)<boardFoot+radius &&
    woodangBoards.some(center=>Math.abs(u-center)<boardHalfWidth+radius)) return true
  return woodangPlanting.some(({left,right,near,far}) =>
    u>left-radius && u<right+radius && v>near-radius && v<far+radius)
}

// The approach remains open between the two clusters of parked cycles.
export const woodangCycles=[
  {u:-5.79,d:4.18,angle:1.39,model:'lime'},
  {u:-5.02,d:4.27,angle:1.93,model:'lime'},
  {u:-4.29,d:4.06,angle:1.15,model:'ivory'},
  {u:-3.46,d:3.90,angle:1.22,model:'ivory'},
  {u:4.19,d:2.86,angle:-.29,model:'graphite'},
] as const

export const woodangSeats=[-25.19,-19.31,-12.71,12.69,18.17] as const
export const woodangSeatDepth=6.48

export function woodangFrontBlocks(x:number,z:number,r:number,y:number,ground:(x:number,z:number)=>number){
  if(x< -380-r||x> -335+r||z<285-r||z>325+r)return false
  const dx=x-origin[0],dz=z-origin[1],u=dx*ax+dz*az,d=dx*nx+dz*nz
  if(d<1.7-r||d>6.7+r)return false
  if(Math.abs(d-woodangSeatDepth)<.264+r && woodangSeats.some(c=>Math.abs(u-c)<.94+r))
    return y<ground(x,z)+.67
  return woodangCycles.some(c=>{
    const a=u-c.u,b=d-c.d,cs=Math.cos(c.angle),sn=Math.sin(c.angle)
    const scooter=c.model==='graphite'
    return Math.abs(a*cs+b*sn)<r+(scooter?.92:.73) &&
      Math.abs(b*cs-a*sn)<r+(scooter?.217:.173) && y<ground(x,z)+(scooter?1.44:1.26)
  })
}

export function woodangView(u:number,d:number,target:number,depth=0){
  const [x,z]=woodangGardenPoint(u,d),[a,b]=woodangGardenPoint(target,depth)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
