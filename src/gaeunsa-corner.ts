import {malaFloor,malaX} from './ku-27-mala-layout'
import {garden} from './gaeunsa-daeheung-layout'
import {hyein} from './gaeunsa-hyein-layout'
import {suite} from './gaeunsa-wonyoung-layout'
import {gaeunsaCenter,stopHumpRise} from './gaeunsa-stop-layout'
import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'

type Ground = [number,number]
type Lift = number | ((x:number,z:number)=>number)
type Surface = (outline:Ground[],lift:Lift,tint:Color,kind:number)=>void

const redRoad = new Color('#ae6259')
const roadWhite = new Color('#e9e6d7')
const roadYellow = new Color('#eac154')
const pavers = new Color('#a9a49b')
const lid = new Color('#55524b')

export {gaeunsaCenter}

// At the 22-3 corner, the red surface continues across the side-street mouths.
// Dimensions are estimated from the July 2026 panorama and sidewalk centerlines.
export function gaeunsaCrossing(surface:Surface) {
  const [x,z] = gaeunsaCenter
  const at = (u:number,v:number):Ground => [x+.998*u+.054*v,z-.054*u+.998*v]
  const polygon = (points:Ground[],height:Lift,tint:Color,kind=5) =>
    surface(points.map(([u,v])=>at(u,v)),height,tint,kind)
  const rect = (u:number,v:number,r:number,s:number,height:Lift,tint:Color,kind=5) =>
    polygon([[u,v],[r,v],[r,s],[u,s]],height,tint,kind)
  rect(-3.87,-11.3,3.73,10.55,.186,redRoad,4)
  rect(-11.5,-3.10,-3.87,3.06,.186,redRoad,4)
  rect(3.73,-3.4,11.2,3.1,.186,redRoad,4)
  for (const [x,z] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
    const wedge:Ground[] = [[x*3.73,z*3.08],[x*5.9,z*3.08],[x*3.73,z*5.72]]
    polygon(x*z>0 ? wedge : wedge.reverse(),.186,redRoad,4)
  }
  for (const v of [-7.95,6.15]) {
    for (let u=-3.21;u<3;u+=1.05) rect(u,v,u+.49,v+2.62,.202,roadWhite)
  }
  for (const u of [-9,6.6]) {
    for (let v=-2.71;v<2.25;v+=1.02) rect(u,v,u+2.56,v+.47,.202,roadWhite)
  }
  rect(-3.54,9.83,3.54,10.18,.202,roadWhite)
  const yellowLift=(x:number,z:number)=>.19+stopHumpRise(x,z)
  const whiteLift=(x:number,z:number)=>.197+stopHumpRise(x,z)
  for(let i=0;i<10;i++){
    const v=11.4+i*.25
    for(const [l,r] of [[-3.55,-3.3],[-3.3,3.3],[3.3,3.55]])rect(l,v,r,v+.25,yellowLift,roadYellow)
    for(let j=0;j<7;j++){
      const u=-2.57+j*.9-i*.071
      polygon([[u,v],[u+.44,v],[u+.369,v+.25],[u-.071,v+.25]],whiteLift,roadWhite)
    }
  }
  rect(-3.65,-10.91,3.55,-9.19,.205,roadYellow)
  for (let u=-3.53;u<3.3;u+=.89) {
    polygon([[u,-9.25],[u+.45,-10.86],[u+.70,-10.86],[u+.25,-9.25]],.212,roadWhite)
  }
  for (const [u,v] of [[-4.7,-7.5],[4.6,-7.5],[-4.7,7.1],[4.6,7.1]]) {
    rect(u-.64,v-.48,u+.64,v+.48,.141,pavers,8)
    rect(u-.42,v-.38,u+.42,v+.38,.205,roadYellow,9)
  }
  for (const [u,v] of [[-2.5,.92],[1.35,-3.24],[2.5,4.35]]) {
    const round = Array.from({length:14},(_,i):Ground=>[u+.32*Math.cos(i*Math.PI/7),v+.32*Math.sin(i*Math.PI/7)])
    polygon(round,.206,lid)
  }
}

const brick = new Color('#694435')
const joints = new Color('#785447')
const green = new Color('#16463c')
const grass = new Color('#375641')
const cream = new Color('#d5c7a6')
const glass = new Color('#394643')
const windowTrim = new Color('#373631')
const creamTrim = new Color('#f0e6ca')
const interior = new Color('#7c6349')
const blackCeiling = new Color('#292b27')
const pendant = new Color('#fff2c9')
const red = new Color('#963021')
const lightBox = new Color('#fff1cc')

export function gaeunsaCafeWall(batch:GeometryBatch,glazing:GeometryBatch|undefined,start:Vertex,end:Vertex,
 normal:Normal,height:number,below:number,storefrontCount:number,front?:ShopFront) {
  // The long alley wall ends at the upper restaurant stair. Leave the
  // full stairwell open across both storeys, including the old cafe glazing.
  const alley=normal[2]>.98 && end[0]-start[0]>11
  const cut=(x:number):Vertex=>[x,start[1],start[2]+(end[2]-start[2])*(x-start[0])/(end[0]-start[0])]
  if(alley)end=cut(malaX)
  let face = new Wall(batch,start,end,normal,height)
  let {width} = face
  const streetSide = normal[0]<-.45 || normal[2]>.45
  const entry = front && Math.hypot(front.x-start[0],front.z-start[2])<.06 ? front.plan : undefined
  const second = 3.26, third = height*.67
  const roof = height-.28

  // The glass in the upper dining room is transparent. Keep the backing
  // brick and mortar out of its aperture on the alley-facing wall.
  const paneBottom=malaFloor+.89-start[1],paneTop=malaFloor+2.45-start[1]
  if(alley){
    face.surface(0,width,second,paneBottom,brick,0,21,7)
    face.surface(0,width,paneTop,roof,brick,0,21,7)
    face.surface(0,width-7.34,paneBottom,paneTop,brick,0,21,7)
  }else face.surface(0,width,second,roof,brick,0,21,7)
  for (let y=second+.11;y<roof;y+=.19)
    face.surface(0,alley&&y>paneBottom&&y<paneTop?width-7.34:width,y,y+.018,joints,.018,6)
  face.panel(0,width,roof,height,brick,.099)
  const bays=Math.max(1,Math.round(width/(streetSide?3.18:2.75)))
  for (let i=0;i<bays;i++) {
    const mid=(i+.5)*width/bays
    const half=width/bays*(streetSide?.32:.24)
    face.surface(mid-half,mid+half,third+.45,Math.min(roof-.08,third+1.74),windowTrim,.043,6)
    face.surface(mid-half+.065,mid+half-.065,third+.51,Math.min(roof-.14,third+1.68),glass,.057,17)
    if (mid-half>.14) face.surface(mid-.024,mid+.024,third+.51,Math.min(roof-.14,third+1.68),windowTrim,.074,6)
    if (!streetSide || alley) continue
    face.surface(mid-half,mid+half,second+1.14,third-.25,windowTrim,.043,6)
    face.surface(mid-half+.065,mid+half-.065,second+1.21,third-.31,glass,.057,17)
    face.surface(mid-.04,mid+.04,second+1.21,third-.31,windowTrim,.083,6)
  }

  if (!streetSide) {
    face.surface(0,width,below,second,brick,0,21,7)
    return
  }
  const nameWidth = Math.min(width-.24,7.7)
  face.panel(.07,width-.07,third-.18,third+.58,red,.13)
  face.signFace(anamSign('mala',storefrontCount),nameWidth,.68,width*.5,third+.19,.149)
  face.signFace(anamSign('malaWindow',storefrontCount),Math.min(width*.46,3.55),.39,width*.5,second+.61,.084)

  if(alley){
    // The waffle counter backs onto solid brick, west of the stair.
    face.surface(-537.69-start[0],width,below,second,brick,0,21,7)
    end=cut(-537.69)
    face=new Wall(batch,start,end,normal,height)
    width=face.width
  }
  face.panel(0,width,2.67,3.33,green,.24)
  face.signFace(anamSign('oozy',storefrontCount),Math.min(nameWidth,width-.24),.64,width*.5,2.997,.255)
  face.ramp(.035,width-.035,.22,.84,2.69,2.49,blackCeiling)
  face.surface(.035,width-.035,2.43,2.49,blackCeiling,.84,6)
  face.panel(0,width,below,.38,green,.086)
  const floor = entry?.floor ?? .45
  const terraceDepth=.93
  face.surface(0,width,below,floor,green,terraceDepth,6)
  for (const u of [Math.min(.52,width*.18),width-Math.min(.52,width*.18)]) {
    face.round(u,.84,floor,floor+.55,.035,.035,green)
  }
  const glazingWall = glazing ? new Wall(glazing,start,end,normal,height) : face
  const windowFrom = .24, windowTo=width-.24
  const leafWidth = entry ? width*(entry.doorRight-entry.doorLeft) : 0
  const doorway = entry ? [width*entry.doorLeft,width*entry.doorRight] : [windowTo,windowTo]
  face.deck(0,doorway[0],floor,0,terraceDepth,grass,0)
  face.deck(doorway[1],width,floor,0,terraceDepth,grass,0)
  const windowPanels = [[windowFrom,doorway[0]],[doorway[1],windowTo]]
  for (const [a,b] of windowPanels) {
    if (b-a<.1) continue
    face.surface(a,b,floor,.91,green,.033,6)
    glazingWall.surface(a,b,.91,2.43,glass,.024,13)
    if (!entry) face.surface(a,b,.91,2.43,interior,0,6)
    for (let u=a;u<b-.10;u+=1.16) face.panel(u,u+.045,.89,2.47,creamTrim,.067)
  }
  face.panel(0,windowFrom,floor,2.48,cream,.11)
  face.panel(windowTo,width,floor,2.48,cream,.11)
  if (width>3) face.signFace(anamSign('coffeePrice',storefrontCount),1.30,.25,width*.29,.63,.052)
  if (!entry || !leafWidth) return

  const [doorLeft,doorRight] = doorway
  const roomLeft = width*entry.left, roomRight = width*entry.right
  const depth = entry.depth
  face.surface(0,roomLeft,.38,2.67,cream,0,6)
  face.surface(roomRight,width,.38,2.67,cream,0,6)
  for (const u of [doorLeft,doorRight]) face.panel(u-.042,u+.042,floor,2.47,green,.08)
  face.signFace(anamSign('coffeeOrder',storefrontCount),Math.min(width-.4,3.2),.29,width*.5,2.48,.87)
  const leafEnd=[doorRight-.16,-leafWidth*.96] as const
  const doorGlass = glazingWall.segment([doorRight,0],leafEnd)
  doorGlass.surface(.04,doorGlass.width-.04,floor+.11,2.41,glass,0,13)
  const leaf = face.segment([doorRight,0],leafEnd)
  for (const u of [.025,leaf.width-.06]) leaf.panel(u,u+.043,floor,2.45,green,.035)
  leaf.panel(0,leaf.width,2.41,2.46,green,.032)
  leaf.panel(.17,.20,1.18,1.51,creamTrim,.067)

  face.deck(doorLeft,doorRight,floor,0,.97,creamTrim,20)
  const landing=entry.landing
  if (landing && 'run' in landing) {
    face.ramp(doorLeft-.035*width,doorRight+.035*width,landing.depth,landing.depth+landing.run,
      floor,floor-landing.rise,grass)
  }
  face.deck(roomLeft,roomRight,floor,-depth,0,interior,8)
  face.deck(roomLeft,roomRight,entry.soffit,-depth,0,blackCeiling,6,[0,-1,0])
  face.surface(roomLeft,roomRight,floor,entry.soffit,interior,-depth,21,.60)
  face.segment([roomLeft,0],[roomLeft,-depth]).surface(0,depth,floor,entry.soffit,cream,0,6)
  face.segment([roomRight,-depth],[roomRight,0]).surface(0,depth,floor,entry.soffit,green,0,6)
  for (const area of entry.obstacles) {
    const a = area.left*width, b = area.right*width
    face.surface(a,b,floor,floor+1.01,green,-area.near,6)
    face.deck(a,b,floor+1.025,-area.far,-area.near,creamTrim,20)
  }
  for (const u of [width*.3,width*.72]) {
    face.round(u,-2.15,2.59,2.62,.145,.145,pendant,pendant,14)
    face.round(u,.13,1.94,2.08,.075,.065,lightBox,lightBox,14)
  }
}

// September 2026: red junction at the temple, yellow bend and two iron lids.
export function templeJunction(surface:Surface){
  const red=new Color('#b86d63')
  surface([[-565.8,67],[-559.6,66],[-557.4,82.9],[-564.3,83.4]],.193,red,4)
  surface([[-573.8,75.7],[-569.4,71.4],[-561,74.4],[-561.5,81.9]],.196,red,4)
  surface([[-569.4,79],[-567.9,75.9],[-564.4,77.2],[-564,82.8],[-565.7,84.2]],.205,pavers,8)
  surface([[-564.5,77.22],[-564.37,77.22],[-563.94,82.7],[-564.07,82.7]],.215,roadYellow,5)
  for(const [x,z] of [[-567.75,75.3],[-566.46,75.85]]){
    const ring:Ground[]=Array.from({length:16},(_,i)=>[x+.297*Math.cos(i*Math.PI/8),z+.297*Math.sin(i*Math.PI/8)])
    surface(ring,.211,lid,5)
  }
}

// Paving around the two alleys at the south end of 개운사길.
export function stationNorthPavers(surface:Surface){
  const curb=new Color('#d1cbbc')
  const dark=new Color('#746e69')
  for(const [x,z,dx,length,side,width] of [
    [-552.05,349.5,-.0514,83.7,-1,3.56],[-551.74,364,-.0514,7.93,-1,3.86],
    [-545.3,346.56,-.0514,81,1,3.52],[-544.5,361.7,-.0514,10.34,1,3.72],
  ]){
    const band=(a:number,b:number,start:number,end:number,h:number,c:Color,kind:number)=>{
      const edge=(u:number,v:number):Ground=>[x+side*u+dx*v,z-v]
      surface([edge(a,start),edge(b,start),edge(b,end),edge(a,end)],h,c,kind)
    }
    band(0,width,0,length,.168,pavers,8)
    band(0,.21,0,length,.176,curb,5)
    band(-.17,-.054,0,length,.158,roadYellow,5)
    for(let v=0;v<length-.43;v+=2.26)band(.21,width,v,v+.42,.180,dark,8)
  }
  const front=(a:number,b:number,c:number,d:number,h:number,color:Color,kind=8)=>{
    const point=suite.point
    surface([point(a,c),point(b,c),point(b,d),point(a,d)],h,color,kind)
  }
  const east=(a:number,b:number,c:number,d:number,h:number,color:Color,kind=8)=>{
    const point=hyein.point
    surface([point(a,c),point(b,c),point(b,d),point(a,d)],h,color,kind)
  }
  const walk=(a:number,b:number,l:number,r:number,h:number,c:Color,kind=8)=>{
    const v=(u:number,t:number)=>garden.point(u,t*(3.68+.027*u))
    surface([v(a,l),v(b,l),v(b,r),v(a,r)],h,c,kind)
  }
  walk(.79,21.67,-1,0,.168,pavers)
  walk(.79,21.67,-1,-.953,.18,curb,5)
  walk(.79,21.67,-1.055,-1.027,.188,roadYellow,5)
  walk(.79,21.67,-.942,-.815,.174,new Color('#ad7562'))
  walk(.79,3.84,-.81,0,.176,dark)
  for(let u=4;u<21.5;u+=1.84)walk(u,u+.24,-.81,0,.172,dark)
  for(const u of [4.22,5.11,11.96,14.94,16.39])walk(u,u+.049,-.93,-.08,.184,curb,5)
  east(-5.4,21.24,-3.52,0,.168,pavers)
  east(-5.4,21.24,-3.52,-3.31,.18,curb,5)
  east(-5.4,21.24,-3.68,-3.58,.187,roadYellow,5)
  for(let i=-2;i<11;i++)east(i*2,i*2+.32,-3.31,0,.174,dark)
  east(17.31,18.71,-3.27,-2.57,.199,roadYellow,9)
  front(-1.53,18.3,-3.69,0,.168,pavers)
  front(-1.53,18.3,-3.69,-3.48,.18,curb,5)
  front(-1.53,18.3,-3.87,-3.76,.187,roadYellow,5)
  front(-1.53,0,0,13.9,.168,pavers)
  front(-1.53,-1.34,0,13.9,.18,curb,5)
  for(let i=0;i<10;i++)front(i*2-1.28,i*2-.97,-3.48,0,.174,dark)
  for(const u of [.65,2.75,4.83,6.91,9.03,11.07,13.2,15.28,17.37])
    front(u,u+.02,-3.7,-3.48,.184,dark,5)
  front(1.26,2.51,-3.43,-2.84,.199,roadYellow,9)
  front(-1.28,-.7,1.26,2.76,.202,roadYellow,9)
  surface([[-556.8,315],[-556.61,319],[-570.32,319.62],[-570.61,315.46]],.141,dark,4)
  surface([[-556.8,332.05],[-556.44,333.73],[-570.32,334.47],[-570.51,332.91]],.144,dark,4)
  for(const [x,z] of [[-549.03,313.42],[-552.89,301.87]]){
    const p=(u:number,v:number):Ground=>[x+u+.0514*v,z+v-.0514*u]
    for(const s of [-1,1])for(const t of [-1,1])
      surface([p(s*.59,0),p(0,t*1.83),p(0,t*1.54),p(s*.47,0)],.17,roadWhite,5)
  }
  surface([[-567,365],[-558,364],[-555.6,362],[-552,362],[-556.8,368.7],[-567,369.4]],.169,pavers,8)
  surface([[-541.1,360],[-529,359.9],[-529,367.7],[-538,366.26],[-541.1,363.3]],.169,pavers,8)
  surface([[-545.14,346.56],[-541.94,346.56],[-528,346],[-528,350.87],[-544.93,351.54]],.144,dark,4)
}
