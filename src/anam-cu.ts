import type {RowKit} from './ku-anam138'
import {columns,count,cuFloor as floor,landing,racks,rise,stairFoot,stairTop,start,tread} from './anam-cu-layout'

export function drawCu(k:RowKit){
  const {box,round,surface,paint,lettering,gradient,dark,grey,silver,ivory,wood,glass,lamp,slate}=k
  const concrete=paint('#c2beb0'),porcelain=paint('#eee9dc'),purple=paint('#573495'),lime=paint('#96ce34')
  const blue=paint('#56899d'),bronze=paint('#635248')
  box(concrete,7.31,2.43,floor-1.33,9.58,4.86,2.62)
  box(ivory,7.31,2.43,floor-.01,9.58,4.86,.02)
  for(let i=0;i<4;i++){
    const y=floor-.155*(i+1)
    box(concrete,7.55,-.15-.3*i,y-1,9.1,.3,2)
    box(slate,7.55,-.26-.3*i,y,9.1,.03,.008)
  }
  for(const u of columns)box(grey,u,.2,floor+1.5,.4,.4,3)
  box(concrete,7.3,2.44,landing-.18,9.6,4.92,.36)
  box(porcelain,7.3,2.44,landing+3.59,9.72,5.69,.32)
  for(const u of [2.62,12])box(concrete,u,2.42,landing+1.73,.2,4.84,3.48)
  box(bronze,7.3,.17,landing+1.49,9.3,.16,3)
  for(let i=0;i<9;i++){
    const u=3.17+i*1.034
    box(i%3===0?blue:slate,u,.06,landing+1.46,.974,.065,2.84)
    box(glass,u,.01,landing+1.46,.97,.02,2.78)
    box(silver,u,-.02,landing+2.35,1.03,.045,.053)
    box(silver,u-.49,-.02,landing+1.46,.045,.07,2.91)
  }
  box(concrete,1.31,(4.88+stairTop)/2,landing-3.12,2.42,4.88-stairTop,6.24)
  for(let i=0;i<count;i++){
    const d=start+(i+.5)*tread,y=stairFoot+(i+1)*rise
    box(concrete,1.31,d,(y+54)/2,2.42,tread,y-54)
    box(slate,1.31,d-.096,y+.005,2.27,.025,.01)
    for(const u of [.16,2.45]){
      if(i%3===0)round(dark,u,d,y+.48,.031,1.01)
    }
  }
  for(const u of [.16,2.45]){
    for(const h of [.47,.96]){
      k.f.box(silver,u,(landing+stairFoot+rise)/2+h,-(start+stairTop)/2,
        Math.hypot(tread,rise)*count,.062,.062,Math.PI/2,Math.atan2(rise,tread))
    }
    box(silver,u,4.09,landing+.94,.067,1.37,.067)
    round(dark,u,4.68,landing+.48,.032,.96)
  }
  box(dark,1.3,4.71,landing+1.35,2.21,.1,2.7)
  for(const u of [.79,1.83]){
    box(blue,u,4.64,landing+1.34,.99,.06,2.48)
    box(silver,u+(u<1?.39:-.39),4.56,landing+1,.04,.05,.58)
  }
  // Recessed entrance behind two fascia signs.
  box(porcelain,8.2,4.76,floor+1.4,7.77,.15,2.8)
  for(const u of [4.36,12])box(ivory,u,3.05,floor+1.4,.14,3.5,2.8)
  for(const [l,h] of [[4.4,6.22],[7.91,11.95]]){
    box(glass,(l+h)/2,1.34,floor+1.32,h-l,.044,2.64)
    for(const u of [l,h])box(silver,u,1.33,floor+1.36,.065,.083,2.72)
    for(const y of [.15,1,2.36])box(silver,(l+h)/2,1.3,floor+y,h-l,.06,.058)
  }
  box(glass,6.24,2.06,floor+1.16,.046,1.49,2.32)
  box(silver,6.24,2.79,floor+1.16,.05,.05,2.32)
  box(silver,6.31,2.65,floor+1,.04,.04,.55)
  for(const d of [1.63,2.91,4.14])box(lamp,8.16,d,floor+2.83,6.84,.17,.044)
  const wrappers=[purple,lime,blue,k.red,k.gold,ivory,wood]
  for(const [l,h,a,b] of racks){
    const mid=(l+h)/2,depth=(a+b)/2
    const levels=b>4?6:3
    for(let j=0;j<levels;j++){
      const y=floor+.09+j*.32
      box(porcelain,mid,depth,y,h-l,b-a,.064)
      box(j%2?purple:lime,mid,a,y,h-l,.021,.046)
      for(let u=l+.095;u<h-.06;u+=.164){
        const size=.12+k.random()*.148
        box(wrappers[Math.floor(k.random()*wrappers.length)],u,a+.103,y+.035+size/2,.143,.18,size)
      }
    }
  }
  for(const u of [2.76,12.04])box(concrete,u,1.88,floor-.56,u<3?.48:.12,5.94,1.39)
  // Simplified packaging and price strips.
  for(const [left,right,d,levels] of [[4.44,11.92,4.26,6],[9.27,11.94,1.43,3],[7.13,9.66,3.23,3]]){
    const w=right-left
    surface((left+right)/2,d-.02,floor+.09+.16*levels,w,.32*levels,c=>{
      for(let row=0;row<levels;row++){
        for(let x=.095;x<w-.06;x+=.164){
          const y=row*.32+.166
          c.fillStyle='#f5efdb'
          c.fillRect(x-.061,y,.122,.066)
          c.fillStyle=['#9b2432','#194735','#493f63'][Math.floor(3*k.random())]
          c.fillRect(x-.051,y+.012,.102,.016)
          c.fillRect(x-.043,y+.039,.086,.009)
          c.fillStyle='#f0edcf'
          c.fillRect(x-.06,y+.123,.119,.029)
        }
      }
    },.99)
  }
  for(const u of [3.12,6.97])box(silver,u,-.99,floor+.36,.04,.04,.73)
  box(silver,5.03,-.99,floor+.71,3.89,.06,.06)
  const logo=(c:CanvasRenderingContext2D)=>{
    gradient(c,4.52,.58,'#d5dbd3','#9eaaa6')
    c.fillStyle='#92cf35'
    c.beginPath();c.roundRect(.08,.073,4.36,.43,.22);c.fill()
    c.fillStyle='#5e3596'
    c.beginPath();c.roundRect(1.64,.008,1.21,.564,.25);c.fill()
    lettering(c,'CU',2.25,.306,.54,1.12,'#fff')
    lettering(c,'Nice to',1.21,.3,.19,.73,'#452c68')
  }
  box(grey,7.37,-.103,landing-.17,9.52,.19,.6)
  for(const u of [5.92,9.98])surface(u,-.217,landing-.17,4.52,.58,logo).scale.x=.88
  surface(12.17,2.13,landing-.17,4.52,.58,logo).rotation.y=Math.PI/2
  surface(3.22,-.25,landing-.17,1.35,.58,c=>{
    gradient(c,1.35,.58,'#5797ab','#367991')
    lettering(c,'편 의 점',.675,.3,.24,1.37,'white')
  })
}
