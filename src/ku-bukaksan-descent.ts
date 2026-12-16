import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { bukaksanLamp, bukaksanPoint, bukaksanRails, bukaksanSidewalk, bukaksanStop, bukaksanUtilityPoles } from './ku-bukaksan-descent-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,pigment:Color,kind:number)=>void

const concrete = new Color('#888982')
const paving = new Color('#909497')
const ochreSetts = new Color('#8c785a')
const drainInk = new Color('#494c49')
const tactileYellow = new Color('#d1a64a')
const curbPaint = new Color('#bf9d38')
const redAsphalt = new Color('#975b57')
const lanePaint = new Color('#e0e1da')
const galvanized = new Color('#a7a9a8')
const coatedSteel = new Color('#3e4240')
const green = new Color('#53794a')
const white = new Color('#deded1')
const wire = new Color('#2d2c29')

const at = (along:number,across:number,y:number):Vertex => {
  const [x,z]=bukaksanPoint(along,across)
  return [x,y,z]
}

export function drawBukaksanDescent(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const {start,end}=bukaksanSidewalk
  const ribbon=(a:number,b:number,c:number,d:number,lift:number,ink:Color,kind:number) =>
    pave([bukaksanPoint(a,c),bukaksanPoint(b,c),bukaksanPoint(b,d),bukaksanPoint(a,d)],lift,ink,kind)
  const ground=(along:number,across:number)=>geo.meshHeight(...bukaksanPoint(along,across))

  ribbon(start,end,-5.43,-3.25,.248,ochreSetts,25)
  ribbon(start,end,3.23,5.58,.249,paving,25)
  for (const [left,right] of [[-3.43,-3.20],[3.2,3.43]]) {
    ribbon(start,end,left,right,.254,concrete,6)
    const laneEdge=left<0?right+.06:left-.06
    ribbon(start,end,laneEdge-.045,laneEdge+.045,.192,curbPaint,5)
    for (let s=start+3;s<end-.4;s+=6.65) {
      ribbon(s,s+.37,left+.046,right-.038,.267,drainInk,6)
      for (let i=1;i<5;i++) ribbon(s+.065*i,s+.065*i+.019,left+.053,right-.048,.272,galvanized,6)
    }
  }
  ribbon(11.8,28.6,-3.10,-.11,.182,redAsphalt,4)
  ribbon(14.62,15.28,3.83,4.36,.266,tactileYellow,9)

  // The uphill lane carries a left-to-right 30 for drivers approaching the crossing.
  const mark=(outline:Point[])=>pave(outline.map(([u,v])=>bukaksanPoint(32.1-v,-2.02-.91*u)).reverse(),.205,lanePaint,5)
  const bar=(left:number,right:number,low:number,high:number)=>mark([[left,low],[right,low],[right,high],[left,high]])
  bar(-.21,-.06,0,1.79)
  bar(-.69,-.21,0,.15)
  bar(-.57,-.21,.85,1.00)
  bar(-.69,-.21,1.65,1.79)
  const outer:Point[]=[[.24,0],[.59,0],[.75,.20],[.75,1.59],[.59,1.79],[.24,1.79],[.08,1.59],[.08,.20]]
  const inner:Point[]=[[.28,.15],[.55,.15],[.61,.26],[.61,1.53],[.55,1.64],[.28,1.64],[.22,1.53],[.22,.26]]
  outer.forEach((point,i)=>{
    const next=(i+1)%outer.length
    mark([point,outer[next],inner[next],inner[i]])
  })

  for (const {start,end,across,crash:crashRail} of bukaksanRails) {
    const bays=Math.ceil((end-start)/(crashRail?2.6:1.85))
    const railPoint=(along:number,lift:number,offset=0)=>at(along,across+offset,ground(along,across)+.248+lift)
    for (let i=0;i<=bays;i++) {
      const a=start+(end-start)*i/bays
      tube(batch,railPoint(a,-.09),railPoint(a,crashRail?.73:1.02),crashRail?.048:.05,coatedSteel,.044,6)
      if(i===bays) continue
      const b=start+(end-start)*(i+1)/bays
      if(crashRail) {
        for (const [rise,offset] of [[.34,.085],[.47,.125],[.59,.082]]) {
          tube(batch,railPoint(a,rise,offset),railPoint(b,rise,offset),.071,galvanized,.071,6)
        }
      } else {
        for (const [rise,radius] of [[.31,.021],[.60,.023],[.934,.036]]) {
          tube(batch,railPoint(a,rise),railPoint(b,rise),radius,coatedSteel,radius,6)
        }
      }
    }
  }

  const {along:s,across:d}=bukaksanStop
  const base=ground(s,d)+.25
  const stop=new Wall(batch,at(s-.235,d,base),at(s+.235,d,base),[-.392,0,-.920],2.54)
  stop.fixture(0,stop.width,0,.094,-.14,.14,white)
  stop.fixture(.19,.27,.075,2.48,-.042,.05,green)
  stop.fixture(.029,.431,1.72,2.49,-.06,.067,green)
  stop.fixture(.038,.422,1.39,1.72,-.054,.068,white)
  stop.signFace(anamSign('bukaksanBusStop',geo.data.storefronts?.length ?? 0),.38,.75,stop.width/2,2.10,.072)
  for(const y of [1.475,1.545,1.615]) stop.surface(.08,.38,y,y+.015,concrete,.072,6)

  const {along:a,across:b}=bukaksanLamp
  const lampY=ground(a,b)+.25
  tube(batch,at(a,b,lampY),at(a,b,lampY+5.86),.077,coatedSteel,.045,8)
  tube(batch,at(a,b,lampY+5.86),at(a+.37,b-1.82,lampY+6.06),.037,coatedSteel,.023,8)
  tube(batch,at(a+.37,b-1.70,lampY+6.05),at(a+.39,b-2.04,lampY+6.04),.086,coatedSteel,.052,8)

  const wireEnds=bukaksanUtilityPoles.map(([along,across,height])=>{
    const floor=ground(along,across)+.25
    const top=floor+height
    tube(batch,at(along,across,floor),at(along,across,top),.133,concrete,.075,10)
    for(const y of [top-.86,top-1.12]) {
      tube(batch,at(along,across-.60,y),at(along,across+.52,y),.04,coatedSteel,.04,5)
      for(const off of [-.46,.35]) tube(batch,at(along,across+off,y),at(along,across+off,y+.20),.035,white,.031,6)
    }
    return {along,across,top}
  })
  const [west,east]=wireEnds
  for(const [offset,height] of [[-.46,-.66],[.35,-.92],[.09,-2.54],[-.03,-2.82]]) {
    const cablePoint=(t:number)=>at(west.along+(east.along-west.along)*t,
      west.across+(east.across-west.across)*t+offset,west.top+(east.top-west.top)*t+height-3.1*t*(1-t))
    for(let i=0;i<15;i++) tube(batch,cablePoint(i/15),cablePoint((i+1)/15),.015,wire,.015,5)
  }

}
