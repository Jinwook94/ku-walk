import type {ScienceContext} from './ku-sci-types'
import {tube} from './traffic-fixtures'
import {busPost,gateDirectory,gateScooters,center,gatePiers,pierLawn} from './ku-sci-a-layout'
import {letters} from './ku-sci-a-lettering'
import {frame,panel,pigment} from './ku-sci-a-shapes'

// A03 shows long vertical recesses on the north face and a dark grille on
// the traffic side. A04 shows the same stepped stonework above a low return.
export function gatePier(ctx:ScienceContext){
  for(const pier of gatePiers)drawPier(ctx,pier)
  busRestriction(ctx)
  gateDetails(ctx)
  mouth(ctx)
}

// The north face meets grass rising behind the paving. The barrier
// alongside the upper path is low and slopes out towards the lawn.
function westLawn(batch:Parameters<typeof frame>[0],axes:ReturnType<typeof frame>,h:number){
  const p=(i:number,y:number)=>axes.at(pierLawn[i*2],pierLawn[i*2+1],h+y)
  const toe=p(3,.44),heel=p(4,.42),corner=p(2,.29)
  const high=axes.at(-.84,-.86,h+.78),end=axes.at(-2.66,-.86,h+.75)
  const rim=axes.at(-1.02,-2.13,h+.34)
  const lip=axes.at(-.84,-.72,h+.89),tip=axes.at(-2.66,-.72,h+.86)
  panel(batch,'#918454',high,toe,heel,end,81)
  // The grass is banked against the outside jamb, level at the inside jamb.
  panel(batch,'#928456',corner,rim,toe,high,81)
  panel(batch,'#76694a',end,heel,p(4,-.08),axes.at(-2.66,-.86,h-.08),81)
  panel(batch,'#76694a',heel,toe,p(3,-.08),p(4,-.08),81)
  const base=axes.at(-1.02,-2.13,h-.08)
  panel(batch,'#76694a',toe,rim,base,p(3,-.08),81)
  panel(batch,'#76694a',rim,corner,p(2,-.08),base,81)
  panel(batch,'#b4b1a6',high,end,tip,lip)
  panel(batch,'#ccc8bd',p(0,.86),p(1,.89),lip,tip)
  panel(batch,'#adaaa0',p(1,.89),p(0,.86),p(0,-.08),p(1,-.08))
  panel(batch,'#a3a096',p(0,.86),tip,end,p(0,.75))
  panel(batch,'#a3a096',p(0,.75),end,axes.at(-2.66,-.86,h-.08),p(0,-.08))
}

function drawPier({tile,geo}:ScienceContext,{at:[gx,gz],sign:direction,depthScale:scale}:typeof gatePiers[number]){
  const batch=tile(gx,gz),h=geo.meshHeight(gx,gz)
  const axes=frame(batch,gx,gz,.995*direction,-.1*direction)
  const box=(color:string,u:number,v:number,y:number,w:number,d:number,height:number)=>
    axes.box(color,u,v*scale,y,w,d*scale,height)
  const at=(u:number,v:number,y:number)=>axes.at(u,v*scale,h+y)
  const stone='#aaa79f',light='#bfbcb5',shade='#87847c'
  function masonry(u:number,v:number,y:number,width:number,depth:number,height:number,open=false){
    const a=u-width/2,b=u+width/2,l=v-depth/2,r=v+depth/2
    const top=y+height
    const corners=[[b,l],[a,l],[a,r],[b,r]]
    for(let i=0;i<4;i++){
      if(open&&i===3)continue
      const [x,z]=corners[i],[X,Z]=corners[(i+1)%4],length=Math.hypot(x-X,(z-Z)*scale)
      const dx=(x-X)/length,dz=(z-Z)*scale/length
      batch.quad(at(x,z,y),at(X,Z,y),at(X,Z,top),at(x,z,top),
        pigment(stone),[direction*(.995*dz-.1*dx),0,direction*(-.1*dz-.995*dx)],21,8.64,length,height)
    }
    batch.quad(at(a,l,top),at(a,r,top),at(b,r,top),at(b,l,top),pigment(light),[0,1,0],6)
  }
  // Leave the traffic side open below the lintel. The end posts cover
  // the outer 42 cm on each side and the folded leaves sit inside the recess.
  masonry(0,0,-.45,1.65,2.12,2.1,true)
  const dark='#393935'
  for(const sign of [-1,1]){
    const v=.72*sign
    panel(batch,'#77756d',at(.22,v,.09),at(.82,v,.09),at(.82,v,1.54),at(.22,v,1.54))
    box('#a19e94',.79,.99*sign,h-.1,.16,.285,.84)
  }
  panel(batch,dark,at(.22,-.72,.09),at(.22,.72,.09),at(.22,.72,1.54),at(.22,-.72,1.54))
  for(const y of [.09,1.52]){
    panel(batch,dark,at(.22,-.72,y),at(.82,-.72,y),at(.82,.72,y),at(.22,.72,y))
  }
  masonry(0,0,1.65,1.32,1.96,3.02)
  for(const sign of [-1,1]){
    for(const j of [-1,1]){
      masonry(.68*j,.93*sign,-.1,.37,.42,1.88)
      masonry(.61*j,.92*sign,1.78,.26,.29,1.67)
      box(light,.68*j,sign*.93,h+1.75,.42,.48,.11)
      box(light,.61*j,sign*.92,h+3.45,.32,.37,.11)
    }
    for(const [u,w] of [[0,.43],[-.4,.1],[.4,.1]])box(shade,u,sign*.992,h+1.74,w,.04,2.67)
    box(light,0,sign*1.029,h+1.74,.29,.044,2.53)
    box(stone,0,sign*1.024,h+4.23,.84,.05,.14)
    box(light,0,sign*1.03,h+4.41,.99,.12,.061)
    box(shade,0,sign*1.078,h+.19,.34,.04,1.11)
    box(light,0,sign*1.107,h+.21,.19,.025,1.075)
  }
  box(light,0,0,h+1.52,1.83,2.35,.16)
  box(light,0,0,h+4.65,1.55,2.18,.15)
  box(stone,0,0,h+4.8,1.37,2.08,.09)
  if(direction===1)westLawn(batch,axes,h)
  box(light,.99,0,h+1.52,.53,1.51,.096)
  // Staggered rails and wheels form the stack seen through the side opening.
  for(let i=0;i<6;i++){
    const u=.42+i*.094,v=i%2?.34:-.29
    box('#748080',u,v,h+.15,.041,.042,1.01)
    if(i%2)box('#333a39',u,v,h+.102,.061,.085,.086)
    if(i===5)continue
    const V=i%2?-.29:.34
    for(const y of [.23,1.12]){
      panel(batch,'#8c9593',at(u,v,y),at(u+.094,V,y),at(u+.094,V,y+.042),at(u,v,y+.042))
    }
  }
  // A pointed central rib and two small caps on the road-facing stonework.
  box(shade,.687,0,h+1.87,.073,.78,2.59)
  for(const side of [-1,1]){
    box(light,.741,.184*side,h+1.86,.09,.087,2.46)
    box(stone,.787,.91*side,h+3.47,.15,.24,.63)
    for(const v of [0,.91*side]){
      const base=v===0?3.01:4.09
      const span=v===0?.25:.16
      const u=v===0?.814:.871
      const tint=v===0?light:stone
      if(v===0&&side<0)continue
      batch.tri(at(u,v-span,base),at(u,v+span,base),at(u,v,base+.19),
        pigment(tint),[direction*.995,0,-direction*.1],6)
    }
  }
}

// Seen on the west handrail from the first two positions inside the zebra.
function busRestriction({tile,geo}:ScienceContext){
  const b=tile(...busPost),f=frame(b,...busPost,-.995,.1)
  const y=geo.meshHeight(...busPost),h=y+1.83
  const red='#aa4532',black='#282e2e',white='#ede9de'
  f.box('#817f73',0,0,y,.064,.064,1.89)
  f.box('#82443c',0,.041,h-.49,.59,.04,.78)
  f.face(white,0,.073,h-.468,.553,.739)
  for(const [r,v,hex] of [[.222,.08,red],[.182,.085,white]] as const){
    const rim=(n:number)=>f.at(r*Math.cos(n*Math.PI/10),v,h+r*Math.sin(n*Math.PI/10))
    for(let n=0;n<20;n++)b.tri(f.at(0,v,h),rim(n),rim(n+1),pigment(hex),[-.1,0,-.995],6)
  }
  f.stroke(red,.093,-.145,h+.145,.145,h-.145,.036)
  f.face(black,0,.102,h-.089,.213,.206)
  f.face(white,0,.11,h+.02,.174,.071)
  f.face(white,0,.11,h+.099,.105,.009)
  for(const u of [-.072,.072]){
    f.face(white,u,.11,h-.061,.026,.024)
    f.face(black,u,.11,h-.119,.033,.032)
  }
  letters(f,'버스',-.171,.095,h-.297,.058,black)
  letters(f,'및',-.046,.095,h-.297,.058,black)
  letters(f,'대형차량',.127,.095,h-.297,.058,black)
  letters(f,'진입금지',0,.095,h-.403,.073,black)
  f.box('#d7a02d',-.21,-.31,y+.16,.33,.27,.16)
  f.face(black,-.21,-.165,y+.16,.108,.16)
}

function mouth({tile,pave}:ScienceContext){
  const b=tile(center(410),410)
  const strip=(z:number,Z:number,l:number,r:number,y:number,hex:string,kind=5)=>{
    const x=center(z),X=center(Z)
    pave(b,[[x+l,z],[X+l,Z],[X+r,Z],[x+r,z]],y,pigment(hex),kind)
  }
  // The eastern walkway flares to reach the recessed pier.
  strip(404,412,7.58,11.34,.203,'#a59888',8)
  pave(b,[[center(412)+7.58,412],[center(412)+11.34,412],[center(417)+7.58,417]],.203,pigment('#a59888'),8)
  // The red apron ends just inside the stop line. The measured centre
  // stripe crosses this patch independently of the two kerb lines.
  strip(404.65,410.14,-4.03,4.03,.149,'#896e6b',4)
  strip(404.65,410.14,-4.17,-4.02,.178,'#d9a54a')
  // Connect to the surveyed stop bar without repainting its middle.
  const stop=(a:number,d:number)=>{
    const z=(x:number)=>406.79-(x+715.85)*.07/1.17
    pave(b,[[a,z(a)-.21],[d,z(d)-.21],[d,z(d)+.21],[a,z(a)+.21]],.202,pigment('#f0eadd'),5)
  }
  stop(-716.045,-715.85)
  stop(-714.68,-712.87)
  // September GateSide0. Kerb inlet beneath the first ginkgo.
  strip(408.66,409.57,-4.317,-4.02,.196,'#434546',6)
  for(let i=0;i<13;i++){
    const z=408.68+i*.069
    strip(z,z+.025,-4.32,-4.02,.207,'#91908a',6)
  }
  // Repaired asphalt bands, not raised or striped speed bumps.
  for(const z of [411.25,415.6,420,424.4,428.8]){
    strip(z,z+1.12,-4.02,4.02,.156,'#565456',4)
  }
  const paint=(points:[number,number][])=>pave(b,points.map(([u,z])=>[center(z)+u,z]),.184,pigment('#eeeae1'),5)
  // Outbound traffic faces the main road.
  strip(412.88,416.5,1.97,2.17,.184,'#eeeae1')
  paint([[1.52,412.88],[2.62,412.88],[2.07,411.48]])
  paint([[2.17,414.47],[2.17,414.13],[2.89,413.5],[3.08,413.66]])
  paint([[2.54,413.36],[3.41,413.04],[3.15,413.96]])
  // White pedestrian arrows immediately west of the final surveyed stripe.
  for(const z of [403.29,404.46]){
    const x=-720.88+(z-400.29)*.31/4.38-.045
    pave(b,[[x-.71,z-.098],[x-.37,z-.098],[x-.37,z+.098],[x-.71,z+.098]],.232,pigment('#efece5'),5)
    pave(b,[[x-.37,z-.22],[x,z],[x-.37,z+.22]],.232,pigment('#efece5'),5)
  }
}

// September, just past the gate. The small lid sits off the yellow
// centre line. Sample the road surface under each rim point on the grade.
function gateDetails({tile,geo}:ScienceContext){
  const z=418.49,x=center(z)-.34,b=tile(x,z)
  const rim=(i:number,r:number,h:number):[number,number,number]=>{
    const a=x+r*Math.cos(i*Math.PI/10),d=z+r*Math.sin(i*Math.PI/10)
    return [a,geo.meshHeight(a,d)+h,d]
  }
  for(let i=0;i<20;i++){
    b.quad(rim(i,.297,.176),rim(i,.264,.176),rim(i+1,.264,.176),rim(i+1,.297,.176),
      pigment('#524e4d'),[0,1,0],6)
    b.tri(rim(0,0,.176),rim(i+1,.264,.176),rim(i,.264,.176),pigment('#777272'),[0,1,0],6)
    if(i%2===0)b.quad(rim(i,.215,.181),rim(i,.154,.181),rim(i+.47,.154,.181),rim(i+.47,.215,.181),
      pigment('#555150'),[0,1,0],6)
  }
  // GateSide0: the freestanding map faces the side path, not the road.
  // Only the dark frame, header and coloured diagram are legible.
  const board=gateDirectory
  const map=frame(tile(board.x,board.z),board.x,board.z,0,-1)
  const level=geo.meshHeight(board.x,board.z)
  const charcoal='#34373a'
  for(const side of [-1,1]){
    const u=side*(board.half-.052)
    const base=geo.meshHeight(...map.point(u,0))-.16
    map.box(charcoal,u,0,base,.104,.16,level+2.27-base)
  }
  map.box(charcoal,0,0,level+.96,2*board.half,.133,1.32)
  map.face('#e0ded7',0,.073,level+1.04,2.31,1.04)
  map.face('#898f94',.82,.078,level+1.06,.014,.98)
  map.stroke('#aa978b',.08,-1.09,level+1.19,.67,level+1.87,.029)
  map.stroke('#aa978b',.08,-.57,level+1.39,-.74,level+1.79,.027)
  for(const [u,y,w] of [[-.95,1.36,.16],[-.76,1.46,.15],[-.62,1.65,.12],[-.39,1.34,.18],
    [-.18,1.59,.14],[.07,1.76,.12],[.31,1.83,.18],[.28,1.56,.16],[.6,1.34,.21]]){
    map.face('#964e45',u,.085,level+y,w,.084)
  }
  for(const [index,d] of gateScooters.entries()){
    const k=frame(b,center(d)-4.76,d,.10049,.99494)
    const at=(u:number,v:number,h:number)=>k.at(u,v,geo.meshHeight(...k.point(u,v))+.203+h)
    const ink=pigment('#282b2d'),metal=pigment('#696e70')
    const accent=pigment(index?'#4c7270':'#57596a')
    for(const u of [-.42,.42]){
      const hub=at(u,0,.118)
      const wheel=(j:number)=>k.at(u+.096*Math.cos(j*Math.PI/6),0,hub[1]+.096*Math.sin(j*Math.PI/6))
      for(let j=0;j<12;j++)tube(b,wheel(j),wheel(j+1),.023,ink,.023,5)
      tube(b,at(u,-.035,.118),at(u,.035,.118),.067,metal,.067,9)
    }
    tube(b,at(-.42,0,.12),at(-.29,0,.175),.027,accent,.027,6)
    tube(b,at(-.31,0,.175),at(.42,0,.12),.051,ink,.051,6)
    tube(b,at(.42,0,.12),at(.32,0,1.07),.032,accent,.027,7)
    tube(b,at(.32,-.214,1.07),at(.32,.214,1.07),.026,ink,.026,6)
    k.box('#38393b',.32,0,at(.32,0,1.035)[1],.096,.115,.084)
    k.box('#d3d2b7',.372,0,at(.32,0,1.055)[1],.014,.082,.038)
    tube(b,at(-.23,0,.17),at(-.25,.13,0),.012,metal,.012,4)
  }
}
