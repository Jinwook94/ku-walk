import type {ScienceContext,ScienceZone} from './ku-sci-types'
import {axis,type Axis} from './ku-sci-b-layout'
import {kit,tint,frame,white,type V} from './ku-sci-b-kit'
import {drawPineStand} from './ku-law-pines'
import {cluster} from './ku-forest'
import {streetShrub} from './kkachigogae-street'
import {anamSign} from './anam-signs'
import {kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers,kuGateLaneBond} from './ku-street-materials'
import {tube} from './traffic-fixtures'

// Survey runs follow the mapped centre lines. Setbacks are measured from
// the street, independently of the simplified cadastral footprints.
const hill=axis(-800.6,959.5,-721.2,887),bend=axis(-721.2,887,-695.3,852.2)
const west=axis(-1029.6,622.9,-1019,705.7),back=axis(-1067.1,655.2,-1035.6,724.4)
const climb=axis(-1035.6,724.4,-1014.4,714.7)
const lower=axis(-1071.1,621.1,-1126.2,616.7)
const alley=axis(-831.7,979.9,-916.2,991.2)
const returnLane=axis(-800.6,959.5,-831.7,979.9)
const shed=axis(-717.6,877,-717.6,864)
const approach=axis(-1065.8,772.6,-1031,862)
const lane16=axis(-1037.4,388.2,-965.4,401.9)
const ledgeStreet=axis(-1037.4,388.2,-1044.6,432.3)
const archHouse=frontage(ledgeStreet,-1,13,24,3.86)
const north=axis(-1068,622.9,-1029.6,622.9)
const brickWall=frontage(approach,-1,69,90,3.45)
const schoolCorner=frontage(approach,1,71,81,4.3)
const redVilla=frontage(approach,-1,70,88,6.8)
const lowHome=frontage(back,1,47,63,4.2)
const splitHome=frontage(back,-1,57,70,4.15)
const cornerVilla=frontage(lower,-1,4,15,4)
const stairVilla=frontage(alley,-1,6,17,4)
const gardenReturn=frontage(back,1,63,72,3.23)
const apartmentWall=frontage(lower,1,7,48,3.45)
const red='#944f42',brown='#724538',sand='#dac9b6',ivory='#e2dfd7',pink='#c78870',slate='#62646b'
// Narrow approaches outside the photo run retain the map's individual
// long edges, depths and floor counts. Finishes are neighbourhood estimates.
const edges:[number,number,number,number,number,number,string,Lot[6],string][]=[
 [-1037.1,384.6,-1014.6,388.8,14,7,ivory,'porch','-1037.1,384.6'],
 [-1016.7,396.3,-1034.3,393.5,6.4,3,brown,'garden','-1017.9,402.7'],
 [-999.4,399,-1014.6,396.2,6.6,3,red,'porch','-1014.3,394.7'],
 [-1005.8,388.5,-980.2,393.4,11.5,4,ivory,'porch','-1003.6,376.9'],
 [-980.1,403.6,-994.3,400.6,6.3,3,'#b87043','porch','-994.9,398.7'],
 [-978,394.7,-968.7,396.7,14,3,ivory,'porch','-968.7,396.7'],
 [-1037.5,876.5,-1042.2,865.7,16.5,4,red,'steps','-1037.5,876.5'],
 [-1044.4,862.7,-1047.5,854.9,15,3,sand,'garden','-1058.5,868.3'],
 [-999.7,936.6,-1003.9,929.4,11,3,brown,'porch','-1009.5,942.4'],
 [-994.4,949.4,-998.9,943.3,14,3,ivory,'shutter','-998.9,943.3'],
 [-985.8,969.6,-992.3,955.9,15,4,pink,'steps','-992.3,955.9'],
 [-1055.3,669,-1037,662.7,6.6,3,ivory,'shutter','-1037,662.7'],
 // Opposite silhouettes in the gap over the west retaining wall.
 [-1052.8,405.6,-1052.8,398.5,11.9,4,'#995844','shutter','-1052.8,405.6'],
 [-1058.1,431.2,-1058.3,426.2,9.2,3,brown,'steps','-1067.3,431.6'],
 [-1057.2,442.4,-1057.2,435.7,10.1,3,'#a4765e','garden','-1057.2,442.4'],
 [-842.7,975.5,-830.6,972.1,5,3,'#bc9184','steps','-830.6,972.1'],
 [-823.3,969.3,-818.9,965.3,7.1,3,sand,'steps','-818.3,966'],
]
const anchors=new Set([
 ...edges.map(e=>e[8]),
 '-1033.4,406','-1032.6,429.7',
 '-1124.7,625','-847.1,991.9','-865.4,978.3','-860.6,985.6',
 '-874.6,989.7','-875.8,979.7','-870.8,978','-904.9,982.5',
 '-1065.9,785.5','-1076.9,635','-1096.9,631.8','-1078.5,614.8',
 '-1060,692.7','-1050.3,628.2','-1042.2,628.5','-1016.5,651','-1013.7,654.3',
 '-763.1,917.2','-793.9,941.1','-768.3,922.1','-766.3,937.8','-756.5,935.5',
 '-747,931.4','-736.1,915.7','-723.4,880','-715.2,897.8','-727.9,900.9','-743.4,884.4',
])
// Front edge runs left to right seen from indoors. Positive normal faces street.
function frontage(a:Axis,side:number,start:number,end:number,offset:number){
 const l=a.at(start,side*offset),r=a.at(end,side*offset)
 return side<0?axis(...l,...r):axis(...r,...l)
}
type Lot=[start:number,end:number,setback:number,depth:number,levels:number,tint:string,entry:'steps'|'shutter'|'porch'|'garden']
function row(a:Axis,side:number,plans:Lot[]){
 return plans.map(([l,r,d,depth,levels,color,entry])=>({a:frontage(a,side,l,r,d),depth,levels,color,entry}))
}
export const lots=[
 ...edges.map(([x,z,X,Z,depth,levels,color,entry])=>({a:axis(x,z,X,Z),depth,levels,color,entry})),
 // Kakao Skyview shows a continuous low-rise strip west of the
 // apartment drive. The individual roof breaks and finishes are estimates.
 {a:archHouse,depth:13,levels:3,color:brown,entry:'steps' as const},
 ...row(ledgeStreet,-1,[[25.2,35,3.84,13,3,red,'shutter'],[36,45,4,11,2,brown,'garden']]),
 ...row(approach,1,[
  [4,16,4,10,3,red,'porch'],[17.5,27,5,9,2,brown,'garden'],
  [28,42,3.9,11,4,ivory,'shutter'],[44,55,4.6,10,3,pink,'steps'],
  [57,70,5.1,8,2,red,'garden'],
 ]),
 {a:schoolCorner,depth:9,levels:4,color:'#49484b',entry:'porch' as const},
 {a:redVilla,depth:12,levels:4,color:pink,entry:'shutter' as const},
 ...row(climb,1,[[5,18,4.6,10,4,red,'porch']]),
 // j0 to j3: pale corner villa, then a descending row of brick homes.
 {a:cornerVilla,depth:10,levels:4,color:ivory,entry:'porch' as const},
 ...row(lower,-1,[
  [16,27,4.8,10,3,ivory,'steps'],
  [28,38,4,9,4,red,'garden'],[39,48,4.4,9,3,brown,'steps'],
 ]),
 // Retain the bend at the western end of the b-series walk. The roof
 // breaks here are interpolated between the small cadastral polygons.
 {a:stairVilla,depth:9,levels:4,color:brown,entry:'steps' as const},
 ...row(alley,-1,[
  [20,29,4.2,9,3,red,'garden'],
  [33,44,4.4,12,3,brown,'steps'],
 ]),
 ...row(alley,1,[
  [22,34,4,8,3,red,'steps'],[36,43,5,6,1,sand,'shutter'],
  [44,53,4,8,3,ivory,'porch'],[56,74,4.2,7,3,brown,'steps'],
 ]),
 // Reverse run b0–b6. Leave the surveyed shop on parcel 2049 intact.
 ...row(returnLane,1,[[2.8,14.4,4.6,8,3,red,'steps']]),
 ...row(returnLane,-1,[[23.5,35,4.1,9,4,ivory,'shutter']]),
 ...row(hill,-1,[
  [1,14,4.9,10,4,ivory,'porch'],[15,35,3.7,12,3,brown,'shutter'],
  [37,49,4.4,10,4,red,'steps'],[51,74,4,13,4,pink,'porch'],
  [76,86,5.5,10,3,slate,'garden'],[88,102,3.9,12,3,red,'shutter'],
 ]),
 ...row(hill,1,[
  [7,22,3.8,10,5,sand,'shutter'],[24,35,4.5,11,4,slate,'steps'],
  [37,50,5,10,3,red,'garden'],[52,65,4,11,5,ivory,'porch'],
  [66,77,4.9,9,3,brown,'steps'],[79,95,3.6,11,4,red,'shutter'],
  [96,106,4.1,10,3,brown,'steps'],
 ]),
 // Face the two low houses onto opposite sides of F's temporary passage.
 {a:shed,depth:9,levels:1,color:red,entry:'garden' as const},
 {a:axis(-710.8,847,-710.8,858),depth:6.8,levels:2,color:brown,entry:'steps' as const},
 ...row(bend,1,[[6,25,7.2,12,6,sand,'garden'],[26,34,5,9,4,ivory,'porch']]),
 ...row(north,1,[[4,18,4.5,13,5,ivory,'porch'],[20,34,4,12,4,sand,'shutter']]),
 ...row(west,-1,[[12,26,4,10,4,ivory,'porch'],[28,43,4.5,10,3,red,'steps']]),
 ...row(west,1,[[51,62,4.8,8,2,pink,'steps'],[64,77,4.5,8,3,sand,'shutter']]),
 ...row(back,-1,[[29,42,4,9,2,brown,'garden'],[44,56.4,4,8,2,red,'shutter']]),
 {a:splitHome,depth:8,levels:3,color:red,entry:'steps' as const},
 ...row(back,1,[[22,29,5,8,3,ivory,'steps'],[31,45,4,9,3,red,'porch']]),
 {a:lowHome,depth:9,levels:1,color:brown,entry:'garden' as const},
]
type House=typeof lots[number]
// Clear dimensions inside the two entrance piers, shared by mesh and motion.
const bayLeft=2.89,bayRight=6.5,bayDepth=3.75,pierDepth=.63
function houseBlocks({a,depth,entry}:House,x:number,z:number,r:number){
 if(a===archHouse){
  const [u]=a.local(x,z)
  return inside(a,x,z,r,depth,u<2.5?.69:.89)
 }
 if(a===lowHome){
  const [u]=a.local(x,z)
  return inside(a,x,z,r,depth,u<=8+r||u>=10-r?1.04:0)
 }
 if(a===splitHome){
  const [u,v]=a.local(x,z)
  return inside(a,x,z,r,depth,.32)&&(u<=8.1+r||u>=12.56-r||v<=-bayDepth+r)
 }
 if(a===shed||entry==='shutter')return inside(a,x,z,r,depth,0)
 if(entry!=='porch'){
  if(!inside(a,x,z,r,depth,1.18))return false
  const [u,v]=a.local(x,z)
  return v<=r||(u>=.44-r&&u<=2.31+r)||(u>=2.55-r&&v<=.95+r)
 }
 if(!inside(a,x,z,r,depth,pierDepth))return false
 const [u,v]=a.local(x,z)
 if(a===schoolCorner&&u<bayLeft+r){
  return v<=-bayDepth+r||((u<=.29+r&&v<=r||u>=bayLeft-.23-r)&&v>=-.37-r)
 }
 if(v>r)return (u>=bayLeft-.23-r&&u<=bayLeft+r)||(u>=bayRight-r&&u<=bayRight+.23+r)
 return u<=bayLeft+r||u>=bayRight-r||v<=-bayDepth+r
}
// d0–d3. The western home sits below the centreline, with two projecting
// sunrooms and an enclosed upper terrace above the charcoal roof.
function lowBrickHome(c:ScienceContext,a:Axis,footing:number){
 const k=kit(c,a),w=a.length
 const y=c.geo.meshHeight(...a.at(4,4.2))+.17
 const eave=y+2.82
 k.box(0,w,footing,eave,-9,0,brown,23,true)
 k.box(0,w,eave,eave+.84,-9,-1.45,'#39363a',20,true)
 // Continuous sloping shingle courses, stepped only at the sill line.
 const rise=.84,run=1.87,slope=Math.hypot(rise,run)
 for(let i=0;i<9;i++){
  const h=eave+rise*i/9,d=.42-run*i/9,b=h+rise/9,f=d-run/9
  k.batch.quad(k.p(-.1,h,d),k.p(w+.1,h,d),k.p(w+.1,b,f),k.p(-.1,b,f),
   tint(i%2?'#323237':'#36353b'),[-a.dz*rise/slope,run/slope,a.dx*rise/slope],20,0,w+.2,slope/9)
 }
 k.box(-.1,w+.1,eave-.2,eave,-1.46,.43,'#a67243',20,true)
 k.box(2.5,9.6,eave+.84,eave+2.18,-5,-1.46,'#526060',20,true)
 k.windows(2.52,9.58,eave+.88,eave+2.15,-1.43,6,'#63777a','#b3b5b1',.92)
 k.box(2.4,9.7,eave+2.18,eave+2.29,-5.1,-1.34,'#508686',20,true)
 for(const [l,r] of [[3.6,8.25],[9.65,14.8]]){
  k.box(l,r,y-.42,eave-.16,0,.68,'#996445',20,true)
  k.windows(l+.08,r-.08,y+.55,eave-.23,.71,4,'#556464','#978f80',.91)
  k.box(l-.08,r+.08,eave-.26,eave-.13,0,.87,'#535563',20,true)
  if(l>9)for(let u=l+.13;u<r;u+=.14)k.face(u,u+.022,y+.56,eave-.23,.79,'#a8a59d')
 }
 k.windows(8.39,9.55,y-.1,y+2.15,.05,2,'#27373e',frame)
 for(let i=0;i<8;i++){
  if(i===4)continue
  const h=c.geo.meshHeight(...a.at(2*i+1,.9))
  k.box(2*i,2*i+2,h-.65,h+.96,.76,1.01,brown,23,true)
  k.box(2*i,2*i+2,h+.96,h+1.04,.74,1.04,'#855347',23,true)
  const [x,z]=a.at(2*i+1,1.23)
  streetShrub(c.tile(x,z),x,h,z,i,.82)
 }
}
// g0, q0, p0: a shutter to the left of the small sliding window, an
// exterior stair to the right. Stair count and the rear wall are inferred.
function splitVilla(c:ScienceContext,a:Axis,footing:number){
 const k=kit(c,a),w=a.length,y=c.geo.meshHeight(...a.at(4.5,.24))+.08
 const rim=y+2.47,top=rim+7.05,stone='#aca9a1'
 k.box(0,w,footing,rim,-8,-bayDepth,'#555457',20,true)
 for(const [l,r] of [[0,.24],[3.57,6.24],[7.81,8.1],[12.56,w]]){
  k.box(l,r,footing,rim,-bayDepth,0,stone,20,true)
  for(let j=1;j<4;j++)k.face(l,r,y+j*.61,y+j*.61+.012,.01,'#898882')
 }
 k.windows(4.02,5.38,y+.78,y+1.65,.035,2,'#454b4a',white,.93)
 k.face(4.08,4.67,y+.82,y+1.56,.05,'#7a8482')
 tube(k.batch,k.p(6.05,y-.43,.16),k.p(6.05,rim,.16),.115,tint('#8e8c85'),.115,10)
 k.box(.24,3.57,footing,rim,-bayDepth,-.08,'#524e4b',20,true)
 for(let i=0;i<16;i++)k.face(.24,3.57,y+.15*i,y+.15*i+.025,-.06,'#7b7771')
 // Carry the concrete apron into the bay on the same terrain triangles.
 c.pave(k.batch,[a.at(8.1,.21),a.at(12.56,.21),a.at(12.56,-bayDepth),a.at(8.1,-bayDepth)],.09,tint('#787673'),6)
 k.box(8.32,12.34,rim-.14,rim-.08,-2,-1.82,white,20,true)
 k.box(8.1,12.56,y+.19,y+.44,-bayDepth,-bayDepth+.08,'#302f2c',20,true)
 k.box(7.81,w,rim,rim+.69,0,.53,stone,20,true)
 k.box(7.81,w,rim+.69,rim+3.35,0,.46,red,23,true)
 k.windows(7.95,w-.11,rim+1.29,rim+3.19,.486,5,'#718385',frame,.88)
 k.box(7.7,w+.12,rim+3.35,rim+3.51,0,.68,frame,20,true)
 for(let i=0;i<12;i++){
  const d=.24-.29*i
  k.box(6.24,7.81,footing,y+.18*(i+1),d-.3,d,'#aaa89d',20,true)
  if(i%4===0)tube(k.batch,k.p(7.65,y+i*.18,d),k.p(7.65,y+.99+i*.18,d),.034,tint(frame),.034,6)
 }
 k.box(6.24,7.81,footing,y+2.16,-bayDepth,-3.24,stone,20,true)
 tube(k.batch,k.p(7.65,y+.99,.24),k.p(7.65,y+3.15,-3.24),.038,tint(frame),.038,6)
 k.box(0,w,rim,top,-8,-bayDepth,red,23,true)
 k.box(0,6.24,rim,top,-bayDepth,0,red,23,true)
 k.box(7.81,w,rim,top,-bayDepth,0,red,23,true)
 k.box(6.24,7.81,rim+2.8,top,-bayDepth,0,red,23,true)
 k.windows(6.32,7.72,y+2.16,y+4.32,-bayDepth+.05,2,'#323f45',frame)
 k.box(0,6.28,rim,rim+.94,0,.39,stone,20,true)
 for(let u=.08;u<6;u+=1.04)k.box(u,u+1,rim+.2,rim+.8,.39,.417,'#b9b7af')
 for(const h of [.94,1.05])k.box(0,6.28,rim+h,rim+h+.052,0,.44,'#79766a')
 for(let i=0;i<2;i++){
  const b=rim+1.33+i*3.05
  for(const l of (i?[.62,3.61,8.43,10.74]:[.62,3.61]))k.windows(l,l+1.83,b,b+1.49,.04,2,'#536268',white)
  if(i)k.windows(6.36,7.66,b-.44,b+1.83,.05,2,'#2f4146',frame)
 }
 k.box(-.12,w+.12,top,top+.29,-8.12,.15,frame,20,true)
}
function house(ctx:ScienceContext,{a,depth,levels,color,entry}:House){
 const c={...ctx,tile:ctx.buildingTile??ctx.tile}
 const w=a.length,ground=(u:number,d=0)=>{
  const [x,z]=a.at(u,d),terrain=ctx.geo.meshHeight(x,z)
  if(z<420&&x< -1013&&x> -1045){
   const [s,v]=lane16.local(x,z)
   if(s> -ledge&&s<22&&v> -8&&v<24)return upperLane(s,v,terrain)
  }
  return terrain
 }
 const threshold=ground(1.35,.25)+.12,garage=ground(4.5)+.1
 const h=Math.max(threshold,garage,ground(w/2)-.8),top=h+levels*3.05
 const footing=Math.min(...[0,w/2,w].flatMap(u=>[ground(u),ground(u,-depth)]))-1.5
 const k=kit(c,a),brick=[red,brown,pink,'#49484b'].includes(color),trim=brick?'#dad1c2':frame
 if(a===splitHome)return splitVilla(c,a,footing)
 if(a===lowHome)return lowBrickHome(c,a,footing)
 const raised=entry==='steps'||entry==='garden'
 if(entry==='porch'){
  const ceiling=garage+2.5
  // Keep the actual opening free of a foundation face, even on the uphill side.
  k.box(0,w,footing,ceiling,-depth,-bayDepth,'#555555',20,true)
  for(const [l,r] of [[0,bayLeft],[bayRight,w]]){
   if(a===schoolCorner&&l===0){
    // The south return is open between the pier and the back wall.
    k.box(0,.29,footing,ceiling,-.37,0,'#aaa8a1',20,true)
    k.box(0,.29,garage,garage+.53,-.38,.01,frame,20,true)
    for(const u of [bayLeft-.23,bayRight])
     k.box(u,u+.23,footing,ceiling,-.37,pierDepth,'#aaa8a1',20,true)
    continue
   }
   k.box(l,r,footing,ceiling,-bayDepth,0,'#aea69b',20)
   k.face(l,r,h+.38,ceiling,.006,color,brick?23:20)
  }
  k.box(0,w,ceiling,top,-depth,0,color,brick?23:20,true)
  const floor=(l:number,r:number,back:number,front:number,lift:number,tone:string)=>
   c.pave(k.batch,[a.at(l,front),a.at(r,front),a.at(r,back),a.at(l,back)],lift,tint(tone),6)
  if(a.x===-1037.1){
   // Continue the elevated pavement up to the garage threshold.
   k.box(bayLeft,bayRight,footing,garage,-bayDepth,.64,'#626363',20,true)
  }else floor(a===schoolCorner?-.12:bayLeft,bayRight,-bayDepth,.65,.075,a.z<410?'#497363':'#575960')
  if(a===schoolCorner){
   floor(-4.1,-.12,-bayDepth,.65,.071,'#9e9991')
   floor(-.12,6.5,.65,1.43,.071,'#9e9991')
   const side=kit(c,axis(...a.at(0,-depth),...a.at(0)))
   side.box(0,depth,ceiling,ceiling+.49,0,.15,'#393838',20,true)
   side.box(0,depth,h+6.08,top,0,.08,'#bf915a',23,true)
   side.windows(2.71,7.72,h+3.22,h+5.53,.16,4,'#475156',frame)
   for(let j=0;j<6;j++)side.box(2.5,7.92,h+3.21+j*.16,h+3.3+j*.16,.26,.34,frame,20,true)
   for(let j=2;j<levels;j++)side.windows(3.15,6.89,h+3.05*j+.76,h+3.05*j+2.24,.14,3,'#505d62',frame)
  }
  for(const x of [bayLeft+.27,bayRight-.35])floor(x,x+.08,-bayDepth,.45,.086,'#c5c1b0')
  k.box(bayLeft+.3,bayRight-.3,ceiling-.17,ceiling,-1.9,-1.7,frame,20,true)
  k.face(4.03,5.32,ceiling-.15,ceiling-.05,-1.68,'#ede8c9',14)
  k.face(bayLeft,bayRight,garage+.15,garage+.77,-bayDepth+.03,'#343637')
  for(let x=bayLeft+.1;x<bayRight-.23;x+=.46)
   k.face(x,x+.19,garage+.15,garage+.77,-bayDepth+.045,'#daae49')
 }else{
  k.box(0,w,footing,h+.38,-depth,0,'#98928a',20,true)
  k.box(0,w,h+.38,top,-depth,0,color,brick?23:20,true)
 }
 k.box(-.15,w+.15,top,top+.23,-depth-.15,.15,brick?frame:'#b6afa7',20,true)
 if(a!==shed)k.box(1,Math.min(4,w-.25),top+.23,top+2.1,-depth+.6,-depth+3.4,color,20,true)
 // The stair glazing projects past the pale villa and the charcoal corner.
 const glazed=color===slate||(!brick&&levels>=5)
 if(glazed){
  k.box(.26,2.65,h+2.8,top+.4,0,.31,frame)
  for(let j=1;j<levels;j++)
   k.windows(.4,2.5,h+j*3.05,h+j*3.05+2.85,.33,2,'#386879','#b6b8b4',.55)
 }
 if(brick)tube(k.batch,k.p(w-.18,ground(w-.18),.09),k.p(w-.18,top,.09),.061,tint('#786d60'),.061,6)
 if(a===shed){
  // The low yard in a2 has a blue roof lip, timber vents and a
  // two-leaf green metal gate alongside the public stairs.
  k.box(-.23,w+.23,top+.23,top+.34,-depth-.16,.41,'#568395',20,true)
  for(let j=0;j<8;j++)k.face(.26,w-.26,h+1.98+j*.12,h+2.08+j*.12,.03,'#916e58')
  const yard=kit(c,axis(...a.at(0,-depth),...a.at(0)))
  const groundY=ground(0,-depth/2)
  yard.box(-.15,depth+.14,top+.23,top+.34,.01,.32,'#568395',20,true)
  for(let i=0;i<7;i++)yard.face(.14,depth-.14,top-.81+i*.13,top-.70+i*.13,.04,'#916e58')
  yard.face(.12,4.45,groundY-.4,top-.85,.06,'#b56d61')
  for(let j=0;j<2;j++){
   const l=4.48+j*2.05
   yard.box(l,l+2.02,groundY-.42,top-.85,0,.095,'#667f51')
   for(let u=l+.08;u<l+2;u+=.24)yard.face(u,u+.03,groundY-.2,top-.91,.104,'#829765')
   yard.face(l,l+2.02,top-.91,top-.85,.12,frame)
  }
  yard.face(6.41,6.63,groundY+.72,groundY+.83,.15,frame)
  k.windows(2.2,5.8,h+.85,h+1.75,.03,4,'#425256',frame)
  k.face(7,w-.13,h-.2,h+1.94,.02,'#b56d61')
  return
 }
 const bays=Math.max(2,Math.round(w/3.45))
 for(let i=glazed?1:0;i<bays;i++){
  const x=w*(i+.5)/bays
  for(let j=1;j<levels;j++){
   const y=h+j*3.05+(i===0?.95:.76),s=i===0?.55:Math.min(1.18,w/bays*.35)
   k.face(x-s-.09,x+s+.09,y-.1,y+1.54,.035,trim)
   k.windows(x-s,x+s,y,y+1.44,.056,i===0?1:2,j%2?'#39535e':'#61737b',trim,.69)
   k.box(x-s-.13,x+s+.13,y-.14,y-.07,0,.2,trim)
   if(i===1&&brick){
    for(let u=x-s;u<x+s;u+=.22)k.face(u,u+.026,y,y+.55,.23,frame)
    k.face(x-s,x+s,y+.54,y+.59,.24,frame)
   }
  }
 }
 for(const side of [axis(...a.at(0,-depth),...a.at(0)),axis(...a.at(w),...a.at(w,-depth)),axis(...a.at(w,-depth),...a.at(0,-depth))]){
  const s=kit(c,side)
  if(a===schoolCorner&&side.dz<0)continue
  if(a===cornerVilla&&side.dz<-.99){
   // The east return faces the 18-gil junction. The uppermost balcony
   // is enclosed, with a shallow dark coping above the sliding panes.
   s.box(.12,depth-.12,top+.21,top+.5,-.22,.33,'#553a38',20,true)
   for(let j=1;j<levels;j++){
    const y=h+3.05*j+.28
    s.windows(1.27,4.97,y,y+2.04,.05,4,'#6c9392','#d2cdc1',.78)
    s.windows(6.52,7.7,y+.74,y+1.98,.05,2,'#4c6b72',frame)
    s.box(1.08,5.16,y-.15,y,0,.67,'#bab7ae',20,true)
    if(j===levels-1){
     s.windows(1.1,5.14,y,y+2.32,.66,4,'#608184',white,.34)
     s.box(1.05,5.2,y+2.32,y+2.45,0,.75,'#73504a',20,true)
    }else{
     s.box(1.1,5.14,y+.87,y+.92,.54,.62,frame)
     for(let u=1.11;u<5.15;u+=.155)s.face(u,u+.026,y,y+.88,.59,frame)
     s.box(1.06,5.22,y+2.1,y+2.21,0,.82,'#547872',20,true)
    }
   }
   continue
  }
  for(let j=1;j<levels;j++)for(let x=2;x<side.length-1;x+=4.4)
   s.windows(x-.65,x+.65,h+3.05*j+1,h+3.05*j+2.15,.045,2,'#526067',trim)
 }
 if(a===stairVilla){
  // o0/o1: light bands on the red stairwell return zigzag between
  // the two visible landings. The staircase stays behind the glazing.
  const s=kit(c,axis(...a.at(0,-depth),...a.at(0)))
  for(let i=0;i<levels;i++){
   const y=h+3.05*i
   s.box(2,8.8,y,y+3.05,0,.36,brown,23,true)
   for(const u of [2,4.5,7.3])s.box(u,u+.22,y,y+3.05,.36,.42,white)
   s.windows(2.24,4.46,y+.52,y+2.92,.39,2,'#34464d',white)
   s.windows(7.55,8.75,y+.49,y+2.92,.39,1,'#283a45',white)
   for(const l of [2,7.3])s.face(l,l+(l===2?2.5:1.5),y,y+.39,.44,white)
   for(const dy of [0,1.525]){
    const l=dy?7.3:4.5,r=dy?4.5:7.3
    tube(s.batch,s.p(l,y+dy+.18,.43),s.p(r,y+dy+1.705,.43),.17,tint(white),.17,6)
   }
  }
  s.box(1.87,9,top,top+.19,0,.8,frame,20,true)
 }
 if(a===archHouse){
  // The brick arch, two metal leaves and rounded upper bay in 1212678414.
  const y=threshold
  k.box(.32,2.46,y-.56,y+2.79,0,.59,brown,23,true)
  for(const u of [.57,1.39]){
   k.box(u,u+.8,y-.24,y+1.99,.59,.66,'#484543',20,true)
   for(let j=0;j<10;j++)k.face(u+.036+j*.075,u+.059+j*.075,y+.1,y+1.9,.68,'#918d84')
   k.face(u+.04,u+.76,y+.92,y+1.09,.69,'#696359')
  }
  for(let i=0;i<16;i++){
   const p=(n:number,r:number)=>k.p(1.38+r*Math.cos(n*Math.PI/16),y+1.98+.72*r*Math.sin(n*Math.PI/16),.69)
   k.batch.quad(p(i,.8),p(i,.99),p(i+1,.99),p(i+1,.8),tint(i%2?'#955b45':brown),[-a.dz,0,a.dx],23,0,.17,.2)
  }
  for(let i=0;i<10;i++){
   const p=(j:number,height:number):V=>k.p(1.39+.94*Math.cos(j*Math.PI/10),height,.33+.57*Math.sin(j*Math.PI/10))
   for(const [b,t,tone] of [[y+2.8,y+3.81,brown],[y+3.81,y+5.66,'#466363']] as const)
    k.batch.quad(p(i+1,b),p(i,b),p(i,t),p(i+1,t),tint(tone),[-a.dz,0,a.dx],tone===brown?23:22,0,.29,t-b)
  }
  k.box(3,w-.25,y-.81,y+1.24,.53,.89,brown,23,true)
  k.windows(3.1,w-.48,y+1.34,y+2.73,.04,6,'#395656',frame)
  for(let u=3.14;u<w-.45;u+=.16)k.face(u,u+.028,y+1.33,y+2.78,.09,frame)
  return
 }
 if(a.x===-1052.8&&a.z===405.6){
  // The dark sloped side roof and light fascia are visible from 16-gil.
  // Leave the recessed storefront unlettered.
  k.windows(.16,w-.19,h+.16,h+2.38,.05,5,'#3d464d',frame)
  k.box(.12,w-.18,h+2.4,h+2.84,0,.26,'#ddd9cb',20,true)
  k.box(.12,w-.18,h+2.31,h+2.42,0,.68,frame,20,true)
  for(let i=0;i<9;i++){
   const u=w-2.71+i*.3,y=top+.33-i*.59
   k.box(u,u+.32,y-.64,y,.07,.39,frame,20,true)
   k.face(u,u+.08,y-.64,y,.42,white)
  }
  return
 }
 if(a===schoolCorner)return
 const door=threshold+(raised?.6:0)
 k.face(.55,2.16,threshold-.35,door+2.19,.04,frame)
 k.windows(.68,2.03,door,door+2.04,.08,2,'#243439','#979898',.79)
 k.face(1.23,1.29,door+.75,door+1.28,.15,white)
 k.box(.28,2.5,door+2.2,door+2.34,0,.78,slate)
 if(a.x===-842.7&&a.z===975.5){
  // The shallow entry opposite the external stairs has a silver curved
  // canopy and green mesh returning to the low wall.
  for(const u of [.45,2.24]){
   tube(k.batch,k.p(u,door,1.06),k.p(u,door+2.26,1.06),.044,tint('#bcbfc0'),.044,6)
  }
  for(let i=0;i<6;i++){
   const d=.21*i
   k.box(.31,2.48,door+2.54-.24*d*d,door+2.62-.24*d*d,d,d+.214,'#b2c6d0',20,true)
  }
  for(let u=2.57;u<6.3;u+=.16)k.face(u,u+.026,h+.88,h+1.8,.96,'#497c47')
  for(let j=0;j<7;j++)k.face(2.56,6.3,h+.9+j*.145,h+.92+j*.145,.965,'#497c47')
 }
 if(raised){
  if(a.x< -800&&a.z>950){
   for(let x=3.1;x<w-.7;x+=.16)k.face(x,x+.023,h+1.52,h+2.59,.14,frame)
   k.box(2.9,w-.53,h+2.58,h+2.69,0,.35,trim)
  }
  for(let i=0;i<4;i++)k.box(.44,2.31,threshold-.85,door-.15*(3-i),0,1.18-i*0.27,'#aea9a1',20,true)
  const spans=Math.ceil((w-2.65)/2.8)
  for(let j=0;j<spans;j++){
   const l=2.55+j*(w-2.65)/spans,r=l+(w-2.65)/spans
   const y=ground((l+r)/2,.76)+(entry==='garden'?1.45:.84)
   k.box(l,r,Math.min(ground(l,.76),ground(r,.76))-.55,y,.63,.91,color,brick?23:20,true)
   k.box(l,r,y,y+.08,.6,.95,'#b7b1a8',20,true)
  }
  k.windows(3,w-.7,h+1.51,h+2.56,.06,Math.ceil((w-3.7)/1.1),'#354449',trim)
 }else{
  const end=Math.min(6.7,w-.35)
  if(entry==='shutter')k.face(2.7,end,garage-.65,garage+2.5,.045,'#9b9996')
  if(entry==='porch'){
   for(const x of [bayLeft-.23,bayRight]){
    k.box(x,x+.23,ground(x)-.25,garage+2.5,0,pierDepth,'#b8b1a8',20,true)
    for(const y of [.6,.79])k.face(x,x+.23,garage+y,garage+y+.09,.64,'#d9ac41')
   }
   k.box(2.66,end+.03,garage+2.48,garage+2.54,0,.65,frame)
  }
  if(entry==='shutter')for(let j=0;j<17;j++)k.face(2.7,end,garage+.14*j,garage+.14*j+.025,.07,'#6d6e70')
  k.box(2.52,end+.18,garage+2.5,garage+2.74,0,.36,trim)
  if(w>8)k.windows(7,w-.5,h+.9,h+2.46,.07,Math.ceil((w-7.5)/1.3),'#36444b',trim)
 }
}

const fences=[
 axis(-973,832,-1025,863), // uphill side of the Anam-ro 9na-gil junction
 axis(-1012,891,-1001,913),
 axis(-951,936,-915,942),
 axis(-1038,551,-1025,579),
 axis(-1017,597,-999,624),
 axis(-999,624,-981,655),
 frontage(north,-1,1,36,3.8),frontage(west,-1,47,81,4.4),
 frontage(bend,1,6,24,4.65),
 // Boundary returns, kept outside the school buildings and road junctions.
 axis(-1024,611,-1020,633),
 axis(-1015,702,-1009,716),
 axis(-1009,716,-1014,718),
 frontage(approach,-1,21,68,4.7),
 axis(-903,936,-856,926),
 axis(-868,938,-894,942),
 apartmentWall,brickWall,
]
const poles=[
 [lane16,[26,42,66]],[approach,[21,47,64]],[lower,[3,25,46]],[alley,[19,41,66]],[returnLane,[8,32]],[hill,[5,31,60,89]],[bend,[18,31]],[north,[8,34]],[west,[7,39,71]],[back,[26,54,70]]
] as const
const roots=fences.flatMap((a,i)=>[.12,.44,.77].map((f,j)=>a.at(f*a.length,-(a===brickWall?1.24:i===8?1.6:i===1?.53:i===13?1.4:3+j%2))))
// Additional crowns on the exposed banks. Avoid planting a new trail
// through the unmapped change of level behind Bomun-ro 18-gil.
const banks:[number,number][]=[
 [-1037,438],[-1032,442],[-1026,440],[-1022,444],
 [-1013,618],[-1010,625],[-1008,613],[-1000,631],[-1014,631],
 [-995,686],[-1007,698],[-1001,702],[-1006,711],[-987,707],[-996,716],
 [-1040,820],[-1031,830],[-1019,837],[-1023,828],[-1028,820],
 [-904,946],[-896,948],[-876,945],[-868,945],[-844,932],
]
roots.push(...banks)
// Crown groups traced along the dark strips on the four Kakao aerials.
// Vary spacing on the two contours without entering the building courtyards.
const canopy:[number,number][]=[
 [-1023,567],[-1019,575],[-1029,573],[-1014,581],[-1010,590],
 [-1013,604],[-1006,606],[-1002,617],[-1001,627],[-990,641],[-988,651],
 [-1009,638],[-1005,649],[-999,660],[-987,667],[-999,674],[-1008,678],
 [-1014,690],[-1004,690],[-995,698],[-990,713],[-980,723],[-975,733],
 [-1042,801],[-1035,811],[-1022,819],[-1018,830],[-1012,817],
 [-1009,854],[-998,853],[-990,847],[-976,850],[-971,840],[-961,840],
 [-954,852],[-944,855],[-935,861],[-926,860],[-913,865],[-904,866],
 [-995,901],[-988,905],[-977,907],[-969,908],[-958,911],[-946,914],
 [-938,917],[-927,919],[-916,920],[-903,922],[-889,924],[-873,927],
 [-982,915],[-971,919],[-957,917],[-946,924],[-934,926],[-923,921],
 [-911,923],[-898,925],[-884,925],[-876,921],[-864,921],
]
function woodedSlope(c:ScienceContext){
 canopy.forEach(([x,z],i)=>{
  const b=c.tile(x,z),y=c.geo.meshHeight(x,z),height=6.1+1.4*(i%4)
  const leaf=tint(['#46703d','#586f33','#435d36','#648641','#637937'][i%5])
  tube(b,[x,y-.32,z],[x+.22,y+height,z],.145+.023*(i%4),tint('#634c3e'),.072,6)
  cluster(b,[x,y+height,z],3.8,3.5,3.9,leaf,201+i)
  for(const side of [-1,1]){
   const dx=2.6*side*Math.cos(i),dz=2.6*side*Math.sin(i)
   tube(b,[x,y+height*.44,z],[x+dx,y+height-.95,z+dz],.085,tint('#594539'),.045,5)
   cluster(b,[x+dx,y+height-1.1,z+dz],2.4,2.32,2.3,leaf,317+2*i+side)
  }
 })
}
// Match roadsideRibbon’s terrain datum in meshes.ts before adding paint.
const roadBase=.11
// Keep the two kerb lines separate at the junction. The residential
// traffic markings follow the terrain triangles, including on the bend.
function laneDetails(c:ScienceContext,a:Axis){
 const amber='#d7aa47',paint='#eae6d8'
 function strip(l:number,r:number,d:number,f:number,color:string,lift=.119,kind=kuRoadPaint){
  c.pave(c.tile(...a.at((l+r)/2)),[a.at(l,f),a.at(r,f),a.at(r,d),a.at(l,d)],roadBase+lift,tint(color),kind)
 }
 for(const side of [-1,1]){
  const edge=side*2.54
  if(a===bend&&side>0)continue
  for(let u=1;u<a.length-2;u+=10){
   const end=Math.min(u+10,a.length-1)
   strip(u,end,edge-.12,edge+.12,'#85847c',.106,6)
   strip(u,end,edge-.07,edge+.07,'#bdbab1',.113,6)
   // The survey already supplies yellow dashes, including the fork.
  }
 }
 if(a===alley){
  strip(5.4,8.4,-.15,.09,paint,.13)
  c.pave(c.tile(...a.at(5)),[a.at(4,-.03),a.at(5.6,.51),a.at(5.6,-.57)],roadBase+.134,tint(paint),kuRoadPaint)
 }
 if(a===bend){
  // Passing apron beside the foot of the student steps. Keep the
  // parking pocket beyond the swept path of the car.
  strip(2,24,1.98,4.5,'#656461',.1,kuRoadAsphalt)
  strip(2,24,4.45,4.63,'#bdbab1',.116,6)
  strip(18,24,2.48,4.44,'#676464',.108,kuRoadAsphalt)
  strip(18,24,2.48,2.57,paint,.125)
  for(const u of [18,24])strip(u,u+.08,2.48,4.44,paint,.125)
 }
 if(a===back){
  // The three small service covers on the apron beside the entrance.
  strip(57,70,-3.95,-2.7,'#b8ad9c',.097,6)
  for(const u of [63.3,65.1,65.74]){
   for(const r of [.21,.16])c.pave(c.tile(...a.at(u)),Array.from({length:12},(_,i)=>
    a.at(u+r*Math.cos(i*Math.PI/6),-3.03-r*Math.sin(i*Math.PI/6))),roadBase+(r>.2?.11:.12),tint(r>.2?'#463e37':'#86695b'),6)
  }
 }
 const covers=a===hill?[12,61,93]:a===bend?[21]:[14]
 for(const u of covers){
  const circle=(radius:number,lift:number,color:string)=>c.pave(c.tile(...a.at(u)),Array.from({length:16},(_,j)=>
   a.at(u+radius*Math.cos(j*Math.PI/8),-.45-radius*Math.sin(j*Math.PI/8))),roadBase+lift,tint(color),kuRoadPaint)
  if(a===bend)circle(.54,.105,amber)
  circle(.36,.116,'#373a3b')
  circle(.31,.124,'#6a6b69')
  for(let j=-2;j<=2;j++)strip(u-.19,u+.19,-.46+j*.084,-.44+j*.084,'#434747',.132)
 }
}
// September 2026, Bomun-ro 22-gil at the 18-gil fork. The narrow flight
// shares its uphill edge heights with pedestrian support. Leave the
// parallel red / grey ramp on the existing terrain for through traffic.
const first=2.6,tread=.51,count=32,last=first+tread*count
function landing(terrain:(x:number,z:number)=>number,i:number){
 const u=first+(i+1)*tread
 return Math.max(terrain(...climb.at(u,1.56)),terrain(...climb.at(u,2.73)))+roadBase+.145
}
function stairRun(c:ScienceContext){
 const k=kit(c,climb),terrain=(x:number,z:number)=>c.geo.meshHeight(x,z)
 for(let i=0;i<count;i++){
  const l=first+i*tread,r=l+tread,h=landing(terrain,i)
  k.box(l,r,h-.54,h,1.56,2.73,'#c8bdae',20,true)
  k.flat(l,l+.055,1.56,2.73,h+.008,'#ebd99b')
  const shape=[climb.at(l,1.56),climb.at(r,1.56),climb.at(r,-2.72),climb.at(l,-2.72)]
  c.pave(k.batch,shape,roadBase+.117,tint(i%4<2?'#ad7166':'#bdb4a7'),6)
  if(i%4===0){
   const next=landing(terrain,Math.min(i+4,count-1))
   tube(k.batch,k.p(l,h,2.64),k.p(l,h+.96,2.64),.043,tint(frame),.043,6)
   for(const dy of [.5,.96])tube(k.batch,k.p(l,h+dy,2.64),k.p(l+4*tread,next+dy,2.64),.034,tint('#85827c'),.034,6)
  }
 }
 const top=landing(terrain,count-1)
 tube(k.batch,k.p(last,top,2.64),k.p(last,top+.96,2.64),.043,tint(frame),.043,6)
}
// September j0–j3. The apartment forecourt is on the north side of
// the street. Keep the foot of the sloping planter clear at the fork.
function bomunForecourt(c:ScienceContext){
 const a=lower,k=kit(c,a)
 const patch=(l:number,r:number,d:number,f:number,lift:number,color:string)=>
  c.pave(k.batch,[a.at(l,f),a.at(r,f),a.at(r,d),a.at(l,d)],lift,tint(color),6)
 patch(1,29,7.4,11.2,.09,'#bdbbb4')
 for(let u=2;u<29;u+=1.2)patch(u,u+.035,7.4,11.2,.099,'#939490')
 for(let u=7;u<29;u+=1.5){
  const [x,z]=a.at(u,7.1)
  streetShrub(k.batch,x,c.geo.meshHeight(x,z),z,Math.floor(u),.87)
 }
 // Transverse drain and slotted iron bars beside the east junction.
 patch(1.2,1.54,-2.52,2.52,roadBase+.135,'#35393b')
 for(let v=-2.5;v<2.51;v+=.095)patch(1.2,1.54,v,v+.028,roadBase+.14,'#858681')
 // Distribution transformer and the curved lamp over the downhill verge.
 const y=c.geo.meshHeight(...a.at(3,-2.86))
 tube(k.batch,k.p(3,y+6.1,-3.23),k.p(3,y+7,-3.23),.29,tint('#777b7a'),.29,10)
 tube(k.batch,k.p(3,y+8.9,-2.86),k.p(3,y+9.66,-2.61),.045,tint(frame),.045,6)
 tube(k.batch,k.p(3,y+9.66,-2.61),k.p(3,y+9.76,-1.73),.045,tint(frame),.045,6)
 k.box(2.9,3.1,y+9.57,y+9.74,-1.95,-1.53,frame,20,true)
}
// The apartment towers seen beyond the downhill junction are outside
// the playable terrain. Their silhouette and spacing are estimates from
// j0/j3. Use the west edge tile, without extending roads or collisions.
function bomunSkyline(c:ScienceContext){
 const tile=(c.buildingTile??c.tile)(-1125,617)
 // A broad grey roofline sits in front of the eastern pair. Its dark
 // glazed stair bay breaks the otherwise continuous horizontal bands.
 const podium=kit({...c,tile:()=>tile},axis(-1152,605,-1152,553))
 podium.box(0,52,-6,55,-18,0,'#999993',20,true)
 podium.box(2,7,34,58,-1,1,'#7f898a',20,true)
 podium.box(36,44,55,58,-9,-2,'#a0a299',20,true)
 for(let y=34;y<54;y+=3.45){
  podium.face(2.3,6.7,y,y+3.17,1.04,'#546f75')
  for(let u=9;u<50;u+=5.3)podium.windows(u,u+3.8,y,y+1.53,.04,2,'#526365','#afb4af')
 }
 for(const [x,z,w,top] of [[-1236,563,35,72],[-1248,604,34,65],[-1244,640,30,66],[-1214,580,21,58]]){
  // Local front faces east toward the camera.
  const front=kit({...c,tile:()=>tile},axis(x,z+w,x,z))
  front.box(0,w,-6,top,-14,0,'#c3c3bd',20,true)
  front.box(w*.42,w*.58,top,top+2.4,-8,-1,'#aaaba8',20,true)
  for(let u=1;u<w-2;u+=3.2){
   for(let h=top-2.6;h>16;h-=3)front.face(u,u+1.95,h,h+1.52,.04,'#657782')
  }
 }
}
// The low wall turns toward the 18-gil steps in p0–p2. The orange
// cantilever and covered green bin are both on the garden side.
function gardenCorner(c:ScienceContext){
 const a=gardenReturn,k=kit(c,a)
 for(let i=0;i<6;i++){
  const l=i*1.5,r=l+1.5,[x,z]=a.at(l+.75,-.82),y=c.geo.meshHeight(...a.at(l+.75))
  k.box(l,r,y-1.1,y+.84,-.35,0,brown,23,true)
  k.box(l,r,y+.84,y+.92,-.38,.02,'#754134',23,true)
  streetShrub(k.batch,x,y+.35,z,123+i,1.83)
  cluster(k.batch,[x,y+1.32,z],1.23,.84,1.13,tint(i%2?'#657139':'#526330'),71+i)
 }
 const h=c.geo.meshHeight(...a.at(.43,.21)),orange=tint('#dc8b35')
 tube(k.batch,k.p(.43,h-.5,.21),k.p(.43,h+4.72,.21),.102,orange,.102,8)
 tube(k.batch,k.p(.43,h+4.55,.21),k.p(.43,h+4.55,2.86),.079,orange,.079,8)
 tube(k.batch,k.p(.43,h+3.58,.21),k.p(.43,h+4.55,1.31),.053,orange,.053,6)
 k.box(.28,.58,h+4.32,h+4.48,2.31,2.91,frame,20,true)
 k.box(.55,2.01,h-.28,h+.33,0,.51,'#9a4833',20,true)
 k.box(.55,2.01,h+.33,h+1.41,0,.51,'#3b805a',20,true)
 k.box(.52,2.04,h+1.41,h+1.48,0,.55,'#668761',20,true)
}
// Kakao 1212598939 (July 2026), looking uphill on Anam-ro 9-gil.
// The existing road remains the support surface for both travel modes.
const signFoot=approach.at(78,2.96)
function childZone(c:ScienceContext){
 const a=approach,k=kit(c,a),count=c.geo.data.storefronts?.length??0
 const patch=(l:number,r:number,d:number,f:number,lift:number,tone:string,kind=kuRoadPaint)=>
  c.pave(c.tile(...a.at((l+r)/2)),[a.at(l,f),a.at(r,f),a.at(r,d),a.at(l,d)],lift,tint(tone),kind)
 for(let s=18;s<90;s+=8){
  patch(s,s+8,-2.13,2.13,.225,'#888989',kuGateLaneBond)
  for(const side of [-1,1]){
   patch(s,s+8,side*2.56-.39,side*2.56+.39,.227,'#bcbab1',kuSidewalkPavers)
   patch(s,s+8,side*2.06-.075,side*2.06+.075,.239,'#eab535')
  }
 }
 const word=(key:'sungryeSchoolZone'|'sungryeSlowZone'|'chamsariLimit',s:number,l:number,w:number)=>{
  const at=(u:number,v:number):V=>{
   const [x,z]=a.at(u,v)
   return [x,c.geo.meshHeight(x,z)+.285,z]
  }
  k.batch.quad(at(s+l,w),at(s+l,-w),at(s-l,-w),at(s-l,w),tint(white),[0,1,0],15,anamSign(key,count),1,1)
 }
 for(const r of [1.42,1.27])c.pave(k.batch,Array.from({length:32},(_,i)=>
  a.at(84+1.34*r*Math.cos(i*Math.PI/16),-r*Math.sin(i*Math.PI/16))),r>1.3?.245:.254,
  tint(r>1.3?'#efe7d0':'#a43a31'),kuRoadPaint)
 word('chamsariLimit',84,1.36,.91)
 word('sungryeSlowZone',80,1.31,1.38)
 word('sungryeSchoolZone',76.9,1.31,1.38)
 const [x,z]=signFoot,y=c.geo.meshHeight(x,z)
 tube(k.batch,[x,y-.34,z],[x,y+4.98,z],.077,tint('#88867d'),.077,8)
 const s=kit(c,axis(...a.at(78,3.3),...a.at(78,.24)))
 s.box(.05,.65,y+1.66,y+2.6,-.14,.01,'#225ba2',20,true)
 s.face(.305,.395,y+1.96,y+2.38,.025,white)
 for(let i=0;i<6;i++)s.face(.16+i*.03,.54-i*.03,y+2.35+i*.032,y+2.39+i*.032,.026,white)
 s.batch.quad(s.p(.04,y+1.66,.04),s.p(.66,y+1.66,.04),s.p(.66,y+1.94,.04),s.p(.04,y+1.94,.04),
  tint(white),[a.dx,0,a.dz],15,anamSign('rearSixOneWay',count),1,1)
 s.box(.32,2.55,y+4.6,y+4.69,-.16,-.06,frame,20,true)
 s.box(.78,2.76,y+3.72,y+4.93,0,.06,'#ecb937',20,true)
 // Blue school crossing pictogram and two walking silhouettes.
 s.batch.quad(s.p(.85,y+3.79,.08),s.p(1.66,y+3.79,.08),s.p(1.27,y+4.47,.08),s.p(1.24,y+4.47,.08),
  tint('#23588d'),[a.dx,0,a.dz],20)
 for(const u of [1.17,1.34]){
  s.face(u-.027,u+.027,y+4.12,y+4.18,.092,white)
  s.face(u-.035,u+.035,y+3.98,y+4.11,.092,white)
  for(const side of [-1,1])tube(s.batch,s.p(u,y+4,.11),s.p(u+.064*side,y+3.89,.11),.016,tint(white),.016,5)
 }
 for(const [key,u] of [['sungryeSchoolZone',.83],['sungryeSlowZone',1.65]] as const){
  const r=key==='sungryeSlowZone'?2.71:1.65
  s.face(u,r,y+4.51,y+4.89,.075,'#242521')
  s.batch.quad(s.p(u,y+4.51,.09),s.p(r,y+4.51,.09),s.p(r,y+4.89,.09),s.p(u,y+4.89,.09),
   tint(white),[a.dx,0,a.dz],15,anamSign(key,count),1,1)
 }
}
// The three slabs on the Kakao aerial retain their original footprint,
// height and collision. The apartment drive has only Dec 2010 coverage;
// the glazing colours and spacing are approximate, not current signage.
function apartments(c:ScienceContext){
 const buildings={...c,tile:c.buildingTile??c.tile}
 for(const [a,x,z,height,floors,bays] of [
  [axis(-1004.2,871.1,-929.4,890.6),-965.3,874.1,38,12,12],
  [axis(-920.6,891.6,-848.4,905.5),-883.3,892.4,38,12,12],
  [axis(-977,946,-923.9,958.7),-948.75,945.4,31.9,10,9],
 ] as const){
  const k=kit(buildings,a),w=a.length,base=c.geo.rawHeight(x,z)-.24,roof=base+height
  const span=(w-.7)/bays,step=height/floors
  k.box(.24,w-.24,roof+.02,roof+.14,-11,-.3,'#648774',20,true)
  for(let j=1;j<bays;j+=4)k.box(span*j,span*j+3.4,roof+.14,roof+1.91,-9,-5.4,'#98a79a',20,true)
  k.box(.08,w-.08,roof-.35,roof+.28,0,.52,'#dadad0',20,true)
  for(let j=0;j<bays;j++){
   const l=.35+span*j,r=l+span-.27
   k.box(l,r,base+.22,roof-.34,.01,.41,'#d7d5c9',20,true)
   for(let i=0;i<floors;i++){
    const h=base+step*i+.27
    k.face(l+.12,r-.12,h+.34,h+step-.72,.45,j%3===0?'#557c80':'#71828a',22,.65)
    for(let m=1;m<4;m++){
     const u=l+(r-l)*m/4
     k.face(u-.034,u+.034,h+.34,h+step-.72,.47,'#dadbd2')
    }
    k.face(l+.11,r-.11,h+.85,h+.91,.49,frame)
    k.face(l,r,h+.11,h+.32,.49,i%4===0?'#bb827c':'#d6dad3')
   }
  }
  // Only the two northern blocks share the long parking aisle.
  if(floors===10)continue
  const patch=(l:number,r:number,d:number,f:number,lift:number,color:string,kind:number)=>
   c.pave(k.batch,[a.at(l,f),a.at(r,f),a.at(r,d),a.at(l,d)],lift,tint(color),kind)
  for(let i=0;i<6;i++){
   const u=i*w/6
   patch(u,u+w/6,3.2,16,.054,'#777576',kuRoadAsphalt)
   patch(u,u+w/6,.56,3.2,.069,'#aaa497',kuSidewalkPavers)
   const [px,pz]=a.at(u+3,1.21)
   streetShrub(c.tile(px,pz),px,c.geo.meshHeight(px,pz),pz,33+i,1.55)
  }
  for(let u=1;u+2.45<w;u+=2.45){
   if(Math.abs(u-w*.5)<3)continue
   patch(u,u+.13,3.36,8.24,.086,'#dfdac8',kuRoadPaint)
   patch(u,u+2.45,3.36,3.49,.086,'#dfdac8',kuRoadPaint)
   patch(u,u+.13,11.3,15.97,.086,'#dfdac8',kuRoadPaint)
  }
 }
}
// June 2025 Kakao 1197991310. Keep the two apartment end walls and
// tuck the awning, lintels and air conditioners against their south faces.
function sideStreet(c:ScienceContext){
 const lane=axis(-1031,862,-968,824.3)
 const edge=axis(-997.4,832.4,-988.8,828)
 const k=kit(c,edge),y=c.geo.meshHeight(...edge.at(4,.6))
 k.box(0,edge.length,y-.9,y+3.68,0,.12,'#e1dfd6',20,true)
 k.box(.23,9.23,y+2.84,y+3.02,.13,1.23,'#d1a042',20,true)
 k.box(.23,9.23,y+3.02,y+3.19,.13,.65,'#d1a042',20,true)
 k.windows(.64,2.36,y+1,y+2.12,.14,2,'#4a5758',white)
 k.windows(5.16,7.68,y+1.04,y+2.09,.14,3,'#485656',white)
 k.face(3.12,4.19,y-.14,y+2.2,.15,'#654940')
 k.face(3.22,3.27,y+.77,y+1.19,.17,white)
 for(const u of [5.46,6.82]){
  k.box(u,u+1.08,y+.19,y+.89,.12,.53,'#ccc8bf',20,true)
  for(let j=0;j<7;j++)k.face(u+.09,u+.98,y+.24+j*.083,y+.265+j*.083,.54,'#656661')
 }
 for(const [d,tone] of [[2.36,'#e5dfcc'],[-2.2,'#e2aa36']] as const){
  for(let l=7;l<67;l+=5)c.pave(c.tile(...lane.at(l,d)),
   [lane.at(l,d+.06),lane.at(l+4.95,d+.06),lane.at(l+4.95,d-.06),lane.at(l,d-.06)],.243,tint(tone),kuRoadPaint)
 }
}
// July 2026, Kakao 1212678412–16. The outer edge is a retaining wall
// over 14-gil. Keep the lower street on the survey mesh. Use the same
// section for the upper pavement and both travel modes.
const ledge=3.12
function upperLane(u:number,v:number,ground:number){
 const rise=Math.max(u,v)
 const end=u>v?22:42
 const section=u>v
  ?44.62+Math.max(0,u-ledge)*.092
  :44.62+Math.min(16,Math.max(0,v-ledge))*.071+.011*Math.max(0,v-19)
 const blend=Math.max(0,Math.min(1,(end-rise)/6))
 return ground+(Math.max(ground,section)-ground)*blend
}
function upperStreet(c:ScienceContext){
 const a=lane16,k=kit(c,a),dark=tint('#4c4039')
 const at=(u:number,v:number,lift=0):V=>{
  const [x,z]=a.at(u,v)
  return [x,upperLane(u,v,c.geo.meshHeight(x,z))+lift,z]
 }
 const road=(l:number,r:number,d:number,f:number)=>{
  k.batch.quad(at(l,f,.23),at(r,f,.23),at(r,d,.23),at(l,d,.23),tint('#777674'),[0,1,0],kuRoadAsphalt,0,r-l,f-d)
 }
 // The cap and three rails follow the changing level instead of bridging
 // the drop with a single horizontal span.
 for(let v=-ledge;v<42;v+=1){
  const t=Math.min(42,v+1)
  for(let u=-ledge;u<ledge;u+=1)road(u,Math.min(u+1,ledge),v,t)
 }
 for(let u=ledge;u<22;u+=1){
  const r=Math.min(22,u+1)
  for(let v=-ledge;v<ledge;v+=1)road(u,r,v,Math.min(v+1,ledge))
 }
 // The gutter returns around the outside of the bend. The inner
 // channel stops where each recessed entrance meets the carriageway.
 for(const side of [-1,1]){
  const u=side<0?-2.71:2.67
  for(let v=side<0?-3:3;v<39;v++){
   const strip=(l:number,r:number,h:number,color:string)=>
    k.batch.quad(at(l,v+1,h),at(r,v+1,h),at(r,v,h),at(l,v,h),tint(color),[0,1,0],6)
   strip(u-.16,u+.16,.252,'#bcb6aa')
   strip(u-.025,u+.025,.261,'#726f67')
   if(v===6||v===24)for(let j=0;j<9;j++){
    const f=v+.1+.09*j
    k.batch.quad(at(u-.14,f+.055,.27),at(u+.14,f+.055,.27),at(u+.14,f,.27),at(u-.14,f,.27),dark,[0,1,0],6)
   }
  }
 }
 for(const v of [4,25]){
  for(const radius of [.34,.28]){
   const p=(j:number)=>at(.27+radius*Math.cos(j*Math.PI/10),v-radius*Math.sin(j*Math.PI/10),radius>.3?.26:.27)
   for(let i=0;i<20;i++)k.batch.tri(at(.27,v,radius>.3?.26:.27),p(i),p(i+1),radius>.3?dark:tint('#80766d'),[0,1,0],6)
  }
 }
 const pole=at(-3,27,.61)
 tube(k.batch,pole,at(-3,27,9.2),.135,tint('#878379'),.109,8)
 tube(k.batch,at(-3,27,7.1),at(-1.6,27,7.6),.043,dark,.043,6)
 tube(k.batch,at(-1.6,27,7.6),at(-1.06,27,7.6),.103,dark,.103,8)
 for(const u of [-.43,0,.43]){
  tube(k.batch,at(-3+u,27,8.72),at(-3+u,12,7.52),.024,dark,.024,5)
  tube(k.batch,at(-3+u,12,7.52),at(-3+u,-1,8.72),.024,dark,.024,5)
 }
 tube(k.batch,at(-3,-1,.6),at(-3,-1,9),.13,tint('#8f8d89'),.105,8)
 for(const v of [-1,27])tube(k.batch,at(-3.57,v,8.72),at(-2.43,v,8.72),.056,dark,.056,6)
 for(let i=0;i<21;i++){
  const l=-ledge+i*2,r=l+2
  const side=kit(c,axis(...a.at(-ledge,l),...a.at(-ledge,r)))
  const y=at(-ledge,l+1)[1]
  side.box(0,2,y-4.8,y+.64,-.24,0,'#827e72',20,true)
  side.box(0,2,y+.64,y+.72,-.26,.035,'#aaa599',20,true)
  tube(k.batch,at(-3,l,.6),at(-3,l,1.6),.066,dark,.066,6)
  for(const h of [.87,1.19,1.53])tube(k.batch,at(-3,l,h),at(-3,r,h),.044,dark,.044,6)
 }
 tube(k.batch,at(-3,42-ledge,.6),at(-3,42-ledge,1.6),.066,dark,.066,6)
 // Close the exposed ends at the hairpin, including the strip between
 // the right-hand wall and the first two brick homes.
 for(let i=0;i<17;i++){
  const x=-ledge+i,l=at(x,-ledge)[1],r=at(x+1,-ledge)[1]
  k.box(x,x+1,Math.min(l,r)-4,Math.max(l,r)+.19,-ledge-.18,-ledge,'#908b80',20,true)
 }
 for(let i=0;i<30;i++){
  const v=ledge+i
  const side=kit(c,axis(...a.at(ledge,v+1),...a.at(ledge,v)))
  const y=at(ledge,v+.5)[1]
  side.box(0,1,y-3,y+.22,-.08,.04,'#989384',20,true)
 }
}
function streets(c:ScienceContext){
 upperStreet(c)
 sideStreet(c)
 apartments(c)
 childZone(c)
 gardenCorner(c)
 bomunForecourt(c)
 bomunSkyline(c)
 woodedSlope(c)
 stairRun(c)
 for(const a of [hill,bend,north,back,returnLane,alley,lower,lane16])laneDetails(c,a)
 for(const a of fences){
  const k=kit(c,a),n=Math.ceil(a.length/1.9),span=a.length/n
  for(let i=0;i<n;i++){
   const l=i*span,r=l+span,base=c.geo.meshHeight(...a.at(l+span/2))
   // The north podium stays near the uphill entrance level as the
   // lane falls away; the rail sits on the stepped retaining wall.
   const rise=a===apartmentWall?Math.min(3.7,(a.length-r)*.15):0
   const y=base+rise
   if(a===brickWall){
    k.box(l,r,base-1.2,y+1.29,-.37,0,'#b87564',23,true,5)
    k.box(l,r,y+1.29,y+1.38,-.4,.04,frame,20,true)
    continue
   }
   k.box(l,r,base-1.4,y+.51,-.37,0,'#a29e92',23,true,5)
   k.box(l,r,y+.51,y+.59,-.4,.04,'#cbc9bc',20,true)
   k.box(l,l+.08,y+.59,y+1.64,-.21,-.13,frame,20,true)
   for(const h of [.72,1.58])k.box(l,r,y+h,y+h+.05,-.21,-.12,frame,20,true)
   for(let j=1;j<9;j++)k.box(l+span*j/9,l+span*j/9+.026,y+.72,y+1.58,-.18,-.15,frame,20,true)
   const [x,z]=a.at(l+.6,-.94)
   if(a===apartmentWall)k.box(l,r,base-1.4,y+.42,-4,-.37,'#879054',20,true)
   streetShrub(c.tile(x,z),x,a===apartmentWall?y+.42:c.geo.meshHeight(x,z),z,i,1.25)
  }
 }
 banks.forEach(([x,z],i)=>{
  for(const offset of [-1.3,.35,1.76]){
   const px=x+offset,pz=z+.84*Math.sin(i+offset)
   streetShrub(c.tile(px,pz),px,c.geo.meshHeight(px,pz),pz,19+i,1.55)
  }
 })
 roots.forEach(([x,z],i)=>drawPineStand(c.tile(x,z),c.geo,[{point:[x,z],height:5.2+i%4,radius:.12+i%3*.03,lean:.22,reach:1.75+i%3*.31}],0,'incline'))
 for(const [a,marks] of poles){
  const k=kit(c,a)
  let last:V|undefined
  for(const u of marks){
   const [x,z]=a.at(u,-2.86),y=c.geo.meshHeight(x,z),b=c.tile(x,z)
   tube(b,[x,y-.35,z],[x,y+9,z],.17,tint('#99968b'),.115,8)
   for(let j=0;j<8;j++)tube(b,[x,y+.28+j*.14,z],[x,y+.42+j*.14,z],.18,tint(j%2?'#e5ab39':'#343739'),.18,8)
   k.box(u-.07,u+.07,y+8.25,y+8.34,-3.56,-2.16,frame,20,true)
   if(last){
    for(const offset of [-.53,0,.53]){
     const [px,py,pz]=last,mid:V=[(px+x)/2-a.dz*offset,(py+y)/2+7.67+offset*.38,(pz+z)/2+a.dx*offset]
     tube(b,[px-a.dz*offset,py+8.34,pz+a.dx*offset],mid,.022,tint('#373737'),.022,4)
     tube(b,mid,k.p(u,y+8.34,-2.86+offset),.022,tint('#373737'),.022,4)
    }
   }
   last=[x,y,z]
   const grate=(l:number,r:number,d:number,f:number,color:string,lift:number)=>c.pave(b,[a.at(l,f),a.at(r,f),a.at(r,d),a.at(l,d)],roadBase+lift,tint(color),6)
   grate(u+.3,u+1.08,-2.49,-2.13,'#393b3e',.14)
   for(let j=0;j<8;j++)grate(u+.34+j*.095,u+.37+j*.095,-2.49,-2.13,'#848681',.15)
  }
 }
}
const postBases=[signFoot,...poles.flatMap(([a,marks])=>marks.map(u=>a.at(u,-2.86)))]
function inside(a:Axis,x:number,z:number,r:number,depth:number,front:number){
 const u=(x-a.x)*a.dx+(z-a.z)*a.dz,v=(z-a.z)*a.dx-(x-a.x)*a.dz
 return u>=-r&&u<=a.length+r&&v>=-depth-r&&v<=front+r
}
export const zone:ScienceZone={
 replaces:b=>!b[4]&&anchors.has(b[5][0][0]+','+b[5][0][1]),
 // The western bend spans a DEM break of 6.2 m in one 13.9 m cell.
 // Share the rise with the next cell instead of a crest under the axles.
 grade(x,z,base){
  // Raw DEM interpolates the bank straight across Anam-ro 9-gil
  // (about 0.66 m fall across 4 m of paving). Follow the centreline
  // longitudinally, fading back into both yards over a mesh cell.
  if(x< -991&&z>767&&z<896){
   const [s,v]=approach.local(x,z)
   const weight=Math.min(1,(s-4)/16,(116-s)/17,(27-Math.abs(v))/12)
   if(weight>0){
    const target=base(...approach.at(s))-.018*v
    return base(x,z)*(1-weight)+target*weight
   }
  }
  // Two level rows of bays along the older apartment access drive.
  // Leave the steep wooded bank below the parking apron intact.
  if(x> -1005&&x< -838&&z>855&&z<936){
   const offset=z-(x< -930?907+.26*(x+930):907+.156*(x+930))
   const weight=Math.min(1,(offset+32)/12,(15-offset)/9,(x+1005)/16,(-838-x)/16)
   if(weight>0){
    const target=32.1+.008*Math.abs(x+930)-.018*offset
    return base(x,z)*(1-weight)+target*weight
   }
  }
  // Blend the two rows of DEM vertices parallel to 16-gil into its
  // longitudinal profile without changing the lower 14-gil junction.
  if(x> -1030&&x< -970&&z>390&&z<411){
   const [u,v]=lane16.local(x,z)
   return Math.min(47.42,44.45+u*.095)+.018*v
  }
  if(Math.abs(x+1042.6)>.04||Math.abs(z-386.18)>7.02)return
  return base(x,z)+(z<386?1.5:1.25)
 },
 surface(x,z,_previous,mode,terrain){
  if(x> -1051&&x< -1013&&z>383&&z<432){
   const [u,v]=lane16.local(x,z)
   if(u>2.7&&u<6.6&&v>=-7.5&&v< -ledge)return upperLane(u,v,terrain(x,z))
   if(u>=-ledge&&v>=-ledge&&((u<=ledge&&v<=42)||(v<=ledge&&u<=22)))
    return upperLane(u,v,terrain(x,z))
  }
  if(x< -1036||x> -1013||z<713||z>728)return
  const [u,v]=climb.local(x,z)
  // Ordinary street support is the DEM. Blend in the paving lift on
  // both approaches so it is not added to the entire first riser.
  if(u<first||u>=last){
   const gap=Math.max(first-u,u-last)
   if(gap<1.8&&v>=-2.72&&v<=2.73)return terrain(x,z)+(roadBase+.117)*(1-gap/1.8)
   return
  }
  if(mode==='walk'&&v>=1.56&&v<=2.73)return landing(terrain,Math.floor((u-first)/tread))
  if(v>=-2.72&&v<1.56)return terrain(x,z)+roadBase+.117
 },
 blocks(x,z,_y,r){
  if(x< -1127||x> -674||z<362||z>1007||(x> -945&&z<836))return false
  if(x> -1052&&x< -1036&&z>382&&z<430){
   const [u,v]=lane16.local(x,z)
   if(v>=-ledge-r&&v<=42-ledge+r&&Math.abs(u+3.01)<r+.15)return true
  }
  if(x< -1013&&x> -1036&&z>713&&z<728){
   const [u,v]=climb.local(x,z)
   if(u>=first-r&&u<=last+r&&Math.abs(v-2.64)<r+.045)return true
  }
  return inside(gardenReturn,x,z,r,.38,.02)||
   inside(gardenReturn,x,z,r,0,.55)&&gardenReturn.local(x,z)[0]<=2.04+r||
   lots.some(lot=>houseBlocks(lot,x,z,r))||
   fences.some(a=>inside(a,x,z,r,a===apartmentWall?4:.37,0))||roots.some(([u,v])=>Math.hypot(x-u,z-v)<r+.15)||
   canopy.some(([px,pz])=>Math.hypot(x-px,z-pz)<r+.2)||
   postBases.some(([px,pz])=>Math.hypot(x-px,z-pz)<r+.17)
 },
 draw(c){for(const lot of lots)house(c,lot);streets(c)}
}
