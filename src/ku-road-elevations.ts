import type { Road } from './geo'

// Relative camera elevations from one Naver panorama pass on Wolgok-ro 10-gil,
// September 22, 2026. Locally register the pass to the map at Jongam Bridge.
// Camera altitude and the map's elevation grid use different vertical references.
const wolgokPass = [
  [-485.4,368.3,47.15],[-466.7,362.0,46.94],[-443.3,354.1,46.71],
  [-424.5,347.8,46.47],[-401.2,339.9,46.36],[-377.9,332.0,46.42],[-354.6,324.2,46.44],
  [-336.0,317.8,46.45],[-317.4,311.5,46.42],[-298.9,305.2,46.48],
  [-275.8,297.3,46.44],[-238.8,284.7,46.43],[-211.2,274.9,46.27],
  [-193.3,267.1,46.36],
] as const

const wolgokDatum = 25.67
const roadShoulder = 17
const streetBlend = 32
const endBlend = 20

function fade(distance:number) {
  const t=Math.max(0,Math.min(1,distance))
  return t*t*(3-2*t)
}

export function kuWolgokTerrain(x:number,z:number,elevation:number) {
  const first=wolgokPass[0],last=wolgokPass.at(-1)!
  if (x<226 || x>382 || z<first[0]-endBlend || z>last[0]+endBlend) return elevation

  const next=wolgokPass.findIndex(([station])=>station>z)
  const i=next<0 ? wolgokPass.length-1 : Math.max(1,next)
  const [az,ax,ay]=wolgokPass[i-1],[bz,bx,by]=wolgokPass[i]
  const t=(z-az)/(bz-az)
  const xOnRoad=ax+(bx-ax)*t
  const cameraY=ay+(by-ay)*Math.max(0,Math.min(1,t))
  const across=Math.abs(x-xOnRoad)
  const side=1-fade((across-roadShoulder)/streetBlend)
  const ends=fade((z-first[0]+endBlend)/endBlend)*fade((last[0]+endBlend-z)/endBlend)
  const target=cameraY-wolgokDatum
  return elevation+(target-elevation)*side*ends
}

// This pass crosses Jongam Bridge at road level, rather than the viaduct above.
const jongamPass:readonly [x:number,camera:number][] = [
  [261.6,46.62],[281.3,46.73],[296.1,46.72],[310.8,46.70],[325.4,46.68],[332.0,46.66],
]

function sampleProfile(samples:readonly [number,number][],at:number) {
  const next=samples.findIndex(([station])=>station>at)
  const i=next<0 ? samples.length-1 : Math.max(1,next)
  const [a,low]=samples[i-1],[b,high]=samples[i]
  return low+(high-low)*Math.max(0,Math.min(1,(at-a)/(b-a)))
}

export function kuJongamRoadHeight(x:number) {
  return sampleProfile(jongamPass,x)-wolgokDatum-.065
}

export function kuJongamBridgeRoad(name:string,layer:number,startX:number,startZ:number,endX:number,endZ:number) {
  return name==='회기로' && layer===1 && Math.min(startX,endX)>257 && Math.max(startX,endX)<336 &&
    Math.abs(startZ+171.7)<3 && Math.abs(endZ+171.7)<3
}

// Goryeodae-ro 27-gil. Same camera pass (2026-09-22, Naver street view).
// Only relative camera heights are usable. Register the southern sample to
// the city's existing terrain at the alley mouth, without shifting Anam-ro.
const rearLanePass:readonly [z:number,camera:number][]=[
  [296.73,54.03],[301.45,54.08],[306.20,54.10],[310.92,54.15],
  [315.64,54.12],[320.30,54.07],[324.93,54.01],[329.63,54.00],
  [334.08,53.93],[338.58,53.79],[343.25,53.68],[347.91,53.53],
  [352.42,53.37],[356.58,53.29],[360.95,53.19],[365.84,53.01],
]
const rearLaneDatum=53.01-28.67

function rearLaneTerrain(x:number,z:number,elevation:number) {
  if(x< -524 || x> -460 || z<281 || z>375) return elevation
  const axis=z<320 ? -500.69+(z-320)*.24 : -500.69+(z-320)*.47
  const across=1-fade((Math.abs(x-axis)-12)/5)
  const blend=across*fade((z-281)/12)*fade((375-z)/10)
  const target=sampleProfile(rearLanePass,z)-rearLaneDatum
  return elevation+(target-elevation)*blend
}

// Law rear gate to the Old Law table, 2026-09-22, 11:49:23–11:50:16.
// Project onto the CJ facade axis. Register at the lobby approach, allowing
// for its 21 cm paving. Both speed tables are modelled above the road bed.
const lawGrade:readonly [station:number,altitude:number][]=[
  [-36,67.01],[-31,67.00],[-26,66.96],[-21,66.94],[-16.3,66.89],
  [-11.2,66.81],[-6.3,66.78],[-1.5,66.74],[3.4,66.74],[8.3,66.69],
  [13.2,66.62],[18,66.59],[22.8,66.60],[27.8,66.61],[32.8,66.65],
  [37.6,66.66],[47.5,66.68],[62.2,66.67],[77.1,66.68],
]
function lawApproachTerrain(x:number,z:number,elevation:number) {
  if(x< -269 || x> -106 || z< -211 || z> -49) return elevation
  const dx=x+199.9,dz=z+142.6
  const along=.74065*dx+.6719*dz,offset=.6719*dx-.74065*dz
  const blend=fade((along+64)/23)*fade((93-along)/26)*(1-fade((Math.abs(offset)-14)/16))
  const target=sampleProfile(lawGrade,along)-(66.67-41.23)
  return elevation+(target-elevation)*blend
}

// Bukaksan-ro west of the Law gate, one 2026-09-22 10:39:11–19 pass.
// Register the relative climb to the road bed at the mouth of the junction.
// Keep the transverse CJ approach on its separate camera datum.
const westLawPass:readonly [number,number][]=[
  [.3,67.29],[5.11,67.81],[9.89,68.52],[14.94,69.36],[19.89,69.98],
  [24.80,70.68],[29.75,71.36],[34.56,72.01],[39.41,72.70],[44.38,73.47],
  [49.18,74.07],[53.98,74.69],[58.84,75.32],[63.64,75.96],
]

function westLawTerrain(x:number,z:number,elevation:number) {
  if(x< -313 || x> -227 || z< -196 || z> -130)return elevation
  const dx=x+225.42,dz=z+168.83
  const station=-.889*dx+.458*dz
  const across=.458*dx+.889*dz+9.72+.125*station
  const shoulder=across>0 ? 4.1+3*fade((station-12)/20) : 10.7
  const blend=fade((station-2)/10)*fade((76-station)/13)*(1-fade((Math.abs(across)-shoulder)/4))
  const bed=sampleProfile(westLawPass,station)-25.74
  return elevation+(bed-elevation)*blend
}

export function kuRoadTerrain(x:number,z:number,elevation:number) {
  if(x<0) return z<0 ? westLawTerrain(x,z,lawApproachTerrain(x,z,elevation)) : rearLaneTerrain(x,z,elevation)
  const local=kuWolgokTerrain(x,z,elevation)
  if (x<225 || x>367 || z<-209 || z>-134) return local
  const eastWest=fade((x-225)/31)*fade((367-x)/29)
  const across=1-fade((Math.abs(z+171.7)-16)/20)
  const height=kuJongamRoadHeight(x)-.11
  return local+(height-local)*eastWest*across
}

// Relative longitudinal profile from the two elevated panorama passes.
// Align the 2025 and 2026 capture runs at their joins, then average their
// relative slopes. Register the common profile to the clearance at Jongam Bridge.
const expresswayGrade:readonly [z:number,delta:number][] = [
  [-447,2.004],[-419,1.725],[-380,1.451],[-335,1.107],[-290,.715],[-245,.373],
  [-200,.071],[-171.7,0],[-133,-.041],[-95,-.163],[-55,-.278],[-15,-.294],
  [25,-.205],[65,-.388],[105,-.343],[145,-.341],[185,-.309],[225,-.353],
  [265,-.345],[305,-.414],[342,-.459],[375,-.552],[425,-.534],[480,-.472],
  [535,-.479],[595,-.674],[650,-.922],[710,-1.181],[775,-1.375],[830,-1.513],
  [880,-1.704],[930,-1.985],[980,-2.019],[1023,-2.107],
]

export const kuExpresswaySoffitDepth=1.48
const jongamClearance=4.52
const mainlineDatum=kuJongamRoadHeight(281.3)+.065+jongamClearance+kuExpresswaySoffitDepth

export function kuExpresswayRoadHeight(z:number,southbound:boolean) {
  return mainlineDatum+sampleProfile(expresswayGrade,z)+(southbound ? 0 : .08)
}

export function kuExpresswayTerrain(x:number,z:number,elevation:number,decks:readonly Road[]) {
  if (x<-124 || x>367) return elevation
  const underside=kuExpresswayRoadHeight(z,true)-kuExpresswaySoffitDepth
  const groundLimit=underside-3.4
  if (elevation<=groundLimit) return elevation

  let distance=45
  for (const [,,,,,,ring] of decks) {
    for (let i=2;i<ring.length;i+=2) {
      const ax=ring[i-2],az=ring[i-1],dx=ring[i]-ax,dz=ring[i+1]-az
      if (z<Math.min(az,ring[i+1])-distance || z>Math.max(az,ring[i+1])+distance) continue
      const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
      distance=Math.min(distance,Math.hypot(x-ax-dx*t,z-az-dz*t))
    }
  }
  // Release the correction outside the viaduct and the terrain cells it spans.
  return elevation+(groundLimit-elevation)*(1-fade((distance-15)/22))
}
