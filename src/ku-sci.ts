import {zone as natural02} from './ku-natural-02'
import {zone as natural06} from './ku-natural-06'
import {zone as a} from './ku-sci-a'
import {zone as b} from './ku-sci-b'
import {zone as c} from './ku-sci-c'
import {zone as d} from './ku-sci-d'
import {zone as e} from './ku-sci-e'
import {zone as f} from './ku-sci-f'
import type {Building,Road} from './geo'
import type {ScienceZone} from './ku-sci-types'

export const scienceZones:readonly ScienceZone[]=[a,b,c,d,e,f,natural02,natural06]
export const scienceOpenings=scienceZones.flatMap(zone=>zone.openings??[])
export const sciencePavingCuts=scienceZones.flatMap(zone=>zone.pavingCuts??[])

// The survey retains both upper road lines for map navigation. Only omit
// the procedural decks when A actually supplies elevated walk support.
const deckLines=[[-739.7,483,-752.3,490.4],[-743.6,472.2,-758.1,480.7]]
export function replacedScienceDeck(road:Road,ground:(x:number,z:number)=>number){
  const r=road[6]
  if(!a.draw||!a.surface||road[0]!==6||r.length!==4)return false
  // OSM 803710530 lies on the northern approach inside the deck rails.
  // The opposite stair (803710527) is outside that footprint.
  const approach=road[3]===0&&[-758.1,480.7,-762.6,483.6].every((value,i)=>r[i]===value)
  const span=road[3]===1&&deckLines.some(line=>line.every((value,i)=>r[i]===value))
  if(!span&&!approach)return false
  if(approach&&[0,2].some(i=>a.surface!(r[i],r[i+1],Infinity,'walk',ground)===undefined))return false
  const x=-751,z=482 // shared deck centre, between the two mapped edges
  const top=a.surface(x,z,Infinity,'walk',ground)
  return top!==undefined && top>ground(x,z)+1.8
}

// Compare cyclic outlines, preserving adjacency and ignoring winding/start vertex.
function outlineKey(r:number[]) {
  const points:string[]=[]
  for(let i=0;i<r.length;i+=2)points.push(r[i]+','+r[i+1])
  if(points[0]===points.at(-1))points.pop()
  const rotations=(p:string[])=>p.map((_,i)=>[...p.slice(i),...p.slice(0,i)].join('|'))
  return [...rotations(points),...rotations(points.reverse())].sort()[0]
}

export function scienceFallbacks(buildings:Building[],zones=scienceZones) {
  const seen=new Set<string>()
  return buildings.filter(building=>{
    if(building[4]==='산학관'){
      const key=building[5].map(outlineKey).join('/')
      if(seen.has(key))return false
      seen.add(key)
    }
    const owners=zones.filter(zone=>zone.replaces?.(building))
    if(owners.length>1)throw Error('Duplicate science building: '+building[4])
    return !owners.length
  })
}
