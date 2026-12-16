import {creativeFront} from './ku-sci-e-creative'
import {kuRoadPaint} from './ku-street-materials'
import type {ScienceContext} from './ku-sci-types'
import {masses,robot,world,normal,porchY,forecourt,portalPier,lightwell,entries,type Point,type Rect} from './ku-sci-e-layout'
import {black,blue,box,color,lid,sides,steel,stone,trim,vertex,wall,type Wall} from './ku-sci-e-geometry'
import {lettering} from './ku-sci-e-letters'
import {street} from './ku-sci-e-ground'

function punched(s:Wall,y:number,floors:number,step:number,count:number){
  const roof=y+step*floors
  s.face(0,s.w,y-7,y+.14,stone)
  s.course(y+.14,roof+.14,count,floors)
  s.face(0,s.w,roof+.14,roof+.6,stone)
  for(let j=0;j<floors;j++){
    const sill=y+step*j+.14+step*.14
    s.panel(0,s.w,sill-.11,sill+.04,trim,.16)
    s.face(0,s.w,sill+step*.61,sill+step*.63,steel,.03)
  }
  for(let i=0;i<=count;i++)s.panel(Math.max(0,i*s.w/count-.14),Math.min(s.w,i*s.w/count+.14),y,roof,stone,.26)
}
function lobby(ctx:ScienceContext,q:Rect,y:number,height:number,name:string){
  const [a,b,g,h]=q
  // Keep the inner door plane behind the outer frames. Kind 13 uses
  // screen-door glass in opaque batches, without a second transparent pass.
  const [front,left,,right]=sides(ctx,q)
  for(const side of [left,right]){
    side.grid(0,side.w,y-.4,y+height,Math.ceil(side.w/1.45),2,0,'#364651',trim,.1)
    side.panel(0,.18,y-.5,y+height,stone,.16)
  }
  box(ctx,[a,b+1.6,g-(name==='공학관'?5.4:.65),h+.65],y+height,y+height+.35,steel,true)
  const c=front.w/2
  const recess=Math.min(1.45,b-a-.25)
  const inner=wall(ctx,[b-recess,g],[b-recess,h])
  inner.grid(0,inner.w,y-.5,y+height,Math.ceil(inner.w/1.2),2,0,'#1d2832',steel,.09)
  lid(ctx,[b-recess,b,g,h],y+.02,trim)
  for(let i=0;i<4;i++){
    const x=(i+.5)*front.w/4
    inner.panel(x-.08,x+.08,y,y+height,steel,.12)
    inner.face(x-.4,x+.4,y+height-.47,y+height-.36,'#e6d7b8',.14,34,.93)
  }
  for(let i=0;i<6;i++){
    const x=i*front.w/6
    front.face(x,x+front.w/6,y-.4,y+height,'#536879',0,13)
    front.panel(x,x+.055,y-.4,y+height,trim,.065,-.08)
  }
  front.panel(front.w-.075,front.w,y-.4,y+height,trim,.07)
  front.panel(0,front.w,y+height-.12,y+height,trim,.11)
  lettering(front,name,y+3.05,.17,.48,'#eee8d0')
  const top=2.9
  const jamb=1.1
  for(let k=-2;k<=2;k++){
    front.panel(c+jamb*k-.06,c+jamb*k+.06,y,y+top,trim,.14)
    if(k!==2)front.panel(c+jamb*k+.1,c+jamb*k+.15,y+.8,y+1.8,stone,.22)
  }
  front.panel(c-2*jamb-.1,c+2*jamb+.1,y+top-.04,y+top+.1,trim,.16)
  for(let s=g+.5;s<h;s+=2)lid(ctx,[b+.6,b+.89,s,s+.28],y+height-.02,'#fff5dc',true,true)
}
// Continuous stone courses and low horizontal windows seen from the court.
// Keep the glass behind the vertical joints and the underside of the lintels.
function courtWindows(s:Wall,y:number,floors:number,step:number,count:number){
  const roof=y+floors*step
  s.face(0,s.w,y-6,y+.8,stone)
  for(let j=0;j<floors;j++){
    const sill=y+j*step+.8,head=sill+1.47
    s.face(0,s.w,sill,head,'#293f50',0,22,2.9)
    s.face(0,s.w,sill+.78,sill+.83,black,.035)
    s.panel(0,s.w,head,head+.12,black,.18)
    s.face(0,s.w,head+.12,j===floors-1?roof+.6:sill+step,stone,.18)
    s.face(0,s.w,sill-.07,sill,trim,.2)
  }
  for(let i=0;i<=count;i++){
    const x=i*s.w/count
    s.face(Math.max(0,x-.38),Math.min(s.w,x+.38),y+.8,roof,stone,.192)
    if(i<count)s.face(x+s.w/count*.57,x+s.w/count*.57+.065,y+.8,roof,steel,.045)
  }
}
// The pair beside the stair is framed by wider end piers. The projecting
// band shades the upper pair and returns into the higher wing.
function stairReturn(s:Wall){
  const base=33.28,step=3.24
  s.face(0,s.w,28,base,stone)
  for(let j=0;j<5;j++){
    const sill=base+step*j,head=sill+1.38
    s.face(0,s.w,sill,head,'#293f50',0,22,2.9)
    s.panel(0,s.w,head,head+.1,black,.16)
    s.face(0,s.w,head+.1,j===4?50.98:sill+step,stone,.18)
    s.face(0,s.w,sill-.07,sill,trim,.19)
    s.face(0,s.w,sill+.31,sill+.36,steel,.04)
  }
  for(const [l,r] of [[0,1.66],[4.65,5.24],[8.41,s.w]])s.panel(l,r,base,47.72,stone,.195)
  for(const x of [1.95,4.27,5.56,8.02])s.face(x,x+.07,base,47.72,steel,.07)
  s.panel(0,s.w-.65,47.69,50.98,stone,.73,.18)
}

function engineering(ctx:ScienceContext){
  const [arm,west,east]=masses
  const [court,,,north]=sides(ctx,arm)
  punched(court,32,5,3.58,12)
  // The stair glass wraps the north end. Behind the forecourt the
  // remaining bays have low windows recessed below heavy stone lintels.
  court.grid(0,8,32,50.4,6,12,.34,'#314b62',black,.082)
  for(let j=0;j<5;j++){
    const sill=32.14+(j+.14)*3.58
    court.face(8,47,sill+1.64,sill+2.49,stone,.17)
    court.face(8,47,sill+1.56,sill+1.64,black,.18)
    court.face(8,47,sill+.83,sill+.89,steel,.175)
    court.face(.04,7.96,sill+.08,sill+.24,black,.405)
  }
  // Floors 2–5 step back before the taller wing. The single-storey
  // base continues as far as the existing vehicle passage.
  const stair=wall(ctx,[-40,-176.2],[-40,-179.7])
  courtWindows(wall(ctx,[-40,-179.7],[-40,-210]),34,5,3.3,7)
  stair.grid(0,stair.w,34.3,50,3,14,.32,'#25405a',black)
  stair.panel(-.58,0,34,51,stone,.49)
  stair.panel(stair.w,stair.w+.58,34,51,stone,.49)
  stair.panel(0,stair.w,50,51,stone,.45)
  stair.face(0,stair.w,49.75,50,black,.36)
  const corner=wall(ctx,[-40,-166.3],[-40,-176.2])
  stairReturn(corner)
  const returnWall=wall(ctx,[-33,-166.3],[-40,-166.3])
  returnWall.face(0,7,37.3,50.98,stone)
  const recess=wall(ctx,[-33,-163],[-33,-166.3])
  recess.face(0,3.3,37.3,50.98,stone)
  wall(ctx,[-40,-163],[-40,-166.3]).face(0,3.3,32,37.3,stone)
  courtWindows(wall(ctx,[-40,-163],[-33,-163]),32,7,3.4,2)
  lid(ctx,[-40,-33,-166.3,-163],37.3,trim)
  courtWindows(north,33.7,5,3.4,5)
  // Blank return wall beneath the upper landing at the northwest corner.
  north.face(0,7.98,33.5,39.7,stone,.22)
  north.face(0,7.98,36.85,36.89,trim,.23)
  lid(ctx,[-40,-17,-210,-166.3],50.5,trim)
  lid(ctx,[-33,-17,-166.3,-163],50.5,trim)
  for(let i=0;i<6;i++){
    const g=-205+i*3.8
    box(ctx,[-26,-24,g,g+1.6],50.6,51.9,steel)
    box(ctx,[-26.1,-23.9,g-.1,g+1.7],51.9,52.14,stone)
  }
  const [end,south]=sides(ctx,east)
  end.face(0,end.w,27,56.4,stone)
  for(let i=0;i<7;i++){
    const sill=32.7+i*3.4
    for(let a of [10.4,15.6])end.grid(a,a+1.65,sill,sill+2,1,1,.05,steel)
  }
  punched(south,32,7,3.4,14)
  courtWindows(wall(ctx,[-49,-163],[-40,-163]),32,7,3.4,3)
  punched(wall(ctx,[-17,-163],[9,-163]),32,7,3.4,6)
  for(const [a,b] of [[-56,-49],[-49,9]]){
    const span=wall(ctx,[b,-144],[a,-144])
    for(let j=1;j<7;j++)span.face(0,span.w,32+j*3.4,32.04+j*3.4,trim,.031)
  }
  // Line the drive through the tall wing on both sides.
  wall(ctx,[-56,-163],[-56,-144]).face(0,19,30,38.91,trim)
  wall(ctx,[-49,-144],[-49,-163]).face(0,19,30,38.91,trim)
  for(let v=-161;v< -144;v+=4)lid(ctx,[-54,-51,v,v+.23],38.87,'#f4f1de',true,true)
  const [,,rock]=sides(ctx,west)
  punched(rock,34,6,3.625,4)
  for(const i of [1,3])punched(sides(ctx,west)[i],34,6,3.625,6)
  box(ctx,[-56,-49,-163,-144],38.9,56.4,stone,true)
  const lintel=wall(ctx,[-56,-163],[-49,-163])
  for(let floor=0;floor<5;floor++){
    const sill=39.4+floor*3.4
    for(const start of [.48,3.95])lintel.grid(start,start+2.58,sill,sill+1.48,2,1,.05)
  }
  for(const q of [east,west])lid(ctx,q,56.4,trim)
  box(ctx,[-24.3,-21.7,-144,-142.25],35.8,36.32,steel,true)
  box(ctx,[-19,-18,-144,-142.25],35.8,36.32,steel,true)
  for(let u=-24;u< -21.7;u+=.65)lid(ctx,[u,u+.025,-144,-142.26],35.775,black,true)
  box(ctx,[-24.34,-24.18,-142.54,-142.32],36.28,36.49,trim)
  box(ctx,[-24.49,-24.14,-142.49,-142.36],36.48,36.61,stone)
  wall(ctx,[-24.49,-142.36],[-24.49,-142.49]).face(.01,.12,36.5,36.59,black,.012)
  // A solid stone header separates the dark doors from the deep soffit.
  const doors=wall(ctx,[-18,-144],[-24.4,-144])
  doors.face(0,6.4,31.85,35.81,stone,.29)
  doors.face(1.55,5.76,porchY,35.38,'#19262b',.326,22,2)
  for(let i=0;i<=4;i++){
    const x=1.55+i*1.0525
    doors.panel(x-.047,x+.047,porchY,35.38,black,.405,.32)
    if(i===1||i===3)doors.panel(x+.12,x+.15,porchY+.91,porchY+1.5,trim,.45,.39)
  }
  doors.face(1.55,5.76,35.29,35.39,black,.41)
  doors.face(1.55,5.76,porchY,porchY+.08,steel,.41)
  doors.face(1.55,5.76,34.97,35.02,black,.41)
  for(const x of [2.05,3.12,4.14,5.19])doors.face(x-.19,x+.19,35.12,35.15,trim,.34)
  const sideWindow=wall(ctx,[-24.4,-144],[-29,-144])
  sideWindow.face(0,4.6,32,36.64,stone,.31)
  sideWindow.face(.52,4.08,33.88,35.25,'#233945',.34,22,2)
  sideWindow.face(.52,4.08,34.1,34.15,black,.385)
  for(const x of [.52,.94,3.61,4.02])sideWindow.face(x,x+.06,33.88,35.25,black,.385)
  sideWindow.panel(.5,4.1,33.81,33.88,trim,.47,.31)
  for(const x of [0,4.08])sideWindow.panel(x,x+.52,32.9,36.62,stone,.56,.31)
  for(const h of [35.6,36.24])sideWindow.face(0,4.6,h,h+.02,trim,.33)
  lobby(ctx,entries[0],32,6.3,'공학관')
  for(let v=-205;v< -170;v+=9)box(ctx,[-32,-28,v,v+4],50.4,52,trim)
  for(let v=-196;v< -182;v+=4){
    box(ctx,[-21,-18.8,v,v+2.2],50.48,51.95,trim)
    const intake=wall(ctx,[-18.8,v],[-18.8,v+2.2])
    for(let t=0;t<4;t++)intake.face(.24,1.96,50.85+t*.21,50.94+t*.21,steel,.03)
  }
  // The laboratory remains a mapped solid. Only its external rainscreen is added.
  const lab=sides(ctx,[-50.35,-30.95,-130.2,-99.6])
  for(const [side,s] of lab.entries()){
    s.face(0,s.w,31,44.8,'#c1c1bf')
    for(let i=0;i<28;i++)s.face(0,s.w,33+i*.42,33.025+i*.42,trim,.03)
    s.face(0,s.w,44.5,44.82,'#ad463e',.05)
    if(side===3)continue
    for(let i=2;i<s.w-1;i+=5)for(let j=0;j<3;j++)s.face(i,i+2,34+j*3.6,35.2+j*3.6,steel,.07,22,.3)
  }
  lab[3].panel(8.45,10.55,36.1,36.79,stone,.18)
  lettering(lab[3],'제2실험관',36.28,.21,.30,black)
  lab[3].panel(5.45,7.28,32,36.31,steel,.21)
  lab[3].panel(5.17,7.55,36.31,36.5,trim,.87)
  lab[3].face(6.34,6.39,33,36.31,black,.23)
  for(const x of [6.2,6.49])lab[3].face(x,x+.035,34.78,35.25,stone,.25)

}
function creative(ctx:ScienceContext){
  const q=masses[3],ss=sides(ctx,q),s=ss[0]
  for(const i of [1,2,3])punched(ss[i],25,8,3.5,i===2?18:6)
  lid(ctx,q,53.6,trim)
  creativeFront(ctx,s)
  box(ctx,[-10,5,-42,-35],33.5,37.8,trim,true)
  wall(ctx,[5,-42],[5,-35]).grid(0,7,34,37.5,5,3,.04)
}
// The cladding on each fold runs diagonally. Use the shared cut-joint
// material with metre coordinates rotated on the face of the fin.
function finLeaf(ctx:ScienceContext,[u,v]:Point,[x,z]:Point,base:number,top:number,tint:string){
  const w=Math.hypot(x-u,z-v),h=top-base
  const n=normal((z-v)/w,(u-x)/w),t=color(tint)
  const batch=ctx.tile(...world((u+x)/2,(v+z)/2))
  const a=vertex(u,v,base),b=vertex(u,v,top),c=vertex(x,z,top),d=vertex(x,z,base)
  // Kind 21, style 0 has a 1.86 × 0.47 m grid. Fit the observed shorter
  // courses without stretching the actual geometry or the joint angle.
  const uv=(s:number,y:number):[number,number]=>[
    (s+y)*Math.SQRT1_2*1.86/.86,(y-s)*Math.SQRT1_2*.47/.39
  ]
  batch.tri(a,b,c,t,n,21,0,[uv(0,0),uv(0,h),uv(w,h)])
  batch.tri(a,c,d,t,n,21,0,[uv(0,0),uv(w,h),uv(w,0)])
}

function newHall(ctx:ScienceContext){
  const q=masses[4],ss=sides(ctx,q),s=ss[0],y=24.55
  // Four occupied levels above the projecting gallery. The architect's
  // corner photo shows the first slab set higher than the gallery edge.
  const gallery=39.07,storey=3.6,crown=gallery+4*storey,roof=crown-.32
  for(const i of [1,2,3]){
    const side=ss[i]
    side.face(0,side.w,22,roof,steel)
    side.grid(0,side.w,25,gallery,Math.ceil(side.w/1.6),9,.05,'#486479',black)
    side.grid(0,side.w,gallery,roof,Math.ceil(side.w/1.6),16,.05,'#486479',black)
    if(i===1){
      side.panel(0,22,28.94,29.32,trim,.33)
      side.face(0,22,29.32,29.96,'#758d94',.078)
      side.panel(0,side.w,32.9,33.22,trim,1.65)
    }else side.panel(0,side.w,32.9,33.22,trim,.5)
    side.panel(0,side.w,38,38.44,trim,.8)
  }
  lid(ctx,q,roof,steel)
  s.face(0,s.w,22,roof,black)
  s.grid(0,63,y,gallery,45,9,.03,'#344d61',black)
  s.grid(0,63,gallery,roof,45,16,.03,'#344d61',black)
  for(let i=0;i<22;i++){
    const p=1+i*2.7
    s.panel(p+.6,p+2.1,24,33,'#62656a',1.2)
    const a=p+.24,b=p+1.95
    const tip:Point=[8.55,-35+b]
    finLeaf(ctx,[7.24,-35+a],tip,gallery,crown,'#797c88')
    finLeaf(ctx,tip,[7.05,-35+b+.32],gallery,crown,'#6d7280')
    s.panel(a-.08,a,gallery,crown,steel,.24)
    ctx.tile(...world(8,-35+b)).tri(vertex(7.24,-35+a,crown),vertex(7.05,-35+b+.32,crown),
      vertex(8.55,-35+b,crown),color(trim),[0,1,0],6)
  }
  // The end glazing and upper soffit project over the path to Robotics.
  box(ctx,[5.4,7.2,28,30.4],39.43,roof,steel,true)
  wall(ctx,[7.2,28],[7.2,30.4]).grid(0,2.4,39.45,roof,2,16,.03)
  wall(ctx,[7.2,30.4],[5.4,30.4]).grid(0,1.8,39.45,roof,2,16,.03)
  s.panel(0,64.18,32.8,33.15,trim,2.3)
  s.grid(0,63,33.15,38.8,46,5,2.16,'#3d6589',black,.055)
  s.panel(0,63,38.8,39.07,trim,2.4)
  // E08/09: silver head strip and the exterior maintenance rail across
  // the glazed gallery. The posts line up with alternate mullions.
  s.face(0,63,38.34,38.77,'#98afb8',2.21)
  s.panel(0,63,33.16,33.24,steel,2.68,2.16)
  for(const h of [33.46,34.15])s.panel(0,63,h,h+.047,steel,2.65,2.59)
  for(let i=0;i<=23;i++){
    const x=i*63/23
    s.panel(x-.024,x+.024,33.24,34.15,steel,2.65,2.59)
    s.face(x-.022,x+.022,38.34,38.77,trim,2.23)
  }
  for(let j=1;j<=3;j++){
    const slab=gallery+j*storey
    s.face(0,63,slab-.24,slab+.06,'#293b45',.078)
    s.face(0,63,slab+.06,slab+.12,trim,.08)
  }
  lobby(ctx,entries[2],y,4.25,'신공학관')
  // Return glazing across the deep side of the projecting ribbon.
  wall(ctx,[9.16,28],[7,28]).grid(0,2.16,33.15,38.8,2,5,.015,'#3d6589',black)
  wall(ctx,[7,-35],[9.16,-35]).grid(0,2.16,33.15,38.8,2,5,.015,'#3d6589',black)
  const rear=ss[2]
  rear.grid(35,43,33.15,36.6,6,2,.25)
  rear.panel(34.8,43.2,36.6,36.83,trim,1.45)
  rear.face(37.66,40.34,35.65,35.77,black,.32)
  rear.face(37.66,40.34,33.16,33.32,steel,.32)
  for(const t of [38.88,39.12])rear.panel(t-.025,t+.025,34,34.68,stone,.39,.28)
}
function courtRail(ctx:ScienceContext,y:number){
  const [a,b,c,d]=lightwell
  const corners=[forecourt(a,c),forecourt(a,d),forecourt(b,d),forecourt(b,c)]
  for(let k=0;k<3;k++){
    const side=wall(ctx,corners[k],corners[k+1])
    side.face(0,side.w,y-.25,y+.54,trim)
    side.panel(0,side.w,y+.54,y+.61,stone,.05)
    side.face(0,side.w,y+.61,y+1.63,'#759a9c',0,13)
    side.panel(0,side.w,y+1.63,y+1.68,steel,.04)
    for(let j=0;j<=5;j++){
      const s=j*side.w/5
      side.face(s-.019,s+.019,y+.61,y+1.63,steel,.026)
    }
  }
  const tactile=ctx.tile(...world(...forecourt(0,4)))
  const p=(s:number,t:number)=>vertex(...forecourt(s,t),y+.028)
  for(const [l,r,g,h] of [[-3.9,3.9,1.81,2.13],[.1,.42,2.13,6.4]]){
    tactile.quad(p(l,g),p(l,h),p(r,h),p(r,g),color('#d4aa50'),[0,1,0],kuRoadPaint)
  }
  const plaque=wall(ctx,forecourt(a+.15,d),forecourt(a+2.84,d))
  plaque.panel(0,plaque.w,y+.05,y+1.3,'#505053',.16)
  lettering(plaque,'로봇융합관',y+.54,.177,.33,stone)
}
function robotics(ctx:ScienceContext){
  const y=27.2,step=4.2,top=y+7*step
  courtRail(ctx,y)
  for(let i=0;i<robot.length;i++){
    const a=robot[i],b=robot[(i+1)%robot.length]
    const s=wall(ctx,b,a)
    if(i===8){
      // Seven rows of windows under a separate glazed rooftop enclosure.
      s.face(0,s.w,23,top+.6,stone)
      for(let j=0;j<7;j++){
        for(let x of [1,3,5,s.w-6.5,s.w-4.5,s.w-2.5])s.grid(x,x+1.1,y+.46+j*step,y+3.61+j*step,1,2,.06)
      }
      const mid=s.w/2
      s.grid(7.8,s.w-7.8,35.6,top,14,15,.13,'#334e5a')
      for(let j=1;j<5;j++){
        const sill=35.6+j*step
        s.panel(7.8,s.w-7.8,sill-.18,sill+.19,'#89a5a7',.28)
        s.face(7.8,s.w-7.8,sill-.28,sill-.18,steel,.18)
      }
      // The two-storey portal sits behind the outer stone frame.
      s.grid(7.8,s.w-7.8,y,34.6,14,4,.13,'#233943',black)
      s.panel(7.4,s.w-7.4,34.6,35.6,stone,.9)
      for(const x of [7.4,s.w-8.15])s.panel(x,x+.75,y,34.6,stone,.9)
      for(const x of [mid-6.1,mid+5.72])s.panel(x,x+.38,y,34.6,trim,1.12)
      s.panel(mid-6.1,mid+6.1,30.7,31.3,trim,2.45)
      s.face(mid-6.1,mid+6.1,30.72,31.24,'#92a7ab',2.47)
      s.grid(mid-5.72,mid+5.72,y,30.7,8,2,.68,black,trim)
      s.face(mid-5.72,mid+5.72,y,30.7,'#5b7786',1.43,13)
      for(let j=-4;j<=4;j++){
        const x=mid+1.43*j
        s.face(x-.045,x+.045,y,30.7,trim,1.47)
        if(j!==4)s.face(x+.1,x+.15,y+.88,y+1.73,stone,1.49)
      }
      s.face(mid-5.72,mid+5.72,y+2.42,y+2.53,stone,1.5)
      for(let j=0;j<4;j++)s.face(mid-5+j*3,mid-4.35+j*3,30.37,30.48,'#efe3c8',.84,34,.93)
      // Projecting glass vestibule with paired door frames and a lit soffit.
      const {offset,depth,halfWidth}=portalPier
      for(const dx of [-offset,offset]){
        s.panel(mid+dx-halfWidth,mid+dx+halfWidth,y,30.7,steel,depth,1.51)
        s.face(mid+dx-.055,mid+dx+.055,y,30.7,stone,depth+.01)
      }
      for(const dx of [-2.84,0,2.84]){
        const x=mid+dx
        s.panel(x-1.29,x+1.29,29.81,30.02,steel,1.79,1.5)
        for(const sign of [-1,1]){
          const a=x+sign*.15
          s.panel(a-.026,a+.026,28.02,28.97,stone,1.67,1.51)
        }
      }
      for(let i=0;i<8;i++){
        const x=mid-5.39+i*1.43
        s.panel(x,x+.68,30.64,30.7,'#f4ead5',2.23,1.93)
      }
      s.grid(2,s.w-2,top+.35,62,18,3,.06)
      s.panel(2,s.w-2,top+.22,top+.35,steel,.24)
      s.face(2,s.w-2,top+.35,top+1.67,'#829ea6',.079)
      s.panel(2,s.w-2,62,62.18,steel,.24)
      const left=forecourt(-mid+2,0),right=forecourt(mid-2,0)
      const l=forecourt(-mid+2,-3),r=forecourt(mid-2,-3)
      wall(ctx,l,left).grid(0,3,top+.6,62,2,3,.03)
      wall(ctx,right,r).grid(0,3,top+.6,62,2,3,.03)
      wall(ctx,r,l).face(0,s.w-4,top+.6,62,steel)
      ctx.tile(...world(...a)).quad(vertex(...l,62),vertex(...r,62),vertex(...right,62),
        vertex(...left,62),color(trim),[0,1,0],6)
    }else punched(s,y,7,step,Math.max(1,Math.round(s.w/3.6)))
    ctx.tile(...world(...a)).tri(vertex(...a,top+.6),vertex(...b,top+.6),vertex(-39,60,top+.6),color(trim),[0,1,0],6)
  }
}
export function draw(ctx:ScienceContext & {buildingTile?:ScienceContext['tile']}){
  // Older standalone scenes only expose the road batch. The integration
  // scene captures building batches for shadows and street reflections.
  const buildings=ctx.buildingTile?{...ctx,tile:ctx.buildingTile}:ctx
  street(ctx,buildings)
  engineering(buildings)
  creative(buildings)
  newHall(buildings)
  robotics(buildings)
}
