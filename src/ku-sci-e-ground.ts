import {crown} from './ku-sci-e-foliage'
import {innerCourt} from './ku-sci-e-court'
import {stairCanopy} from './ku-sci-e-canopy'
import {drawBridge} from './ku-sci-e-bridge'
import {details} from './ku-sci-e-details'
import {kuRoadAsphalt,kuRoadPaint,kuAnamGranitePavers} from './ku-street-materials'
import {drawPineStand} from './ku-law-pines'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'
import type {ScienceContext} from './ku-sci-types'
import {masses,world,normal,trees,posts,bank,vent,postTop,shelter} from './ku-sci-e-layout'
import {black,box,color,ground,steel,stone,trim,vertex,wall,lid} from './ku-sci-e-geometry'

const asphalt='#68696a',walk='#b3afa6',green='#68724c'
function paving(u:number,v:number){
  if(v< -163&&u< -54.7&&(v< -210||v> -202)||u< -31&&v> -99||v>41&&u> -6&&u<22)return green
  if(v< -163&&u>12&&u<40&&v> -188&&v< -171)return green
  if(v< -142)return u> -12||u< -39?asphalt:walk
  if(v< -118)return u< -50?green:u< -25||u>22?asphalt:walk
  if(u< -15&&v<28)return Math.abs(u-(v< -43?-20:-28))<1.6?walk:green
  if(v>36)return walk
  return u>=23&&u<31?asphalt:walk
}
export function street(ctx:ScienceContext,buildings:ScienceContext){
  details(ctx)
  innerCourt(ctx)
  function patch(a:number,b:number,g:number,h:number,lift:number,tint:string){
    const p=(u:number,v:number)=>vertex(u,v,ground(ctx,u,v)+lift)
    const kind=tint===asphalt?kuRoadAsphalt:tint===walk?kuAnamGranitePavers:tint===green?6:kuRoadPaint
    ctx.tile(...world((a+b)/2,(g+h)/2)).quad(p(a,g),p(a,h),p(b,h),p(b,g),color(tint),[0,1,0],kind)
  }
  // Include both the terrace breaks and the road edges in the surface mesh.
  const us=[-60,-58,-56,-54,-50,-42,-39,-35,-31,-29.6,-26.4,-25,-21.6,-18.4,-15,-14,-12,-6,3,10,12,16,22,23,31,32,33,34]
  const vs=[-219,-217,-215,-213,-202,-188,-171,-163,-153,-144,-142,-138,-132,-130,-118,-116,-108,-99,-91,-80,-65,-52,-43,-35,-20,0,15,24,28,34,36,39,41,43,46,49,52,56,60,62,64,66,68]
  for(let i=1;i<us.length;i++)for(let j=1;j<vs.length;j++){
    const a=us[i-1],b=us[i],g=vs[j-1],h=vs[j]
    // Leave the underpass and door aprons intact. Interior paving under a
    // closed volume only consumes the far tile budget.
    if(masses.some(([l,r,n,f])=>a>=l&&b<=r&&g>=n&&h<=f))continue
    // The two stair centre lines run along u=-20.5 and v=-125.2.
    // Keep fine sampling across their treads. Subdivide flat aprons only
    // at the known changes in grade, avoiding permanent distant geometry.
    const stairU=a>=-26.4&&b<=-15&&g>=-144&&h<=-108
    const stairV=a>=-18.4&&b<=22&&g>=-132&&h<=-118
    const edge=a< -54||b>31||g< -213||h>62
    const fork=b<=-54&&g>=-213&&h<=-202
    const span=fork?1:edge?2:5
    // Resolve the abrupt roll at the kerb independently of the sloping bank.
    const kerb=a===-56&&g>=-202&&h<=-163
    // The four metres between the south doors and stair 792 curve in both axes.
    const landing=stairU&&g===-142
    const columns=kerb?4:Math.ceil((b-a)/(landing ? .31 : stairU ? .62 : stairV ? 1.35 : span))
    const count=landing?8:Math.ceil((h-g)/(stairV ? .62 : stairU ? 1.35 : span))
    // Merge adjacent paving quads only when both edges have exactly
    // the same slope. Keep colours and the diagonal of twisted cells.
    const x=(i:number)=>a+(b-a)*i/columns
    const z=(j:number)=>g+j*(h-g)/count
    for(let k=0;k<count;k++)for(let m=0;m<columns;){
      let next=m+1
      if(!kerb&&next<columns){
        const near=ground(ctx,x(m),z(k)),far=ground(ctx,x(m),z(k+1))
        const rise=ground(ctx,x(next),z(k))-near
        const follows=(j:number,y:number)=>Math.abs(ground(ctx,x(next),z(j))-y-rise*(next-m))<1e-6
        if(follows(k+1,far)){
          while(next<columns&&x(next+1)-x(m)<=12){
            next++
            if(!follows(k,near)||!follows(k+1,far)){next--;break}
          }
        }
      }
      const u=kerb?a+(b-a)*(m+.5)/columns:(a+b)/2
      const v=fork?g+(h-g)*(k+.5)/count:(g+h)/2
      patch(x(m),x(next),z(k),z(k+1),.008,paving(u,v))
      m=next
    }
  }
  ctx.pave(ctx.tile(...world(41,-191)),[world(34,-211),world(49,-211),world(49,-168),world(34,-168)],.025,color(asphalt),kuRoadAsphalt)
  // The kerb and the red strip are straight between changes of grade.
  // Keep the start of the bend and each dashed marking independent.
  for(const [from,to] of [[-116,-91],[-91,-35],[-35,0],[0,28]]){
    const strip=from<0?30:23
    for(let v=from;v<to;v+=6){
      const end=Math.min(to,v+6)
      patch(22.7,23,v,end,.04,'#c9c6b9')
      patch(strip,strip+1,v,end,.035,'#a35a51')
    }
  }
  for(let v=28;v<36;v++){
    patch(22.7,23,v,v+1,.04,'#c9c6b9')
    patch(23,24,v,v+1,.035,'#a35a51')
  }
  for(let v=-115;v<36;v+=5)patch(26.9,27.03,v,v+1,.03,'#eee9da')
  for(let i=0;i<8;i++)patch(23+1.4*i,23.7+1.4*i,33,35.6,.07,'#f1eee4')
  // E02: the drive runs between facing bays. Keep the entry aisle clear.
  for(const [a,b] of [[-4,1],[8,13],[18,23]]){
    for(let i=0;i<=8;i++){
      const v=-206+i*2.6
      patch(a,b,v,v+.105,.042,'#e1ded4')
      if(i===8)continue
      const u=a===8?b-.85:a+.65
      for(const t of [.42,1.62]){
        patch(u,u+.19,v+t,v+t+.62,.058,'#383b39')
        patch(u+.01,u+.18,v+t+.19,v+t+.43,.07,'#d5ac52')
      }
    }
    patch(a,a+.09,-206,-185.2,.044,'#e1ded4')
    patch(b-.09,b,-206,-185.2,.044,'#e1ded4')
  }
  // Raised edging and segmented drainage at the pine island.
  for(let i=0;i<9;i++){
    const u=13.3+i*2,y=ground(ctx,u,-182.85)
    box(ctx,[u,u+1.98,-183,-182.76],y-.07,y+.15,trim)
    patch(u,u+1.98,-183.34,-183.04,.038,'#484b48')
    for(let j=0;j<9;j++)patch(u+j*.22,u+j*.22+.072,-183.34,-183.04,.046,'#888883')
    if(i<7)crown(ctx.tile(...world(u,-182)),vertex(u,-182,y+.66),.77,.91+.19*Math.sin(i),.62,color('#515e33'),330+i)
  }
  for(let u=-39;u< -23;u+=2.6)patch(u,u+.1,-139,-134,.055,'#e2dfda')
  // F10: striped threshold just inside the engineering lane.
  for(let i=0;i<10;i++){
    const u=23.35+i*.73
    patch(u,u+.73,12,12.44,.047,i%2?'#deae36':'#37383a')
  }
  // Rear retaining wall and coping. The high path terminates at the third floor.
  for(let v=-93;v<18;v+=15){
    const end=Math.min(18,v+15)
    box(ctx,[-31.6,-31.1,v,end],32.8,36.1,trim)
    box(ctx,[-31.75,-30.96,v,end],36.1,36.26,stone)
    const front=wall(ctx,[-31.1,v],[-31.1,end])
    for(let t=0;t<front.w;t+=3)front.face(t,t+.035,33.1,36.1,steel,.018)
  }
  for(let v=-135;v< -118;v++){
    const y=ground(ctx,-22.85,v)
    box(ctx,[-22.95,-22.77,v,v+1],y-.12,y+1.02,trim)
    box(ctx,[-23,-22.72,v,v+1],y+1.02,y+1.12,stone)
  }
  // Continuous high promenade, including the diagonal around the link.
  const axis=(v:number)=>-20-Math.max(0,Math.min(8,v+47))
  for(let v=-110;v<24;v++){
    const a=axis(v),b=axis(v+1)
    if(a!==b){
      const y=33.175
      ctx.tile(...world(a,v)).quad(vertex(a-2,v,y),vertex(b-2,v+1,y),vertex(b+2,v+1,y),vertex(a+2,v,y),
        color(walk),[0,1,0],kuAnamGranitePavers)
    }
    if(v%2===0)patch(a-1.6,a+1.6,v,v+.045,.048,steel)
    const y=ground(ctx,a,v)+.04,h=ground(ctx,b,v+1)+.04
    ctx.tile(...world(a,v)).quad(vertex(a-.22,v,y),vertex(b-.22,v+1,h),vertex(b+.22,v+1,h),vertex(a+.22,v,y),
      color('#d7c9ad'),[0,1,0],kuRoadPaint)
  }
  patch(-26.4,-24,-15,-7,.026,walk)
  for(let u=0;u<3;u++){
    const a=u===0?14:14.55+u*.45,b=15+u*.45
    box(ctx,[a,b,-101,-93],24.92,25.36-u*.12,stone)
  }
  patch(14,14.2,-93,-91,.36,stone)
  const ramp=ctx.tile(...world(15,-92))
  ramp.quad(vertex(14.2,-93,25.36),vertex(14.2,-91,25.36),vertex(17.4,-91,25.02),vertex(17.4,-93,25.02),
    color(trim),[.091,.994,-.053],6)
  for(const u of [14.2,15,15.9]){
    box(ctx,[u-.035,u+.035,-93.06,-92.98],25,26.27-(u-14.2)*.11,steel)
  }
  tube(ramp,vertex(14.2,-93,26.27),vertex(16,-93,26.07),.043,color(steel))
  for(let v=-108;v<26;v+=3){
    if(v> -101&&v< -90||v> -10&&v<4)continue
    patch(17.5,22.3,v,v+.085,.035,'#e4e0d5')
  }
  for(const [index,[u,v]] of trees.entries()){
    const y=ground(ctx,u,v),point=world(u,v),batch=ctx.tile(...point)
    const lab=v>=-138&&v<=-132
    const wooded=u< -55&&v< -164&&v> -202
    const court=v< -163&&u> -52&&u< -40
    if(index<4||index%3===0&&!lab&&!court&&!wooded){
      drawPineStand(batch,ctx.geo,[{point,baseY:y,height:index<4?13+index:7.5,radius:.18,lean:.46,reach:index<4?3.85:1.85}],0,'incline')
    }else{
      const h=lab&&u>=-41&&u< -30?4.2:wooded?10.8:lab&&u< -43?10.4:court&&v< -190?9.15:court?(u< -48?4.55:3.35):
        index===13||index===14?4.7:v>28&&v<40?10.2:6.6
      tube(batch,vertex(u,v,y-.4),vertex(u,v,y+h*.7),court ? .095 : .16,color('#594839'),court ? .046 : .08,6)
      const sapling=court&&v> -176
      for(let j=0;j<(sapling?3:4);j++){
        const a=index+j*2.4,r=h*(.22-j*.04)
        const tip=vertex(u+r*Math.sin(a),v+r*Math.cos(a),y+h*(sapling ? .58+j*.15 : .5+j*.14))
        tube(batch,vertex(u,v,y+h*.38),tip,.07,color('#4e4238'),.02,5)
        crown(batch,tip,h*.237,h*.206,h*.258,color(['#56653a','#495832','#6c723e'][j%3]),index*13+j)
      }
    }
  }
  // Tactile paving outside the two pairs of south doors.
  for(let i=0;i<12;i++){
    const u=-23.53+i*.31
    patch(u,u+.3,-143.16,-142.86,.032,'#cca246')
  }
  patch(-21.85,-21.55,-142.85,-142.03,.032,'#cca246')
  // E05 looks across the bend. Stagger courses uphill, leaving the
  // drive and the apron behind the bank free of projecting boulders.
  const [west,east,start,finish]=bank
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){
    const u=east-(i+.55)*(east-west)/5
    const v=start+(j+.5)*(finish-start)/4
    const rise=1.06+(i+.78)*(j===0?.76:j===1?1.06:1.16)+.22*Math.sin(1.4*i+j*2.7)
    const y=ground(ctx,u,v),batch=ctx.tile(...world(u,v))
    cluster(batch,vertex(u,v,y+rise*.5-.16),1.14+.17*Math.sin(i+j),rise*.5+.23,.89+.14*Math.cos(j),
      color(['#847f74','#756f64','#938879','#66645b'][(i+j*3)%4]),31+i*4+j,73,0)
    if(j===0||i===0||(i+j)%2===0){
      const offset=j===0?.37:.58
      crown(batch,vertex(u+offset,v-.35,y+rise*.85),.71,.52,.72,
        color(['#54613c','#43552e','#667047'][(i+j)%3]),73+i*4+j)
    }
    if(j===1&&i>0){
      cluster(batch,vertex(u,v-.78,y+rise*.54),.74,.85,.75,color('#62614e'),i+139,73,0)
      crown(batch,vertex(u+.19,v-.99,y+rise*.65),.51,.7,.52,color('#44512d'),i+151)
    }
  }
  // E05: small broken faces and trailing vines below the larger outcrops.
  for(let i=0;i<16;i++){
    const u=west+.32+i*.46,v=start+.28+.13*Math.sin(i*3)
    const batch=ctx.tile(...world(u,v)),y=ground(ctx,u,v)
    const h=.67+(east-u)*.21+.18*Math.cos(i*2)
    cluster(batch,vertex(u,v,y+h*.46),.42,h*.58,.36,color(i%2?'#958d80':'#746d60'),201+i,73,0)
    for(let j=0;j<=i%4;j++){
      crown(batch,vertex(u+.1*Math.sin(j+i),v-.29,y+h-j*.21),.19,.24,.14,
        color(['#61743c','#485e2f','#718442'][(i+j)%3]),301+4*i+j)
    }
  }
  // Taller canopy beyond the ledge, with gaps to expose the stone courses.
  for(let i=0;i<5;i++){
    const u=west+1.1+i*1.32,v=finish-.78
    const h=ground(ctx,u,v)+6.7+.61*Math.cos(i*1.9)
    const b=ctx.tile(...world(u,v))
    tube(b,vertex(u,v,h-5.9),vertex(u-.35,v,h),.13,color('#514637'),.055,6)
    crown(b,vertex(u-.35,v,h),1.67,2.18,1.59,color(i%2?'#475732':'#566535'),371+i)
  }
  // Forked stems on the rock ledge, above the visible foot of the bank.
  const ledge=ctx.tile(...world(-45.6,-135.1))
  const fork=vertex(-45.65,-135.22,37.87)
  tube(ledge,vertex(-45.48,-135.14,35.5),fork,.19,color('#59483a'),.12,7)
  for(const [i,u] of [-46.68,-45.42,-44.81].entries()){
    const point=vertex(u,-135.68+i*.26,39.15+i*.49)
    tube(ledge,fork,point,.12,color('#544435'),.055,6)
    crown(ledge,point,1.33,1.58,1.38,color(i===2?'#4d632c':'#3e522c'),i+254)
  }
  for(let i=0;i<2;i++){
    const u=west+.65+i*1.65,v=finish-1.65
    crown(ctx.tile(...world(u,v)),vertex(u,v,ground(ctx,u,v)+4),1.38,2,1.8,color('#40572e'),106+i)
  }
  for(let i=0;i<8;i++){
    const u=west+i*(east-west)/8,next=west+(i+1)*(east-west)/8
    const y=ground(ctx,(u+next)/2,start)
    box(ctx,[u,next,start-.08,start+.08],y-.1,y+.19,trim)
  }
  for(let j=0;j<17;j++){
    const u=16+j*.975,v=-184+.36*Math.sin(j)
    crown(ctx.tile(...world(u,v)),vertex(u,v,ground(ctx,u,v)+.52),.64,.73,.52,color('#606532'),j+13)
  }
  for(const [u,v] of posts){
    const d=v< -200?.35:.08
    box(buildings,[u-d,u+d,v-d,v+d],ground(ctx,u,v)-.2,postTop(v),v< -200?'#41474d':steel)
  }
  drawBridge(buildings)
  stairCanopy(buildings)
  // Cut the kerb at the E09 turn. Follow the running grade along both edges.
  for(let i=-6;i<16;i++){
    const p=(u:number,v:number,d:number)=>vertex(u,v,ground(ctx,u,v)+d)
    const batch=ctx.tile(...world(i+.5,41))
    batch.quad(p(i,41,-.04),p(i,41,.15),p(i+1,41,.15),p(i+1,41,-.04),color(trim),normal(0,-1),6)
    batch.quad(p(i,41,.15),p(i,41.2,.15),p(i+1,41.2,.15),p(i+1,41,.15),color(stone),[0,1,0],6)
    patch(i,i+1,40.72,40.88,.031,'#807e75')
  }
  // The timber screen alternates solid infill and open diagonal lattice.
  for(let i=0;i<11;i++){
    const u=-15+i*2,y=ground(ctx,u+1,29.2)
    const batch=ctx.tile(...world(u+1,29.2)),wood='#553f34'
    box(ctx,[u,u+.12,29.1,29.38],y-.46,y+1.45,wood)
    const panel=wall(ctx,[u+2,29.2],[u,29.2])
    if(i%3===1)panel.face(0,1.88,y+.22,y+1.25,'#a47044')
    else{
      panel.panel(.27,1.64,y-.16,y+1.51,'#999a92',-.37,-1.17)
      for(let j=0;j<5;j++)panel.face(.42,1.49,y+.68+j*.12,y+.74+j*.12,steel,-.35)
      for(const sign of [-1,1])for(let j=-3;j<=5;j++){
        const x=j*.32,lo=Math.max(0,-x),hi=Math.min(1,1.84-x)
        const p=(t:number,d:number)=>vertex(u+.12+x+t+d,29.23+sign*.009,y+.72+sign*(t-.5))
        batch.quad(p(lo,0),p(hi,0),p(hi,.051),p(lo,.051),color(wood),normal(0,1),6)
      }
    }
    panel.face(0,2,y+.16,y+.24,wood,.05)
    panel.panel(0,2,y+1.22,y+1.32,wood,.12)
  }
  const shed=ctx.tile(...world(...shelter(1.5,3)))
  const corner=(a:number,b:number,y:number)=>vertex(...shelter(a,b),y)
  for(const side of [0,3]){
    const [a,b]=side===0?[6,0]:[0,6]
    const n=normal(side===0?-.27:.27,side===0?-.36:.36)
    n[1]=.894
    const flank=wall(ctx,shelter(side,a),shelter(side,b))
    flank.face(0,6,26.7,30.45,'#c9c5b8')
    for(let j=1;j<10;j++)flank.face(j*.6,j*.6+.022,27.15,30.45,trim,.012)
    shed.quad(corner(side,a,30.45),corner(1.5,a,31.2),corner(1.5,b,31.2),corner(side,b,30.45),color(stone),n,6)
  }
  for(const b of [0,6]){
    const [a,c]=b===0?[0,3]:[3,0]
    const end=wall(ctx,shelter(a,b),shelter(c,b))
    end.face(0,3,26.7,30.45,stone)
    for(let j=1;j<5;j++)end.face(j*.6,j*.6+.02,27.1,30.45,trim,.012)
    shed.tri(corner(a,b,30.45),corner(1.5,b,31.2),corner(c,b,30.45),color(stone),normal(b===0?.8:-.8,b===0?-.6:.6),6)
  }
  // E03 parking is against the building. Keep the aisle clear up to E01.
  for(let i=0;i<=11;i++){
    const v=-202.6+i*2.45
    patch(-47.95,-42.65,v,v+.098,.036,'#ebe7da')
  }
  patch(-47.95,-47.85,-202.6,-175.55,.036,'#ebe7da')
  // A low curb along the parking court, split at the pedestrian crossing.
  for(let v=-94;v< -52;v+=2){
    const y=ground(ctx,22.9,v)
    box(ctx,[22.8,23,v,v+2],y-.08,y+.12,trim)
  }
  // Ventilation enclosure beside the bicycle racks.
  box(ctx,vent,24,30.42,'#767779')
  const side=wall(ctx,[15,18.15],[15,28])
  side.face(0,side.w,24,30.42,'#898788',.015,21,8.52)
  const grille=wall(ctx,[15,20.6],[15,27.5])
  for(let i=0;i<16;i++)grille.face(.4,6.5,25+i*.235,25.12+i*.235,trim,.065)
  for(let i=0;i<6;i++){
    const v=5.3+i*2.4,y=ground(ctx,11,v)
    tube(ctx.tile(...world(11,v)),vertex(10,v,y+.72),vertex(11.8,v,y+.72),.034,color(steel))
    for(let u of [10,11.8])box(ctx,[u-.032,u+.032,v-.032,v+.032],y,y+.72,steel)
  }
  for(let v=6;v<18;v+=4){
    box(ctx,[9,12.25,v,v+3.94],27,27.14,trim,true)
    box(ctx,[9,9.1,v,v+.1],24.4,27,steel)
  }
}
