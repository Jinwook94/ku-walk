import {anamRoadText} from './anam-streets'
import {kuAnamGranitePavers,kuRoadAsphalt,kuRoadPaint} from './ku-street-materials'
import {yardEdges,rampGate,bakeryGate,churchLamp,deadEndPole,secondBendPole,laneWalls,poles,utilityRuns} from './gaeunsa-utilities-layout'
import {Color} from 'three'
import {Wall} from './gwanak-facades'
import {anamSign} from './anam-signs'
import {archPosts,boundaries,ridgeLamps,type RidgePoint as Point} from './anam-ridge-layout'
import type {Geography} from './geo'
import type {GeometryBatch} from './meshes'

type Tile=(x:number,z:number)=>GeometryBatch
type Fit=(batch:GeometryBatch,geo:Geography,ring:Point[],lift:number,tint:Color,kind:number)=>void
type Box=(batch:GeometryBatch,x:number,y:number,z:number,w:number,h:number,d:number,c:Color,kind?:number)=>void
const stone=new Color('#a8a49c'),paint=new Color('#dbd7c3'),amber=new Color('#d7ac4a')
const brick=new Color('#915b45'),cap=new Color('#414548'),light=new Color('#fff3ca')
const asphalt=new Color('#545253'),path=new Color('#ab9a89'),iron=new Color('#585852')
const length=([x,z]:Point,[a,b]:Point)=>Math.hypot(a-x,b-z)

export function ridgeStreet(geo:Geography,tile:Tile,fit:Fit,box:Box){
  const ground=(p:Point)=>geo.meshHeight(...p)
  function ribbon(a:Point,b:Point,left:number,right:number,lift:number,tint:Color,kind=8){
    const len=length(a,b),nx=(a[1]-b[1])/len,nz=(b[0]-a[0])/len
    const edge=([x,z]:Point,u:number):Point=>[x+nx*u,z+nz*u]
    fit(tile(...a),geo,[edge(a,left),edge(b,left),edge(b,right),edge(a,right)],lift,tint,kind)
  }
  // Two cul-de-sacs. The last roof and parking court are private boundaries.
  ribbon([-544,348.9],[-516,347.32],-2.08,2.08,.183,asphalt,kuRoadAsphalt)
  ribbon([-542,351.3],[-516,349.7],-.41,.41,.201,stone)
  ribbon([-542,346.66],[-517,345.2],-.29,.29,.208,path)
  fit(tile(-507,118),geo,[[-515,129],[-513,119],[-507,111],[-500,113.42],[-495,110],
    [-482,110],[-482,115.6],[-499,115.6],[-499,118.92],[-509,119],[-509,125],[-511,129]],.183,asphalt,kuRoadAsphalt)
  ribbon([-512.72,119],[-506.6,111.18],-.16,.16,.214,stone)
  ribbon([-499,115.3],[-483,115.3],-.11,.11,.211,stone)
  // Branches to 56-6 and Pine Tree. Stop short of the private parking bays.
  // The apron widens at the foot of the uphill lane opposite Dream House.
  fit(tile(-540,85),geo,[[-545,79],[-541.5,78.9],[-538.7,83],[-533.3,80.1],
    [-531.7,84.99],[-536.3,92],[-543.6,87.7]],.171,stone,kuAnamGranitePavers)
  ribbon([-542.1,87.2],[-538.3,86.1],-1.6,1.77,.189,asphalt,kuRoadAsphalt)
  ribbon([-539.4,86.7],[-522.1,75.04],-1.62,1.73,.192,asphalt,kuRoadAsphalt)
  ribbon([-538.5,86.1],[-522.1,75.04],-1.72,-1.54,.212,stone)
  ribbon([-534.1,83.2],[-524,76.4],1.67,2.88,.199,new Color('#4a876c'))
  ribbon([-540.4,87.19],[-537,89.6],-.23,.25,.186,stone)
  ribbon([-539.5,-72.4],[-535,-72.3],-1.87,1.91,.183,asphalt,kuRoadAsphalt)
  ribbon([-535.5,-72.42],[-520.5,-64.4],-1.83,1.95,.186,asphalt,kuRoadAsphalt)
  ribbon([-535.5,-72.42],[-520.5,-64.4],-1.94,-1.71,.207,stone)
  ribbon([-532,-68.3],[-531,-60.5],-1.14,1.72,.154,path,kuAnamGranitePavers)
  // Parking aprons seen from opposite ends of the block. These follow
  // the mesh only and do not change the Manbok basement or its landing.
  const cement=new Color('#96938d')
  for(const [x,z,tx,tz,half] of [
    [-548,198.02,-530.42,197.66,1.92],[-548,209.58,-530.42,209.18,1.99],
    [-547.9,185.04,-531.1,185.12,2.63],[-530.23,197.4,-512.96,197.4,1.91],
    [-529.9,210.65,-512.86,210.65,1.03],[-561,205.57,-574,205.91,1.78],
  ])ribbon([x,z],[tx,tz],-half,half,.132,cement)
  for(const z of [183.05,186.83])ribbon([-546.5,z],[-539.4,z],-.043,.043,.143,paint,kuRoadPaint)
  for(const {x,z,span} of yardEdges){
    const base=ground([x,z])
    box(tile(x,z),x,base-.2,z,.23,1.52,span,brick)
    box(tile(x,z),x,base+1.32,z,.28,.1,span,stone)
  }
  // The green driveway rises with the terrain on the north side of E7.
  // Leave the grey turning strip south of the parking barrier clear.
  const green=new Color('#377765')
  for(let i=0;i<9;i++){
    const x=-490+2*i
    ribbon([x,128],[x+2,128],-1.16,3.98,.151,asphalt)
    ribbon([x,128],[x+2,128],-3.94,-1.16,.158,green)
    if(i>=3){
      const z=126.81
      box(tile(x,z),x+1,ground([x+1,z])-.15,z,2,.47,.125,paint)
    }
  }
  ribbon([-472,129],[-468.55,129],-2.21,3,.15,asphalt)
  {
    const [x,z]=rampGate,y=ground(rampGate),t=tile(x,z)
    for(const side of [-1,1])box(t,x,y-.12,z+side*.93,.09,.92,.085,iron)
    for(let i=0;i<12;i++)box(t,x,y+.78,z-1+(i+.5)/6,.1,.083,1/6,i%2?amber:cap)
  }
  // Granite apron on the public side of the W4 return. Fit to the
  // existing slope and leave the garage behind the collision boundary.
  const apron:Point=[-614.42,111.38],end:Point=[-615.25,105.44]
  ribbon(apron,end,-19.7,-1.9,.177,stone,kuAnamGranitePavers)
  ribbon(apron,end,-7.83,-2,.184,asphalt)
  ribbon(apron,end,-9.6,-9.22,.19,amber)
  ribbon(end,[-615.19,105.83],-10.38,-8.53,.193,amber)
  for(const [i,[x,z]] of poles.entries()){
    const y=geo.meshHeight(x,z),t=tile(x,z)
    box(t,x,y-.25,z,.206,8.95,.206,stone)
    box(t,x,y+6.83,z,1.42,.12,.14,iron)
    for(let k=0;k<3;k++)box(t,x,y+.47+k*.29,z,.222,.12,.222,amber)
    if(i%3===1){
      box(t,x+.23,y+4.7,z,.36,.62,.42,iron)
      box(t,x+.34,y+5.9,z,.78,.08,.13,iron)
      box(t,x+.68,y+5.83,z,.46,.09,.25,light,13)
    }
  }
  const labels=geo.data.storefronts?.length??0
  const rim=new Color('#c32027'),enamel=new Color('#eeeade')
  // Facing downhill traffic on the west curb. The utility pole is
  // farther south at the corner of the church, separate from this lamp.
  {
    const [x,z]=churchLamp,t=tile(x,z),y=ground(churchLamp)
    box(t,x,y-.2,z,.14,7.31,.14,iron)
    box(t,x+.79,y+6.94,z,1.66,.09,.09,iron)
    box(t,x+1.62,y+6.84,z,.61,.11,.27,light,13)
    const post=new Wall(t,[x+.6,y,z],[x-.6,y,z],[0,0,-1],7)
    post.fixture(.55,.98,3.18,3.24,.02,.1,iron,6)
    post.disc(.94,3.21,.12,.309,rim)
    post.disc(.94,3.21,.13,.24,enamel)
    post.signFace(anamSign('cjLimit30',labels),.36,.26,.94,3.21,.14)
    anamRoadText(tile(-560.5,91),geo,anamSign('chamsariLimit',labels),
      (u,v)=>[-560.5+(.5-u)*1.91+.11*v,89.54+v*3.41])
    for(const side of [-1,1]){
      const edge:Point=[-560.12+side*.87,103.8]
      ribbon([-560.18,102.1],edge,-.08,.08,.226,enamel,kuRoadPaint)
      ribbon(edge,[-560.06,105.5],-.08,.08,.226,enamel,kuRoadPaint)
    }
  }
  {
    const [x,z]=deadEndPole,y=ground(deadEndPole)
    const post=new Wall(tile(x,z),[x,y,z+.5],[x,y,z-.5],[1,0,0],3)
    post.disc(.5,1.74,.15,.229,rim)
    post.disc(.5,1.74,.16,.178,enamel)
    post.signFace(anamSign('gaeunsaDeadEnd',labels),.24,.062,.5,1.83,.17)
    post.signFace(anamSign('gaeunsaTurnBack',labels),.24,.056,.5,1.65,.17)
    post.surface(.483,.517,1.69,1.79,rim,.17,6)
    post.surface(.456,.544,1.745,1.774,iron,.18,6)
  }
  // T1 turns from the care home towards 13-31. Keep its parking
  // aprons below the road markings, including the reverse-facing 30.
  fit(tile(-622,98),geo,[[-614,106],[-625,109],[-631,92],[-628,84],[-622,89],[-616,96]],.174,asphalt,4)
  ribbon([-626,83],[-646.8,53.7],-5.35,3.62,.172,asphalt,4)
  ribbon([-655.9,55.9],[-656.6,76.8],-3.14,4.14,.173,asphalt,4)
  ribbon([-652.2,48.3],[-664,40.1],-3.6,2.55,.173,asphalt,4)
  anamRoadText(tile(-621,95),geo,anamSign('chamsariLimit',labels),(u,v)=>{
    const a=(u-.5)*1.62,b=(v-.5)*2.78
    return [-621+.84*a-.54*b,95-.54*a-.84*b]
  })
  {
    const [x,z]=secondBendPole,y=ground(secondBendPole)
    const sign=new Wall(tile(x,z),[x-.85,y,z],[x+.85,y,z],[0,0,1],4)
    sign.panel(.7,.9,2.68,2.79,iron,.19)
    sign.panel(.18,1.46,2.86,3.29,paint,.17)
    sign.signFace(anamSign('gaeunsaSecond',labels),1.23,.39,.82,3.075,.19)
    box(tile(x,z),x,y+1.95,z,.37,.51,.31,amber)
  }
  for(const row of utilityRuns)for(let i=1;i<row.length;i++){
    const a=row[i-1],b=row[i],len=length(a,b)
    const wall=new Wall(tile(...a),[a[0],ground(a),a[1]],[b[0],ground(b),b[1]],
      [(b[1]-a[1])/len,0,(a[0]-b[0])/len],9)
    for(const h of [6.8,7.1,8.26]){
      for(let j=0;j<5;j++){
        const drop=(j:number)=>h-.39*Math.sin(Math.PI*j/5)+(ground(b)-ground(a))*j/5
        const u=len*j/5,v=len*(j+1)/5
        wall.face([[u,drop(j)],[v,drop(j+1)],[v,drop(j+1)+.039],[u,drop(j)+.039]],0,iron)
      }
    }
  }
  for(const row of laneWalls)for(let i=1;i<row.length;i++){
    const a=row[i-1],b=row[i],len=length(a,b),n=Math.ceil(len/2)
    for(let j=0;j<n;j++){
      const at=(t:number):Point=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n]
      const [x,z]=at(j),[tx,tz]=at(j+1),y=ground(at(j+.5))
      const wall=new Wall(tile(x,z),[x,y,z],[tx,y,tz],[(a[1]-b[1])/len,0,(b[0]-a[0])/len],3.6)
      const monastery=row===laneWalls[0]
      wall.panel(0,wall.width,-.6,2.33,monastery?paint:stone,.38,21)
      wall.panel(0,wall.width,2.33,2.48,cap,.43)
      if(monastery){
        wall.panel(0,wall.width,1.06,1.17,brick,.44)
        wall.panel(0,wall.width,2.48,3.36,stone,.34,21)
        wall.panel(0,wall.width,3.36,3.52,cap,.53)
        wall.panel(0,wall.width,-.13,.19,iron,.67)
      }else wall.panel(0,wall.width,2.48,3.3,new Color('#456131'),.74)
    }
  }
  for(const [a,b] of [[[-607,159],[-613,107]],[[-602,201],[-605,165]],[[-601,162],[-578,161.5]]] as [Point,Point][]){
    ribbon(a,b,-1.38,1.38,.178,path)
    for(const s of [-1,1])ribbon(a,b,.98*s,1.38*s,.19,brick)
  }
  // Paved turning court opposite Cheon Ji Vill II. Keep the two narrow
  // service returns flush with the road instead of leaving grass at the bend.
  const court:Point[]=[[-604.4,104.7],[-597.4,110.7],[-591.6,115.7],[-583.4,105.1],
    [-578.9,104.8],[-578.5,116.4],[-583.1,115.94],[-589.2,122.08],[-589,124.1],
    [-594.8,124.1],[-607.4,110.5]]
  fit(tile(-591,118),geo,court,.18,asphalt,4)
  ribbon([-588.98,121.92],[-583.03,115.87],-1.1,.15,.19,stone)
  ribbon([-597.4,110.8],[-591.66,115.79],-.12,1.36,.191,stone)
  ribbon([-579.6,106.47],[-564,106.55],-1.32,1.35,.182,path)
  // Red road surface and the pale transverse bands outside 41-3.
  ribbon([-578.1,161.5],[-572.7,161.31],-2.24,2.28,.19,brick,4)
  for(const x of [-578,-577.59,-577.18]){
    ribbon([x,159.3],[x+.16,163.66],-.105,.105,.203,paint,5)
  }
  // Follow the rising drive behind the bakery. Keep the steps on the
  // north edge clear of the blacktop through the gateway.
  const driveIn:Point[]=[[-599.6,257.5],[-606,257.5],[-608.7,257.2],[-611.1,254.9],[-613.3,250.4],[-619.7,219.7]]
  for(let i=1;i<driveIn.length;i++){
    const a=driveIn[i-1],b=driveIn[i]
    ribbon(a,b,-.79,.79,.193,asphalt,4)
    ribbon(a,b,.8,2.69,.188,path)
    ribbon(a,b,.8,.94,.209,stone)
  }
  for(const [i,[x,z]] of bakeryGate.entries()){
    const t=tile(x,z),y=geo.meshHeight(x,z)
    if(i<2){
      for(let j=0;j<6;j++)box(t,x,y-.04+j*.243,z,.48,.235,.47,j%2?stone:paint,21)
      box(t,x,y+1.418,z,.53,.12,.51,stone)
    }else box(t,x,y-.08,z,.29,.56,.29,stone)
  }
  for(let i=0;i<3;i++){
    const x=-601.55-i*.36
    box(tile(x,255.16),x,geo.meshHeight(x,255.16)-.22+i*.045,255.16,.38,.4,1.91,stone)
  }
  for(let j=0;j<7;j++){
    const z=253.66-j*.25
    box(tile(-602,z),-602,geo.meshHeight(-602,z),z,.044,1.18,.044,iron)
  }
  box(tile(-602,253),-602,geo.meshHeight(-602,253)+1.06,253,.09,.08,1.8,iron)
  const shutterY=geo.meshHeight(-548,174.86),shutter=tile(-548,174.86)
  box(shutter,-548,shutterY+1.22,174.86,.19,1.71,2.16,paint)
  for(let j=11;j<26;j++)box(shutter,-548.1,shutterY+j*.113,174.86,.04,.013,2.14,stone)
  for(const [a,b] of [[[-491.5,248.5],[-491.5,241]],[[-491.5,241],[-479,241]],
    [[-514.7,129.3],[-504,126]],[[-504,126],[-471,128]]] as [Point,Point][]){
    ribbon(a,b,-1.32,1.32,.182,asphalt,4)
    ribbon(a,b,1.12,1.24,.207,stone)
  }
  // Follow the imported centreline, retaining the existing branch roads,
  // the flight at way 923278842 and the surfaced western dorm hairpin.
  const drive=geo.data.roads.find(r=>r[6][0]===-788.6&&r[6][2]===-785.2)![6]
  const road:Point[]=[]
  for(let i=0;i<drive.length;i+=2){
    road.push([drive[i],drive[i+1]])
    if(drive[i]===-630.1)break
  }
  for(let i=1;i<road.length;i++){
    const a=road[i-1],b=road[i]
    ribbon(a,b,-2.55,2.55,.181,asphalt,4)
    for(const side of [-1,1]){
      ribbon(a,b,2.52*side,2.73*side,.202,stone)
      ribbon(a,b,2.27*side,2.36*side,.197,paint,5)
    }
    if(a[0]<-704)ribbon(a,b,-3.85,-2.71,.194,path)
  }
  const sidewalk:Point[]=[[-788.1,-276.5],[-827.7,-228.1],[-834.4,-233.7],[-861.7,-256.5]]
  for(let i=1;i<sidewalk.length;i++){
    const a=sidewalk[i-1],b=sidewalk[i]
    ribbon(a,b,-1.3,1.3,.204,path)
    ribbon(a,b,-.22,.22,.212,amber)
    ribbon(a,b,1.24,1.42,.225,stone)
  }
  for(const [x,z,dx,dz,n] of [[-665,-237,.96,.29,8],[-780,-276,.77,.64,8],[-635,-185,.36,.93,6]]){
    const at=(d:number):Point=>[x+d*dx,z+d*dz]
    if(n===6)ribbon(at(-1.45),at(1.45),-2.26,2.26,.21,amber,5)
    for(let j=0;j<n;j++)ribbon(at(-1.43),at(1.43),-2.22+j*4.44/n,-2.22+(j+.49)*4.44/n,.218,paint,5)
  }
  for(const [i,points] of boundaries.entries())for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j],len=length(a,b),n=Math.ceil(len/2.6)
    const point=(t:number):Point=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
    for(let k=0;k<n;k++){
      const [x,z]=point(k/n),[tx,tz]=point((k+1)/n),y=ground(point((k+.5)/n))
      const wall=new Wall(tile(x,z),[x,y,z],[tx,y,tz],[(b[1]-a[1])/len,0,(a[0]-b[0])/len],1.8)
      const w=wall.width
      wall.panel(0,w,-.52,i?.68:1.28,i?brick:stone,.27,21)
      wall.surface(0,w,-.52,i?.68:1.28,i?brick:stone,0,21)
      wall.panel(0,w,i?.68:1.28,i?.78:1.44,i?stone:cap,.34)
      if(i){
        wall.panel(0,.24,.65,1.56,brick,.28)
        for(let u=.28;u<w;u+=.17)wall.panel(u,u+.035,.78,1.41,iron,.06)
        wall.panel(.22,w,1.38,1.44,iron,.08)
      }else for(let u=.05;u<w;u+=.33)wall.panel(u,u+.24,1.44,1.55,cap,.32)
    }
  }
  for(const [x,z] of ridgeLamps){
    const y=geo.meshHeight(x,z),t=tile(x,z)
    box(t,x,y,z,.13,4.1,.13,iron)
    box(t,x,y+3.8,z,.35,.37,.35,light,13)
    box(t,x,y+4.16,z,.6,.08,.6,cap)
  }
  const [a,b]=archPosts,y=Math.max(ground(a),ground(b))
  const arch=new Wall(tile(...a),[a[0],y,a[1]],[b[0],y,b[1]],[.766,0,.643],5)
  for(const [x,z] of archPosts)box(tile(x,z),x,ground([x,z])-.28,z,.55,4.58+y-ground([x,z]),.55,paint,21)
  const w=arch.width
  const curve=(u:number)=>4.06+.32*Math.sin(Math.PI*u/w)
  for(let i=0;i<16;i++){
    const l=i*w/16,r=(i+1)*w/16
    for(const [h,t] of [[0,.24],[.34,.055],[.49,.055]]){
      const a=curve(l)+h,b=curve(r)+h
      arch.face([[l,a],[r,b],[r,b+t],[l,a+t]],.19,paint)
      arch.face([[r,b],[l,a],[l,a+t],[r,b+t]],-.19,paint)
      arch.deck(l,r,(a+b)*.5+t,-.19,.19,stone,6)
    }
    if(i%2===0)arch.panel(l,l+.052,curve(l),curve(l)+.54,iron,.14)
  }
  arch.signFace(anamSign('gymArch',geo.data.storefronts?.length??0),4.3,.65,w/2,4.76,.26)
}
