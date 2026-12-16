import { Color } from 'three'
import { kuPoliticalGatePavers, kuTactileDots, kuTactileGuide } from './ku-street-materials'

type Point=[number,number]
type Pave=(region:Point[],lift:number,color:Color,kind:number)=>void

// The surveyed point snaps upstream onto the narrow road. Replace just this
// marker, leaving the other Goryeodae-ro crossings and survey polygons intact.
export const isPoliticalLaneCrossing=(x:number,z:number)=>Math.hypot(x+478.8,z-366)<.15

// September views ROUFCv8_fT0q5i0Q3mQ3Ag and 44L6tFtV_b1RDns2iWTRMA.
// Metres along the kerb from CU towards the bank, then out towards the road.
function point(u:number,v:number):Point {
  return [-483.16+u+.115*v,364.82+v-.044*u]
}

export function paintPoliticalCrossing(pave:Pave) {
  const gray=new Color('#85828a'),repair=new Color('#77747b'),stone=new Color('#aaa49e')
  const yellow=new Color('#f7b62e'),white=new Color('#fcfaf1'),worn=new Color('#c1bdb6')
  const iron=new Color('#504846'),slot=new Color('#232528'),steel=new Color('#757473')
  const patch=(points:Point[],y:number,c:Color,k=kuPoliticalGatePavers)=>
    pave(points.map(([u,v])=>point(u,v)),y,c,k)
  const rect=(a:number,b:number,l:number,r:number,y:number,c:Color,k=kuPoliticalGatePavers)=>
    patch([[a,l],[b,l],[b,r],[a,r]],y,c,k)

  patch([[-1.46,-2.8],[4.66,-2.8],[6.37,2.69],[.02,2.69]],.218,gray)
  patch([[.52,-1.84],[4.74,-1.34],[5.32,1.08],[4.14,2.68],[2.32,2.68],[.8,1.32]],.221,repair,47)
  // A short remnant on the CU side and a break around the service cover.
  rect(.49,.94,1.81,2.36,.231,worn)
  rect(1.43,1.89,-.52,.18,.231,white)
  rect(1.43,1.89,1.17,2.37,.231,white)
  rect(2.38,2.85,-.52,2.37,.231,white)
  rect(3.34,3.81,-.52,2.37,.231,white)
  rect(4.30,4.77,-.52,2.37,.231,worn)
  patch([[5.26,-.42],[5.72,1.18],[5.72,2.36],[5.26,2.36]],.231,worn)
  const ring=(r:number)=>Array.from({length:32},(_,i):Point=>
    [1.66+r*Math.cos(i*Math.PI/16),.67+r*Math.sin(i*Math.PI/16)])
  patch(ring(.366),.232,steel,6)
  patch(ring(.325),.235,iron,6)
  for(let i=-4;i<=4;i++){
    const v=.064*i,half=Math.sqrt(.298**2-v*v)
    rect(1.66-half,1.66+half,.664+v,.676+v,.239,steel,6)
  }

  for(const side of [-1,1]){
    const bank=side===1
    const origin=bank ? 6.26 : .02
    const bend=bank ? .29 : .03
    const turn=bank ? 1.32 : 2.05,radius=bank ? 1.28 : 1.62
    const at=(u:number,v:number):Point=>[origin+side*u+bend*(Math.min(v,turn)-turn),v]
    const band=(a:number,b:number,l:number,r:number,y:number,c:Color,k=kuPoliticalGatePavers)=>
      patch([at(a,l),at(b,l),at(b,r),at(a,r)],y,c,k)
    band(-.36,radius,-1.22,turn,.223,stone)
    band(-.36,.05,-1.22,turn,.227,new Color('#b9afa3'),8)
    band(-.31,-.05,.04,1.05,.233,slot,6)
    for(let i=0;i<=16;i++)band(-.31,-.05,.04+i*.062,.053+i*.062,.237,steel,6)
    band(-.19,-.17,.04,1.05,.237,steel,6)
    band(.14,.74,.14,1.94,.236,yellow,kuTactileDots)
    const guide=bank ? 1.30 : 1.41
    band(.71,2.25,guide,guide+.30,.237,yellow,kuTactileGuide)
    const arc=(angle:number,r:number):Point=>[origin+side*(radius-r*Math.cos(angle)),turn+r*Math.sin(angle)]
    for(let i=0;i<14;i++){
      const a=i*Math.PI/28,b=(i+1)*Math.PI/28
      const curve=(r:number,s:number,y:number,c:Color)=>
        patch([arc(a,r),arc(a,s),arc(b,s),arc(b,r)],y,c)
      patch([arc(a,0),arc(a,radius),arc(b,radius)],.224,stone)
      curve(radius,radius+.37,.225,gray)
      curve(radius+.11,radius+.23,.232,yellow)
    }
  }
}
