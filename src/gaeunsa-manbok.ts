import type {RowKit} from './ku-anam138'
import {manbokFloor as y,manbokTables} from './gaeunsa-manbok-layout'
import {finishes} from './gaeunsa-stop'

export function drawManbok(k:RowKit){
  const {box,round,paint,dark,grey,silver,wood,ivory,lamp,surface,lettering}=k
  const {board,marble,umber,pane}=finishes(k)
  const canopy=paint('#503b34'),stone=paint('#827d77')
  // The side stairs descend east from the footway, then turn south.
  for(let i=0;i<9;i++){
    const h=y+.17*(8-i),d=-.48+.29*(i+.5)
    box(grey,-.75,d,h-.11,1.76,.291,.22)
    box(dark,-.75,d-.123,h+.004,1.7,.033,.007)
  }
  box(grey,-.75,3.09,y-.068,1.82,1.94,.136)
  box(stone,-1.65,1.77,y+.855,.12,4.56,1.71)
  box(stone,.085,.89,y+.855,.124,2.76,1.71)
  box(stone,-.75,4.04,y+.855,1.84,.14,1.71)
  for(const d of [-.44,.78,2,3.22,4]){
    round(dark,-1.65,d,31.245,.031,2.34)
    box(canopy,-.76,d,32.39,1.87,.063,.085)
  }
  for(const h of [30.42,30.97])box(dark,-1.65,1.78,h,.045,4.52,.046)
  box(canopy,-.76,1.78,32.48,1.93,4.62,.15)
  board(-.76,-.614,32.29,1.9,.36,'#231d1b','#fff8ef','萬 福   만 복 식 당')
  surface(-.58,-.18,33.945,1.02,2.72,c=>{
    c.fillStyle='#171514';c.fillRect(0,0,1.02,2.72)
    c.fillStyle='#fff6dc';c.fillRect(.276,.123,.467,.45)
    lettering(c,'福',.51,.359,.388,.44,'#ac2020')
    Array.from('만복식당').forEach((l,i)=>lettering(c,l,.51,.854+.441*i,.389,.6,'white'))
    lettering(c,'숙성삼겹살',.51,2.517,.144,.91,'#eee5ce')
  })
  box(dark,-.58,-.104,33.945,1.02,.14,2.72)
  for(const d of [2.3,3.9])box(dark,.149,d,y+1.188,.15,.066,2.376)
  box(pane,.77,3.87,y+1.14,1.22,.032,2.28)
  box(dark,1.38,3.87,y+1.14,.041,.052,2.28)
  box(wood,3.17,7.04,y-.07,6.05,14,.14)
  box(marble,3.17,7.04,y+2.504,6.05,14,.14)
  for(const [u,start,end] of [[.126,0,2.25],[.126,3.95,14],[6.224,0,14]]){
    box(ivory,u,(start+end)/2,y+1.23,.12,end-start,2.46)
    box(umber,u,(start+end)/2,y+.397,.145,end-start,.794)
  }
  box(stone,3.13,.078,y+1.23,6.24,.13,2.46)
  box(umber,3.13,14,y+1.23,6.24,.13,2.46)
  board(3.18,13.85,y+1.58,3.28,.79,'#211d19','#fff4d8','福   만 복 식 당','숙성삼겹살')
  for(const {u,d} of manbokTables){
    box(wood,u,d,y+.727,1.715,.9,.09)
    round(dark,u,d,y+.782,.295,.031)
    for(let j=-4;j<=4;j++)box(silver,u,d+j*.052,y+.804,.55-Math.abs(j)*.043,.013,.012)
    for(const s of [-1,1]){
      box(dark,u+s*.684,d,y+.343,.073,.72,.686)
      for(const side of [-1,1])round(umber,u+s*.47,d+side*.69,y+.23,.217,.46)
    }
    round(silver,u,d,y+2.017,.072,.91)
    round(dark,u,d,y+1.565,.192,.147)
    round(lamp,u,d,y+1.485,.168,.024)
  }
  for(const d of [1.4,4.2,7,9.8,12.6])box(lamp,3.17,d,y+2.418,.28,1.12,.027)
  surface(3.155,-.425,33.57,6.3,.697,c=>{
    c.fillStyle='#e0cdb3';c.fillRect(0,0,6.3,.697)
    lettering(c,'따뜻할 온 溫, 집 당 堂',.901,.181,.109,1.42,'#342825')
    lettering(c,'매일 즐기는 나만의 샤브',.901,.418,.111,1.42,'#342825')
    c.strokeStyle='#392726';c.lineWidth=.041;c.beginPath()
    c.moveTo(3.19,.327);c.lineTo(3.57,.113);c.lineTo(3.95,.327);c.closePath();c.stroke()
    c.strokeRect(3.22,.379,.7,.116);c.fillStyle='#392726';c.fillRect(3.19,.552,.77,.038)
    lettering(c,'샤브온:당',5.11,.36,.475,1.979,'#302223')
  })
  for(let i=0;i<5;i++){
    const u=.48+1.26*i
    box(silver,u,-.44,34.023,.026,.589,.034)
    box(ivory,u,-.737,34.023,.22,.091,.07)
    box(lamp,u,-.737,33.981,.19,.073,.016)
  }
  board(.53,-.17,30.488,.835,.224,'#241b18','white','← 어서오십시오')
  for(const u of [3.746,4.208]){
    box(grey,u,-1.91,30.173,.45,.487,.096)
    box(ivory,u,-1.92,30.946,.449,.088,1.49)
    surface(u,-1.977,30.946,.449,1.49,c=>{
      c.fillStyle='#fff4e8';c.fillRect(0,0,.449,1.49)
      lettering(c,u<4?'평일한정 런치':'샤브메뉴',.225,.108,.082,.398,'#872f33')
      for(let i=0;i<8;i++){
        const x=.118+i%2*.211,v=.296+.313*Math.floor(i/2)
        for(const [r,color] of [[.096,'#483a36'],[.082,'#cc6535'],[.057,'#e9b86b']] as const){
          c.fillStyle=color;c.beginPath();c.arc(x,v,r,0,7);c.fill()
        }
        c.fillStyle='#597036';c.fillRect(x-.052,v-.045,.059,.031)
        c.fillStyle='#866e5e';c.fillRect(x-.074,v+.124,.149,.012)
      }
    })
  }
}
