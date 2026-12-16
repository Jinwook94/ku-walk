import {yardBlocks} from './chamsari-yard24-layout'
import {Color} from 'three'
import type {Road,SurveyCrossing,SurveyLine,Point} from './geo'
import {kuRoadAsphalt,kuRoadPaint,kuGroovedAsphalt,kuTactileDots,kuTactileGuide,kuCrossLanePavers} from './ku-street-materials'

type XZ=[number,number]
type Paint=(p:XZ[],lift:number,color:Color,kind:number)=>void

// The old centreline crossed the corner of 고려대로24길 20. Move the
// shared nodes on the footway and approach road with the junctions.
const east=-547.1,west=-589.67
export const hillPoint=(s:number,t=0):XZ=>[east-s,495.36+s*.014+t]
export function hillRoad(road:Road):Road{
 const path=road[6]
 const next=path.slice()
 let changed=false
 for(let i=0;i<path.length;i+=2){
   if(path[i]===-589.7&&path[i+1]===493.4){
     ;[next[i],next[i+1]]=hillPoint(east-west)
   }else if(path[i]===east&&path[i+1]===492.8){
     ;[next[i],next[i+1]]=hillPoint(0)
   }else continue
   changed=true
 }
 return changed?[road[0],road[1],road[2],road[3],road[4],road[5],next]:road
}
export function hillPointFeature(p:Point):Point{
 if(p[0]!==3||p[1]!==east||p[2]!==492.8)return p
 return [3,-548.189,498.529,p[3]]
}
export function oldHillLine([ink,pattern,r]:SurveyLine){
 return ink===1&&pattern===1&&r[0]===-587.56&&r[1]===490.18&&r.at(-2)===-548.96&&r.at(-1)===491.49
}
export const hillStripeCorner:XZ=[-549.024,492.917]
export function hillCrossing(c:SurveyCrossing):SurveyCrossing{
 const r=c[2][0]
 if(r[0]!==-548.89||r[1]!==490.69)return c
 return [-.02643,-.99965,[[...hillStripeCorner,-548.887,497.991,-545.263,497.915,-545.401,492.814]],0,{paint:'white',stripes:5}]
}

const edge=new Color('#e0a839'),stripe=new Color('#e8e5da'),black=new Color('#6c6b71')
const cement=new Color('#aea99d'),grate=new Color('#55565a'),iron=new Color('#29292a')
const walk=new Color('#aca6a1'),tile=new Color('#d6a541'),green=new Color('#418f68')
export function hillPaving(draw:Paint){
 const at=hillPoint
 function patch(a:number,b:number,l:number,r:number,y:number,col:Color,kind=kuRoadPaint){
   draw([at(a,l),at(b,l),at(b,r),at(a,r)],y,col,kind)
 }
 function stroke(a:number,b:number,c:number,d:number,w:number,y:number,col:Color){
   const f=w/(2*Math.hypot(a-c,b-d)),x=(d-b)*f,z=(a-c)*f
   draw([at(a+x,b+z),at(c+x,d+z),at(c-x,d-z),at(a-x,b-z)],y,col,kuRoadPaint)
 }
 // Four metre grooved carriageway with flush concrete gutters on both sides.
 patch(1.946,41.088,-2.137,2.137,.211,black,kuGroovedAsphalt)
 for(const s of [-1,1]){
   function strip(a:number,b:number,l:number,r:number,y:number,col:Color){
     patch(a,b,s>0?l:-r,s>0?r:-l,y,col)
   }
   strip(2.011,40.993,2.129,2.624,.213,cement)
   for(let i=2.133;i<41;i+=1.713)strip(i,i+.014,2.149,2.621,.214,grate)
   for(const a of s<0?[2.188,7.666,13.274,18.743,24.308,29.921,35.571]:[2.134,7.863,13.466,19.137,24.806,30.455,36.091]){
     strip(a,a+3.839,1.935,2.091,.227,edge)
   }
   for(const a of s<0?[4.912,10.835,17.162,24.552,37.298]:[3.811,12.437,22.285,33.172]){
     strip(a,a+1.116,2.182,2.567,.22,iron)
     strip(a,a+1.116,2.36,2.383,.223,grate)
     for(let j=0;j<21;j++)strip(a+j*.054,a+j*.054+.019,2.186,2.561,.224,grate)
   }
   for(const [x,d] of [[2.309,-1],[40.21,1]]){
     stroke(x,s*2.011,x+d*.713,s*2.131,.154,.228,edge)
     stroke(x+d*.713,s*2.131,x+d*1.174,s*2.459,.155,.228,edge)
   }
 }
 // Both junctions have a bent turn arrow and a crossed-out through movement.
 for(const [origin,dir] of [[9.861,-1],[33.418,1]]){
   const pt=(x:number,z:number)=>at(origin+x*dir,z*dir)
   for(const side of [-1,1])stroke(origin-.557*dir,side*.489,origin+.557*dir,-side*.489,.143,.232,stripe)
   stroke(origin-.611*dir,0,origin-1.715*dir,0,.153,.232,stripe)
   stroke(origin+.648*dir,0,origin+2.582*dir,0,.181,.232,stripe)
   stroke(origin+2.487*dir,0,origin+2.487*dir,.472*dir,.188,.232,stripe)
   draw([pt(1.504,.398),pt(3.403,.398),pt(2.686,.98)],.233,stripe,kuRoadPaint)
 }
 const asphalt=new Color('#807e7b'),blue=new Color('#508198')
 draw([[-594.042,474.504],[-587.961,474.504],[-587.895,516.216],[-594.042,516.216]],.206,asphalt,kuRoadAsphalt)
 for(const z of [482.971,488.643,498.391,504.063]){
   draw([[-593.691,z],[-591.271,z],[-591.271,z+5.526],[-593.691,z+5.526]],.212,blue,kuRoadPaint)
   draw([[-593.567,z+.112],[-591.389,z+.112],[-591.389,z+5.416],[-593.567,z+5.416]],.216,asphalt,kuRoadAsphalt)
 }
 for(const z of [477.692,482.699,487.706,500.482,505.489,510.496]){
   draw([[-588.402,z],[-588.26,z],[-588.26,z+3.008],[-588.402,z+3.008]],.218,edge,kuRoadPaint)
 }
 patch(40.955,41.528,-2.122,2.132,.214,cement)
 patch(41.954,43.127,-.139,.143,.229,stripe)
 patch(42.837,43.131,-1.123,1.144,.23,stripe)
 // A staggered west arm. Leave the north and east arms on their surveyed alignment.
 patch(-2.315,1.948,-2.564,2.685,.214,green)
 patch(.02,1.954,2.681,4.223,.212,walk,kuCrossLanePavers)
 patch(.156,1.486,2.735,3.299,.226,tile,kuTactileDots)
 patch(.664,.975,3.295,4.221,.226,tile,kuTactileGuide)
}

export const hillCars=[
 {x:-592.443,z:485.811,angle:.045,model:'carnival',paint:'#dddede',followGrade:true},
 {x:-592.419,z:491.485,angle:.013,model:'ioniq-5',paint:'#eeeae6',followGrade:true},
 {x:-592.314,z:501.283,angle:.012,model:'sonata-the-edge',paint:'#88898f',followGrade:true},
 {x:-590.36,z:624.65,angle:.014,model:'sonata-the-edge',paint:'#393b40',followGrade:true},
 {x:-590.29,z:630.24,angle:.012,model:'ioniq-5',paint:'#d9dcdd',followGrade:true},
 {x:-590.22,z:635.53,angle:.016,model:'carnival',paint:'#eeeeec',followGrade:true},
 {x:-590.16,z:640.85,angle:.016,model:'sonata-the-edge',paint:'#f4f5f6',followGrade:true},
 {x:-590.04,z:649.3,angle:.012,model:'sonata-the-edge',paint:'#292934',followGrade:true},
 {x:-592.301,z:507.075,angle:.011,model:'carnival',paint:'#f1eeec',followGrade:true},
] as const
export const hillTrees:Point[]=Array.from({length:11},(_,i)=>[4,-595.441-(i%3)*.556,475.935+i*3.893,'느티나무'])
export const poles:XZ[]=[hillPoint(1.993,2.868),hillPoint(21.588,2.282),[-593.625,496.12]]
export function hillBlocks(x:number,z:number,r:number){
 if(z<473-r||z>652+r||x< -595-r||x> -548+r)return false
 if(z>517+r&&z<621-r)return false
 if(yardBlocks(x,z,r))return true
 if(Math.abs(x+594.222)<.204+r&&z>474.504-r&&z<516.216+r)return true
 if(poles.some(([px,pz])=>Math.hypot(px-x,pz-z)<.18+r))return true
 if(Math.abs(x+593.279)<.384+r&&Math.abs(z-495.791)<.35+r)return true
 return hillCars.some(c=>Math.abs(c.x-x)<.947+r&&Math.abs(c.z-z)<(c.model==='carnival'?2.576:2.404)+r)
}
