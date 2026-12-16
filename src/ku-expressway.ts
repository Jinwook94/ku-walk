import { Color } from 'three'
import { kuRoadAsphalt } from './ku-street-materials'
import type { Geography, Road, RoadSegment } from './geo'
import type { GeometryBatch, Vertex, Normal } from './meshes'

export const kuExpresswayName = '내부순환로'

export function kuExpresswayDecks(geo:Geography) {
  const byRoad=new Map<Road,RoadSegment[]>()
  for (const segment of geo.segments) {
    if (segment.road[5]!==kuExpresswayName || !segment.road[3]) continue
    const track=byRoad.get(segment.road)
    if (track) track.push(segment)
    else byRoad.set(segment.road,[segment])
  }
  return [...byRoad.values()]
}

type DeckPoint = { x:number; y:number; z:number; distance:number; segment:RoadSegment }

export function projectKuDeck(segments:RoadSegment[],x:number,z:number) {
  let deck:DeckPoint|undefined
  for (const segment of segments) {
    const {ax,az,ay,by,dx,dz,length}=segment
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(length*length)))
    const px=ax+dx*t,pz=az+dz*t
    const distance=Math.hypot(px-x,pz-z)
    if (!deck || distance<deck.distance) deck={x:px,y:ay+(by-ay)*t,z:pz,distance,segment}
  }
  return deck
}

const top:Normal=[0,1,0]
const asphalt=new Color('#555860')
const concrete=new Color('#a4a59e')
const coping=new Color('#b1b2ad')
const reflector=new Color('#d2bb6e')

function medianFrame(x:number,y:number,z:number,segment:RoadSegment,opposing:RoadSegment[]) {
  const b=projectKuDeck(opposing,x,z)
  if (!b || b.distance<8 || b.distance>18) return undefined
  const nx=(b.x-x)/b.distance,nz=(b.z-z)/b.distance
  const mid=b.distance*.5
  const left=-segment.leftEdge+.15,right=-b.segment.leftEdge+.15
  const grade=(b.y-y)/b.distance
  return {
    outward:[nx,0,nz] as Normal,
    coordinates:(across:number,lift:number):Vertex=>
      [x+nx*(mid+across),y+grade*(mid+across)+lift,z+nz*(mid+across)],
    left:left-mid,right:b.distance-right-mid,
  }
}

export function drawKuExpresswayMedian(geo:Geography,tile:(x:number,z:number)=>GeometryBatch) {
  const [forward,opposing]=kuExpresswayDecks(geo)
  if (!forward || !opposing) return
  for (const segment of forward) {
    const {ax,az,ay,bx,bz,by,offset,length}=segment
    const start=medianFrame(ax,ay,az,segment,opposing)
    const end=medianFrame(bx,by,bz,segment,opposing)
    if (!start || !end) continue
    const a=start.coordinates,b=end.coordinates
    const side=start.outward, opposite:Normal=[-side[0],0,-side[2]]
    const batch=tile(ax,az)
    batch.quad(a(start.left,.125),b(end.left,.125),b(end.right,.125),a(start.right,.125),asphalt,top,kuRoadAsphalt)

    // The narrow divider has a flared base and a raised top around the lamp posts.
    for (const direction of [-1,1]) {
      const normal=direction===1 ? side : opposite
      const foot=direction*.48, knee=direction*.28, crown=direction*.15
      batch.quad(a(foot,.125),b(foot,.125),b(knee,.47),a(knee,.47),concrete,normal,6)
      batch.quad(a(knee,.47),b(knee,.47),b(crown,.87),a(crown,.87),concrete,normal,6)
    }
    batch.quad(a(-.15,.87),b(-.15,.87),b(.15,.87),a(.15,.87),coping,top,6)

    for (let marker=Math.ceil(offset/8)*8;marker<offset+length;marker+=8) {
      const t=(marker-offset)/length
      const x=ax+(bx-ax)*t,y=ay+(by-ay)*t,z=az+(bz-az)*t
      const loc=medianFrame(x,y,z,segment,opposing)
      if (!loc) continue
      for (const direction of [-1,1]) {
        const lateral=direction*.191
        const q=loc.coordinates(lateral,.738),r=loc.coordinates(lateral,.795)
        const dx=(bx-ax)/length*.105,dz=(bz-az)/length*.105
        const rectAt=([ux,uy,uz]:Vertex,d:number):Vertex=>[ux+dx*d,uy,uz+dz*d]
        batch.quad(rectAt(q,-1),rectAt(q,1),rectAt(r,1),rectAt(r,-1),
          reflector,direction===1 ? loc.outward : opposite,5)
      }
    }
  }
}

// Right-hand screen in Seoul Facilities Corporation photos E545–E577 (PIS 2012–2080).
// E577 maps to z≈435 m along OSM way 203491741 from the Wolgok on-ramp merge.
// The photos support two rows of translucent panes. Heights are estimates
// from the visible median and cars in the photos.
const screenedThroughZ = 435
const barrierBase = new Color('#80837b')
const barrierFrame = new Color('#535a53')
const barrierPane = new Color('#708783')

export function drawKuExpresswaySoundBarrier(
  geo:Geography,
  tile:(x:number,z:number)=>GeometryBatch,
  glazing:GeometryBatch,
) {
  const southbound=kuExpresswayDecks(geo).find(deck=>deck[0].dz>0)
  if (!southbound) return

  for (const segment of southbound) {
    const {ax,az,ay,bx,bz,by,dx,dz,length,offset}=segment
    if (az>=screenedThroughZ) break
    const end=Math.min(1,(screenedThroughZ-az)/dz)
    const edge=segment.road[1]*.5+.33
    const nx=-dz/length,nz=dx/length
    const outward:Normal=[nx,0,nz]
    const inward:Normal=[-nx,0,-nz]
    const batch=tile(ax,az)
    const point=(t:number,across:number,y:number):Vertex=>
      [ax+(bx-ax)*t+nx*(edge+across),ay+(by-ay)*t+y,az+(bz-az)*t+nz*(edge+across)]
    const face=(target:GeometryBatch,first:number,last:number,depth:number,bottom:number,top:number,
      color:Color,normal:Normal,kind=6,style=0)=>{
      target.quad(point(first,depth,bottom),point(last,depth,bottom),
        point(last,depth,top),point(first,depth,top),color,normal,kind,style)
    }
    const sill=.97
    face(batch,0,end,-.16,.10,sill,barrierBase,inward)
    face(batch,0,end,.14,.10,sill,barrierBase,outward)
    batch.quad(point(0,-.16,sill),point(end,-.16,sill),point(end,.14,sill),point(0,.14,sill),barrierBase,top,6)
    for (const rail of [sill,1.55,2.13]) {
      face(batch,0,end,-.049,rail-.027,rail+.027,barrierFrame,inward)
      face(batch,0,end,.049,rail-.027,rail+.027,barrierFrame,outward)
    }
    face(glazing,0,end,0,sill,2.13,barrierPane,inward,38,.16)

    const pitch=2.25
    for (let station=Math.ceil(offset/pitch)*pitch;station<offset+end*length;station+=pitch) {
      const t=(station-offset)/length
      const lo=Math.max(0,t-.032/length), hi=Math.min(end,t+.032/length)
      face(batch,lo,hi,-.06,.80,2.18,barrierFrame,inward)
      face(batch,lo,hi,.06,.80,2.18,barrierFrame,outward)
      const along:Normal=[dx/length,0,dz/length]
      batch.quad(point(lo,-.06,.80),point(lo,.06,.80),point(lo,.06,2.18),point(lo,-.06,2.18),
        barrierFrame,[-along[0],0,-along[2]],6)
      batch.quad(point(hi,-.06,.80),point(hi,.06,.80),point(hi,.06,2.18),point(hi,-.06,2.18),
        barrierFrame,along,6)
    }
  }
}
