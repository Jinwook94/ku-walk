import { CylinderGeometry,Mesh,Vector3 } from 'three'
import type { RowKit } from './ku-anam138'
import { diningTables,gukbapFloor,gukbapStair,stairEnd,studioFloor,weightsFloor } from './ku-gukbap-layout'

export function drawGukbap(k:RowKit){
  const {box,paint,slate,grey,wall,dark,silver,glass,red,lamp,surface,gradient,lettering}=k
  const s=gukbapStair,b=s.base,t=gukbapFloor,mid=(s.left+s.right)/2
  const charcoal=paint('#383739'),black=paint('#201c1a'),stone=paint('#ab9d89')
  const pipe=(u:number,d:number,h:number,x:number,z:number,y:number,r:number)=>{
    const dir=new Vector3(x-u,y-h,d-z)
    const tube=new Mesh(new CylinderGeometry(r,r,dir.length(),12),silver)
    tube.position.set((x+u)/2,(h+y)/2,-(d+z)/2)
    tube.quaternion.setFromUnitVectors(new Vector3(0,1,0),dir.normalize())
    k.g.add(tube);k.resources.push(tube.geometry)
  }
  box(wall,12.725,5.17,b+3.08,.29,10.34,6.84)
  box(wall,15.41,3.09,b+3.24,.14,6.18,6.49)
  box(slate,14.03,9.28,b+3.08,2.9,2.12,6.84)
  box(stone,mid,s.start/2,b-.24,s.right-s.left,s.start,.48)
  for(const u of [12.939,15.271]){
    box(glass,u,.536,b+1.31,.043,1.06,2.62)
    box(silver,u,1.06,b+1.31,.064,.064,2.62)
    box(silver,u<mid?13:15.21,.91,b+1.12,.039,.046,.62)
    box(stone,u,-.044,b+1.31,.151,.162,2.62)
  }
  box(wall,mid,.23,b+2.95,2.48,.64,.68)
  box(slate,(s.left+s.split)/2,(s.start+stairEnd)/2,b+1.67,s.split-s.left,stairEnd-s.start,3.34)
  box(wall,s.split,(s.start+stairEnd)/2,b+4.1,.078,stairEnd-s.start,8.2)
  for(const [floor,reverse] of [[b,false],[t,true],[studioFloor,false]] as const){
    const left=reverse?s.left:s.split,right=reverse?s.split:s.right
    const start=reverse?stairEnd:s.start,run=reverse?-s.run:s.run
    const width=right-left,u=(left+right)/2
    for(let j=0;j<s.count;j++){
      const depth=start+run*j,h=floor+(j+1)*s.rise
      box(slate,u,depth+run/2,h-.136,width,s.run,.254)
      box(grey,u,depth+run/2,h-.021,width,s.run,.042)
      box(silver,u,depth+run*.11,h+.001,width-.074,.027,.003)
      if(j%3===0)box(silver,right-.074,depth,h+.391,.036,.037,.782)
    }
    pipe(right-.074,start,floor+.94,right-.074,start+18*run,floor+.94+18*s.rise,.032)
  }
  for(const level of [t,studioFloor,weightsFloor]){
    const front=level===studioFloor
    box(stone,mid,front?s.start/2:(stairEnd+8.22)/2,level-.142,2.47,front?s.start:8.22-stairEnd,.284)
    const sign=surface(14.091,front?.166:8.204,level+1.63,1.288,.54,c=>{
      gradient(c,1.288,.54,'#373337','#272124')
      lettering(c,front?'3F':level===t?'2F':'4F',.64,.157,.197,.865,'#fffaf5')
      lettering(c,level===t?'미스터국밥':'조인성퍼스널트레이닝',.64,.38,.111,1.124,'#ffc9c7')
    })
    if(front)sign.rotation.y=Math.PI
    box(lamp,mid,front?.9:7.32,level+2.93,.804,.206,.043)
  }
  box(wall,mid,.045,t+1.54,2.47,.16,3.08)
  box(wall,mid,(stairEnd+s.start)/2,weightsFloor+1.47,2.47,stairEnd-s.start,2.94)
  box(wall,(s.left+s.split)/2,stairEnd-.055,weightsFloor-1.54,s.split-s.left,.11,3.08)
  box(charcoal,15.444,3.09,t+1.52,.212,6.18,3.04)
  box(charcoal,15.446,7.2,t+2.69,.208,2.04,.71)
  box(charcoal,21.36,5.17,t+1.48,.16,10.34,3.22)
  box(charcoal,18.46,9.28,t+1.5,5.96,2.12,3.1)
  box(dark,18.46,5.17,t+3.056,5.96,10.34,.066)
  box(stone,18.39,4.11,t-.24,6.1,8.22,.48)
  box(wall,18.46,0,t+.18,5.96,.28,.42)
  box(wall,18.46,0,t+2.79,5.96,.28,.567)
  box(wall,21.177,0,t+1.46,.526,.28,2.23)
  box(glass,18.15,-.048,t+1.49,5.58,.042,2.16)
  for(let i=0;i<=4;i++)box(slate,15.36+1.395*i,-.057,t+1.49,.062,.265,2.18)
  for(const h of [.41,2.57])box(slate,18.15,-.066,t+h,5.64,.26,.08)
  box(black,18.16,-.197,t+2.826,5.85,.155,.32)
  surface(18.16,-.278,t+2.836,5.85,.66,c=>{
    lettering(c,'미스터국밥',1.97,.32,.646,3.69,'#fffff7')
    lettering(c,'고대점',4.4,.33,.224,.91,'#e4ddd2')
  },.999)
  for(let i=0;i<4;i++){
    const x=16.0575+i*1.395
    surface(x,-.081,t+1.246,1.04,1.56,c=>{
      c.fillStyle='#b5212f';c.fillRect(0,1.11,1.04,.45)
      lettering(c,'24시',.52,1.34,.36,.93,'#f6ecda')
      c.beginPath();c.arc(.52,.52,.39,0,Math.PI*2);c.fillStyle='#eae6de';c.fill()
      lettering(c,'Mr',.52,.46,.416,.66,'#b02732',true)
      lettering(c,'미스터국밥',.52,.728,.09,.54,'#292124')
    },.96)
    box(red,x,-.014,t+.589,1.039,.009,.447)
  }
  surface(14.02,-.099,t+1.53,1.103,2.097,c=>{
    gradient(c,1.103,2.097,'#321d17','#101011')
    for(let j=0;j<6;j++){
      const x=.278+j%2*.548,y=.31+Math.floor(j/2)*.654
      for(const [r,color] of [[.243,'#928279'],[.225,'#170f0d'],[.184,j%2?'#b55c33':'#c7a884']] as const){
        c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,r*.81,0,0,Math.PI*2);c.fill()
      }
      for(let n=0;n<54;n++){
        c.fillStyle=['#f6d2aa','#46703c','#bf3f20','#68503c'][n%4]
        c.fillRect(x+.016*n**.5*Math.sin(n*2.4),y+.015*n**.5*Math.cos(n*2.4),.025,.021)
      }
      lettering(c,['고기국밥','순대국밥','얼큰국밥','내장국밥','모둠국밥','수육'][j],x,y+.257,.084,.456,'white')
    }
  })
  drawDiningRoom(k)
}

function drawDiningRoom(k:RowKit){
  const {box,paint,surface,lettering,gradient,random,dark,grey,silver,ivory,lamp,red}=k
  const t=gukbapFloor,oak=paint('#845536'),black=paint('#231f1e'),tile=paint('#716962')
  const floor=surface(18.405,4.175,t+.003,5.75,8.09,c=>{
    gradient(c,5.75,8.09,'#c2b9a7','#736b62')
    for(let n=0;n<13000;n++){
      c.fillStyle=n%2?'#39363520':'#f7f7eb22'
      c.fillRect(random()*5.75,random()*8.09,.031,.012)
    }
    c.fillStyle='#39353144'
    for(let n=1;n<14;n++){
      c.fillRect(0,.6*n,5.75,.006);c.fillRect(.6*n,0,.006,8.09)
    }
    for(const {u,d} of diningTables){
      const x=u-15.53,z=8.22-d,shade=c.createRadialGradient(x,z,.32,x,z,1.32)
      shade.addColorStop(0,'#271e18a3');shade.addColorStop(1,'#2a211800')
      c.fillStyle=shade;c.fillRect(x-1.32,z-1.32,2.64,2.64)
    }
  },1,1,104)
  floor.rotation.x=-Math.PI/2
  for(const u of [15.58,21.24]){
    box(tile,u,3.14,t+.48,.05,5.99,.96)
    box(oak,u,3.14,t+.976,.088,5.99,.057)
    for(let j=1;j<12;j++)box(grey,u, .18+j*.5,t+.47,.053,.012,.92)
  }
  for(const {u,d} of diningTables){
    box(black,u,d,t+.691,1.38,.79,.093)
    box(oak,u,d,t+.756,1.4,.81,.051)
    for(const a of [-1,1])for(const b of [-1,1]){
      box(black,u+.61*a,d+.32*b,t+.327,.062,.062,.654)
      const x=u+.326*a,z=d+.617*b
      box(black,x,z,t+.434,.432,.419,.074)
      box(black,x,z+.195*b,t+.773,.442,.048,.141)
      for(const side of [-1,1]){
        box(black,x+.183*side,z+.18*b,t+.386,.036,.042,.772)
        box(black,x+.183*side,z-.18*b,t+.216,.036,.041,.432)
      }
    }
    const x=u<18?u-.493:u+.493
    box(black,x,d,t+.855,.221,.16,.147)
    box(ivory,x,d,t+.932,.2,.139,.008)
    box(ivory,x,d,t+.962,.122,.009,.057)
    for(const a of [-1,1]){
      box(ivory,x,d+a*.164,t+.853,.085,.08,.148)
      box(a===1?red:dark,x,d+a*.164,t+.942,.087,.083,.039)
      box(silver,u+a*.22,d,t+.79,.128,.127,.014)
    }
  }
  for(const u of [16.5,18.54,20.18]){
    box(black,u,4.11,t+2.928,.064,8.22,.105)
    for(const d of [1.51,3.88,6.25]){
      box(black,u,d,t+2.814,.125,.124,.196)
      box(lamp,u,d,t+2.703,.112,.112,.035)
    }
  }
  box(silver,18.407,.493,t+2.743,5.74,.317,.285)
  box(silver,20.978,4.48,t+2.743,.314,7.66,.285)
  box(tile,19.155,8.096,t+.474,4.25,.272,.948)
  box(oak,19.155,8.077,t+.953,4.25,.299,.059)
  const menu=surface(21.22,3.185,t+1.8,3.54,1.182,c=>{
    gradient(c,3.54,1.182,'#ede4d5','#c7bbb0')
    lettering(c,'미스터국밥',1.77,.178,.239,1.63,'#9c2824')
    for(const [i,name] of ['고기국밥','순대국밥','내장국밥','얼큰국밥','수육','모둠국밥'].entries()){
      const x=.595+i%3*1.17,y=.556+.334*Math.floor(i/3)
      lettering(c,name,x,y,.14,.92,'#27211c')
    }
  })
  menu.rotation.y=-Math.PI/2
}
