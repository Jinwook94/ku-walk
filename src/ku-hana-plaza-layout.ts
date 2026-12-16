type Ground = (x:number,z:number)=>number

export const hanaPlazaName='KEB하나은행 고대점'
export const hanaPlazaFront=[[-328.7,357.1],[-301.8,356.0]] as const
const [start,end]=hanaPlazaFront
export const hanaPlazaWidth=Math.hypot(end[0]-start[0],end[1]-start[1])
export const hanaPlazaTangent:[number,0,number]=[(end[0]-start[0])/hanaPlazaWidth,0,(end[1]-start[1])/hanaPlazaWidth]
export const hanaPlazaNormal:[number,0,number]=[-hanaPlazaTangent[2],0,hanaPlazaTangent[0]]

export function hanaPlazaPoint(u:number,d:number):[number,number] {
  return [start[0]+hanaPlazaTangent[0]*u+hanaPlazaNormal[0]*d,start[1]+hanaPlazaTangent[2]*u+hanaPlazaNormal[2]*d]
}

export function hanaPlazaLocal(x:number,z:number):[number,number] {
  const dx=x-start[0],dz=z-start[1]
  return [dx*hanaPlazaTangent[0]+dz*hanaPlazaTangent[2],dx*hanaPlazaNormal[0]+dz*hanaPlazaNormal[2]]
}

export const hanaPlazaDoors=[
  {left:7.60,right:9.68,openLeft:7.92,openRight:9.35,back:-4.3},
  {left:11.83,right:14.02,openLeft:12.13,openRight:13.72,back:-4.9},
] as const
export const hanaPlazaRoute=[[13.0,3.88],[12.91,1.48],[12.91,-.82],[12.87,-3.3]] as const
export const hanaPlazaBankView=[...hanaPlazaPoint(12.86,3.88),Math.atan2(-hanaPlazaNormal[0],-hanaPlazaNormal[2])] as const
export const hanaPlazaStreetView=[...hanaPlazaPoint(4.1,17.4),Math.atan2(.41,-.91)] as const
export const hanaPlazaDatum=(ground:Ground)=>ground(...hanaPlazaPoint(12.9,1.85))+.22

function near(x:number,z:number,r=0) {
  return x>=-333-r && x<=-297+r && z>=344-r && z<=365+r
}

export function hanaPlazaHeight(x:number,z:number,previous:number,ground:Ground) {
  if(!near(x,z)) return
  const [u,d]=hanaPlazaLocal(x,z),base=hanaPlazaDatum(ground)
  if(Math.abs(base-previous)>.74) return
  const door=hanaPlazaDoors.find(({left,right,back})=>u>left-.20 && u<right+.20 && d>back && d<=2.9)
  if(!door) return
  if(d<=.67) return base
  if(d<1.10) return base-.12
  const t=(d-1.10)/1.80
  return (base-.24)*(1-t)+(ground(...hanaPlazaPoint(u,2.9))+.032)*t
}

export function hanaPlazaAllows(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  if(!near(x,z,radius)) return false
  const [u,d]=hanaPlazaLocal(x,z),base=hanaPlazaDatum(ground)
  if(y<base-.24 || y+headroom>base+2.36) return false
  return hanaPlazaDoors.some(({left,right,openLeft,openRight,back})=>{
    if(u-radius<left || u+radius>right || d-radius<=back || d>.56) return false
    return Math.abs(d-.02)>radius+.07 || (u-radius>openLeft && u+radius<openRight)
  })
}

export function hanaPlazaFixturesBlock(x:number,z:number,y:number,radius:number,ground:Ground) {
  if(!near(x,z,radius)) return false
  const [u,d]=hanaPlazaLocal(x,z)
  const grade=ground(...hanaPlazaPoint(u,4.43))
  if(u>-.4-radius && u<26.8+radius && Math.abs(d-4.43)<radius+.045 && y<grade+.95 && y>grade-.35) return true
  const base=hanaPlazaDatum(ground)
  return y<base+2.58 && y>base-1.25 &&
    u>.45-radius && u<2.18+radius && Math.abs(d-.37)<radius+.125
}
