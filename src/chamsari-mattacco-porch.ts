import type {RowKit} from './ku-anam138'
import {base as y,landing27 as d,north27 as left,pole27} from './chamsari-mattacco-layout'

export function porch(k:RowKit){
  const {box,round,surface,lettering:t,dark,slate,grey,silver,ivory,lamp}=k
  const a=-left,c=left/2
  box(grey,c,d/2,y-.127,a,d,.254)
  box(k.paint('#b5b7ac'),c,d/2,y-.008,a-.21,d-.018,.022)
  box(k.wall,c,d-.071,y+1.262,a,.142,2.524)
  box(slate,left+.124,d/2,y+1.237,.248,d,2.474)
  box(k.wood,left+.269,d/2,y+1.22,.043,d,2.44)
  for(let i=0;i<31;i++)box(k.wood,left+.302,.027+i*.046,y+1.221,.027,.024,2.442)
  box(silver,c,d/2,y+2.478,a,d,.136)
  for(const u of [-1.833,-.246])box(silver,u,d-.155,y+1.158,.024,.014,2.318)
  surface(-.499,d-.169,y+1.117,.573,1.822,ctx=>{
    k.gradient(ctx,.573,1.822,'#efdfc8','#99a365')
    t(ctx,'탄두리',.286,.205,.114,.495,'#632a19')
    t(ctx,'샐러드 파스타',.286,.348,.085,.534,'#363926')
    for(let j=0;j<75;j++){
      const angle=k.random()*6.28,r=.211*k.random()
      ctx.fillStyle=['#dfab42','#5c792d','#cd7741'][j%3]
      ctx.beginPath();ctx.arc(.286+Math.cos(angle)*r,1.243+Math.sin(angle)*r,.043,0,7);ctx.fill()
    }
  })
  for(let i=0;i<7;i++){
    const u=-.133-i*.304,h=y+2.311+.074*Math.cos(i*.909)
    box(dark,u,.217,h+.057,.314,.017,.014,-.214*Math.sin(i*.909))
    round(lamp,u,.217,h,.039,.069)
  }
  box(dark,c,.366,y+3.868,a,1.318,2.774)
  box(silver,c,-.385,y+2.446,a+.043,.323,.291)
  box(ivory,c,-.562,y+2.455,a-.106,.026,.192)
  surface(c,-.316,y+3.892,a,2.646,ctx=>{
    k.gradient(ctx,a,2.646,'#4e4640','#6d5749')
    for(let i=0;i<19;i++){
      ctx.fillStyle='#261f1c';ctx.fillRect(0,i*.141,a,.009)
      for(let j=0;j<98;j++){
        ctx.fillStyle=j%2?'#291f1b49':'#d4c1b342'
        ctx.fillRect(k.random()*a,i*.141+k.random()*.138,k.random()*.453,.007)
      }
    }
  })
  box(slate,c,-.171,y+5.236,a+.084,.488,.135)
  surface(c,-.465,y+3.042,a-.056,.878,ctx=>{
    for(let i=0;i<3;i++){
      const x=(i+.5)*(a-.056)/3
      t(ctx,'TLC'[i],x+.034,.479,.914,.751,'#734619')
      t(ctx,'TLC'[i],x,.424,.914,.751,'#ecb637')
    }
  },.999)
  box(slate,-1.967,-.525,y+.412,.377,.142,.822)
  box(dark,-1.967,-.525,y+.036,.419,.442,.072)
  surface(-1.967,-.61,y+.445,.358,.702,ctx=>{
    k.gradient(ctx,.358,.702,'#433928','#211e14')
    t(ctx,'OPEN',.179,.144,.087,.322,'#e8cf84')
    t(ctx,'베나레스',.179,.276,.064,.326,'#f9dfaa')
    ctx.fillStyle='#ad5829';ctx.beginPath();ctx.arc(.179,.504,.138,0,7);ctx.fill()
  })
  pole(k)
}

function pole(k:RowKit){
  const {box,round,slate,grey,dark,silver,red}=k
  const [u,d]=pole27
  round(grey,u,d,y+4.618,.168,9.686)
  for(const h of [.438,2.28,2.967,4.022,6.818,7.215])round(silver,u,d,y+h,.179,.053)
  box(silver,u-.411,d,y+3.293,.674,.561,1.321)
  box(slate,u-.322,d,y+2.604,.577,.418,.067)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)
    box(slate,u-.585+i*.114,d-.286,y+3.053+j*.065,.082,.017,.026)
  round(dark,u+.154,d-.106,y+4.543,.033,5.176)
  for(const h of [6.801,7.193]){
    box(slate,u,d,y+h,1.276,.069,.092)
    for(const s of [-1,1])round(k.ivory,u+s*.547,d,y+h+.129,.062,.173)
  }
  box(silver,u-.213,d-.188,y+4.652,.493,.122,.114)
  round(k.lamp,u-.474,d-.192,y+4.558,.138,.106)
  const x=4.838,z=-2.136
  box(grey,x,z,y+.218,.465,.443,.683)
  for(const s of [-1,1])round(dark,x+s*.176,z+.162,y-.074,.063,.119)
  box(red,x,z,y+.589,.514,.472,.069)
  box(dark,x,z+.207,y+.673,.383,.053,.047)
}
