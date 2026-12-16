import {Color} from 'three'
import {tube} from './traffic-fixtures'
import {corner} from './ku-sci-f-layout'
import {frame,lettering,white,metal,black,glass,yellow,stone,silver,red,asphalt} from './ku-sci-f-shapes'
import type {ScienceContext} from './ku-sci-types'

const wood=new Color('#664230'),awning=new Color('#ffc457'),green=new Color('#297a63')
const blue=new Color('#42739c'),grey=new Color('#a4a0a0')
export function drawCorner({geo,tile,pave}:ScienceContext){
  const batch=tile(...corner.at(0,0))
  const at=corner.at
  const base=geo.meshHeight(...at(1,-6))
  const {box,bar,vertex:v}=frame(batch,at,base)
  function ground(l:number,r:number,a:number,b:number,h:number,color:Color,kind:number){
    pave(batch,[at(l,a),at(r,a),at(r,b),at(l,b)],h,color,kind)
  }
  // u runs north-east across the lane, d runs back towards the gate.
  for(let d=-53;d<3;d+=4)ground(-4.8,4.8,d,d+4,.174,asphalt,47)
  for(let u=-28;u<-4;u+=4){
    ground(u,u+4,-11.52,-4.28,.181,asphalt,47)
    ground(u,u+4,-4.28,3.08,.182,asphalt,47)
    ground(u,u+4,3.08,4.42,.218,stone,49)
    ground(u,u+4,-11.5,-10.34,.218,stone,49)
    for(const d of [-10.27,2.83])ground(u,u+4,d,d+.12,.224,yellow,48)
  }
  // No-entry arm and roadside utility span in the southwest panorama.
  bar(v(-7.1,3.65,-.24),v(-7.1,3.65,9.12),.14,grey)
  bar(v(-7.1,3.65,5.47),v(-7.1,-2.06,5.47),.075,metal)
  bar(v(-7.1,3.65,4.61),v(-7.1,1.83,5.47),.058,metal)
  tube(batch,v(-7.18,-1.15,5.45),v(-7.02,-1.15,5.45),.47,red,.47,24)
  for(const sign of [-1,1])tube(batch,v(-7.1+.08*sign,-1.15,5.45),v(-7.1+.09*sign,-1.15,5.45),.47,sign===1?red:grey,.001,24)
  box(-7.02,-6.97,-1.51,-.79,5.36,5.54,white)
  for(const d of [2.94,3.62,4.23]){
    bar(v(-7.1,d,8.91),v(-17,d,8.28),.024,black)
    bar(v(-17,d,8.28),v(-27,d,8.94),.024,black)
  }
  bar(v(-27,3.65,-.3),v(-27,3.65,9.2),.143,grey)
  for(const u of [-7.1,-27])box(u-.05,u+.05,2.77,4.45,8.79,8.94,metal)
  for(let t=0;t<5;t++){
    const u=-13.75-t*2.7
    box(u-.17,u+.17,-10.52,-10.19,.12,.27,black)
    bar(v(u,-10.34,.27),v(u,-10.34,.93),.132,red)
    bar(v(u,-10.34,.63),v(u,-10.34,.75),.14,white)
  }
  // Loading court behind the convenience store with striped concrete protection.
  for(let j=0;j<8;j++)box(-4.96,-4.48,-31.84+j*.58,-31.26+j*.58,-.1,1.02,j%2?yellow:black)
  box(-12.65,-5.04,-31.8,-27.5,.06,2.56,metal)
  box(-5.04,-4.98,-31.62,-27.67,.74,2.41,glass)
  for(let i=0;i<4;i++)box(-5.02,-4.93,-31.65+i*1.32,-31.56+i*1.32,.72,2.53,white)
  box(-12.83,-4.92,-32,-27.31,2.54,2.68,blue)
  for(let j=0;j<4;j++){
    const d=-26.63+j*.84
    box(-5.81,-5.18,d,d+.79,.08,1.33,white)
    for(let g=0;g<7;g++)box(-5.18,-5.15,d+.1,d+.69,.53+.093*g,.58+.093*g,metal)
  }
  ground(-4,0,-3.2,3.2,.178,asphalt,47)
  ground(-6,-4.7,-27,-12.2,.211,stone,49)
  ground(4.64,5.65,-12,-3.1,.203,stone,49)
  for(const side of [-4.61,4.52])ground(side,side+.098,-21,-4,.202,yellow,48)
  const cafe=frame(batch,(u,d)=>at(5.1+d,-2.6-u),base)
  cafe.box(0,6.4,0,6.9,-1,4.2,wood)
  cafe.box(.15,6.2,.5,5.5,4.2,7.8,grey)
  cafe.front.glass(.58,5.61,5.24,7.23,glass,1,-.47,.2)
  cafe.box(-.1,6.55,-.15,7,4.13,4.32,black)
  cafe.box(.08,6.33,-.09,0,2.9,4.11,metal)
  lettering(cafe,'COMPOSE COFFEE',.48,-.13,3.29,.358,awning)
  cafe.front.glass(.1,6.28,.28,2.73,black,1,.055,.47)
  for(const u of [0,1.55,2.74,4.23,6.28])cafe.box(u,u+.08,-.12,0,.18,2.78,black)
  for(const u of [.18,2.89,4.52])cafe.box(u,u+1.19,-.08,.012,.89,1.34,awning)
  cafe.box(1.82,1.85,-.22,-.08,.9,1.83,silver)
  cafe.front.ramp(.12,6.34,.08,1.19,2.96,2.56,awning)
  cafe.front.ramp(.12,6.34,.08,1.19,2.94,2.54,awning,-1)
  cafe.box(.12,6.34,-1.18,-.15,2.49,2.52,new Color('#ffe49b'))
  for(let i=0;i<3;i++){
    const x=.29+i*.39
    cafe.box(x,x+.33,-.1,-.07,1.61,2.28,white)
    cafe.box(x+.05,x+.28,-.12,-.1,1.86,2.21,i===1?red:wood)
    cafe.box(x+.06,x+.27,-.12,-.1,1.71,1.77,metal)
  }
  cafe.box(2.81,4.18,-.36,0,.09,.96,black)
  cafe.box(2.76,4.25,-.42,0,.96,1.06,wood)
  for(const x of [2.95,3.34,3.69])cafe.box(x,x+.13,-.31,-.17,1.06,1.26,white)
  cafe.box(.12,6.34,-1.19,-1.15,2.42,2.56,awning)
  for(let j=0;j<27;j++){
    const x=j*.238
    cafe.box(x,x+.224,-.045,0,2.76,2.9,j%3?wood:metal)
    cafe.box(x,x+.22,.44,.51,4.35,5.12,wood)
  }
  for(const x of [.14,3.21,6.27]){
    cafe.bar(cafe.vertex(x,-.1,2.49),cafe.vertex(x,-1.18,2.55),.024,silver)
    cafe.bar(cafe.vertex(x,-1.18,2.55),cafe.vertex(x,-.1,2.96),.022,black)
  }
  for(let i=0;i<3;i++){
    cafe.box(1.36,2.96,-.82+i*.24,0,.02,.22+i*.115,stone)
    cafe.box(4.3+i*.63,4.86+i*.63,-.13,-.07,1.47,2.17,i===1?awning:white)
  }
  cafe.box(-.05,.04,-.17,6.84,2.77,4.1,wood)
  cafe.box(3.02,3.82,-.37,0,.25,.94,metal)
  cafe.box(3.09,3.74,-.39,-.36,.36,.82,white)
  // Opposite #749, wrap the existing #753 and #754 ground floors.
  for(const [offset,width,inset,label,band,ink] of [
    [15.66,4.14,5.77,'함흥냉면',white,black],
    [19.81,3.55,5.77,'미래탑',new Color('#37397d'),white],
    [23.37,4.11,5.77,'이공김밥',white,black],
    [34,8.24,6.28,'',wood,white],
  ] as const){
    const g=frame(batch,(u,d)=>at(inset+d,-offset-u),geo.meshHeight(...at(inset,-offset)))
    g.box(0,width,0,.43,-.42,3.65,stone)
    g.front.glass(.09,width-.11,.36,2.59,glass,1,.05,.57)
    g.box(0,width,-.23,.06,2.58,3.64,band)
    const realty=label==='미래탑'
    if(label)lettering(g,label,.28,-.25,2.83,realty?.45:.54,ink)
    if(realty)lettering(g,'부동산',1.78,-.25,2.83,.44,awning)
    g.front.ramp(.04,width-.04,.15,.85,2.59,2.25,realty?stone:green)
    for(const x of [.11,1.17,width-.16])g.box(x,x+.07,-.13,0,.2,2.61,black)
    g.box(.82,.87,-.18,-.11,.84,1.67,silver)
    g.box(0,1.35,-.44,.2,.06,.28,stone)
  }
  for(let j=0;j<4;j++){
    ground(-4.53,-4.4,-42+j*4,-38+j*4,.21,yellow,48)
    ground(4.53,4.66,-42+j*4,-38+j*4,.21,yellow,48)
  }
  // Existing #749 owns the corner shell and collision. Wrap its two visible faces.
  const shop=frame(batch,(u,d)=>at(-5.88-d,-27.19+u),geo.meshHeight(...at(-6,-12.2)))
  shop.box(0,15,0,.52,-.38,16.65,grey,21)
  const side=frame(batch,(u,d)=>at(-5.88-u,-11.54-d),geo.meshHeight(...at(-6,-12.2)))
  side.box(0,21.7,0,.82,-.61,16.65,stone,21)
  const ret=side.front
  for(const face of [shop.front,ret]){
    const w=face===ret?21.7:15
    face.glass(.09,w-.07,.28,2.67,glass,1,.064,.63)
    for(const [y,h,c] of [[2.65,.9,white],[2.72,.16,green],[2.99,.14,red],[3.22,.17,awning]] as const)
      face.fixture(0,w,y,y+h,0,y===2.65?.26:.28,c)
    face.fixture(.05,w-.04,3.68,5.21,0,.23,yellow)
    face.fixture(.05,w-.04,5.23,6.52,0,.23,red)
    for(const y of [7.19,10.14,13.09]){
      face.glass(.26,w-.24,y,y+1.63,glass,1,.045,.24)
      face.fixture(.2,w-.2,y-.08,y,0,.17,metal)
      for(let j=1;j*2.45<w;j++)face.fixture(j*2.45,j*2.45+.13,y,y+1.65,0,.18,grey)
    }
    for(const u of [.13,2.53,4.93,7.33,9.86])if(u<w)face.fixture(u-.06,u+.06,.2,2.72,0,.15,white)
  }
  for(const [f,w] of [[shop,15],[side,21.7]] as const){
    const count=f===shop?2:3,span=w/count
    for(let j=0;j<count;j++){
      const x=span*j
      lettering(f,j%2?'코리아 PC카페':'KOREA PC CAFE',x+.41,-.265,5.51,j%2?.79:.46,white)
      lettering(f,'CPU 14세대 240Hz 모니터',x+.26,-.26,4.59,.34,blue)
      lettering(f,'RTX 5060',x+1.57,-.26,3.95,.42,blue)
      f.box(x,x+.085,-.29,0,3.58,6.63,metal)
      f.box(x+.31,x+1.37,-.16,0,.92,1.46,white)
      for(const u of [x+.39,x+1.74,x+3.41,x+5.08,x+6.79])f.box(u,u+.083,-.145,0,.23,2.67,metal)
      f.box(x+.33,x+1.77,-.41,0,.08,.26,stone)
      for(let n=0;n<4;n++)f.box(x+2.3+n*.91,x+3.11+n*.91,-.11,0,.47,1.19,n%2?white:silver)
    }
    f.box(0,w,-.18,0,6.53,6.74,metal)
    f.box(.17,1.34,-.49,0,2.58,3.69,white)
    f.box(.35,1.18,-.51,-.48,3.42,3.57,red)
    f.bar(f.vertex(.98,-.53,3.39),f.vertex(.63,-.53,2.71),.088,green)
  }
  side.box(14.52,21.6,-.37,0,.02,3.6,metal)
  side.front.glass(14.76,21.39,.31,2.52,black,1,.409,.56)
  side.box(14.71,21.43,-.48,-.36,2.61,3.56,red)
  lettering(side,'PC',15.31,-.52,2.78,.58,white)
  side.box(15.35,17.73,-.68,-.31,.02,.28,stone)
  for(const x of [15.36,16.52,17.68])side.box(x,x+.071,-.47,-.35,.28,2.59,silver)
  // A short perpendicular blade at the stair lobby.
  side.box(14.9,15.13,-1.12,0,3.16,5.68,red)
  const blade=frame(batch,(u,d)=>at(-20.78-d,-11.54+u),geo.meshHeight(...at(-6,-12.2)))
  lettering(blade,'PC',.08,-.02,4.13,.42,white)
  for(let t=0;t<3;t++){
    const d=-13.2-2*t
    box(-5.34,-4.92,d-.2,d+.2,.17,.26,metal)
    box(-5.22,-5.04,d-.11,d+.11,.26,.76,red)
  }
  bar(v(4.8,-9,0),v(4.8,-9,10.9),.123,grey)
  for(const d of [-33,-48]){
    bar(v(4.8,d,-.51),v(4.8,d,10.63),.14,grey)
    for(const y of [8.7,9.75])bar(v(4.01,d,y+.26),v(5.61,d,y+.26),.054,metal)
  }
  for(const y of [8.7,9.75]){
    bar(v(4,-9,y),v(5.6,-9,y),.05,metal)
    for(const a of [4.18,5.47]){
      bar(v(a,-9,y),v(a,-9,y+.29),.082,stone)
      bar(v(a,-9,y+.3),v(a,-21,y-.33),.024,black)
      bar(v(a,-21,y-.33),v(a,-33,y+.3),.024,black)
      bar(v(a,-33,y+.3),v(a,-48,y-.11),.024,black)
    }
  }
}
