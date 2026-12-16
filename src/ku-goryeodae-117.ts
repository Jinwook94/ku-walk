import { drawSealWorkshop } from './ku-seal-workshop'
import { sideGate,sideGateLevel } from './ku-anam-south-walk'
import type { RowKit } from './ku-anam138'
import { sealFrame,cafeFront,cafeFloor,sealTop,sealSign,sealBeds,sealPaving,sealPoint } from './ku-goryeodae-117-layout'

export function addSealRow(k:RowKit){
  const {box,round,surface,paint,lettering,gradient,random,ivory,grey,silver,dark,slate,wood,glass,lamp,gold}=k
  const porcelain=paint('#e6e3e0'),cream=paint('#fff4de'),stone=paint('#b9a48e')
  const teak=paint('#493331'),jade=paint('#537975'),shade=paint('#334d51'),bronze=paint('#795637')
  function label(u:number,d:number,y:number,w:number,h:number,bg:string,text:string,color:string,size=h*.7){
    surface(u,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w/2,h*.51,size,w*.925,color)
    })
  }
  function pane(u:number,y:number,w:number,h:number,n:number,blind=false){
    box(slate,u,-.047,y,w+.1,.116,h+.1)
    box(shade,u,-.115,y,w,.04,h)
    if(blind)for(let j=0;j<w/.079-1;j++)box(j%2?jade:grey,u-w/2+.04+j*.079,-.14,y-.064,.059,.021,h-.14)
    box(glass,u,-.158,y,w,.025,h)
    surface(u,-.173,y,w,h,c=>{
      gradient(c,w,h,'#91bccc','#475456')
      for(let i=0;i<17;i++){
        const x=random()*w,top=random()*h*.32+h*.43,bw=.19+random()*.45
        c.fillStyle='#3644499c';c.fillRect(x,top,bw,h-top)
        c.fillStyle='#cadfe264'
        for(let j=top+.04;j<h;j+=.115)c.fillRect(x,j,bw,.037)
      }
      for(let i=0;i<90;i++){
        c.fillStyle=i%2?'#2c432b55':'#384a3988'
        c.beginPath();c.arc(random()*w,random()*.48*h+.56*h,.04+random()*.13,0,Math.PI*2);c.fill()
      }
    },blind?.24:.52)
    for(let i=0;i<=n;i++)box(silver,u-w/2+i*w/n,-.182,y,.05,.052,h)
    for(const s of [-1,1])box(silver,u,-.18,y+s*h/2,w+.09,.064,.054)
    box(grey,u,-.165,y-h/2-.055,w+.2,.24,.065)
  }
  const a=25.7
  box(stone,3.54,3.015,a+4.96,7.08,6.03,10.86)
  box(slate,3.54,3.015,a+10.44,7.22,6.21,.11)
  for(const h of [3.18,6.61,9.92])box(grey,3.54,3,a+h,7.15,6.21,.133)
  for(const h of [4.9,8.27])pane(3.14,a+h,4.95,2.14,1,true)
  pane(2.42,a+1.41,3.56,2.57,2)
  pane(4.78,a+1.41,1.08,2.57,1)
  box(silver,2.98,-.237,a+1.08,4.73,.047,.063)
  box(dark,5.47,-.11,a+1.32,.18,.14,.37)
  for(let i=0;i<9;i++)box(cream,2.93,-.13-i*.08,a+2.95-i*.037,5.28,.091,.071)
  box(grey,2.99,-.24,a-.11,5.24,.48,.22)
  label(.34,-.122,a+2.13,.46,.31,'#293a58','115','white')
  box(grey,8.01,2.99,a+.92,1.84,5.98,2.32)
  for(let i=0;i<19;i++)box(silver,7.14+i*.096,-.034,a+1.02,.029,.09,2)
  for(const h of [.02,1.4,2])box(silver,8,-.05,a+h,1.87,.11,.065)
  for(let j=0;j<17;j++){
    const t=(j-8)*Math.PI/17,u=8.01+.878*Math.sin(t),y=a+2.09+.878*Math.cos(t)
    box(jade,u,2.85,y,.178,5.93,.056,-t)
    for(const d of [-.121,1.39,2.9,4.41,5.8])box(silver,u,d,y+.02,.181,.044,.071,-t)
  }
  const b=cafeFloor
  drawSealWorkshop(k)
  label(9.47,-.103,b+2.02,.44,.28,'#273650','117','#fff')
  surface(10.52,-.19,b+2.75,2.83,.82,c=>{
    gradient(c,2.83,.82,'#202644','#0e1525')
    lettering(c,'高 麗 印 章',1.415,.296,.51,2.73,'#ffcc45')
    lettering(c,'도장전문   923-0422',1.415,.689,.195,2.61,'#f8f5ec')
  })
  box(slate,14,2.22,b+9.67,9.64,4.44,7.06)
  for(let i=0;i<8;i++)for(let j=0;j<10;j++)
    if(j>2 || i<3)box(porcelain,9.18+(i+.5)*1.19,-.016,b+3.14+(j+.5)*1.01,1.179,.043,.998)
  box(silver,13.94,2.19,b+13.24,9.68,4.59,.112)
  for(let i=0;i<3;i++){
    const y=b+4.55+i*3.32
    pane(10.27,y,1.11,1.54,2)
    if(i){
      pane(13.87,y,2.39,1.56,2)
      pane(17.07,y,2.21,1.56,2)
    }
  }
  box(glass,15.39,-.152,b+4.45,6.02,.046,1.71)
  for(let j=0;j<=6;j++)box(silver,12.38+j*6.02/6,-.191,b+4.45,.04,.052,1.72)
  for(const h of [3.562,5.326])box(slate,15.39,-.156,b+h,6.093,.199,.076)
  for(const h of [3.367,5.65])box(porcelain,15.47,-.017,b+h,6.477,.064,.536)
  for(const h of [3.96,4.61,5.05])box(silver,15.39,-.218,b+h,6.04,.055,.034)
  surface(14.95,-.27,b+4.43,2.43,1.01,c=>{
    gradient(c,2.43,1.01,'#fafafa','#dbd8d2')
    lettering(c,'고려인장',1.215,.289,.49,2.17,'#ca2c3b')
    lettering(c,'수제 도장 전문',1.215,.784,.29,2.18,'#171b20')
  })
  label(17.98,-.29,b+4.34,1.04,1.65,'#f4eee6','','white')
  for(const [i,t] of ['도 장','열 쇠'].entries())label(17.98,-.31,b+4.92-i*.57,1.01,.53,'#f4eee6',t,'#bc222b')
  label(17.98,-.31,b+3.78,1.04,.42,'#252458','고려인장','white')
  for(let i=0;i<11;i++)box(i%3?bronze:teak,16.37+i*.221,-.26,b+5.87,.218,.54,.79+random()*.28)
  label(17.49,-.548,b+5.7,2.17,.31,'#583c2b','고 려 인 장','#ffd793')
  // Raised timber deck, open door and service hatch.
  box(teak,15.285,1.93,b-.31,6.83,5.02,.62)
  box(wood,14.485,-.747,b-.269,1.61,.335,.286)
  for(let j=0;j<39;j++)box(wood,11.96+j*.174,-.584,b-.148,.012,.013,.292)
  for(const u of [11.925,18.645])box(cream,u,2.22,b+1.46,.11,4.44,2.92)
  box(cream,15.29,4.37,b+1.52,6.81,.14,3.04)
  const soffit=b+2.46,slab=sealTop-.13-soffit
  box(cream,15.29,2.21,soffit+slab/2,6.83,4.46,slab)
  box(cream,15.29,-.08,b+2.94,6.83,.28,1.09)
  box(cream,12.88,0,b+.466,1.91,.16,.932)
  box(cream,12.11,0,b+1.59,.37,.16,1.69)
  box(glass,13.04,0,b+1.66,1.44,.05,1.48)
  box(wood,13.04,-.092,b+.937,1.59,.3,.062)
  for(const u of [13.82,15.137,16.87,18.54])box(silver,u,0,b+1.22,.115,.135,2.44)
  box(glass,16.82,0,b+1.22,3.37,.063,2.44)
  box(ivory,16.82,-.049,b+.77,3.37,.042,.34)
  box(glass,13.875,.591,b+1.19,.044,1.17,2.38)
  box(silver,13.875,1.163,b+1.19,.067,.066,2.38)
  box(gold,13.952,1.07,b+1.14,.046,.05,.54)
  box(ivory,15.29,-.68,b+2.47,6.91,1.46,.092)
  box(cream,15.29,-1.396,b+2.424,6.91,.053,.15)
  box(cream,17.84,-.38,b+2.92,1.73,.43,.428)
  label(17.84,-.604,b+2.92,1.73,.428,'#fff6ed','RuFFoFF','#b94729',.28)
  for(const {left,right,near,far} of cafeFront.plan.obstacles){
    const u=(left+right)/2,d=(near+far)/2,h=left>16?.73:1.02
    box(left>16?wood:ivory,u,d,b+h/2,right-left,far-near,h)
    box(cream,u,d,b+h,right-left+.04,far-near+.04,.056)
  }
  for(const u of [13,15.28,17.56]){
    box(lamp,u,2.13,b+2.445,1.35,.15,.034)
    label(u,4.275,b+1.8,1.63,.83,'#45261d',u===13?'COFFEE':u===15.28?'RuFFoFF':'DESSERT','#fff0d4',.225)
  }
  box(silver,13.32,3.69,b+1.34,1.24,.71,.58)
  for(let j=0;j<12;j++)round(j%3?cream:wood,14.36+j*.307,3.74,b+1.18,.105,.276)
  for(let j=0;j<2;j++)label(12.68+j*.657,-.054,b+1.68,.57,.76,'#772e20',j?'LATTE':'COFFEE','#ffddbd',.129)
  // Sidewalk bricks follow the westward grade. Keep the two approach lines clear.
  const tints=['#a69f92','#989392','#aba39b','#b3ada4','#aa9384'].map(v=>paint(v))
  for(let j=0;j<15;j++)for(let i=0;i<62;i++){
    const u=(i+.5)*18.7/62,d=-(j+.5)*4.55/15
    const y=sealPaving(...sealPoint(u,d))!
    if(u>=11.87 && (d>-.58 || (d>-.91 && u>=13.68 && u<=15.29)))continue
    box(tints[Math.floor(random()*5)],u,d,y-.11,.299,.3,.22,u<10?-.073:0)
  }
  const yAt=(u:number)=>sealPaving(...sealPoint(u,-4.2))!
  for(let i=0;i<11;i++){
    const u=(i+.5)*1.7
    box(silver,u,-4.44,yAt(u)-.069,1.704,.21,.158,u<10?-.073:0)
    for(const y of [.14,.94])box(grey,u,-4.23,yAt(u)+y,1.72,.061,.059,u<10?-.073:0)
    for(let j=0;j<10;j++){
      const x=u-.85+j*.17
      box(grey,x,-4.23,yAt(x)+.53,j?.026:.062,.047,j?.8:1.06)
    }
  }
  const heather=[paint('#607338'),paint('#5a5526'),paint('#473229'),paint('#75834b')]
  for(const x of sealBeds){
    box(teak,x,-3.52,yAt(x)+.013,3.24,.89,.064,-.073*Number(x<10))
    for(const d of [-3.06,-3.98])box(grey,x,d,yAt(x)+.054,3.24,.075,.11,-.073*Number(x<10))
    for(let i=0;i<123;i++){
      const t=x+3*(random()-.5),h=.07+random()*.21
      box(heather[i%4],t,-3.88+random()*.72,yAt(t)+.05+h/2,.047,.054,h,random()-.5)
    }
  }
  addSideGate(k)
  const u=sealSign
  round(silver,u,-4.19,yAt(u)+2.42,.082,4.94)
  surface(u,-4.29,yAt(u)+3.31,1.01,3.06,c=>{
    for(const [i,t] of ['자전거','주차금지','50'].entries()){
      const y=i+.52
      c.beginPath()
      if(i===0){c.moveTo(.5,.05);c.lineTo(.05,.9);c.lineTo(.95,.9);c.closePath()}
      else c.arc(.505,y,.436,0,2*Math.PI)
      c.fillStyle=i===1?'#1358aa':i===2?'white':'#ffdd6e';c.fill()
      c.lineWidth=.073;c.strokeStyle='#cb2321';c.stroke()
      if(i===0){
        c.strokeStyle='#222';c.lineWidth=.026
        for(const x of [.364,.64]){c.beginPath();c.arc(x,.693,.096,0,2*Math.PI);c.stroke()}
        c.beginPath();c.moveTo(.364,.693);c.lineTo(.47,.542);c.lineTo(.544,.693);c.closePath()
        c.moveTo(.544,.693);c.lineTo(.599,.536);c.lineTo(.64,.693)
        c.moveTo(.599,.536);c.lineTo(.571,.481);c.lineTo(.651,.481)
        c.moveTo(.47,.542);c.lineTo(.445,.492);c.lineTo(.393,.492);c.stroke()
      }else lettering(c,t,.505,y,i===2?.52:.158,.72,i===1?'white':'black')
    }
  },.999)
}

function addSideGate(k:RowKit){
  const {box,paint,grey,silver,slate,random}=k
  const {x,base,run,count,landing,end}=sideGate
  const mid=x-sealFrame.x
  const rock=['#b3afa5','#aba498','#bdb8ae','#c5bdb2'].map(c=>paint(c))
  const block=()=>rock[Math.floor(random()*rock.length)]
  for(let i=0;i<10;i++)for(let j=0;j<8;j++)
    box(block(),18.955+i*.508,-.254-j*.507,base-.133,.505,.504,.266)
  const yellow=paint('#e7ae29')
  for(let i=0;i<7;i++){
    const u=mid-.9+i*.3
    box(yellow,u,-.27,base+.009,.294,.3,.018)
    for(let j=0;j<4;j++)for(let l=0;l<4;l++)
      box(yellow,u-.107+j*.071,-.376+l*.071,base+.023,.032,.032,.016)
  }
  for(let j=0;j<count;j++){
    const d=(j+.5)*run,y=sideGateLevel(d)
    box(block(),mid,d,y-.751,2.46,run,1.502)
    box(silver,mid,d-run/2+.024,y-.021,2.45,.051,.05)
  }
  box(rock[2],mid,(landing+count*run)/2,sideGateLevel(landing)-.75,2.46,landing-count*run,1.5)
  const stride=(end-landing)/32
  for(let j=0;j<32;j++){
    const d=landing+(j+.5)*stride
    box(rock[1],mid,d,sideGateLevel(d)-.74,2.46,stride+.002,1.48)
  }
  for(const side of [-1,1]){
    const u=mid+side*1.398
    for(let i=0;i<18;i++){
      const d=(i+.5)*end/18
      box(block(),u,d,sideGateLevel(d)-.63,.369,end/18-.006,1.81)
    }
    for(let i=0;i<18;i++)for(let j=0;j<2;j++)
      box(block(),u+(j-.5)*.307,2.84,base+.108+i*.215,.301,.622,.209)
    for(const h of [2.55,3.89])box(rock[2],u,2.84,base+h,.738,.738,.128)
    box(slate,u,2.84,base+3.99,.48,.48,.083)
  }
  box(grey,mid-2.46,2.22,base+.42,1.94,4.44,.86)
  const hedge=['#264326','#46602e','#384e24'].map(c=>paint(c))
  for(let i=0;i<13;i++)for(let j=0;j<24;j++){
    const h=.4+random()*.22+Math.min(.85,j*.14)
    box(hedge[(i+j)%3],mid-3.33+i*.15,.13+j*.181,base+.79+h/2,.179,.225,h)
  }
  for(const h of [.19,.95])box(grey,mid-.875,-3.982,base+h,5.07,.06,.05)
  for(let j=0;j<=30;j++)box(grey,18.76+j*.163,-3.982,base+.55,.036,.048,.84)
}
