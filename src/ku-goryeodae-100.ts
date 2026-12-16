import { drawTrainingRooms } from './ku-training-rooms'
import { drawHansot } from './ku-hansot'
import { drawGukbap } from './ku-gukbap'
import { drawVivas } from './ku-vivas'
import { drawCoffeeLobby } from './ku-102-lobby'
import type { Group } from 'three'
import { createRowKit,type RowKit } from './ku-anam138'
import { tacoFrame,tacoGrade,tacoUnits } from './ku-goryeodae-100-layout'

function shop(k:RowKit,i:number){
  const {box,round,paint,slate,wood,glass,dark,grey,wall,silver,gold,lamp,ivory,green,red,surface,lettering,gradient,random}=k
  const {a,b,door,y,obstacles,depth}=tacoUnits[i]
  const mid=(a+b)/2,w=b-a
  const trim=[dark,silver,green][i],oak=paint('#bb8e64'),back=paint(['#3f5749','#f9ebcd','#5f3428'][i])
  box(wall,mid,depth/2,y-.53,w,depth,1.06)
  box(wood,mid,3.61,y-.013,w,7.22,.027)
  for(let j=0;j<24;j++)box(slate,mid,j*.3,y+.002,w,.009,.004)
  box(back,mid,7.23,y+1.44,w,.18,2.88)
  box(ivory,mid,depth/2,y+2.81,w,depth,.31)
  box(wall,mid,(depth+7.3)/2,y+1.42,w,depth-7.3,2.85)
  for(const u of [a+.06,b-.06]){
    const side=i===0 && u<mid
    box(side?glass:ivory,u,3.61,y+1.34,.119,7.22,2.68)
    if(side)for(let j=0;j<6;j++)box(dark,u,j*1.33,y+1.35,.159,.06,2.7)
  }
  for(const [u,v] of [[a+.1,door-.694],[door+.694,b-.1]]){
    const n=Math.ceil((v-u)/1.65)
    box(glass,(u+v)/2,0,y+1.32,v-u,.046,2.64)
    surface((u+v)/2,-.035,y+1.32,v-u,2.64,c=>{
      gradient(c,v-u,2.64,'#586f79','#c2cdc5')
      for(let j=0;j<40;j++){
        c.fillStyle=j%3?'#283b495c':'#47554674'
        c.fillRect(random()*(v-u),.55+random()*.94,.14+random()*.5,.94)
      }
      c.fillStyle='#dbdfdf';c.fillRect(0,1.72,v-u,.063)
    },.32)
    for(let j=0;j<=n;j++)box(trim,u+(v-u)*j/n,-.046,y+1.31,.064,.104,2.62)
    box(trim,(u+v)/2,-.045,y+(i===2?.32:.064),v-u,.123,i===2?.64:.123)
    box(trim,(u+v)/2,-.051,y+2.34,v-u,.09,.053)
  }
  box(glass,door-.68,.619,y+1.18,.037,1.238,2.36)
  for(const d of [0,1.22])box(trim,door-.678,d,y+1.18,.073,.062,2.36)
  for(const h of [.034,2.33])box(trim,door-.678,.615,y+h,.061,1.23,.068)
  box(silver,door-.604,1.09,y+1.07,.046,.063,.59)
  box(trim,door,0,y+2.5,1.45,.133,.31)
  for(const d of [1.22,3.3,5.3])for(const u of [mid-1.64,mid+1.64]){
    round(dark,u,d,y+2.52,.019,.38)
    round(trim,u,d,y+2.29,.17,.138)
    round(lamp,u,d,y+2.217,.156,.014)
  }
  for(const {left,right,near,far} of obstacles){
    const x=(left+right)/2,z=(near+far)/2,width=right-left,l=far-near
    if(near>5 || l>3 && x>door || i===2 && x<28.4){
      box(oak,x,z,y+.486,width,l,.972)
      box(ivory,x,z,y+1,width+.072,l+.047,.061)
      for(let j=0;j<6;j++)round(j%2?ivory:dark,x+width*(j-2.5)*.14,z,y+1.15,.058,.227)
      box(slate,x,z+.23,y+1.235,.47,.35,.41)
      box(dark,x,z-.295,y+1.211,.38,.062,.296)
    }else{
      const seats=Math.max(1,Math.floor(l/1.41))
      for(let j=0;j<seats;j++){
        const t=near+l*(j+.5)/seats
        box(oak,x,t,y+.738,width*.52,.79,.073)
        round(dark,x,t,y+.35,.056,.7)
        for(const s of [-1,1]){
          const u=x+s*width*.369
          box(trim,u,t,y+.435,.36,.4,.083)
          box(trim,u+s*.158,t,y+.642,.04,.4,.439)
          for(const f of [-1,1])box(slate,u,t+f*.155,y+.21,.043,.055,.42)
        }
      }
    }
  }
  for(const s of [-1,0,1]){
    const width=w*.249
    surface(mid+s*w*.282,7.11,y+1.896,width,.96,c=>{
      gradient(c,width,.96,i===1?'#ffedba':'#272620',i===1?'#f2cd82':'#38352f')
      const ink=i===1?'#783223':'#fff6e7'
      lettering(c,[['ESPRESSO','COLD BREW','TEA'],['도시락','덮밥','사이드'],['TACO','POKE','BURRITO']][i][s+1],width/2,.17,.186,width*.9,ink)
      c.fillStyle=ink
      for(let j=0;j<6;j++){
        c.fillRect(.09,.32+j*.094,width*(.19+.37*random()),.025)
        c.fillRect(width-.28,.32+j*.094,.16,.025)
      }
    })
  }
  if(i!==1)for(const sign of [-1,1]){
    const x=door+sign*1.29
    surface(x,-.13,y+1.27,.63,.948,c=>{
      gradient(c,.63,.948,i===0?'#305440':'#892e1c',i===0?'#122b1b':'#2d1a10')
      const text=i===0?'COFFEE':'TacoBooth'
      lettering(c,text,.315,.132,.116,.562,'#fffaf0')
      c.fillStyle='#eee7cf';c.beginPath();c.ellipse(.315,.516,.262,.202,0,0,Math.PI*2);c.fill()
      for(let j=0;j<110;j++){
        c.fillStyle=['#b35320','#93532a','#e39931','#5e712c'][j%4]
        c.fillRect(.286+random()*.31-.155,.48+random()*.2-.1,.049,.053)
      }
      lettering(c,['LATTE','한 끼','BIRRIA'][i],.315,.831,.109,.522,'#fddcb4')
    })
  }
  if(i===1){
    box(gold,a+.139,-.102,y+1.4,.188,.192,2.8)
    box(wood,b-.37,-.082,y+1.4,.732,.168,2.8)
    for(let j=0;j<20;j++)box(slate,b-.37,-.173,y+j*.14,.73,.012,.01)
    box(dark,mid-.31,-.463,y+2.74,w-.71,.956,.091)
    box(dark,mid-.31,-.92,y+2.63,w-.7,.07,.204)
  }
  if(i===2)box(red,mid,-.196,y+2.64,w,.43,.163)
}

export function addTacoRow(world:Group){
  const k=createRowKit(world,tacoFrame)
  const {box,round,paint,slate,dark,grey,wall,silver,gold,ivory,green,red,surface,lettering,gradient,random}=k
  k.g.name='고려대로 100–102-2'
  const porcelain=paint('#d2d1c9'),granite=paint('#938d85'),blue=paint('#446875'),iron=paint('#594d7a')
  const cherry=paint('#a12833')
  function label(u:number,d:number,y:number,w:number,h:number,bg:string,text:string,ink:string,size=h*.66){
    surface(u,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w*.5,h*.51,size,w*.93,ink)
    })
  }
  function bay(u:number,y:number,w:number,h:number,n:number){
    box(slate,u,-.078,y,w+.117,.146,h+.119)
    box(blue,u,-.166,y,w,.063,h)
    surface(u,-.201,y,w,h,c=>{
      gradient(c,w,h,'#5585a1','#25414a')
      for(let j=0;j<28;j++){
        const x=random()*w,t=h*(.32+random()*.41)
        c.fillStyle=j%3?'#879dab59':'#3f504e57';c.fillRect(x,t,.53,h-t)
        c.fillStyle='#222e3a66'
        for(let b=t+.037;b<h;b+=.18)c.fillRect(x+.041,b,.36,.091)
      }
      for(let j=0;j<54;j++){
        c.fillStyle='#2232276b';c.beginPath();c.arc(random()*w,h*(.76+.25*random()),.052+random()*.196,0,Math.PI*2);c.fill()
      }
    },.76)
    for(let j=0;j<=n;j++)box(slate,u-w/2+w*j/n,-.213,y,.05,.073,h)
    box(grey,u,-.174,y-h/2-.05,w+.18,.276,.086)
  }
  for(let i=0;i<3;i++)shop(k,i)
  const coffee=tacoUnits[0].y,rice=tacoUnits[1].y,taco=tacoUnits[2].y
  drawCoffeeLobby(k)
  drawGukbap(k)
  drawVivas(k)
  for(const [a,b,y] of [[10.39,12.58,coffee],[21.44,23.04,rice]]){
    box(iron,(a+b)/2,.04,y+1.034,b-a,.109,2.38)
    for(let u=a;u<b;u+=.103)box(slate,u,-.025,y+1.034,.022,.042,2.36)
  }
  box(porcelain,5.65,6,coffee+10.37,9.48,12,14.94)
  box(porcelain,.455,6.505,coffee+10.37,.91,10.99,14.94)
  box(granite,5.195,-.078,coffee+3.18,10.39,.32,1.16)
  box(porcelain,7.21,5.9,coffee+11,.244,12.6,15.93)
  for(let j=0;j<16;j++)for(let i=1;i<9;i++)
    box(porcelain,(i+.5)*1.155,-.028,coffee+4.171+j*.883,1.143,.092,.871)
  for(let j=0;j<4;j++){
    const h=coffee+4.91+j*3.43
    bay(3.67,h,5.44,2.19,3)
    bay(8.26,h,1.11,3.25,2)
    // Quarter-round glass bays wrap the side street. Individual chords
    // preserve the vertical mullions when viewed along the lane.
    for(let t=0;t<14;t++){
      const angle=(t+.5)*Math.PI/28
      const u=.91-1.18*Math.sin(angle),d=1.01-1.18*Math.cos(angle)
      k.f.box(t%4?blue:slate,u,h,-d,.147,2.2,.076,angle)
      for(const dy of [-1.41,1.41])k.f.box(porcelain,u,h+dy,-d,.155,.633,.144,angle)
    }
    for(let q=0;q<5;q++){
      box(blue,-.109,2.13+q*2.16,h,.227,2.12,2.19)
      box(grey,-.24,1.08+q*2.16,h,.09,.059,2.2)
    }
  }
  label(3.72,-.254,coffee+3.17,5.87,.91,'#5c5b53','STARBUCKS','#fffef5',.717)

  box(slate,3.79,-.12,coffee+13.68,5.31,.26,.06)
  for(let j=0;j<21;j++)box(grey,1.31+j*.248,-.187,coffee+13.794,.091,.067,.144+.093*random(),random()-.5)
  label(.354,-.164,coffee+2.07,.57,.295,'#263e68','102-2','white')
  drawTrainingRooms(k)
  for(let j=0;j<12;j++)for(let i=0;i<9;i++)if(j===0 || j>=8 || i<3)
    box(wall,13.071+i*.985,-.036,rice+3.41+j*.889,.972,.079,.877)
  box(red,14.03,-.197,rice+3.076,2.91,.482,.787)
  drawHansot(k)
  label(17.51,-.975,rice+2.63,1.56,.18,'#292724','www.hsd.co.kr','white')
  label(15.34,-.2,rice+2.21,.478,.311,'#254268','102','white')
  label(18.28,-.25,rice+9.82,5.86,.55,'#4d4245','조인성퍼스널트레이닝','white')
  surface(18.18,-.251,rice+11.77,5.93,3.19,c=>{
    gradient(c,5.93,3.19,'#cb558d','#a62a6f')
    c.fillStyle='#b82450';c.fillRect(1.14,.69,3.69,2.14)
    lettering(c,'여성전용 헬스장 & 전문 PT',2.96,.33,.237,4.47,'#4f273e')
    lettering(c,'LIMITED TIME OFFER',2.96,.893,.191,3.52,'#fff0ed')
    for(const [j,t] of ['기간한정','특가전'].entries())lettering(c,t,2.97,1.437+j*.829,.713,3.46,'#fff0ee')
  })
  box(cherry,30.2,-.07,taco+3.09,14.33,.38,1.081)
  bay(24.72,taco+5.44,1.43,3.01,1)
  label(24.71,-.252,taco+4.26,1.34,.674,'#ba344b','VIVAs hair','#f9dfd7',.248)
  label(24.71,-.274,taco+3.15,3.16,.864,'#922229','비바헤어    ✂','#f6d8c1',.364)
  surface(31.85,-.283,taco+3.103,10.99,1.03,c=>{
    gradient(c,11,1.03,'#b03c40','#8c2526')
    lettering(c,'TacoBooth',5.48,.56,1.03,5.73,'#fff8e7',true)
    for(const [j,word] of ['BURRITO','POKE','QUESADILLA','BEER','HIGHBALL','COCKTAIL'].entries()){
      const x=j<3?1.32:9.47,y=.199+.314*(j%3)
      c.fillStyle='#f4e0d4';c.fillRect(x-.784,y-.121,1.568,.245)
      lettering(c,word,x,y,.207,1.413,'#8c2827')
    }
  })
  box(green,31.72,-.11,taco+2.417,10.61,.143,.249)
  label(31.72,-.23,taco+2.418,10.57,.24,'#233f37','Burrito   •   Taco   •   Poke                 TacoBooth                 Enjoy the booth!','#fdf2d9')
  // Street-facing and side elevations of the lower buildings.
  for(const [u,base,m,levels] of [[12.58,rice,wall,3],[37.36,taco,slate,1]] as const){
    const side=u===12.58?-1:1
    for(let h=0;h<levels;h++)for(const d of [1.64,4.34,6.55]){
      box(m,u+side*.043,d,base+4.86+3.31*h,.128,1.54,1.56)
      box(blue,u+side*.12,d,base+4.86+3.31*h,.059,1.39,1.41)
      box(silver,u+side*.17,d,base+4.86+3.31*h,.079,.046,1.41)
    }
  }
  const tints=['#aea8a0','#a6a29c','#bbb6ae','#9e9998'].map(c=>paint(c))
  for(let i=0;i<94;i++)for(let j=0;j<16;j++){
    const u=37.36*(i+.5)/94,d=-6.1*(j+.5)/16
    box(j===8 || (i>=20 && i<34 && j===14)?gold:tints[Math.floor(random()*4)],
      u,d,tacoGrade(u,d)-.136,.394,.378,.272,u<20?-.011:0)
  }
  for(const [u,name] of [[8.39,'104   고려대로   100'],[36.34,'102   고려대로   96']] as const){
    const y=tacoGrade(u,-5.42)
    round(grey,u,-5.42,y+2.32,.112,4.64)
    if(u===8.39){
      box(grey,u+.597,-5.42,y+3.711,1.226,.061,.074)
      for(const offset of [.553,1.28])box(grey,u+offset,-5.42,y+3.612,.05,.062,.159)
      surface(u+.921,-5.56,y+3.281,1.96,.591,c=>{
        c.beginPath();c.moveTo(.138,.022);c.lineTo(1.822,.022);c.lineTo(1.941,.295)
        c.lineTo(1.822,.57);c.lineTo(.138,.57);c.lineTo(.019,.295);c.closePath()
        c.fillStyle='#24499c';c.fill();c.lineWidth=.031;c.strokeStyle='white';c.stroke()
        lettering(c,'고려대로',.98,.153,.187,1.11,'white')
        lettering(c,'104  Goryeodae-ro  100',.98,.344,.153,1.611,'white')
        lettering(c,'高麗大路',.98,.492,.078,.84,'white')
      },.999)
    }else label(u,-5.56,y+3.2,2.65,.536,'#19468e',name,'white',.25)
  }
  round(grey,26.72,-5.18,29.86,.073,3.19)
  label(26.72,-5.29,31.18,.54,.39,'#2868bc','BUS','white',.184)
  box(slate,24.91,-5.56,28.95,.461,.394,1.03)
  box(dark,24.91,-5.771,29.21,.319,.022,.16)
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
