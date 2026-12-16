import {PaintedTexture} from './ku-artwork'
import {partitionFloorBoxes} from './ku-floor-boxes'
import { addBusinessPassage } from './ku-business-passage'
import { passage } from './ku-business-passage-layout'
import { addLectureRoom } from './ku-hyundai-lecture'
import { addLowerHalls } from './ku-hyundai-lower'
import { addHyundaiB1 } from './ku-hyundai-b1'
import { kccStair } from './ku-hyundai-b1-layout'
import { addStudentLounge } from './ku-hyundai-lounge'
import { hyundaiFinishes } from './ku-hyundai-finishes'
import { addTradingZone } from './ku-trading-zone'
import { Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, type Material } from 'three'
import { MetroFixtures } from './metro-fixtures'
import { forecourtBenches, signPier, donorFlights, donorHeight, hyundaiEntryY, hyundaiFlightY, hyundaiLevels, hyundaiSections } from './ku-hyundai-layout'

// Campus u/v frame. The long wing follows the side of Business Main. The projecting
// upper volume spans the glazed entry on the return facing the Lyceum courtyard.
export function addHyundaiHall(campus:Group) {
  const group=new Group()
  group.name='현대자동차경영관'
  campus.add(group)
  const f=new MetroFixtures(partitionFloorBoxes)
  const resources:{dispose():void}[]=[f]
  const paint=(color:string,metalness=0,roughness=.56,opacity=1)=>{
    const m=new MeshStandardMaterial({color,metalness,roughness,opacity,transparent:opacity<1,depthWrite:opacity===1})
    resources.push(m)
    return m
  }
  const ivory=paint('#cdcbc5'),stone=paint('#a2a4a1',.04,.35),tile=paint('#b6b9b5',.06,.22)
  const steel=paint('#485353',.46,.29),silver=paint('#aeb8b8',.44,.3)
  const tinted=paint('#458586',.19,.15,.37),blue=paint('#30679c',.32,.17,.74),teal=paint('#244950',.19,.27)
  const red=paint('#762734'),wood=paint('#753323'),dark=paint('#332724'),bronze=paint('#ab754c')
  const gold=paint('#efbd20'),lime=paint('#b6c93a'),yellow=paint('#ffc928',.06,.35,.37)
  const lit=new MeshBasicMaterial({color:'#fff9e9'})
  resources.push(lit)
  const box=(m:Material,u:number,v:number,y:number,w:number,d:number,h:number)=>f.box(m,u,y,-v,w,h,d)
  function lettering(lines:string[],u:number,v:number,y:number,w:number,h:number,back='',ink='#ffffff',reverse=false) {
    const width=Math.min(768,Math.round(2048*w/h))
    const texture=new PaintedTexture(width,Math.round(width*h/w),(ctx,c)=>{
      if(back){ctx.fillStyle=back;ctx.fillRect(0,0,c.width,c.height)}
      ctx.fillStyle=ink
      ctx.textBaseline='middle'
      ctx.textAlign='center'
      const row=c.height/lines.length
      ctx.font='bold '+Math.round(row*.67)+'px Arial, sans-serif'
      lines.forEach((s,i)=>ctx.fillText(s,c.width/2,row*(i+.5),c.width*.95))
    })
    texture.colorSpace=SRGBColorSpace
    const sign=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:texture,transparent:!back}))
    sign.position.set(u,y,-v)
    if(reverse)sign.rotation.y=Math.PI
    group.add(sign)
    resources.push(texture,sign.material,sign.geometry)
    return sign
  }
  function glazing(a:number,b:number,v:number,base:number,top:number,m:Material,side=false) {
    const n=Math.ceil((b-a)/1.52)
    function part(mat:Material,p:number,y:number,w:number,h:number,d:number) {
      if(side)box(mat,v,p,y,d,w,h)
      else box(mat,p,v,y,w,d,h)
    }
    part(m,(a+b)/2,(base+top)/2,b-a,top-base,.044)
    for(let i=0;i<=n;i++)part(steel,a+(b-a)*i/n,(base+top)/2,.058,top-base,.126)
    for(const y of [base+.08,top-.86,top-.055])part(steel,(a+b)/2,y,b-a,.073,.117)
  }
  // Exterior steps, the through opening and the rust-coloured portal.
  function handrail(u:number,a:number,b:number,start:number,end:number) {
    f.box(steel,u,(start+end)/2,-(a+b)/2,Math.hypot(b-a,end-start),.062,.064,Math.PI/2,Math.atan2(end-start,b-a))
  }
  for(const u of [276,294])handrail(u,69,80,hyundaiEntryY(69)+.88,hyundaiEntryY(80)+.88)
  const granite=['#979993','#a2a29b','#9c9e99','#939590','#a5a6a0'].map(c=>paint(c,.02,.65))
  const deck=['#594034','#644639','#674b40','#574138'].map(c=>paint(c))
  const joint=paint('#42433e'),reveal=paint('#282e2d')
  for(let i=0;i<33;i++){
    const v=69+(i+.5)/3,y=hyundaiEntryY(v)
    box(joint,285,v,y-(y-29)/2-.009,18,.30,y-29)
    for(let j=0;j<12;j++){
      box(granite[(j*j+3*i+j*i)%5],276.75+j*1.5,v,y-.094,1.49,.322,.188)
    }
    box(reveal,285,v-.166,y-.029,18,.012,.024)
    box(silver,285,v-.15,y,18,.028,.012)
    if(i%3===0)for(const u of [276,294])box(steel,u,v,y+.43,.05,.05,.9)
  }
  // Stone apron between strips of timber decking, with darker courses under the canopy.
  box(joint,285,82.73,32.75,18,5.46,7.56)
  for(let i=0;i<12;i++){
    for(let j=0;j<10;j++){
      const m=i>=6&&j<6?granite[(i+j)%2?0:3]:granite[(i*j+2*i+j)%5]
      box(m,277.6+1.2*j,80.2275+i*.455,36.54,1.189,.446,.02)
    }
  }
  for(let j=0;j<36;j++){
    box(deck[(j*3+Math.floor(j/5))%4],j<6?276+(j+.5)/6:289+(j-5.5)/6,82.73,36.54,.158,5.46,.02)
  }
  for(const u of [276.99,289.01])box(silver,u,82.73,36.55,.035,5.46,.012)
  for(let j=0;j<=7;j++)box(steel,293.94,80+j*.76,37.08,.048,.048,1.06)
  for(const h of [.26,.5,.74,1.05])box(steel,293.94,82.71,36.55+h,.055,5.42,.047)
  // The name pier is separate from the rust-coloured frame, in front of the soffit.
  const pier=paint('#73787b',.15,.41),oak=paint('#ad703d'),edge=paint('#774825')
  const {u:pu,v:pv}=signPier
  box(pier,pu,pv,36.98,1.08,1.08,14.48)
  for(let j=0;j<10;j++)box(steel,pu,pv,36.99+j*.72,1.09,1.09,.017)
  lettering([...'현대자동차경영관'],pu,pv-.556,41.08,.87,5.76,'','#eee4cd')
  lettering(['HYUNDAI','MOTOR HALL'],pu,pv-.556,37.68,1,.52,'','#eee4cd')
  for(const u of forecourtBenches){
    for(const x of [u-1,u+1]){
      for(const z of [82.31,82.81])box(edge,x,z,36.77,.09,.09,.44)
      box(edge,x,82.56,36.94,.11,.76,.09)
      box(edge,x,82.86,37.21,.085,.09,.64)
    }
    for(let j=0;j<6;j++)box(oak,u,82.255+j*.112,37.01,2.32,.101,.061)
    for(let j=0;j<4;j++)box(oak,u,82.81,37.13+j*.114,2.32,.057,.101)
  }
  box(wood,291,82,39.74,2.12,2.34,6.38)
  for(let j=1;j<4;j++){
    box(dark,289.94+j*.53,80.825,39.74,.014,.014,6.38)
    box(dark,289.935,80.83+j*.585,39.74,.014,.014,6.38)
  }
  for(let j=1;j<5;j++){
    box(dark,291,80.825,36.55+j*1.45,2.12,.012,.014)
    box(dark,289.935,82,36.55+j*1.45,.012,2.34,.014)
  }
  box(wood,291,83.18,43.31,2.12,4.7,.76)
  box(reveal,291,84.33,42.92,2.1,2.32,.04)
  for(const u of [290.32,291.68])box(lit,u,83.63,42.89,.12,.12,.028)
  lettering(['KOREA UNIVERSITY','BUSINESS SCHOOL'],291,80.79,42.07,1.75,.52)
  lettering(['HYUNDAI','MOTOR','HALL'],291,80.79,41.14,1.75,1.32)
  box(stone,297.5,81,37.42,2.93,2.5,14.86)
  box(stone,287.04,82.22,44.63,23.92,6.44,.72)
  // Exposed perimeter beam and diagonal steelwork behind the blue curtain wall.
  box(ivory,287.05,79.05,44.64,23.96,.28,.79)
  for(let i=0;i<8;i++){
    const u=276.66+2.97*i
    box(silver,u,82.2,44.26,.024,6.38,.025)
    box(lit,u,83.51,44.238,.16,.16,.037)
    f.box(steel,u,48.55,-79.45,8.14,.16,.2,0,(i%2?1:-1)*1.2)
    for(const y of [45.12,48.51,52.07,53.71])box(steel,u,79.46,y,2.97,.29,.15)
  }
  for(let i=0;i<3;i++)box(silver,287.04,80.6+i*1.6,44.26,23.9,.025,.025)
  box(reveal,280,84.14,39.55,6.9,2.67,.18)
  for(let j=0;j<8;j++){
    box(steel,277.025+j*.85,84.15,39.445,.838,2.64,.035)
    box(lit,277.025+j*.85,83.28,39.419,.09,.09,.018)
  }
  box(steel,280,85.35,39.25,6.16,.19,.15)
  for(const u of [277.55,282.45]){
    box(tinted,u,85.31,37.93,1,.035,2.73)
    for(const y of [36.63,37.6,39.17])box(steel,u,85.27,y,1,.09,.069)
    box(silver,u,85.19,37.58,.043,.043,.61)
  }
  for(const u of [278.1,281.9]){
    for(const y of [36.63,37.6,39.17])box(steel,u,84.97,y,.073,1.08,.067)
    box(silver,u<280?u+.065:u-.065,84.68,37.61,.042,.043,.67)
  }
  for(const u of [277,278.07,281.93,283]){
    box(silver,u,85.43,38.03,.084,.18,2.97)
    box(silver,u,84.7,37.63,.044,.055,.71)
  }
  for(const u of [278.1,281.9])box(tinted,u,85,38,.048,1.06,2.87)
  for(const u of [278.07,281.93])box(silver,u,84.47,38,.06,.06,2.87)
  lettering(['현대자동차경영관'],280,82.79,39.57,3.96,.46,'#303839')
  // Narrow wing and recessed courtyard glazing.
  for(const [v,w] of [[54.3,13],[138.96,36.7]])box(stone,262.3+w/2,v,29.98,w,.2,12.88)
  resources.push(addBusinessPassage(group,f,{stone,ivory,joint,steel,lit,teal}))
  const {near,far}=passage
  box(teal,275.16,(54.28+near)/2,41.87,.21,near-54.28,24.2)
  for(const [u,a,b] of [[275.16,near,85.4],[262.32,near,far]]){
    box(teal,u,(a+b)/2,47.245,.21,b-a,13.45)
    box(stone,u,(a+b)/2,32.82,.21,b-a,6.1)
  }
  for(const [a,b] of [[54.28,62.84],[66.24,near],[far,85.4]])box(teal,262.32,(a+b)/2,41.87,.21,b-a,24.2)
  for(const [bottom,top] of [[35.47,hyundaiLevels[6]],[hyundaiLevels[6]+2.95,53.97]]){
    box(teal,262.32,64.54,(bottom+top)/2,.21,3.4,top-bottom)
  }
  // Stop both supports under the LG-POSCO gallery and its return slab.
  const sill=hyundaiLevels[2]-.20
  box(teal,262.32,64.54,(29.67+sill)/2,.21,3.4,sill-29.67)
  box(teal,268.72,54.35,41.87,13.05,.19,24.2)
  box(stone,268.72,69.84,28.33,13.05,31.2,3.34)
  box(stone,268.72,69.84,53.97,13.05,31.12,.44)
  for(let i=2;i<8;i++){
    const y=hyundaiLevels[i],top=hyundaiLevels[i+1]??53.95
    glazing(262.3,275.25,54.2,y,top,i>4?blue:tinted)
    const limit=i<=4?near:85.45
    glazing(54.25,limit,275.29,y,top,tinted,true)
    box(stone,268.73,54.11,y,13.18,.32,.42)
    box(stone,275.36,(54.25+limit)/2,y,.24,limit-54.25,.42)
  }
  for(const u of [262.52,274.76])box(stone,u,54.12,41.94,.8,.62,24.39)
  // West elevation facing the arch. Leave the ground-level bay open.
  for(const [a,b] of [[66.24,near],[far,85.4],[near,far]]){
    for(let i=a===near?4:3;i<8;i++){
      const y=i===4?40.52:hyundaiLevels[i]
      glazing(a,b,262.16,y,hyundaiLevels[i+1]??53.95,tinted,true)
      box(stone,262.1,(a+b)/2,y,.26,b-a,.17)
    }
  }
  // Glazed link at the surveyed break in the rear elevation of Business Main.
  for(const v of [95.16,104.05])glazing(258.68,262.35,v,39.6,49.88,blue)
  for(const y of [39.77,43.01,46.61,50.21])box(stone,260.52,99.6,y,3.84,9.08,.26)

  resources.push(addHyundaiB1(f,hyundaiLevels[2],hyundaiLevels[3],{
    metal:silver,white:ivory,glass:tinted,steel,light:lit,paint,
  }))
  lettering(['제자사랑라운지'],275.14,93.7,hyundaiLevels[2]+2.92,2.35,.28,'#43392f').rotation.y=Math.PI/2
  lettering(['제자사랑라운지','←  KCC라운지'],274.91,90.7,hyundaiLevels[2]+1.65,1.73,.58,'#632637').rotation.y=-Math.PI/2
  lettering(['←   KCC라운지     ·     1층 계단'],288,117.75,hyundaiLevels[2]+2.41,3.61,.37,'#632637')
  resources.push(addLowerHalls(group,f,hyundaiLevels,{metal:silver,steel,white:ivory,light:lit,paint}))
  lettering(['남촌 라운지','Namchon Lounge'],281.52,130.494,hyundaiLevels[1]+1.83,.53,.233,'#562324','#f5dfa5',true)
  lettering(['고려대학교 경영대학'],281.52,130.494,hyundaiLevels[1]+1.603,.53,.102,'#562324','#efe4d7',true)
  resources.push(addLectureRoom(group,f,hyundaiLevels[0],{white:ivory,light:lit,metal:silver,steel,wood,paint}))
  lettering(['B308   구본능 강의실'],286,100.96,hyundaiLevels[0]+2.68,2.48,.314,'#562324','#f6ebd7',true)
  lettering(['B308','구본능 강의실'],275.36,89.73,hyundaiLevels[0]+1.57,.845,.31,'#562324').rotation.y=-Math.PI/2
  const stepStone=paint('#86837c',.05,.69)
  addStudentLounge(f,hyundaiLevels[4],hyundaiLevels[5],{
    shell:ivory,dark:reveal,leather:paint('#111619',.1,.79),edge:paint('#292b2c',.07,.51),
    metal:silver,panel:paint('#80af0b'),glass:paint('#a7ed46',.18,.22,.24),tint:paint('#082d2c',.16,.22,.65),light:lit,shade:paint('#26231f',0,.95,.27),
  })
  const finishes=hyundaiFinishes(group,f)
  const soffit=paint('#aca9a2',0,.87),grille=paint('#767571',.2,.44)
  const studyWall=paint('#ffce00',.045,.29),studySeat=paint('#252831'),studyGlass=paint('#fff2ac',.1,.15,.14)
  const studyFloor=paint('#eab719',.03,.22),desk=paint('#f5f2e4'),castor=paint('#17191b')
  const lounges=['이상일·이동섭홀','남촌라운지','KCC 라운지','학우 OPEN THEATER','학생라운지','황예식·조예행갤러리','남영라운지','교수라운지']
  for(const [i,y] of hyundaiLevels.entries()) {
    const top=hyundaiLevels[i+1]??53.95,h=top-y
    const slab=(l:number,r:number,a:number,b:number)=>{
      const panel=(x:number,z:number,x2:number,z2:number)=>{
        if(x>=x2 || z>=z2)return
        box(soffit,(x+x2)/2,(z+z2)/2,y-.16,x2-x,z2-z,.32)
        finishes.panel(x,x2,z,z2,y)
      }
      const start=donorFlights[i-1]
      if(start===undefined || b<=start || a>=start+8 || l>=272 || r<=266)return panel(l,a,r,b)
      const front=Math.max(start,a),back=Math.min(start+8,b)
      panel(l,a,r,front)
      panel(l,front,266,back)
      panel(272,front,r,back)
      panel(l,back,r,b)
    }
    if(i===3) {
      slab(262.3,299,85.4,93)
      slab(262.3,288,93,103)
      slab(296,299,93,106)
      slab(285,288,103,106)
    } else slab(262.3,299,85.4,103)
    slab(262.3,275,103,115)
    if(i!==3)slab(285,299,103,115)
    if(i===3)slab(285,299,106,115)
    if(i===3){
      const {foot,turn,back,right,corner,exit}=kccStair
      slab(262.3,299,115,foot)
      slab(262.3,corner,foot,turn)
      slab(262.3,exit,turn,back)
      slab(right,299,foot,back)
      slab(262.3,299,back,139)
    } else slab(262.3,299,115,139)
    if(!i)slab(275,285,103,115)
    for(const u of [262.3,299]) {
      const span=(a:number,b:number)=>{
        if(i<3)box(stone,u,(a+b)/2,y+h/2,.22,b-a,h)
        else glazing(a,b,u,y,top,tinted,true)
        box(stone,u,(a+b)/2,y,.37,b-a,.61)
      }
      if(i>=4 && i<=6 && u===262.3){span(85.42,96);span(99,139)}
      else span(85.42,139)
      for(let j=0;j<=8;j++)box(stone,u,85.65+j*6.63,y+h/2,.51,.54,h)
    }
    glazing(262.3,299,139,y,top,i<3?teal:tinted)
    box(stone,280.65,139,y,36.9,.43,.66)
    for(let k=1;k<6;k++){
      box(silver,262.7+6*k,139.18,y+h/2,.065,.15,h)
      box(stone,259.68+6*k,139.14,y+h-.55,5.45,.3,.25)
    }
    for(let j=0;j<=6;j++)box(stone,262.62+j*6,139,y+h/2,.68,.54,h)
    if(i===2 || i===6) {
      box(ivory,267.24,85.38,y+h/2,9.88,.18,h)
      box(ivory,273.27,85.38,y+3.22,2.18,.18,1.56)
      box(ivory,274.74,85.38,y+h/2,.76,.18,h)
    } else {
      const height=i===1?h-.22:h
      box(ivory,268.71,85.38,y+height/2,12.82,.18,height)
    }
    if(i===3){
      glazing(275.12,278.12,85.45,y,y+3,tinted)
      glazing(281.88,299,85.45,y,y+3,tinted)
      glazing(275.12,299,85.45,y+3,hyundaiLevels[5],tinted)
    } else if(i!==4)glazing(275.12,299,85.45,y,top,i<3?teal:tinted)
    if(i>=5){
      glazing(275.18,299,79.04,y,top,blue)
      for(const u of [275.18,299])glazing(79.04,85.44,u,y,top,blue,true)
      box(steel,287.06,82.21,y,23.86,6.43,.18)
    }
    if(i>=5)for(const u of [277,282,287,292,297])box(silver,u,82.2,y+.16,.12,6.22,.31)
    for(const u of [275,285]){
      if(i===0){
        for(const v of [103,115])box(ivory,u,v,y+h/2,.29,.33,h)
        continue
      }
      for(let j=0;j<=6;j++) {
        if(i===2) box(steel,u,103+2*j,y+.54,.054,.054,1.08)
        else if(i!==5 || u!==285) box(ivory,u,103+2*j,y+h/2,.29,.33,h)
      }
      if(i===5 && u===285)continue
      box(tinted,u,109,y+.53,.05,12,1.06)
      box(silver,u,109,y+1.07,.08,12,.06)
    }
    if(i<3) {
      const start=donorFlights[i]
      for(const u of [266,272])handrail(u,start,start+8,top+.94,y+.94)
      for(let j=0;j<24;j++){
        const v=start+(j+.5)/3,t=donorHeight(i,v)
        box(stepStone,269,v,(t+y)/2-.02,6,.336,t-y+.04)
        box(silver,269,v+.143,t,6,.026,.018)
        for(const u of [266,272]){
          box(ivory,u,v,(t+y)/2+.46,.135,.336,t-y+.92)
          box(tinted,u,v,(t+top)/2+.93,.046,.336,top-t)
        }
      }
    }
    if((i>0 && i<4) || i===7)for(const v of [103,115]){
      const u=i===3?277.5:i===7?282.5:280,w=i===3||i===7?5:10
      box(tinted,u,v,y+.52,w,.04,1.04)
      box(silver,u,v,y+1.06,w,.07,.05)
    }
    if(i>=3 && i<7){
      const u=i%2?282.5:277.5
      if(i===5){
        finishes.floatingFloor()
        const lintel=hyundaiLevels[7]-.45
        for(let j=0;j<=6;j++){
          const v=103+2*j
          for(const x of [280,285]){
            const y0=hyundaiFlightY(i,v)-.24
            box(ivory,x,v,(y0+lintel)/2,.235,.31,lintel-y0)
            box(silver,x,v,y0+.52,.243,.317,1.04)
          }
          box(ivory,u,v,lintel,5.24,.32,.38)
          for(let k=-3;k<=3;k++)box(lit,u+k*.59,v,lintel-.20,.083,.083,.023)
        }
        // Keep a continuous brushed metal shoe under each glass panel.
        for(const x of [280,285]) {
          f.box(steel,x,y+h/2-.096,-109,Math.hypot(12,h),.24,.112,Math.PI/2,-Math.atan2(h,12))
        }
        for(const x of [280,285])handrail(x,103,115,hyundaiFlightY(i,103)+.92,hyundaiFlightY(i,115)+.92)
      } else handrail(280,103,115,hyundaiFlightY(i,103)+.92,hyundaiFlightY(i,115)+.92)
      for(let j=0;j<26;j++){
        const v=103+(j+.5)*12/26,t=hyundaiFlightY(i,v)
        if(i===5)box(tinted,285,v,t+.46,.034,.47,.92)
        else {
          box(ivory,u,v,t-.125,5,.465,.25)
          box(silver,u,v-.21,t,5,.03,.012)
        }
        box(tinted,280,v,t+.46,.034,.47,.92)
      }
    }
    if(i>=3 && i<7){
      for(const u of [273.65,286.35]){
        box(grille,u,109,top-.335,.66,12,.025)
        for(let j=0;j<=12;j++)box(ivory,u,103+j,top-.36,.68,.032,.023)
        for(const dx of [-.56,.56])box(lit,u+dx,109,top-.355,.095,12,.04)
      }
      for(const v of [88.7,92.5,96.3,100.1]){
        box(soffit,280,v,top-.39,13.2,.32,.14)
        box(lit,280,v,top-.47,12.96,.093,.02)
      }
    }
    for(const u of [266,273,287,296])for(const v of [90,98,111,121,131]) {
      if(i===0 && u>275 && v<101)continue
      if(i===1 && v>115 && u>272 && u<288)continue
      if(i===2 && (v>=118 || (u===287 && v<100)))continue
      if(i===4 && u>286 && v<94)continue
      box(lit,u,v,top-.345,.19,3.38,.035)
      box(silver,u,v,top-.3,.26,3.48,.04)
    }
    lettering([hyundaiSections[i]+'    '+lounges[i]],280,117.9,y+2.63,5.2,.48,'#882636')
    box(ivory,280,118,y+2.64,5.38,.18,.64)
    // Glazed project rooms with coloured partitions and conference furniture.
    for(const u of [268.5,291.5]){
      const accent=i===2?studyWall:i===7?wood:i%2?gold:lime
      if(i===2){
        box(studyFloor,u,126,y+.023,7.34,16.38,.028)
        for(const v of [118,134]){
          const dir=v===118?1:-1
          for(const side of [-1,1]){
            const x=u+side*1.17
            box(studyGlass,u+side*2.33,v,y+1.75,2.32,.032,3.5)
            box(silver,x,v,y+1.75,.055,.083,3.5)
            box(studyGlass,x,v+dir*.55,y+1.28,.034,1.1,2.5)
            box(silver,x,v+dir*1.09,y+1.28,.055,.067,2.5)
            box(silver,x-side*.08,v+dir*.89,y+1.2,.042,.048,.77)
          }
          box(silver,u,v,y+2.56,2.36,.092,.081)
          box(studyGlass,u,v,y+3.06,2.36,.032,.94)
          box(studyWall,u,v,y+3.51,7.1,.22,.3)
          box(steel,u-1.39,v-dir*.06,y+1.23,.18,.08,.29)
          box(lit,u-1.39,v-dir*.107,y+1.29,.13,.016,.075)
        }
        for(const x of [u-3.5,u+3.5]){
          box(studyGlass,x,126,y+1.77,.038,16,3.54)
          for(const height of [.062,3.47])box(silver,x,126,y+height,.074,16,.073)
        }
        if(u===268.5){
          box(silver,266.66,117.93,y+1.79,.96,.086,.63)
          lettering(['B107'],266.66,117.878,y+2.008,.91,.145,'#e2dfcf','#875f27')
          lettering(['소호 김승유','스터디룸'],266.66,117.878,y+1.73,.91,.4,'#70212a','#ffedbb')
          lettering(['SEUNG YU KIM STUDY ROOM'],266.66,117.878,y+1.534,.91,.087,'#70212a','#ffedbb')
        }
        for(const v of [122,130]){
          const dir=v===122?1:-1
          box(desk,u,v,y+.771,3.45,1.41,.072)
          box(silver,u,v,y+.81,.91,.15,.012)
          box(steel,u,v,y+.818,.84,.038,.009)
          for(const side of [-1,1]){
            for(const x of [u-1.42,u+1.42])box(silver,x,v+side*.49,y+.39,.067,.072,.73)
            for(const x of [u-1.13,u,u+1.13]){
              const z=v+side*1.08
              box(studySeat,x,z,y+.48,.58,.54,.092)
              box(studySeat,x,z+side*.27,y+.77,.56,.067,.56)
              box(steel,x,z,y+.27,.079,.079,.36)
              for(const a of [-1,1]){
                box(steel,x+a*.29,z,y+.587,.033,.35,.22)
                box(castor,x+a*.29,z,y+.707,.062,.4,.041)
                f.box(steel,x,y+.115,-z,.68,.048,.052,a*Math.PI/4)
                for(const b of [-1,1])box(castor,x+.23*a,z+.23*b,y+.069,.084,.082,.092)
              }
            }
          }
          box(castor,u,v+dir*3.887,y+1.79,1.84,.1,1.055)
          box(studySeat,u,v+dir*3.829,y+1.79,1.77,.02,.984)
          for(const x of [u-1.68,u+1.68])for(const z of [v-1.72,v+1.72]){
            box(silver,x,z,top-.35,1.14,.85,.062)
            box(lit,x,z,top-.389,1.06,.77,.026)
          }
        }
        box(studyWall,u,126,y+h/2,7,.12,h)
        continue
      }
      box(accent,u,126,y+h/2,7,.12,h)
      for(const side of [-1,1])glazing(u+side*2.35-1.15,u+side*2.35+1.15,134,y,top,yellow)
      for(const x of [u-3.5,u+3.5])glazing(118,134,x,y,top,yellow,true)
      for(const side of [-1,1])glazing(u+side*2.35-1.15,u+side*2.35+1.15,118,y,top,yellow)
      for(const v of [122,130]){
        box(ivory,u,v,y+.74,3.26,1.47,.09)
        box(silver,u,v,y+.36,.6,.5,.72)
        box(dark,u,v+3.91,y+1.6,1.64,.045,.94)
        for(const a of [-1,0,1])for(const b of [-1,1]){
          box(dark,u+a,v+b*1.17,y+.45,.56,.54,.1)
          box(dark,u+a,v+b*1.4,y+.71,.56,.08,.56)
          box(silver,u+a,v+b*1.17,y+.22,.09,.09,.43)
        }
      }
    }
    if(i>=3)for(const u of [274.7,285.3]){
      box(i===4?tile:red,u,126,y+.012,4.58,10,.024)
      for(const v of [123,128]){
        box(wood,u,v,y+.23,1.2,.8,.46)
        for(const side of [-1,1]){
          box(i===4?gold:dark,u,v+side*1.34,y+.24,2.2,.86,.48)
          box(i===4?gold:dark,u,v+side*1.73,y+.59,2.2,.14,.68)
        }
      }
    }
  }
  // Daylit atrium and suspended beams.
  for(const u of [268.65,292])box(stone,u,112.2,54, u<280?12.7:14,53.65,.39)
  for(const [v,d] of [[94.2,17.6],[127,24]])box(stone,280,v,54,10,d,.39)
  box(tinted,280,109,54.14,10,12,.1)
  for(let j=0;j<=6;j++)box(ivory,280,103+j*2,53.93,10,.19,.42)
  for(const u of [275,277.5,280,282.5,285])box(silver,u,109,54.1,.13,12,.14)
  box(stone,287.06,82.21,54,23.86,6.43,.39)
  // White stepped open theatre between 1F and B1.
  for(let j=0;j<25;j++) {
    const v=93+(j+.5)*.4,y=36.55-.16*(j+.5)
    box(stepStone,292,v,y-.13,8,.405,.26)
    for(const u of [288.8,295.2])box(steel,u,v+.17,y,1.53,.039,.011)
  }
  for(const u of [288,296]){
    box(tinted,u,99.5,37.07,.05,13,1.04)
    box(silver,u,99.5,37.6,.07,13,.055)
  }
  resources.push(addTradingZone(group,f))
  box(steel,298.54,110,34.36,.16,5.9,2.64)
  box(teal,298.44,110,34.36,.052,5.76,2.5)
  lettering(['KUBS','Trading Zone'],298.4,110,34.36,4.25,1.32).rotation.y=-Math.PI/2
  box(ivory,292,106,37.03,8,.15,1.02)
  for(const u of [288,296])for(let j=0;j<7;j++)box(silver,u,93+j*2,37.08,.06,.06,1.09)
  box(wood,266,87.48,38.32,7.2,.28,3.54)
  for(let x=0;x<13;x++)for(let j=0;j<6;j++)box(bronze,263+x*.35,87.64,37.48+j*.35,.326,.04,.324)
  lettering(['KUBS'],268.36,87.66,38.55,2.1,.77,'#f2eee5','#8d2130',true)
  resources.push(finishes.finish())
  f.attach(group)
  return {dispose(){group.removeFromParent();for(const r of resources)r.dispose()}}
}
