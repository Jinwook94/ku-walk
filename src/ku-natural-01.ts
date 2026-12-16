import {Color} from 'three'
import {tube} from './traffic-fixtures'
import {hallTree} from './ku-hall-garden'
import {cluster} from './ku-forest'
import type {ScienceContext} from './ku-sci-types'
import {eastNotices,noticeWidth,eastCorner,entryTrees,gateStones,approachPoles,eastFence,segment,trees,type Point} from './ku-sci-f-layout'
import {frame,black,white,stone,silver,metal,glass,joint,yellow,asphalt} from './ku-sci-f-shapes'

// September 2026. The long fascia bends around the glazed upper room.
// Depth, eaves and the unphotographed rear are estimates.
export function drawEastApproach({geo,tile,buildingTile,pave}:ScienceContext){
  const ground=(p:Point)=>geo.meshHeight(...p)
  const origin=eastCorner.at(7,0)
  const f=frame((buildingTile??tile)(...origin),eastCorner.at,ground(origin))
  const clay=new Color('#93594c'),mortar=new Color('#b89684')
  f.box(0,14,-5.3,0,-1,8.91,clay,21,8.64)
  for(const h of [.2,2.9,5.97,8.9]){
    f.box(-.22,14.22,-5.52,.22,h,h+(h===.2?.31:.47),white,21)
    f.box(-.25,14.25,-5.55,.25,h-.08,h,silver)
  }
  for(const [side,wall] of [f.face(14,0,0,0),f.face(14,-5.3,14,0),f.face(0,0,0,-5.3),f.face(0,-5.3,14,-5.3)].entries()){
    const w=wall.width
    for(let j=0;j<3;j++){
      const y=.55+3*j
      for(let i=1;i<20;i++)wall.fixture(.02,w-.02,y+i*.115,y+i*.115+.012,0,.014,mortar)
      if(side===0&&j===0)continue
      if(side===1&&j<2){
        if(j===0){
          wall.fixture(.18,5.12,.32,2.74,.02,.08,metal)
          for(let k=0;k<5;k++){
            const u=.26+k*.96
            wall.glass(u,u+.89,.43,2.58,glass,1,.095,.06)
            wall.fixture(u,u+.89,2.04,2.12,.09,.11,silver)
          }
        }else{
          wall.fixture(3.6,4.86,4.08,5.49,.015,.11,white)
          wall.glass(3.69,4.77,4.16,5.41,glass,1,.12,.12)
          wall.fixture(.5,1.32,4.29,4.94,0,.34,white)
          for(let k=0;k<6;k++)wall.fixture(.6,1.22,4.36+k*.09,4.39+k*.09,.34,.36,metal)
        }
        continue
      }
      const count=j===2?Math.floor(w/1.45):2
      const pitch=j===2?w/count:2.15
      for(let i=0;i<count;i++){
        const u=i*pitch+.09,h=y+(j===0?.15:.62)
        wall.fixture(u,u+pitch-.11,h,y+2.31,0,.072,black)
        wall.glass(u+.07,u+pitch-.18,h+.06,y+2.24,glass,1,.085,.22)
        wall.fixture(u-.04,u+pitch-.07,h-.08,h,0,.16,stone)
      }
    }
  }
  f.box(10.1,13.96,-.1,.13,.35,2.84,metal)
  for(let i=0;i<18;i++)f.box(10.1,13.96,.13,.16,.42+i*.132,.47+i*.132,silver)
  f.box(9.75,14.15,0,.7,2.78,2.92,black)
  // Compressor housings below the sill, return awning and basement vents.
  for(const u of [10.9,12.25]){
    f.box(u,u+.84,.06,.46,2.95,3.53,white)
    for(let i=0;i<7;i++)f.box(u+.08,u+.76,.46,.48,3.02+i*.06,3.044+i*.06,joint)
  }
  f.box(14,14.68,-5.32,.19,2.75,2.87,stone)
  for(const [x,z] of gateStones){
    const b=frame(tile(x,z),(u,d)=>[x+u,z-d],ground([x,z]))
    b.box(-.27,.27,-.27,.27,.13,.62,stone,21)
    b.box(-.28,.28,-.28,.28,.62,.66,white)
  }
  for(const edge of eastFence){
    const n=Math.ceil(edge.length/2),w=edge.length/n
    for(let i=0;i<n;i++){
      const p=edge.at(i*w,0),b=frame(tile(...p),(u,d)=>edge.at(i*w+u,d),ground(p))
      b.box(0,w,-.11,.11,-.3,.47,joint)
      b.box(-.12,.12,-.16,.16,.45,1.94,stone)
      b.box(-.16,.16,-.2,.2,1.94,2.02,white)
      if(edge===eastFence[0]){
        for(const h of [.55,1.65])b.box(0,w,-.037,.037,h,h+.065,metal)
        for(let j=1;j<11;j++)b.box(w*j/11,w*j/11+.036,-.025,.025,.47,1.79,metal)
        cluster(b.batch,b.vertex(w/2,1,.94),1.41,.81,.89,new Color('#465938'),100+i)
      }else for(const s of [-1,1]){
        b.bar(b.vertex(0,0,1.04+s*.54),b.vertex(w,0,1.04-s*.54),.055,silver)
      }
    }
  }
  for(const start of eastNotices){
    const edge=eastFence[0],p=edge.at(start+noticeWidth/2,-.37)
    const b=frame(tile(...p),(u,d)=>edge.at(start+u,d),ground(p))
    b.box(0,noticeWidth,-.45,.1,-.5,.65,stone,21)
    b.box(0,noticeWidth,-.38,.11,.64,2.18,new Color('#37665c'))
    for(let j=0;j<10;j++)b.box(j*.7+.01,j*.7+.69,-.49,-.45,.24,.58,stone,21)
    for(const u of [0,noticeWidth-.16])b.box(u,u+.16,-.53,.14,.16,2.51,stone,21)
    for(const y of [.6,2.12])b.box(0,noticeWidth,-.52,.1,y,y+.08,silver)
    b.box(0,noticeWidth,-.5,.13,2.2,2.48,white,21)
    b.box(-.05,noticeWidth+.05,-.55,.18,2.48,2.54,stone)
  }
  const slab=(p:Point[],y:number,c:Color,k=49)=>pave(tile(...p[0]),p,y,c,k)
  const strip=(a:Point,b:Point,l:number,r:number,h:number,c:Color,k=49)=>{
    const e=segment(a,b)
    slab([e.at(0,l),e.at(e.length,l),e.at(e.length,r),e.at(0,r)],h,c,k)
  }
  slab([[-618,661],[-592,666],[-590,679],[-609,676],[-622,677]],.199,stone,60)
  slab([[-609,674],[-590,677],[-593,691],[-611,686]],.186,joint)
  strip([-614,666.1],[-590,673.1],-.15,.15,.239,yellow)
  strip([-624.6,672.1],[-613.7,666.1],-.15,.15,.238,yellow)
  strip([-591,673],[-591,680],-.15,.15,.241,yellow)
  strip([-591,670],[-584,670],-4.9,4.9,.201,asphalt,47)
  for(let i=0;i<7;i++)strip([-590.5+i*.9,667.4],[-590.5+i*.9,669.5],-.22,.22,.235,white,48)
  strip([-589,673.7],[-586,673.7],-.14,.14,.232,white,48)
  strip([-587.5,673.7],[-587.5,675.2],-.14,.14,.234,white,48)
  strip([-582.4,671.4],[-562.7,671.4],-1.49,0,.217,new Color('#ccbbab'),60)
  strip([-582.4,672.9],[-562.7,672.9],-.09,.09,.237,stone)
  for(let x=-582;x< -563;x+=.6)strip([x,671.4],[x,672.8],-.009,.009,.228,joint)
  // Approach markings and the blue edge of the parking bay.
  strip([-595,681],[-591.35,681],-.055,.055,.246,new Color('#529bc4'))
  strip([-591.35,681],[-591.35,676.3],-.055,.055,.246,white,48)
  for(const s of [-1,1]){
    strip([-572.6,676+s*.61],[-571.3,676-s*.61],-.093,.093,.236,white,48)
    strip([-575.4,676],[-574.38,676+s*.51],-.097,.097,.238,white,48)
  }
  strip([-575.3,676],[-572.97,676],-.114,.114,.237,white,48)
  for(const s of [-1,1]){
    strip([-557.6,677.2+s*.52],[-556.4,677.2-s*.52],-.083,.083,.241,white,48)
    strip([-554.1,677.2],[-554.98,677.2+s*.45],-.094,.094,.243,white,48)
  }
  strip([-556,677.2],[-554.2,677.2],-.105,.105,.24,white,48)
  strip([-566.4,673.52],[-565.68,673.52],-.22,.22,.247,new Color('#744f41'))
  for(const [x,z] of [[-585,675],[-575,677],[-603,669],[-628,670]]){
    const y=ground([x,z])+.243,b=tile(x,z)
    tube(b,[x,y-.09,z],[x,y,z],.36,metal,.36,18)
    tube(b,[x,y,z],[x,y+.008,z],.324,joint,.001,18)
    for(let i=-2;i<=2;i++)strip([x-.21,z+i*.082],[x+.21,z+i*.082],-.012,.012,.255,metal)
  }
  // Drain and zebra stripes across the bend at the Nobel Plaza exit.
  const bend=segment([-638.7,674.4],[-633.4,670.1])
  strip(bend.at(-.18,0),bend.at(6.78,0),-2.21,1.24,.248,asphalt,47)
  strip(bend.at(-.18,0),bend.at(6.78,0),-2.72,-2.56,.271,stone)
  for(let j=0;j<7;j++)strip(bend.at(.28+j*.91,-2.1),bend.at(.28+j*.91,.82),-.21,.21,.263,white,48)
  strip(bend.at(-.05,-2.38),bend.at(6.55,-2.38),-.16,.16,.259,metal)
  for(let j=0;j<66;j++)strip(bend.at(j*.1,-2.54),bend.at(j*.1,-2.22),-.019,.019,.267,silver)
  strip([-637.3,670.4],[-634.4,664.6],-.06,.06,.252,yellow,48)
  // Narrow parking entrance between the two masonry walls.
  strip([-568.75,680],[-568.75,694],-1.34,1.34,.196,joint)
  for(const x of [-569.97,-567.54]){
    strip([x,681.9],[x,692],-.067,.067,.225,white)
    const y=ground([x,682]),b=tile(x,682)
    tube(b,[x,y,682],[x,y+.92,682],.065,metal,.065,8)
    tube(b,[x,y+.72,682],[x,y+.86,682],.07,yellow,.07,8)
  }
  for(const x of [-581,-576,-571,-566]){
    const z=x< -570?681.4:682.46
    cluster(tile(x,z),[x,ground([x,z])+1.73,z],1.69,.55,.59,new Color('#556830'),-x)
  }
  for(const x of [-580,-569,-564]){
    strip([x-.48,673.13],[x+.48,673.13],-.135,.135,.243,metal)
    for(let i=-5;i<=5;i++)strip([x+i*.083,673],[x+i*.083,673.26],-.015,.015,.253,silver)
  }
  for(const [i,[x,z]] of approachPoles.entries()){
    const y=ground([x,z]),batch=tile(x,z)
    tube(batch,[x,y,z],[x,y+10.3,z],.17,joint,.105,9)
    for(const h of [6.6,8.86,9.83])tube(batch,[x,y+h,z-.86],[x,y+h,z+.86],.052,metal,.052,6)
    for(let j=0;j<6;j++)tube(batch,[x,y+.32+j*.18,z],[x,y+.5+j*.18,z],.176,j%2?yellow:black,.176,9)
    if(!i)continue
    const a=approachPoles[i-1],start=ground(a)
    for(const h of [6.6,8.86,9.83])for(const side of [-.62,.62]){
      const at=(t:number):[number,number,number]=>[a[0]+t*(x-a[0]),start+(y-start)*t+h-2*t*(1-t),a[1]+t*(z-a[1])+side]
      for(let j=0;j<8;j++)tube(batch,at(j/8),at((j+1)/8),.017,black,.017,4)
    }
  }
  for(const [i,[x,z]] of entryTrees.entries()){
    hallTree(tile(x,z),[x,ground([x,z]),z],[9.4,10.3,8.6,9.8,8.1,11.2][i],151+i)
  }
  for(const [x,z] of [...trees,...entryTrees]){
    if(x> -610&&z<666)continue
    if(x< -669||x> -594||z<661||z>696)continue
    const soil=new Color('#685949')
    strip([x-.72,z],[x+.72,z],-.72,.72,.26,soil)
    for(const s of [-1,1]){
      strip([x-.8,z+s*.76],[x+.8,z+s*.76],-.04,.04,.278,joint)
      strip([x+s*.76,z-.72],[x+s*.76,z+.72],-.04,.04,.278,joint)
    }
  }
}
