type Terrain = (x:number,z:number)=>number

export const mainAnnexName='본관부속사무실'
const origin=[-288.9,4.6] as const
export const annexWidth=Math.hypot(11.1,12.7)
export const annexDepth=12.42
export const annexAlong=[11.1/annexWidth,-12.7/annexWidth] as const
export const annexOut=[-annexAlong[1],annexAlong[0]] as const
export const annexEntry={left:annexWidth,right:annexWidth+2.43,back:-4.96,landing:-2.16,road:.21,rampWidth:1.04}
export const annexLawn={start:-11.5,end:.08,back:-8.12,front:.23}
export const serviceStone={left:28.06,right:39.75,front:-1.23,back:-11.38}

export function mainServicePoint(u:number,d:number):[number,number] {
  return [origin[0]+u*annexAlong[0]+d*annexOut[0],origin[1]+u*annexAlong[1]+d*annexOut[1]]
}

function local(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*annexAlong[0]+dz*annexAlong[1],dx*annexOut[0]+dz*annexOut[1]]
}

export function annexFloor(terrain:Terrain) {
  return terrain(...mainServicePoint(annexWidth,.03))+.06
}

export function annexEntryLevel(d:number,terrain:Terrain) {
  const e=annexEntry
  const low=terrain(...mainServicePoint(e.left+e.rampWidth*.5,e.road))+.06
  const high=annexFloor(terrain)+.38
  return Math.min(high,low+(high-low)*(e.road-d)/(e.road-e.landing))
}

export function annexLawnLevel(u:number,d:number,terrain:Terrain) {
  const lawn=annexLawn
  const blend=Math.max(0,Math.min(1,(u-lawn.start)/4.1))
  const natural=terrain(...mainServicePoint(u,d))
  const level=annexFloor(terrain)+.03-.015*d
  return natural+(level-natural)*blend
}

export function annexLawnHeight(x:number,z:number,terrain:Terrain) {
  if(x< -307 || x> -287 || z< -1.1 || z> 15.3) return
  const [u,d]=local(x,z),lawn=annexLawn
  if(u>=lawn.start && u<=lawn.end && d>=lawn.back && d<=lawn.front) return annexLawnLevel(u,d,terrain)
}

export function annexEntryHeight(x:number,z:number,terrain:Terrain) {
  if(x< -286 || x> -270 || z< -17 || z> -5) return
  const [u,d]=local(x,z),e=annexEntry
  if(u<e.left || u>e.right || d<e.back || d>e.road) return
  if(d<=e.landing || u<=e.left+e.rampWidth) return annexEntryLevel(d,terrain)
  const index=Math.min(2,Math.floor((d-e.landing)/.25))
  if(d<=e.landing+.75) return annexEntryLevel(e.landing+(index+1)*(e.road-e.landing)/3,terrain)
}

export function mainServiceBlocks(x:number,z:number,ground:number,radius:number,terrain:Terrain) {
  if(x< -308-radius || x> -250+radius || z< -33-radius || z> 16+radius) return false
  if(z< -14 && ground<terrain(x,z)+2.88){
    for(const [a,b,r] of servicePosts)if((x-a)**2+(z-b)**2<(r+radius)**2)return true
  }
  const [u,d]=local(x,z),e=annexEntry
  const lawn=annexLawn
  if(u>=lawn.start && u<=lawn.end && Math.abs(d-lawn.back)<radius+.04 &&
    ground+.18<terrain(...mainServicePoint(u,lawn.back))) return true
  const level=annexEntryLevel(e.landing,terrain)
  const entranceSide=u+radius>e.right-.09 && u-radius<e.right+.11 && d+radius>e.back && d-radius<e.landing+.15
  const entranceDoor=u+radius>e.left && u-radius<e.right && d-radius<e.back && d+radius>e.back-.1
  if((entranceSide || entranceDoor) && ground<level+2.4) return true
  const mirror=serviceMirror
  return Math.hypot(u-mirror.u,d-mirror.d)<.25+radius && ground<terrain(x,z)+1.86
}

export const serviceTrees=[[42,-4,11,71],[44,.7,12,72],[42.5,4.8,10,73],[41.8,8,13,74],[39.95,11.96,9,75],[33,-18.1,12,76]] as const
export const serviceLight=[40.73,5.68] as const
const servicePosts=[...serviceTrees.map(([u,d,h])=>[...mainServicePoint(u,d),h*.024]),[...mainServicePoint(...serviceLight),.053]]
export const serviceMirror={u:38.64,d:.72}

export function mainServiceView(u:number,d:number,toU:number,toD:number) {
  const [x,z]=mainServicePoint(u,d),[a,b]=mainServicePoint(toU,toD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

function terrainOpening(left:number,right:number,back:number,front:number) {
  const points=[mainServicePoint(left,front),mainServicePoint(right,front),
    mainServicePoint(right,back),mainServicePoint(left,back)]
  const xs=points.map(([x])=>x),zs=points.map(([,z])=>z)
  const bounds:[number,number,number,number]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const planes=points.map(([x,z],i):[number,number,number]=>{
    const [a,b]=points[(i+1)%points.length]
    const nx=b-z,nz=x-a
    return [nx,nz,x*nx+z*nz]
  })
  return {bounds,planes}
}

export const mainServiceTerrainOpenings=[
  terrainOpening(annexLawn.start,annexLawn.end,annexLawn.back,annexLawn.front),
  terrainOpening(annexEntry.left+.021,annexEntry.right-.022,annexEntry.back+.018,annexEntry.road-.012),
  terrainOpening(36.11,37.80,-1.53,-.54),
]
