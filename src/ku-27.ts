import {draw25,drawDongne} from './ku-27-mom'
import {drawDining27} from './ku-27-dining'
import {houses27} from './ku-27-houses'
import {drawLaundry,drawHanlim,drawPaleStone} from './ku-27-hill'
import {drawTea} from './ku-27-tea'
import {drawSideDrive} from './ku-27-tea-signs'
import {drawBridge} from './ku-27-phoya'
import {northBend} from './ku-27-bend'
import {drawMalaStair} from './ku-27-mala'
import {crossAlley} from './ku-27-alley'
import {drawFlower,drawBanhShutter,drawMilkCountry,drawCheolnam,drawSeven} from './ku-27-corners'
import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'

export function draw27(k:RowKit,unit:Unit){
  const {front,w,depth:d,finish,bg,ink,label,upper,awning,use,floors}=unit
  if(label==='짜오차이족발덮밥')return draw25(k)
  if(label==='동네')return drawDongne(k,unit)
  if(drawDining27(k,unit))return
  if(houses27(k,unit))return
  if(use==='laundry')return drawLaundry(k,unit)
  if(label==='한림타워 · 어흥식당')return drawHanlim(k,unit)
  if(label==='북측 석재 건물')return drawPaleStone(k,unit)
  if(label==='Cafe BYEOLCHAE')return drawTea(k)
  if(label==='주유소')return drawSideDrive(k)
  if(label==='BE:BRIDGE')return drawBridge(k,unit)
  if(label==='퍼니펀플스방')return // shares the stone shell and stairwell with BE:BRIDGE
  if(northBend(k,unit))return
  if(use==='stairs')return drawMalaStair(k,unit)
  if(use==='flowers')return drawFlower(k,unit)
  if(label==='BÁNH MÌ 362 TAKE OUT')return drawBanhShutter(k,unit)
  if(label==='MILK COUNTRY')return drawMilkCountry(k,unit)
  if(use==='market')return drawSeven(k,unit)
  if(label==='철남')return drawCheolnam(k,unit)
  const {box,paint,glass,slate,ivory,silver,wood,grey,dark,lamp,green,gold,leaf,surface,lettering,random}=k
  const y=front.base,h=unit.building[0],m=w/2,wall=paint(finish),frame=paint('#252323')
  const brick=['#8b493a','#67423c','#ae6945'].includes(finish)
  const home=use==='home',garage=use==='garage'
  const pane=paint(brick?'#344041':'#43535e'),shade=paint('#80756a')
  const {doorLeft:l,doorRight:r}=front.plan
  function sign(text:string,x:number,z:number,a:number,width:number,height:number,color=bg,font=ink,subtitle=''){
    box(frame,x,z+.075,y+a,width,.13,height)
    surface(x,z,y+a,width,height,c=>{
      k.gradient(c,width,height,color,color)
      lettering(c,text,width/2,height*(subtitle?.38:.51),Math.min(.6,height*(subtitle?.53:.67)),width*.94,font)
      if(subtitle)lettering(c,subtitle,width/2,height*.814,height*.19,width*.87,font)
    },1,1,116)
  }
  // Keep the reveal and the leaves outside the clear opening used by StreetMotion.
  box(wall,m,d/2,y+(h+2.68)/2,w,d,h-2.68)
  box(slate,m,d/2,y+h,w+.16,d+.16,.15)
  box(wall,m,d/2,y+h+.14,w,.18,.31)
  box(ivory,m,d/2,y-.81,w,d,1.62)
  box(wall,m,d-.074,y+1.36,w,.148,2.72)
  for(const x of [.067,w-.067])box(wall,x,d/2,y+1.35,.134,d,2.7)
  // Staggered brick courses or sawn stone panels, with per-block weathering.
  const high=h-3.54
  function cladding(c:CanvasRenderingContext2D,w:number){
    c.fillStyle=brick?'#90796d':'#998e84';c.fillRect(0,0,w,high)
    const bh=brick?.089:.77,bw=brick?.246:1.26
    for(let j=0;j<high/bh;j++)for(let i=0;i<=w/bw+1;i++){
      const x=bw*(i-(brick&&j%2?.5:0)),z=j*bh
      c.fillStyle=finish;c.fillRect(x,z,bw-.012,bh-.01)
      c.fillStyle='rgba(25,21,23,'+(.14+random()*(brick?.33:.08))+')'
      c.fillRect(x,z,bw-.012,bh-.01)
    }
  }
  if(high>.3){
    surface(m,-.009,y+3.54+high/2,w,high,c=>cladding(c,w),1,1,brick?54:24)
    for(const edge of [0,w]){
      const mesh=surface(edge===0?-.012:w+.012,d/2,y+3.54+high/2,d,high,c=>cladding(c,d),1,1,brick?47:21)
      mesh.rotation.y=edge===0?-Math.PI/2:Math.PI/2
    }
  }
  const spine=label==='청암원룸'?1.18:label==='시시마라탕' ? .83 : -1
  if(spine>0){
    const blueGlass=paint('#52768e'),sill=label==='시시마라탕'?4.13:3.3,rise=h-sill+.07
    const width=1.49
    box(frame,spine,-.22,y+sill+rise/2,width+.12,.48,rise)
    for(let i=0;i<(floors-1)*2;i++){
      const pitch=rise/((floors-1)*2),a=y+sill+(i+.5)*pitch
      box(blueGlass,spine,-.48,a,width,.09,pitch-.07)
      box(silver,spine,-.54,a+pitch/2,width+.1,.07,.043)
    }
    box(slate,spine,-.29,y+h+.18,width+.25,1.02,.18)
  }
  const bays=Math.max(2,Math.round(w/(home?3.65:2.74)))
  const ribbon=label==='동동 냉면.돈까스'
  for(let j=1;j<floors;j++){
    const base=y+3.55+(j-1)*3.08
    const broad=label==='청암원룸'&&j<3||(ribbon&&j===1)||label==='동동 냉면.돈까스'
    const span=w/bays
    for(let i=0;i<bays;i++){
      const x=(i+.5)*span
      if(spine>0&&Math.abs(spine-x)<1.01)continue
      const width=span*(broad?.964:home?.52:.68)
      const height=broad?1.94:1.32
      const a=base+1.55
      box(frame,x,-.052,a,width+.12,.087,height+.13)
      box(pane,x,-.104,a,width,.031,height)
      if(random()>.55)box(shade,x-width*.24,-.129,a+.04,width*.43,.025,height-.09)
      box(dark,x,-.144,a,.045,.05,height)
      box(silver,x,-.12,a-height/2-.076,width+.24,.25,.07)
      if(!(j===1&&['철판 볶음밥','시시마라탕'].includes(label))&&(home||random()>.75)){
        box(ivory,x,-.225,a-height/2-.45,.74,.4,.48)
        for(let b=0;b<6;b++)box(grey,x-.063,-.429,a-height/2-.61+b*.062,.49,.02,.023)
      }
    }
    for(const x of [-.03,w+.03])for(let t=1.7;t<d;t+=3.25){
      box(frame,x,t,base+1.47,.11,1.51,1.5)
      const outside=x<0?-.098:w+.098
      box(pane,outside,t,base+1.47,.035,1.37,1.36)
      box(silver,outside,t,base+.704,.24,1.71,.072)
      box(grey,outside,t,base+1.47,.074,.036,1.37)
      if(random()>.4)box(shade,outside,t-.34,base+1.62,.044,.62,1.03)
      box(slate,outside,t,base+1.98,.069,1.39,.027)
    }
  }
  for(const x of [.12,w-.12])box(grey,x,-.09,y+h*.5,.073,.098,h)
  if(crossAlley(k,unit))return
  if(garage||home){
    box(garage?dark:wall,m,.04,y+1.35,w,.1,2.71)
    if(garage&&label.includes('차고')){
      for(let i=0;i<24;i++)box(label.includes('줄무늬')&&i%6===2?gold:silver,m,-.05,y+.06+i*.108,w-.27,.07,.099)
    }else{
      for(const x of [m-.49,m+.49]){
        box(pane,x,-.06,y+1.24,.94,.08,2.39)
        box(silver,x,-.125,y+1.02,.038,.06,.68)
      }
      if(home)for(const x of [1,w-1]){
        box(grey,x,-.29,y+.25,1.66,.55,.49)
        for(let i=0;i<12;i++)box(i%2?leaf:green,x+random()*1.39-.7,-.28,y+.56+random()*.33,.31,.42,.39)
      }
    }
    if((home&&!label.includes('주택')&&label!=='청암원룸'))sign(label,m,-.24,2.84,3.18,.59)
    if(label==='청암원룸'){
      box(wall,m,-.56,y+2.52,4.17,1.33,.43)
      sign(label,m,-1.243,2.54,3.83,.52,finish,'#403b2b')
      for(const x of [m-1.84,m+1.84])box(wall,x,-.56,y+1.14,.21,.21,2.29)
    }
    if(awning)box(paint(awning),m,-.47,y+2.62,w,.99,.13)
    return
  }
  const trim=use==='cafe'?wood:frame
  for(const [a,b] of [[.1,l],[r,w-.1]]){
    box(glass,(a+b)/2,.04,y+1.4,b-a,.035,2.54)
    box(trim,(a+b)/2,0,y+.16,b-a,.14,.32)
    for(const z of [.34,1.15,2.6])box(trim,(a+b)/2,-.02,y+z,b-a,.09,.043)
    const n=Math.ceil((b-a)/1.44)
    for(let i=0;i<=n;i++)box(trim,a+(b-a)*i/n,0,y+1.32,.059,.12,2.65)
  }
  box(glass,r-.041,.62,y+1.24,.03,1.22,2.41)
  for(const a of [.06,2.44])box(trim,r-.04,.63,y+a,.055,1.23,.055)
  box(trim,r-.04,1.22,y+1.24,.05,.06,2.42)
  box(silver,r-.11,1.09,y+1.18,.035,.04,.66)
  const counter=d<4?d-.76:d-1.48
  box(wood,m,counter,y+.49,w-.4,1.12,.98)
  box(ivory,m,counter,y+1,w-.35,1.22,.082)
  for(const x of [m-.66,m+.66]){
    box(lamp,x,d/2,y+2.641,.11,d-.85,.05)
    box(frame,x,counter-.17,y+1.25,.43,.19,.36)
  }
  for(const x of [.63,w-.63])for(let z=1.88;z<d-2.41;z+=1.79){
    if(use==='print'){
      box(ivory,x,z,y+.61,.81,1.26,1.22)
      box(dark,x,z,y+1.12,.85,.92,.12)
    }else{
      box(wood,x,z,y+.75,.84,.92,.071)
      box(frame,x,z,y+.36,.12,.12,.72)
      for(const t of [-.61,.61]){
        box(wood,x,z+t,y+.4,.47,.39,.083)
        box(frame,x,z+t,y+.19,.28,.3,.38)
        box(wood,x,z+1.27*t,y+.67,.48,.07,.54)
      }
    }
  }
  sign(label,m,-.253,3.08,w-.07,.875,bg,ink,upper.startsWith('HUGREEN')?upper:'')
  if(upper&&floors>1&&!upper.startsWith('HUGREEN')){
    const salad=upper==='salad brick'
    sign(upper,m,-.211,3.99,w-.25,.73,salad?'#408d9d':'#ede4d9',salad?'#fff9e8':'#712c23')
  }
  if(awning){
    const cloth=paint(awning),left=.06,width=w-left-.06
    box(cloth,left+width/2,-.51,y+2.61,width,1.07,.113)
    box(cloth,left+width/2,-1.03,y+2.5,width,.07,.22)
  }
  // Menus and window graphics face outward, clear of the doorway.
  if(use==='food'||use==='cafe'){
    const width=Math.min(.68,l-.26)
    surface(l-.14-width/2,-.086,y+1.46,width,1.06,c=>{
      k.gradient(c,width,1.06,'#faf2e1','#e8d4b8')
      lettering(c,label,width/2,.085,.081,width*.91,'#53362b')
      for(let i=0;i<6;i++){
        const x=width*(i%2?.74:.26),a=.272+Math.floor(i/2)*.29
        for(const [radius,tone] of [[.119,'#952b1e'],[.11,'#fff6ea'],[.089,i%2?'#b16c37':'#c29259']] as const){
          c.fillStyle=tone;c.beginPath();c.arc(x,a,radius,0,2*Math.PI);c.fill()
        }
        for(let j=0;j<15;j++){
          c.fillStyle=['#c44421','#417734','#e8c985','#f7efca'][j%4]
          c.fillRect(x+random()*.118-.07,a+random()*.111-.063,.024,.017)
        }
        c.fillStyle='#58422e';c.fillRect(x-.087,a+.134,.174,.012)
      }
    },1,1,215)
  }
  if(label==='동동 냉면.돈까스'){
    for(const [a,text,color,fg] of [[3.06,'칼국수   냉면   돈까스','#e8d1af','#58372a'],[4.01,'salad brick','#519aa4','#fbffff']] as const){
      const banner=surface(-.09,d/2,y+a,d-.07,.82,c=>{
        k.gradient(c,d,.82,color,color)
        lettering(c,text,d/2,.42,.47,d-.56,fg)
      },1,1,112)
      banner.rotation.y=-Math.PI/2
    }
    for(let i=0;i<4;i++){
      box(slate,-.12,1.03+i*1.71,y+1.87,.11,1.64,1.15)
      box(pane,-.19,1.03+i*1.71,y+1.87,.04,1.54,1.03)
      box(wood,-.21,1.03+i*1.71,y+.58,.19,1.69,1.07)
    }
    // Wood-clad service platform and condensers on the uphill return.
    for(let j=0;j<11;j++)box(wood,-.47,4.34,y+.42+j*.106,.86,4.99,.098)
    for(let j=0;j<2;j++){
      const z=.55+j*.69
      box(silver,-.27,z,y+.47,.46,.64,.79)
      for(let i=0;i<11;i++)box(slate,-.51,z,y+.19+i*.053,.03,.52,.021)
    }
    const ad=surface(-.628,.02,y+.871,.82,1.63,c=>{
      k.gradient(c,.82,1.63,'#fffaea','#e5decd')
      lettering(c,'NEW OPEN',.41,.23,.12,.69,'#d15a34')
      lettering(c,'샐러드',.41,.65,.214,.74,'#69914e')
      lettering(c,'브릭',.41,.916,.21,.68,'#69914e')
      lettering(c,'↗  2F',.41,1.33,.175,.54,'#b8512e')
    })
    ad.rotation.y=-.35
  }
}
