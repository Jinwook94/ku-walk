import { Color } from 'three'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { cornerLift, cornerPosts, cornerSections, cornerSign } from './ku-democracy-corner-layout'
import { kuCampusBlockPavers, kuRoadAsphalt, kuTactileDots, kuTactileGuide } from './ku-street-materials'

type Point=[number,number]
type Painter=(outline:Point[],lift:number,tint:Color,kind:number)=>void
const granite=new Color('#bfbdb8'),rim=new Color('#979797'),dark=new Color('#393837')
const amber=new Color('#d3a344'),pavers=new Color('#aba9a5')
const postOrange=new Color('#c25e32'),aluminium=new Color('#a3a3a1')

export function plazaCornerPaving(paint:Painter) {
  // Continue the red surface across the strip between the OSM footway
  // and the granite border. The uphill lane meets the curb at the same bend.
  const red=new Color('#ba6964'),asphalt=new Color('#737477')
  paint([[-294.8,270.4],[-290.8,273.97],[-284.85,278.5],[-280.65,271.4],
    [-289.7,264.7]],.181,red,kuRoadAsphalt)
  paint([[-299.5,261.15],[-287.85,271.4],[-284.35,265.18],[-296.2,256.7]],.18,asphalt,kuRoadAsphalt)
  const section=(i:number,offset:number):Point=>{
    const [x,z,bx,bz]=cornerSections[i]
    const t=offset/Math.hypot(bx-x,bz-z)
    return [x+(bx-x)*t,z+(bz-z)*t]
  }
  for(let i=1;i<cornerSections.length;i++) {
    const [x,z,a,b]=cornerSections[i-1], [ex,ez,c,d]=cornerSections[i]
    paint([[x,z],[ex,ez],[c,d],[a,b]],cornerLift,pavers,kuCampusBlockPavers)
    const band=(near:number,far:number,tint:Color,kind:number)=>{
      paint([section(i-1,near),section(i,near),section(i,far),section(i-1,far)],cornerLift+.012,tint,kind)
    }
    band(0,.16,rim,21)
    if(i<=5) band(1.84,2.14,amber,kuTactileGuide)
    if(i===6) band(1.77,2.21,amber,kuTactileDots)
  }
  paint([[-277.85,266.78],[-277.56,266.85],[-276.95,263.47],[-277.25,263.45]],cornerLift+.016,amber,kuTactileGuide)
}

export function drawPlazaCorner(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  for(const [x,z] of cornerPosts) {
    const y=terrain(x,z)+cornerLift
    const at=(height:number):Vertex=>[x,y+height,z]
    // The stone cap is domed, with a narrow dark band below its lip.
    tube(batch,at(-.035),at(.035),.208,rim,.205,16)
    tube(batch,at(.035),at(.376),.205,granite,.202,16)
    tube(batch,at(.376),at(.401),.195,dark,.195,16)
    // Tapered rings need upward-facing normals on the crown.
    const cap=(angle:number,lat:number):Vertex=>[x+.206*Math.cos(lat)*Math.cos(angle),
      y+.401+.17*Math.sin(lat),z+.206*Math.cos(lat)*Math.sin(angle)]
    const normal=(angle:number,lat:number):Vertex=>[Math.cos(lat)*Math.cos(angle),
      Math.sin(lat),Math.cos(lat)*Math.sin(angle)]
    for(let i=0;i<5;i++) {
      const a=i*Math.PI/10,b=(i+1)*Math.PI/10
      for(let k=0;k<16;k++) {
        const l=k*Math.PI/8,r=(k+1)*Math.PI/8
        batch.quad(cap(l,a),cap(l,b),cap(r,b),cap(r,a),granite,
          [normal(l,a),normal(l,b),normal(r,b),normal(r,a)],6)
      }
    }
  }
  const [x,z]=cornerSign,y=terrain(x,z)+cornerLift
  tube(batch,[x,y,z],[x,y+2.22,z],.041,postOrange,.041,10)
  const axis=(t:number):Vertex=>[x+.72*t,y+2.15,z+.694*t]
  tube(batch,axis(-.09),axis(-.04),.307,rim,.307,24)
  for(const side of [-1,1]) {
    const face=side<0 ? -.091 : -.039
    tube(batch,axis(face),axis(face+side*.008),.304,aluminium,0,24)
  }
  for(const h of [1.99,2.29]) tube(batch,[x,y+h,z],[x-.08,y+h,z-.08],.028,dark,.028,8)
}
