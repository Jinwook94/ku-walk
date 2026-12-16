import type { Group } from 'three'
import { createRowKit } from './ku-anam138'
import { mkBollards,mkCabinets,mkFrame,mkGrade,mkName } from './ku-mk-layout'

export function addMk(world:Group){
  const k=createRowKit(world,mkFrame)
  const {box,round,paint,glass,slate,dark,ivory,silver,grey,green,surface,lettering,gradient,random}=k
  k.g.name=mkName
  const ash=paint('#bdb6aa'),limestone=paint('#d3cec5'),pearl=paint('#edece7'),clay=paint('#b05f45')
  const shadow=paint('#43444b'),sky=paint('#587683'),frost=paint('#8f9fa5'),orange=paint('#e3662e')
  const y=29.99
  function sign(u:number,d:number,h:number,w:number,l:number,text:string,bg:string,ink:string){
    surface(u,d,h,w,l,c=>{
      gradient(c,w,l,bg,bg)
      lettering(c,text,w*.5,l*.5,l*.69,w*.93,ink)
    })
  }
  function windowBay(u:number,d:number,h:number,w:number,l:number,n:number,blinds=false){
    box(dark,u,d-.034,h,w+.12,.112,l+.12)
    box(blinds?frost:sky,u,d-.097,h,w,.033,l)
    if(blinds){
      for(let i=0;i<Math.floor(w/.12);i++)box(i%4?ash:silver,u-w/2+.06+i*.12,d-.119,h+.11,.104,.022,l-.27)
    }else if(l<3){
      const tint=random()>.45?shadow:slate
      for(let j=0;j<6;j++){
        const width=w/6,height=(.17+random()*.36)*l
        box(tint,u-w/2+(j+.5)*width,d-.123,h-l/2+height/2,width,.027,height)
      }
    }
    box(glass,u,d-.151,h,w,.032,l)
    if(!blinds && l<3){
      surface(u,d-.17,h,w,l,c=>{
        gradient(c,w,l,'#b8d6df','#43565c')
        for(let i=0;i<47;i++){
          const x=random()*w,top=l*(.3+random()*.53)
          c.fillStyle=i%2?'#40484c66':'#8b999a66'
          c.fillRect(x,top,.13+random()*.42,l-top)
        }
        for(let i=0;i<170;i++){
          c.fillStyle=i%2?'#202c2494':'#2d402b6b'
          c.beginPath();c.arc(random()*w,(.23+random()*.73)*l,.03+random()*.126,0,2*Math.PI);c.fill()
        }
        c.fillStyle='#f3f0e6a2'
        c.fillRect(0,l*.72,w,.041)
      },.46)
    }
    for(let i=0;i<=n;i++)box(shadow,u-w/2+i*w/n,d-.184,h,.058,.106,l+.072)
    for(const v of [-l/2,l/2,-l/2+.337])box(shadow,u,d-.18,h+v,w,.085,.046)
    box(silver,u,d-.18,h-l/2-.075,w+.16,.256,.075)
  }
  // Six storeys. The street volume projects 3.91 m ahead of the stair tower.
  box(ash,5.36,10.8,y+9.32,10.72,21.6,20.06)
  box(ash,15.81,9.99,y+9.26,10.18,12.16,19.92)
  box(ash,12.42,18.85,y+8.72,3.4,5.58,18.81)
  for(let i=0;i<7;i++)for(let j=0;j<5;j++)
    box((i+j)%2?ash:limestone,(i+.5)*10.72/7,-.063,y+.3+j*.82,1.523,.136,.795)
  for(const u of [2.98,7.74])windowBay(u,-.12,y+1.69,3.72,3.04,3,true)
  for(const u of [.46,10.26])round(limestone,u,0,y+5.08,.39,2.54)
  windowBay(5.36,0,y+5.13,8.91,2.19,7,true)
  const levels=[8.38,11.57,14.76]
  for(let j=0;j<12;j++)for(let i=0;i<8;i++)
    box(limestone,(i+.5)*1.34,-.031,y+6.91+j*.798,1.329,.087,.786)
  for(const h of levels)for(const u of [1.63,4.12,6.6,9.09]){
    windowBay(u,-.086,y+h,1.37,1.79,1,random()>.66)
    box(ash,u,-.111,y+h+1,1.54,.223,.106)
  }
  for(const h of [3.84,6.45,16.16,19.42])box(limestone,5.36,10.56,y+h,11,21.93,.201)
  windowBay(5.36,0,y+17.84,9.63,1.86,8)
  for(const u of [0,10.72]){
    for(const h of [5.08,...levels,17.84]){
      const len=h===5.08?3.63:1.41
      for(const d of (h===5.08?[1.96]:[2.11,6.3,10.47,14.76,18.77])){
        if(u>0 && d>3)continue
        const x=u===0?-.044:10.764
        box(shadow,x,d,y+h,.088,len+.12,1.9)
        box(sky,x+(u===0?-.061:.061),d,y+h,.061,len,1.76)
        box(silver,x,d,y+h-.93,.28,len+.21,.089)
      }
    }
  }
  for(let j=0;j<36;j++)for(let i=0;i<4;i++)
    box(clay,18.46+i*.612,3.861,y+.25+j*.516,.604,.152,.506)
  windowBay(14.37,3.88,y+10.14,7.07,14.1,6)
  for(let j=0;j<15;j++)box(shadow,14.37,3.665,y+3.23+j*.98,7.21,.093,.069)
  for(const h of [4.6,7.86,11.1,14.36]){
    box(silver,14.37,3.668,y+h,7.1,.083,.186)
    for(let j=0;j<6;j++)box(grey,11.44+j*.32,3.646,y+h+.157*j,.32,.083,.111)
  }
  box(pearl,15.82,9.92,y+19.21,10.48,12.44,.227)
  box(dark,14.03,3.81,y+1.31,6.43,.25,3.19)
  for(let j=0;j<4;j++)windowBay(11.86+j*1.42,3.57,y+1.22,1.36,2.73,1)
  for(const x of [13.87,14.13])box(silver,x,3.291,y+1.12,.052,.082,.627)
  for(const x of [11.86,13.28,14.7,16.12]){
    box(silver,x,3.344,y+.01,1.4,.08,.22)
    box(silver,x,3.344,y+2.15,1.4,.08,.071)
    box(ash,x,3.325,y+1.01,1.4,.04,.11)
  }
  for(const x of [11.65,16.36]){
    box(pearl,x,3.27,y+1.43,.42,.046,.572)
    for(let j=0;j<6;j++)box(slate,x,3.233,y+1.59-.06*j,.334,.024,.024)
  }
  box(limestone,14.44,3.22,y+3.14,7.56,1.55,.73)
  box(limestone,17.87,3.23,y+1.31,.69,1.49,3.43)
  sign(15.83,2.427,y+3.16,3.71,.38,mkName,'#bfb8a7','#fffdf4')
  sign(17.88,2.465,y+2.09,.502,.357,'108','#283a62','white')
  round(slate,17.67,3.48,y+.14,.292,.66)
  for(let i=0;i<23;i++)box(green,17.67+random()*.49-.245,3.48+random()*.44-.22,y+.65+random()*.38,.31,.29,.37)
  // White three-storey neighbour at 110. The plaque text is partly obscured.
  box(pearl,-5.105,5.2,y+4.79,8.29,10.4,10.22)
  for(let j=0;j<29;j++)box(limestone,-5.105,-.022,y+.324+j*.328,8.29,.051,.024)
  for(const h of [4.97,8.23]){
    windowBay(-6.22,0,y+h,5.37,2.03,2)
    windowBay(-2.36,0,y+h,1.97,2.03,2,true)
  }
  box(pearl,-5.12,5,y+9.97,8.58,10.86,.155)
  windowBay(-6.02,0,y+1.48,5.78,2.76,3)
  box(silver,-6.02,-.21,y+2.49,5.78,.083,.053)
  sign(-9,-.17,y+2.18,.437,.289,'110','#344368','white')
  sign(-3.66,-.173,y+3.1,1.22,.34,'APUE','#edede8','#222')
  for(let j=0;j<4;j++)box(dark,-1.98,-.09,y+1.16+j*.277,1.12,.12,.148)
  // Paving, the entry court and the utility strip.
  const paving=['#acaaa2','#a2a09b','#b4b1ac','#9a9999'].map(c=>paint(c))
  for(let j=0;j<18;j++)for(let i=0;i<60;i++){
    if(j>=10 && i<40)continue
    const u=-9.25+(i+.5)*.501,d=j<10?(j-9.5)*.542:(j-9.5)*.49
    const m=j===6?k.gold:paving[Math.floor(random()*4)]
    box(m,u,d,mkGrade(u,d)-.347,.498,j<10?.539:.487,.694,u<0?0:u<10?-.047:.016)
  }
  for(const u of mkBollards){
    const h=mkGrade(u,-.42)
    round(orange,u,-.42,h+.334,.046,.668)
    for(const t of [.41,.56])round(pearl,u,-.42,h+t,.048,.074)
  }
  for(const u of mkCabinets){
    const h=mkGrade(u,-4.4)
    box(grey,u,-4.4,h+.123,1.49,.94,.246)
    box(silver,u,-4.4,h+.748,1.403,.85,1.155)
    box(ash,u,-4.4,h+1.341,1.51,.941,.082)
    box(sky,u,-4.84,h+.834,1.4,.035,.173)
    for(let j=0;j<13;j++)box(slate,u-.61+.101*j,-4.841,h+.359,.032,.041,.149)
  }
  const poleY=mkGrade(10.05,-4.4)
  round(grey,10.05,-4.4,poleY+1.99,.096,3.98)
  surface(10.05,-4.55,poleY+3.12,1.32,1.38,c=>{
    gradient(c,1.32,1.38,'#2463a9','#1b639a')
    lettering(c,'380m앞 제1제기교',.66,.147,.174,1.23,'white')
    c.fillStyle='#f1eee6'
    c.fillRect(.042,.29,.583,.542)
    c.fillRect(.664,.29,.61,.542)
    c.fillRect(.034,1.081,1.252,.25)
    lettering(c,'총중량32t',.333,.443,.154,.55,'#af2732')
    lettering(c,'축하중10t',.333,.686,.151,.55,'#252a38')
    for(const [i,t] of ['높이 4.0m','길이 16.7m','폭 2.5m'].entries())
      lettering(c,t,.97,.394+i*.168,.123,.55,'#26354b')
    lettering(c,'위 기준 초과차량 제한',.66,.948,.134,1.21,'white')
    lettering(c,'32톤 제한',.66,1.218,.217,1.18,'#202128')
  })
  for(const u of [-7,-1.5,3.82])for(let j=0;j<42;j++){
    const x=u+random()*3.31-1.66,d=-4.56+random()*.91-.46,h=.16+random()*.35
    box(j%3?green:ivory,x,d,mkGrade(x,d)+h*.5,.038,.086,h,random()-.5)
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
