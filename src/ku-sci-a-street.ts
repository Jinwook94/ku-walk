import type {ScienceContext} from './ku-sci-types'
import {frame,panel,pigment} from './ku-sci-a-shapes'
import {letters} from './ku-sci-a-lettering'

export function streetFront({tile,geo,pave}:ScienceContext){
  const batch=tile(-614,400)
  const k=frame(batch,-612.78,399.78,-.9998,-.02)
  const y=geo.meshHeight(-612.78,399.78)
  // Recess the visible window behind the stone sill and the sign soffit.
  k.box('#bcb9ae',0,-2.19,y-1.6,14.7,2.75,9.22)
  k.box('#bcb9ae',0,-.41,y-1.6,14.7,.83,2.68)
  k.box('#bcb9ae',0,-.41,y+3.4,14.7,.83,4.22)
  for(const u of [-7.31,7.31])k.box('#9f9a92',u,-.38,y+1.08,.08,.86,2.32)
  k.box('#a4a099',0,.04,y-.06,14.7,.12,1.12)
  batch.quad(k.at(-7.27,-.78,y+1.08),k.at(7.27,-.78,y+1.08),
    k.at(7.27,-.78,y+3.4),k.at(-7.27,-.78,y+3.4),pigment('#465553'),[.02,0,-.9998],22,1.35,14.54,2.32)
  for(let i=-6;i<=6;i+=2){
    k.face('#fbe3b2',i,-.64,y+3.19,.68,.044,19)
    k.face('#75604b',i,-.47,y+1.73,1.44,.086)
    k.face('#b0aba0',i,-.49,y+1.79,.38,.19)
  }
  for(let j=-7;j<=7;j++){
    k.face('#96928b',j,.18,y+1.08,.046,2.36)
    k.face('#dfdeda',j,.25,y+1.25,.91,.46)
    // Hand-drawn bowls on the menu strip, without copying food photos.
    const color=['#a67541','#863930','#bd8537','#6e5a41'][Math.abs(j)%4]
    k.face('#564b43',j,.27,y+1.325,.64,.21)
    k.face(color,j,.29,y+1.398,.52,.16)
    k.face('#af3024',j,.28,y+1.6,.43,.043)
    for(const side of [-1,1])k.stroke('#4a4238',.28,j+.32*side,y+1.36,j+.388*side,y+1.515,.038)
    panel(batch,'#32363a',k.at(j,.2,y+6.53),k.at(j,.64,y+6.53),k.at(j,.64,y+6.57),k.at(j,.2,y+6.57))
    panel(batch,'#32363a',k.at(j-.02,.2,y+6.57),k.at(j-.02,.64,y+6.57),k.at(j+.02,.64,y+6.57),k.at(j+.02,.2,y+6.57))
    k.face('#262727',j,.69,y+6.47,.15,.078)
    panel(batch,'#262727',k.at(j-.075,.58,y+6.47),k.at(j+.075,.58,y+6.47),k.at(j+.075,.69,y+6.47),k.at(j-.075,.69,y+6.47))
  }
  k.box('#d2cfc1',0,.12,y+3.41,14.74,.16,3.38)
  k.box('#464e4f',0,.18,y+7.54,14.86,.31,.093)
  k.face('#ae2226',-.08,.217,y+3.86,1.93,2.59)
  for(const [text,x,h] of [['콩나물국밥',-4.06,5.81],['돌솥굴밥',-4.06,4.48],['낙지한마리',4.06,5.81],['국수',5.3,4.48]] as const)
    letters(k,text,x,.24,y+h,.93,'#202123')
  // A01. The red square reads down its right column, then the lower left.
  letters(k,'전주',-.50,.25,y+6.09,.38,'#fff2dc')
  letters(k,'완',.38,.25,y+5.83,.81,'#202123')
  letters(k,'산',.38,.25,y+4.52,.81,'#202123')
  letters(k,'골',-.52,.25,y+4.98,.82,'#202123')
  letters(k,'고대본점',-.61,.25,y+3.67,.168,'#202123')
  letters(k,'953-5311',.4,.25,y+3.67,.13,'#202123')
  letters(k,'(야채',2.81,.25,y+4.71,.36,'#202123')
  letters(k,'비빔밥)',2.96,.25,y+4.28,.34,'#202123')
  // Recessed glazing behind the lit strip along the signboard soffit.
  k.box('#4b4d4d',0,.255,y+3.4,14.74,.51,.09)
  for(let j=-6;j<=6;j+=2){
    k.face('#ffebbc',j,.52,y+3.32,.19,.08,19)
    k.face('#c3c0b6',j,.065,y+6.81,.033,.72)
  }
  for(const u of [-5.66,0,4.86]){
    k.box('#a8a89f',u,-.64,y+7.62,1.06,.73,.55)
    k.face('#555b59',u,-.26,y+7.7,.76,.39)
  }
  for(let j=-7;j<=7;j++)k.face('#827e73',j,.112,y+.22,.018,.83)
  for(const h of [.41,.79])k.face('#827e73',0,.113,y+h,14.7,.018)
  k.box('#514549',-10.1,-1.95,y-1.4,5.47,4,11.35)
  k.box('#a12822',-10.1,.26,y+2.61,5.5,.42,.74)
  letters(k,'GRILLBOX',-10.1,.49,y+2.98,.32,'#e9ebe8')
  k.face('#30383f',-10.1,.07,y-.1,5.31,2.71,22)
  for(const u of [-12.65,-11.77,-10.16,-8.65,-7.53])k.box('#802823',u,.17,y-.1,.12,.24,2.7)
  k.face('#ede7d6',-10.22,.095,y+.47,2.41,.43)
  for(let i=0;i<2;i++){
    const h=y+4+i*2.4
    k.box('#776767',-8.99,.14,h-.11,1.64,.27,1.26)
    k.face('#4e5c62',-8.99,.29,h,1.42,1.07,22)
    k.face('#bbb6ad',-8.99,.31,h,.046,1.07)
  }
  k.box('#8f9594',-7.63,.16,y+.2,.12,.15,9.56)
  // Recessed dining room with lit pendant rails and window seating.
  for(let u=-6.5;u<7;u++){
    k.box('#493b32',u,-.38,y+1.86,.94,.41,.09)
    k.box('#c4ba9c',u,-.53,y+1.96,.23,.17,.16)
    k.box('#33373a',u,-.39,y+2.84,.021,.021,.55)
    k.box('#fce7b1',u,-.39,y+2.8,.24,.16,.082)
  }
  for(const u of [-2,2,6])k.box('#958e7a',u,-.24,y+1.05,.09,.66,2.34)
  for(const u of [5.02,6.03]){
    k.face('#35484a',u,.29,y+.08,.96,3.18,22)
    k.box('#ded6bd',u,.335,y+1.1,.044,.055,.51)
  }
  for(let j=0;j<3;j++)k.box('#b4ab9d',5.5,.61-j*.11,y-.28,2.4,1.1-j*.2,.14+j*.12)
  for(let i=0;i<27;i+=3){
    const x=-614-i*3.4*.99878,z=393.8+i*3.4*.0492
    const near=frame(tile(x,z),x,z,-.99878,.0492)
    const strip=(a:number,b:number,lift:number,hex:string)=>pave(tile(x,z),[near.point(0,a),near.point(10.2,a),near.point(10.2,b),near.point(0,b)],lift,pigment(hex),8)
    strip(-1.72,1.68,.19,'#a9a6a1')
    strip(1.68,1.87,.21,'#d5d3c8')
    strip(.05,.38,.21,'#d8ad43')
  }
}
