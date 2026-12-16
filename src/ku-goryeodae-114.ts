import { anamBoard } from './ku-anam-guide'
import type { Group } from 'three'
import { createRowKit } from './ku-anam138'
import { bankFrame,bankGrade,bankGuide,villageStop,diner,gardenSeats,treeBeds } from './ku-goryeodae-114-layout'

export function addBankRow(world:Group){
  const k=createRowKit(world,bankFrame)
  const {box,paint,grey,silver,dark,wood,ivory,glass,gold,lamp,random,surface,gradient,lettering,round,leaf,green}=k
  k.g.name='고려대로 112–114 · 기업은행'
  const stone=paint('#d6d3c9'),brick=paint('#905244'),purple=paint('#584498'),wine=paint('#723738')
  const blue=paint('#233e73'),smoke=paint('#34464e'),paper=paint('#f0efe9')
  function sign(u:number,d:number,y:number,w:number,h:number,bg:string,text:string,ink:string,size=h*.65){
    return surface(u,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w/2,h*.53,size,w*.91,ink)
    })
  }
  function windowBay(u:number,d:number,y:number,w:number,h:number,n:number,open=false,trim=grey){
    if(!open)box(smoke,u,d,y,w,.14,h)
    box(glass,u,d-.084,y,w,.019,h)
    surface(u,d-.099,y,w,h,c=>{
      gradient(c,w,h,'#9eb6c5','#1f303b')
      for(let i=0;i<52;i++){
        c.fillStyle=i%2?'#48604066':'#30452f55'
        c.beginPath();c.arc(random()*w,random()*h*.7+h*.33,.07+random()*.32,0,Math.PI*2);c.fill()
      }
      c.fillStyle='#d1dcea77';c.fillRect(.08,.02,.043,h)
    },open?.26:.68)
    for(let i=0;i<=n;i++)box(trim,u-w/2+i*w/n,d-.11,y,.058,.107,h+.069)
    for(const s of [-1,1])box(trim,u,d-.11,y+s*h/2,w+.074,.133,.068)
  }
  // The bank's parking lot faces the junction. Its tiled return is visible from Anam-ro.
  box(stone,4,12.5,33.21,18,15,18.96)
  for(let i=0;i<21;i++)box(silver,-5+i*.9,4.98,33.91,.014,.044,17.43)
  for(let j=0;j<=22;j++){
    box(silver,4,4.975,25.1+j*.79,18,.05,.015)
    box(silver,-5.019,12.5,25.1+j*.79,.041,15,.015)
  }
  for(let i=0;i<5;i++){
    const y=26.75+i*3.39
    for(const u of [-2,4.7,10.72]){
      windowBay(u,4.913,y,u===10.72?2.53:4.09,1.43,3)
      if(i===1 && u!==10.72)sign(u,4.72,y,4.08,1.39,'#203875','IBK 기업은행','#f6f7fc',.476)
    }
    for(const d of [7.63,13,17.7]){
      box(smoke,-5.056,d,y,.12,3.17,1.5)
      for(const t of [-1.59,0,1.59])box(grey,-5.14,d+t,y,.067,.058,1.55)
    }
  }
  box(blue,-5.156,7.63,30.14,.132,3.21,1.46)
  sign(-5.23,7.63,30.14,3.18,1.44,'#203875','IBK 기업은행','#fff',.42).rotation.y=-Math.PI/2
  box(stone,4,12.5,42.74,18.3,15.3,.21)
  for(let i=0;i<=57;i++){
    const u=.26+i*.2
    box(silver,u,.11,bankGrade(u,0)+.64,.052,.058,1.16)
  }
  for(let i=0;i<6;i++)for(const h of [.19,1.22]){
    const u=1.22+i*1.92
    box(h>1?silver:grey,u,.11,bankGrade(u,0)+h,1.94,.174,h>1?.08:.37,.007)
  }
  sign(5.45,-.01,25.74,4.67,.84,'#274387','IBK 기업은행','#fff')
  const y=diner.base
  k.finishedFloor(grey,stone,23.56,6,y,11.64,12,1.42,.042,24.62,4,9.52,8)
  box(stone,23.56,6,y+8.88,11.64,12,11.91)
  box(grey,23.56,6,y+14.86,11.78,12.11,.134)
  for(let i=0;i<17;i++)box(silver,23.56,-.012,y+3.08+.715*i,11.64,.028,.021)
  for(let i=0;i<=12;i++)box(silver,17.75+.966*i,-.012,y+8.88,.023,.028,11.8)
  windowBay(18.81,-.038,y+8.73,.91,10.41,1)
  box(stone,18.81,6,y+1.56,2.14,12,3.12)
  windowBay(18.81,-.091,y+1.19,1.65,2.38,2)
  sign(18.81,-.23,y+2.7,2.04,.54,'#e3dfd5','상인 빌딩','#333')
  for(const u of [22.24,26.86]){
    for(const h of [5.31,8.87,12.74])windowBay(u,-.095,y+h,h===12.74?2.29:4.19,h===12.74?1.48:2.42,2,false,wine)
  }
  sign(24.57,-.25,y+10.86,9.12,1.26,'#6a9e88','TOP   아로마경락 / 피부','#fff',.571)
  sign(25.19,-.26,y+10.86,4.86,.836,'#8c334d','아로마경락 / 피부','#fff',.527)
  surface(24.57,-.255,y+7.09,9.12,.934,c=>{
    gradient(c,9.12,.934,'#aea69d','#dedad3')
    for(let i=0;i<160;i++){
      c.fillStyle=random()<.1?'#8e4238a8':'#84685344'
      c.fillRect(random()*9,random()*.89,.025+random()*.116,.013+random()*.044)
    }
  })
  box(ivory,24.62,10,y+1.48,9.52,4,3)
  for(const u of [19.92,29.32])box(ivory,u,4,y+1.47,.12,8,2.96)
  for(const u of [21.5,24.5,27.5])for(const d of [1.65,4,6.35])box(lamp,u,d,y+2.895,1.25,.21,.07)
  windowBay(20.225,-.035,y+1.31,.49,2.62,1,true)
  windowBay(25.59,-.035,y+1.33,7.34,2.57,4,true)
  box(stone,22.17,-.16,y+1.34,.46,.28,2.68)
  sign(20.164,-.207,y+2.06,.379,.23,'#334173','114','white')
  for(const s of [-1,1]){
    const u=21.195+s*.728
    box(glass,u,.352,y+1.31,.03,.704,2.62)
    for(const h of [.065,2.54])box(silver,u,.352,y+h,.067,.71,.114)
    box(silver,u,.692,y+1.31,.069,.054,2.62)
    box(gold,u-s*.053,.58,y+1.21,.048,.036,.536)
  }
  box(purple,24.62,-.433,y+3.19,9.52,.887,1.02)
  for(let i=0;i<60;i++)box(purple,19.94+i*.159,-.888,y+2.696,.155,.063,.14)
  surface(24.62,-.897,y+3.19,9.51,1.02,c=>{
    gradient(c,9.51,1.02,'#4c3981','#60519c')
    lettering(c,'공주와 요리사',8.13,.535,.285,2.12,'#fff')
  })
  for(const [i,{left,right,near,far}] of diner.plan.obstacles.entries()){
    const u=(left+right)/2,d=(near+far)/2
    if(i>=4){
      box(wood,u,d,y+.481,right-left,far-near,.962)
      box(ivory,u,d,y+1,right-left+.04,far-near+.04,.094)
      for(let j=0;j<6;j++)box(silver,u+(j-2.5)*.13,d,y+1.23,.101,.156,.37)
      continue
    }
    box(wood,u,d,y+.74,1.39,.918,.089)
    box(dark,u,d,y+.35,.26,.27,.70)
    for(const s of [-1,1]){
      box(wine,u+s*1.01,d,y+.24,.5,1.28,.48)
      box(wine,u+s*1.218,d,y+.65,.115,1.28,.756)
      for(const t of [-1,1])round(paper,u+s*.41,d+t*.25,y+.81,.133,.032)
    }
  }
  // Temporary perimeter panels follow the rising sidewalk in short steps.
  for(let j=0;j<22;j++){
    const u=30.126+j*1.012,h=bankGrade(u,0)
    box(paper,u,.095,h+1.26,1.008,.18,2.76)
    box(silver,u-.49,-.006,h+1.27,.027,.044,2.74)
    box(brick,u,-.012,h+.045,1.011,.058,.083,.085)
  }
  box(grey,46,3.07,30.46,8.1,4.03,3.86)
  for(let j=0;j<41;j++)box(silver,42+j*.2,1.02,30.46,.056,.095,3.87)
  windowBay(47.66,.91,31.28,1.48,1.16,2)
  sign(44,.85,30.69,3.87,.601,'#3d9981','안전 제일','#fff')
  sign(44,.85,30.11,3.87,.554,'#376e99','공사장 출입금지','#fff')
  box(brick,59.84,15.73,37.02,14.68,14.54,19.5)
  box(stone,59.84,15.73,46.47,14.76,14.63,.84)
  for(let i=0;i<5;i++){
    for(const u of [55.15,59.82,64.52])windowBay(u,8.33,30.84+i*3.32,3.615,2.15,3)
  }
  for(const u of [52.81,57.49,62.19,66.89])box(brick,u,8.22,37.6,.64,.69,17.24)
  sign(59.82,7.94,45.49,8.9,.96,'#af9488','서울 ENM 선교회','#22547c')
  for(const u of gardenSeats){
    const h=bankGrade(u,2.9)
    for(const s of [-1,1])box(dark,u+s*.74,2.9,h+.188,.11,.443,.44)
    for(let j=0;j<5;j++)box(wood,u,2.688+j*.106,h+.44,2,.096,.089)
    for(const d of [1.01,5.43]){
      box(brick,u,d,h+.096,3.86,.92,.36,.076)
      for(let j=0;j<82;j++){
        const x=u+random()*3.67-1.835
        box(j%2?green:leaf,x,d+random()*.73-.365,bankGrade(x,d)+.34,.185,.225,.145+random()*.416)
      }
    }
  }
  const paving=['#bab8b1','#aaa9a4','#a3a1a2','#b4b2ad'].map(c=>paint(c))
  for(let i=0;i<192;i++){
    const u=.2+i*.4,end=u<17.74?13:u>=52?21:0
    for(let j=-14;j<end;j++){
      const d=.2+j*.4,h=bankGrade(u,d)
      const slope=(bankGrade(u+.2,d)-bankGrade(u-.2,d))/.4
      box(j===-7?gold:j>=0 && u<17.74?grey:j===-4 && i%4===1?k.slate:paving[Math.floor(4*random())],
        u,d,h-.207,.398,.397,.414,slope)
    }
  }
  for(let i=0;i<96;i++){
    const u=.4+.8*i
    box(silver,u,-5.57,bankGrade(u,-5.57)-.086,.798,.161,.222,
      (bankGrade(u+.4,-5.57)-bankGrade(u-.4,-5.57))/.8)
  }
  for(const u of treeBeds){
    const w=u>32?3.67:1.44,slope=(bankGrade(u+1,-4.25)-bankGrade(u-1,-4.25))/2
    box(k.tile,u,-4.25,bankGrade(u,-4.25)+.041,w,1.14,.088,slope)
    for(const d of [-4.84,-3.66])box(grey,u,d,bankGrade(u,d)+.064,w,.092,.147,slope)
    for(const s of [-1,1])box(grey,u+s*w/2,-4.25,bankGrade(u+s*w/2,-4.25)+.058,.09,1.23,.142)
    if(u>32)for(let j=0;j<114;j++){
      const x=u+(random()-.5)*3.49
      box(j%2?leaf:green,x,-4.25+random()-.5,bankGrade(x,-4.25)+.146,.115,.112,.076+random()*.249)
    }
  }
  for(let i=0;i<5;i++){
    const u=.81+2.44*i
    box(paper,u,2.69,bankGrade(u,2.69)+.014,.115,4.42,.03)
  }
  sign(68.19,-5.11,33.24,2.01,.61,'#216495','← 고려대로','#fff',.237)
  anamBoard(k,bankGuide.u,bankGuide.d,bankGrade(bankGuide.u,bankGuide.d),false)
  const {u:su,d:sd}=villageStop,sy=bankGrade(su,sd)
  const grass=paint('#639052')
  round(grass,su,sd,sy+1.676,.044,3.352)
  box(grass,su,sd,sy+2.701,.12,.717,1.773)
  box(grey,su,sd,sy+1.137,.104,.5,1.016)
  for(const side of [-1,1]){
    surface(su+side*.064,sd,sy+2.701,.697,1.75,c=>{
      gradient(c,.697,1.75,'#559443','#407432')
      c.fillStyle='white';c.fillRect(.125,.127,.447,.28)
      c.fillStyle='#498b40';c.fillRect(.157,.156,.383,.128)
      for(const x of [.194,.499]){
        c.beginPath();c.arc(x,.401,.053,0,Math.PI*2);c.fillStyle='white';c.fill()
      }
      lettering(c,'마을버스',.349,.559,.113,.624,'white')
      c.fillStyle='#f6f4e7';c.fillRect(.033,.694,.631,.995)
      lettering(c,'성북04',.349,.865,.161,.583,'#31712d')
      lettering(c,'고대사거리',.349,1.082,.109,.596,'#1a2822')
      for(let i=0;i<4;i++){
        c.fillStyle=i%2?'#36526b':'#b1bc96'
        c.fillRect(.072,1.246+i*.101,.557,.058)
      }
    }).rotation.y=side*Math.PI/2
    surface(su+side*.056,sd,sy+1.137,.487,.986,c=>{
      c.fillStyle='#f3f1e2';c.fillRect(0,0,.487,.986)
      lettering(c,'금연구역',.244,.223,.105,.434,'#375339')
      c.fillStyle='#414545';c.fillRect(.105,.662,.254,.052)
      c.strokeStyle='#ab2125';c.lineWidth=.034
      c.beginPath();c.arc(.244,.649,.177,0,Math.PI*2);c.stroke()
      c.beginPath();c.moveTo(.12,.516);c.lineTo(.37,.775);c.stroke()
    }).rotation.y=side*Math.PI/2
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
