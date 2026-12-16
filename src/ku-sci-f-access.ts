import type {Road} from './geo'

// 2026-12-15. Approximate inner perimeter from the campus traffic notice.
// F owns the visible hoarding and final survey of the temporary path.
// E07 (Sep 2026) looks along the western hoarding. Keep the public
// sidewalk on the Creative Hall side. The turn below the ridge is estimated.
export const worksRing=[-724,733,-666,700,-651,772,-681.74,770.48,-754.6,808.8,-811,707]
const xs=worksRing.filter((_,i)=>i%2===0),zs=worksRing.filter((_,i)=>i%2===1)
export const worksMinX=Math.min(...xs),worksMaxX=Math.max(...xs)
export const worksMinZ=Math.min(...zs),worksMaxZ=Math.max(...zs)
export const rearWalk=[-751.8,813.7,-705,784.5,-687.4,774.2,-684,790,-683.5,798.6,-690,814,-713,841,-715,878.5]

export function rearStairs(x:number,z:number){
  if(x< -720||x> -680||z<790||z>880)return false
  for(let i=6;i<rearWalk.length-2;i+=2){
    const ax=rearWalk[i],az=rearWalk[i+1],dx=rearWalk[i+2]-ax,dz=rearWalk[i+3]-az
    const t=Math.min(1,Math.max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
    if(Math.hypot(x-ax-t*dx,z-az-t*dz)<1.3)return true
  }
  return false
}

// Keep the imported road array and OSM metadata intact. Only build the
// surviving legs into the spatial index used for traffic and paving.
export function scienceRoad(road:Road):Road|undefined {
  const [kind,w,lanes,layer,oneway,name,r]=road
  // The outdoor 308 spur joins the raised part of 275. Both decks and
  // their landings are drawn together, separate from the glazed gallery.
  if(kind===6&&layer===1&&r.length===4&&r[0]===-748.6&&r[1]===573.5&&r[2]===-739.9&&r[3]===576.7)return
  // Keep 275 in the surface index for the brick approach. Avoid the
  // generic full-length deck that would cover the path below the gallery.
  if(kind===6&&layer===1&&r.length===6&&r[0]===-766&&r[1]===584.3&&r[4]===-720.3&&r[5]===554.8)
    return [kind,w,lanes,0,oneway,name,r]
  const line=(points:number[]):Road=>[kind,w,lanes,layer,oneway,name,points]
  // #41 ran 0.66 m from the back corner of Anam-ro 71, less than
  // the 0.945 m vehicle radius. Ease south by 0.78 m past the bays,
  // retaining both surveyed junctions, the lane width and the one-way flag.
  if(r.length===4&&r[0]===-623.6&&r[1]===749.2&&r[2]===-582.1&&r[3]===765.7)
    return line([r[0],r[1],-610.879,755.097,-594.152,761.748,r[2],r[3]])
  if(r[0]===-722.6&&r[1]===724.7){
    if(r[2]===-708.8)return line(r.slice(10))
    if(r[2]===-784.3)return
  }
  if(r[0]===-783.1&&r[1]===762.5&&r[2]===-725.9)return
  if(r[0]===-664.4&&r[1]===692.8&&r[4]===-667)return line(r.slice(0,4))
  if(r[0]===-751.8&&r[1]===813.7&&r[2]===-705)return line(r.slice(0,6))
  return road
}

export const detour:Road=[6,1.8,1,0,0,'학생회관 뒤 임시 보행로',rearWalk.slice(4)]
export function scienceMapRoads(roads:Road[]){
  return [...roads.map(scienceRoad).filter((road):road is Road=>!!road),detour]
}
