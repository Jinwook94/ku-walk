import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

// Shared with the route audit. Include the hospital, subway and south
// approaches. Inclusion is a sampling rule, not a claim of public access.
export const scienceBoundary=[-974,382,-864,372,-604,370,-605,404,-622,428,-609,505,-614,597,-630,684,
  -659,709,-644,806,-717,888,-784,893,-884,780,-983,661,-1026,592,-1032,525,-982,480]

export async function scienceSamples({mod,geo,map,add,samplePath}){
  const {ringContains}=await mod('geo')
  const inside=(x,z)=>ringContains(scienceBoundary,x,z)
  const {scienceRoad,detour,rearWalk}=await mod('ku-sci-f-access')
  for(const road of map.roads){
    const adjusted=scienceRoad(road)
    if(adjusted && adjusted!==road)samplePath(-1,adjusted[6])
  }
  samplePath(-1,rearWalk)
  samplePath(-1,detour[6])
  for(const {x,z} of JSON.parse(readFileSync('docs/ku-science/seams.json')))add(x,z,-1)

  // Cover open courtyards between road traces. Use the same collision and
  // surface height test as the road sampler after deduplicating the grid.
  const gridM=10
  let gridPoints=0
  const xs=scienceBoundary.filter((_,i)=>!(i%2)),zs=scienceBoundary.filter((_,i)=>i%2)
  for(let x=Math.ceil(Math.min(...xs)/gridM)*gridM;x<=Math.max(...xs);x+=gridM){
    for(let z=Math.ceil(Math.min(...zs)/gridM)*gridM;z<=Math.max(...zs);z+=gridM){
      if(inside(x,z)){
        add(x,z,-1)
        gridPoints++
      }
    }
  }

  const extra=[]
  function level([x,z],expected,layer){
    const y=geo.walkHeight(x,z,expected)
    assert(Math.abs(y-expected)<.01,'Invalid '+layer+' sample '+[x,z,y,expected])
    extra.push({x,z,y,road:-1,science:true,layer})
  }
  // B1 corridor, B2 sill and library branch, independently of the grade above.
  const {point,grade,depth}=await mod('ku-sci-c-layout')
  const lower=[]
  for(let u=-49;u<=41;u+=9)lower.push([u,-29,0])
  lower.push([-50,-38,0],[-60,-38,0],[-69,-38,0],[-69,-32,0],[-75,-29,0],[-85,-29,0],[-94,-29,0])
  for(let v=-20;v<=9;v+=7)lower.push([9,v,0])
  lower.push([-94,-33,0],[-106,-33,0],[-106,-29,0],[-108.2,-29,.15],[-112,-29,.3])
  for(const [u,v,drop] of lower)level(point(u,v),grade-depth-drop,'lower')
  // A height chosen from terrain alone can miss an entire deck. Keep both
  // levels where they overlap, including the road over the parking recess.
  function bridge(p,expected){
    level(p,expected,'bridge')
    add(...p,-1)
  }
  const {bridgePoint,deck}=await mod('ku-sci-a-layout')
  for(const u of [-4.9,0,4.9])for(const v of [-3,0,3]){
    const p=bridgePoint(u,v)
    level(p,deck,'bridge')
    const y=geo.walkHeight(...p,34)
    assert(y<deck-4,'Missing lower A10 lane')
    level(p,y,'underpass')
  }
  const {lane,deckSurface}=await mod('ku-sci-b-layout')
  for(const u of [14,17,20]){
    const p=lane.at(u,0)
    level(p,deckSurface(u,0,(x,z)=>geo.meshHeight(x,z)),'bridge')
    level(p,33.05,'parking')
  }
  const engineering=await mod('ku-sci-e-layout')
  for(const u of [-48,-41,-34])bridge(engineering.world(u,-213),engineering.deck)
  const {link,linkFloor,linkEnd,outdoorFloor,outdoorSpur,spanLane}=await mod('ku-sci-f-layout')
  for(const u of [.65,linkEnd/2,linkEnd-.65])bridge(link.at(u,0),linkFloor)
  for(const u of [32.5,38,43.43,45.5])bridge(spanLane.at(u,0),outdoorFloor)
  for(const u of [1,4,outdoorSpur.length-.85])bridge(outdoorSpur.at(u,0),outdoorFloor)

  const {sciencePlaces,scienceObservations,anamObservations}=await mod('anam-places')
  const {hanaBoard,nobelBoard,scienceGateBoard}=await mod('features/guestbook/locations')
  const sites={...sciencePlaces,...scienceObservations(),
    ...Object.fromEntries(Object.entries(anamObservations).filter(([id])=>id.startsWith('ku-sci-'))),
    'ku-sci-hana-guestbook':{camera:hanaBoard.view,pitch:-.08},
    'ku-sci-gate-guestbook':{camera:scienceGateBoard.view,pitch:-.08},
    'ku-sci-guestbook':{camera:nobelBoard.view,pitch:-.08}}
  const menu=new Set([...readFileSync('index.html','utf8').matchAll(/data-scene="(ku-sci-[^"]+)"/g)].map(m=>m[1]))
  assert(menu.size>0)
  for(const id of menu)assert(sites[id],'Missing menu camera '+id)
  for(const [id,review] of Object.entries(scienceObservations(true))){
    if(String(sites[id].camera)!==String(review.camera)||sites[id].zoom!==review.zoom)sites[id+'?review=1']=review
  }
  for(const [site,{camera:[x,z,yaw],pitch=0,zoom=1,floor}] of Object.entries(sites)){
    add(x,z,-1) // Preserve the neutral sweep alongside the authored angle.
    const ground=floor?.((px,pz)=>geo.meshHeight(px,pz))??geo.rawHeight(x,z)
    const walk=geo.walkHeight(x,z,ground)
    const y=walk??ground
    assert([x,y,z,yaw,pitch,zoom].every(Number.isFinite) && zoom>0,site)
    extra.push({x,y,z,road:-1,science:true,site,menu:menu.has(site),cameraOnly:walk===undefined||undefined,pitch,yaw,zoom})
  }
  return {extra,inside,gridM,gridPoints,menu:menu.size,lower:lower.length}
}
