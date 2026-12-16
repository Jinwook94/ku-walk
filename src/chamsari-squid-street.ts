import {DoubleSide} from 'three'
import type {RowKit} from './ku-anam138'
import {base as y,upper,width as w,core,board,pole,tanks,stacks} from './chamsari-squid-layout'
const red='#ae332b',green='#19452e',white='#f4f1ea',ink='#202025'
function seafood(k:RowKit,a:number,b:number,side=false){
  const {box,lettering:t,surface}=k,width=b-a,u=(a+b)/2
  box(k.silver,u,-.209,y+3.125,width,.396,1.021)
  surface(u,-.417,y+3.125,width,1.016,c=>{
    k.gradient(c,width,1.016,'#ececea','#c5c4c3')
    const l=side?width*.64:width
    c.save();c.translate(.491,.459);c.rotate(.24)
    c.fillStyle='#dd6747';c.beginPath();c.arc(0,-.041,.234,0,7);c.fill()
    c.strokeStyle='#dd6747';c.lineWidth=.057;c.lineCap='round'
    for(let i=-2;i<3;i++){
      c.beginPath();c.moveTo(i*.058,.042);c.bezierCurveTo(i*.2,.095,i*.133,.331,i*.161,.296+i*.034);c.stroke()
    }
    for(const s of [-1,1]){
      c.fillStyle=white;c.beginPath();c.arc(s*.079,-.076,.067,0,7);c.fill()
      c.fillStyle=ink;c.beginPath();c.arc(s*.079,-.065,.033,0,7);c.fill()
    }
    c.restore()
    for(const [i,char] of [...'오징어나라'].entries()){
      c.save();c.translate(.989+(i+.5)*(l-1.06)/5,.439);c.rotate(i%2?.064:-.046)
      t(c,char,0,0,.694,(l-1.124)/5,i<3?red:green);c.restore()
    }
    t(c,'www.ikanara.com   체인본부:02)413-0768   고대점:924-5484',l*.571,.919,.119,l*.807,ink)
    if(side){
      c.fillStyle=red;c.beginPath();c.arc(l+.518,.462,.383,0,7);c.fill()
      t(c,'회',l+.518,.461,.546,.549,white);t(c,'만 원 대',l+1.918,.448,.491,1.882,green)
      t(c,'고 대 점  924-5484',l+1.937,.902,.122,1.631,ink)
    }
  })
}
function hong(k:RowKit,a:number,b:number,low=false){
  const {box,ivory,surface,lettering:t}=k,u=(a+b)/2,w=b-a,h=low?.668:1.12,z=low?y+3.014:upper+2.923
  box(ivory,u,-.184,z,w,.346,h)
  surface(u,-.367,z,w,h,c=>{
    k.gradient(c,w,h,'#eee5da','#d2c5ba')
    c.fillStyle='#ba4337';c.fillRect(0,h*.834,w,h*.166)
    const r=h*.357,x=w*.191
    c.fillStyle=red;c.beginPath();c.arc(x,h*.425,r,0,7);c.fill()
    c.fillStyle=white;c.beginPath();c.arc(x,h*.425,r*.703,0,7);c.fill()
    t(c,'홍콩반점',w*.623,h*.462,h*.546,w*.617,red)
    c.fillStyle=ink;c.beginPath();c.ellipse(x,h*.334,r*.377,r*.325,0,0,7);c.fill()
    c.fillStyle='#edd3b6';c.beginPath();c.ellipse(x,h*.413,r*.323,r*.342,0,0,7);c.fill()
    t(c,'•  •',x,h*.381,h*.057,r*.511,ink);t(c,'⌣',x,h*.449,h*.093,r*.46,ink)
    t(c,'0410',x,h*.596,h*.064,r*.75,ink);t(c,'고대안암점',w*.864,h*.92,h*.092,w*.204,white)
  })
}
function awnings(k:RowKit,s:RowKit){
  const blue=k.paint('#2049aa'),pale=k.paint('#77a9e3',.69),a=(core+w)/2
  // Sloped canvas over the tanks and the curved shelter on the return.
  const cloth=k.surface(a,-1.069,y+2.399,w-core+.148,2.183,c=>{
    k.gradient(c,w-core+.148,2.183,'#203b75','#3456af')
    for(let j=0;j<7;j++){
      c.fillStyle='#b5c9ff21';c.fillRect(j*.843,0,.012,2.183)
    }
  })
  cloth.rotation.x=-1.382
  cloth.material.side=DoubleSide
  k.box(blue,a,-2.138,y+2.062,w-core+.145,.049,.229)
  k.box(k.silver,a,-2.163,y+2.182,w-core+.163,.051,.049)
  for(const u of [core+.088,w-.068]){
    k.f.box(k.silver,u,y+2.363,1.062,2.149,.035,.034,Math.PI/2,.189)
  }
  for(let i=0;i<7;i++){
    const angle=(i+.5)*Math.PI/14
    const d=.834+.624*Math.sin(angle),z=y+2.014+.624*Math.cos(angle)
    s.f.box(pale,4.443,z,d,.151,.038,8.942,Math.PI/2,angle)
    for(let j=0;j<9;j++)s.f.box(s.silver,.042+j*1.103,z+.023,d,.149,.036,.036,Math.PI/2,angle)
  }
  s.box(pale,4.443,-.417,y+2.641,8.942,.836,.046)
  s.box(s.silver,4.443,-1.456,y+2.013,8.943,.047,.054)
  for(let j=0;j<9;j++){
    const u=.512+j*.939
    const flag=s.surface(u,-1.449,y+1.985,.827,.315,c=>{
      c.fillStyle=j%4?'#e8e4dc':'#5394c5';c.fillRect(0,0,.827,.315)
      s.lettering(c,['테라 라이트','전어회','오징어','산낙지','새우구이','광어회','멍게','가리비','모둠회'][j],.414,.152,.122,.733,j%4?red:white)
    })
    flag.material.side=DoubleSide
    flag.rotation.x=-.223-j%3*.145;flag.rotation.z=(j%3-1)*.095
  }
}
function equipment(k:RowKit,s:RowKit){
  const {box,round,ivory,slate,dark,silver,glass,surface,lettering:t}=k
  for(const [i,[u,d,a,l]] of tanks.entries()){
    box(ivory,u,d,y+.282,a,l,.526)
    for(const v of [-1,1])round(slate,u+v*(a/2-.086),d-.275,y+.044,.038,.088)
    if(i===2){
      round(glass,u,d,y+.867,.31,.729);round(silver,u,d,y+1.241,.323,.046)
    }else if(i===1){
      box(glass,u,d,y+.674,a,l,.258)
      for(let j=0;j<3;j++)box(ivory,u,d+j*.194,y+.861+j*.191,a,l-j*.309,.164)
    }else{
      box(ivory,u,d,y+.613,a,l,.238)
      surface(u,d-l/2-.016,y+.373,a,.608,c=>{
        c.fillStyle='#cdc8b7';c.fillRect(0,0,a,.608)
        for(let j=1;j<14;j++){c.beginPath();c.lineWidth=.009;c.strokeStyle=ink;c.arc(a/2,.308,.016*j,0,7);c.stroke()}
      })
    }
  }
  for(const [,d] of stacks){
    for(let j=0;j<8;j++){
      const v=y+.463+j*.087
      s.box(s.red,d,-.544,v,.517,.457,.066)
      s.box(s.red,d,-.343,v+.209,.481,.056,.394)
      for(const sign of [-1,1])s.box(s.red,d+sign*.239,-.551,v-.213,.034,.389,.416)
    }
  }
  s.box(s.slate,9.322,-.327,y+.421,.851,.598,.842)
  s.box(s.dark,9.322,-.327,y+.868,.873,.621,.071)
  const [u,d]=pole,[m,n]=board
  round(k.grey,u,d,y+5.896,.145,11.892)
  for(const h of [.479,1.281,2.241,3.799,6.794,7.439,9.763])round(silver,u,d,y+h,.16,.057)
  round(dark,u-.158,d-.087,y+4.029,.016,7.997)
  box(silver,u,d-.189,y+7.221,.414,.277,.557)
  box(slate,u,d-.581,y+8.002,.051,1.21,.053)
  box(dark,u,d-1.161,y+7.927,.344,.719,.099)
  box(k.lamp,u,d-1.161,y+7.865,.309,.622,.032)
  for(const a of [m-.28,m+.28])box(dark,a,n,y+.769,.039,.037,1.551)
  box(dark,m,n,y+.853,.595,.067,1.379)
  surface(m,n-.041,y+.853,.541,1.329,c=>{
    c.fillStyle='#eee7db';c.fillRect(0,0,.541,1.329)
    for(const [i,label] of ['오징어회','광어물회','가리비','모둠회'].entries()){
      const a=i%2?.335:.207,b=.186+i*.314
      c.fillStyle=i%2?'#b24936':'#68606a';c.beginPath();c.ellipse(a,b,.171,.144,0,0,7);c.fill()
      for(let j=0;j<61;j++){
        const p=k.random()*6.28,r=k.random()*.119
        c.fillStyle=['#f3aaa1','#c8be93','#efd4bf','#636c37'][j%4]
        c.fillRect(a+r*Math.cos(p),b+r*Math.sin(p),.036,.012)
      }
      t(c,label,.542-a,b-.056,.068,.314,ink)
    }
  },1,1,537)
}
export function squidStreet(k:RowKit,s:RowKit){
  seafood(k,core,w+.402);seafood(s,-.399,8.811,true)
  hong(k,core+.54,w+.342);hong(s,-.341,4.911);hong(k,0,core+.066,true)
  const {box,dark,red:scarlet,lettering:t,surface}=k
  box(dark,2.164,-.697,y+5.941,.156,1.434,5.176)
  for(const sign of [-1,1])surface(2.164+sign*.085,-.711,y+5.941,1.411,5.155,c=>{
    c.fillStyle=white;c.fillRect(0,0,1.411,5.155);c.fillStyle=red;c.fillRect(0,0,1.411,2.218)
    for(const [i,v] of [...'홍콩반점'].entries())t(c,v,.71,.313+i*.517,.436,.548,white)
    for(const [i,v] of ['오','징','어','나','라'].entries())t(c,v,.709,2.519+i*.579,.546,.865,i<3?red:green)
  }).rotation.y=sign*Math.PI/2
  box(scarlet,.255,-.361,y+.978,.365,.385,1.961)
  surface(.255,-.563,y+.978,.351,1.935,c=>{
    c.fillStyle=red;c.fillRect(0,0,.351,1.935)
    for(const [i,v] of ['홍','콩','반','점','2F'].entries())t(c,v,.175,.274+i*.341,.241,.308,white)
  })
  surface(1.672,-.022,y+2.405,.309,.194,c=>{
    c.fillStyle='#193052';c.fillRect(0,0,.309,.194);t(c,'6',.154,.105,.119,.207,white)
  })
  for(const [m,u,b] of [[k,1.013,3.739],[s,6.186,6.768],[s,9.33,3.218]] as const){
    m.box(m.ivory,u,-.289,y+b,.934,.491,.654)
    m.surface(u,-.543,y+b,.92,.638,c=>{
      m.gradient(c,.92,.638,'#ddd8cf','#aaa69d')
      c.fillStyle='#38424a';c.beginPath();c.arc(.323,.321,.264,0,7);c.fill()
      c.strokeStyle='#aaa9a9';c.lineWidth=.011
      for(let j=1;j<16;j++){c.beginPath();c.arc(.323,.321,.017*j,0,7);c.stroke()}
      t(c,'LG',.744,.135,.087,.16,red)
    })
    for(const a of [u-.359,u+.359])m.box(m.slate,a,-.275,y+b-.365,.051,.591,.066)
  }
  for(const a of [2.559,3.134,6.788]){
    const [u,d]=pole,dist=Math.hypot(u-a,d)
    for(let i=0;i<10;i++){
      const height=(j:number)=>y+7.446-.153*j-.586*Math.sin(Math.PI*j/10)
      const f=(i+.5)/10,h=height(i+1)-height(i)
      k.f.box(dark,u+(a-u)*f,(height(i+1)+height(i))/2,-d*(1-f),
        Math.hypot(dist/10,h)+.005,.018,.018,Math.atan2(-d,a-u),Math.atan2(h,dist/10))
    }
  }
  awnings(k,s);equipment(k,s)
}
