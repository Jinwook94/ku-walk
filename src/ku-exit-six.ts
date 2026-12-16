import {drawSixApron} from './ku-six-apron'
import {drawLane26} from './ku-anam26'
import type {RowKit} from './ku-anam138'
import {exitSixIslands} from './ku-exit-six-layout'

export function drawExitSixForecourt(kit:RowKit){
  const {box,round,paint,dark,slate,grey,ivory,silver,red,lamp:light,surface,lettering}=kit
  const y=-.204
  const white=paint('#e9e8dc'),green=paint('#377f63'),sky=paint('#4e7875')
  // Keep the brick threshold outside the stair opening, including its top landing.
  function apron(a:number,b:number,near:number,far:number){
    const w=b-a,h=far-near
    const face=surface((a+b)/2,-(near+far)/2,y+.166,w,h,c=>{
      c.fillStyle='#6e6761';c.fillRect(0,0,w,h)
      for(let j=0;j<h/.169;j++)for(let i=-1;i<w/.32;i++){
        c.fillStyle=['#9b7467','#97796a','#88695f','#967265','#a28778'][(i*17+j*13+20)%5]
        c.fillRect(.32*i+.16*(j%2),.169*j,.311,.16)
      }
      if(near<11.14)for(let j=0;j<w/.3;j++){
        c.fillStyle='#cca646';c.fillRect(j*.3,11.14-near,.294,.296)
        c.fillStyle='#e5c268'
        for(let k=0;k<4;k++)c.fillRect(j*.3+.012,11.16-near+k*.067,.267,.035)
      }
    })
    face.rotation.x=-Math.PI/2
    box(grey,(a+b)/2,-(near+far)/2,y-.067,w,h,.45)
  }
  apron(-194,-172.91,5,11.94)
  apron(-178.98,-172.91,11.94,14.77)
  apron(-194,-188.95,11.94,14.77)
  drawSixApron(kit)
  drawLane26(kit)
  // The forecourt is open on both streets. The vehicle bay passes under the office.
  box(grey,-185.6,8,y-.082,25.8,26,.17)
  const pavement=surface(-185.6,7.5,y+.009,25.8,24.96,c=>{
    c.fillStyle='#888582';c.fillRect(0,0,25.8,24.96)
    for(const x of [3.3,13.88,24.89,18.22,20.75]){
      const stain=c.createLinearGradient(x-2,0,x+2,0)
      stain.addColorStop(0,'#28272600');stain.addColorStop(.5,'#29282680');stain.addColorStop(1,'#28272600')
      c.fillStyle=stain;c.fillRect(x-2,0,4,24.96)
    }
    for(let i=0;i<18000;i++){
      c.fillStyle=i%2?'#191b200e':'#e3dece0d'
      const r=kit.random()**4*.21+.018
      c.fillRect(kit.random()*25.8,kit.random()*25,r,r*.6)
    }
    c.fillStyle='#504e4b'
    for(const x of [2.5,8.5,13.5,19.5,24.5])c.fillRect(x,0,.024,25)
    for(let i=0;i<5;i++)c.fillRect(0,4.96*i,25.8,.023)
  },1,1,54)
  pavement.rotation.x=-Math.PI/2
  for(const x of [-197,-184,-174]){
    box(ivory,x,16.74,y+1.72,2.05,6.52,3.44)
    box(green,x,13.45,y+1.39,2.1,.09,.13)
    box(dark,x,13.391,y+1.76,.97,.054,1.65)
  }
  box(white,-185.55,16.73,y+4.98,25.04,6.55,3.58)
  box(sky,-185.55,13.41,y+5.31,25.02,.12,1.69)
  for(let i=0;i<=20;i++)box(slate,-198.04+i*1.25,13.331,y+5.31,.049,.05,1.74)
  for(const h of [4.37,6.24])box(green,-185.55,13.31,y+h,25.09,.21,.14)
  for(const x of [-190.45,-179.1]){
    box(slate,x,19.91,y+1.75,9.76,.14,3.55)
    for(let i=0;i<5;i++)box(light,x,13.97+i*1.14,y+3.13,5.91,.17,.058)
  }
  for(const {u,d} of exitSixIslands){
    box(slate,u,d,y+.115,1.29,5.1,.23)
    box(silver,u,d,y+3.26,.84,.85,6.1)
    box(sky,u,d-.44,y+3.25,.66,.056,5.72)
    if(u< -174){
      for(const t of [-1.44,1.44]){
        box(red,u,d+t,y+.85,.94,.78,1.31)
        box(white,u,d+t,y+1.74,1.07,.79,.91)
        box(dark,u,d+t-.405,y+1.79,.76,.05,.53)
        box(green,u,d+t-.437,y+1.84,.56,.04,.16)
        for(const k of [-1,1]){
          box(dark,u+k*.53,d+t,y+.98,.046,.18,1.52)
          let x=.49,h=2.04
          for(const [nx,nh] of [[.61,1.96],[.67,1.55],[.68,.54],[.62,.38],[.49,.34],[.4,.45],[.41,1.32]]){
            box(dark,u+k*(x+nx)/2,d+t-.46,y+(h+nh)/2,Math.hypot(nx-x,nh-h)+.019,.04,.039,Math.atan2(nh-h,k*(nx-x)))
            x=nx;h=nh
          }
          box(k===1?green:kit.gold,u+k*.41,d+t-.468,y+1.39,.083,.088,.22,-k*.29)
        }
      }
    }
  }
  for(const x of [-197.93,-173.61])box(white,x,3.32,y+6.15,.84,15.53,.64)
  for(const d of [-4.13,10.69])box(white,-185.77,d,y+6.15,25.17,.86,.64)
  for(const u of [-195.2,-184.62])box(white,u,3.29,y+6.13,4.84,14.76,.55)
  for(let j=0;j<20;j++)box(light,-197.48+1.24*j,-4.1,y+5.777,.38,.35,.061)
  surface(-185.77,-4.57,y+6.25,25.17,1.22,c=>{
    c.fillStyle='#eeeae3';c.fillRect(0,0,25.17,1.22)
    for(const [x,w,color] of [[2.21,20.66,'#ec781b'],[5.06,14.97,'#bf2338']] as const){
      c.fillStyle=color;c.beginPath();c.moveTo(x,1.2);c.bezierCurveTo(x+.8,1.19,x+.75,0,x+2.18,0)
      c.lineTo(x+w-2.05,0);c.bezierCurveTo(x+w-.81,0,x+w-.65,1.2,x+w,1.2);c.fill()
    }
    lettering(c,'SK',1.03,.64,.85,1.69,'#c11b30')
  })
  for(const u of [-195.2,-184.62]){
    for(let j=0;j<23;j++)box(silver,u-2.238+j*.204,3.282,y+5.842,.018,14.71,.032)
    for(const t of [-1.26,2.53,6.32,9.7]){
      for(const dx of [-1.56,0,1.56])round(light,u+dx,t,y+5.806,.141,.071)
    }
  }
  for(const [i,u] of [-188.41,-182.61].entries()){
    for(const dx of [-.95,.95])box(slate,u+dx,-1.13,y+5.198,.047,.047,1.322)
    surface(u,-1.157,y+4.444,2.61,.653,c=>{
      c.fillStyle=i?'#e7dfc5':'#a73341';c.fillRect(0,0,2.61,.653)
      lettering(c,i?'경유    Diesel':'일반휘발유   Gasoline',1.301,.336,.213,2.344,i?'#42705c':'#fff')
    })
  }

  for(const x of [-175.45,-191.67]){
    round(grey,x,-13.68,y+4.86,.168,9.72)
    for(let k=0;k<8;k++)round(k%2?dark:ivory,x,-13.68,y+.43+k*.14,.187,.14)
  }
}
