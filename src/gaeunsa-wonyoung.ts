import type {RowKit} from './ku-anam138'
import {finishes} from './gaeunsa-stop'
import {stopFloor as y} from './gaeunsa-stop-layout'
import {rise,seating,billiards,posts} from './gaeunsa-wonyoung-layout'

function interiors(k:RowKit){
  const {box,round,ivory,slate,silver,dark,wood,wall,lamp,paint,red}=k
  const saffron=paint('#c38836'),blue=paint('#146576'),brown=paint('#593626')
  const slab=(a:number,b:number,near:number,far:number,f:number)=>
    box(f<0?saffron:f===1?wood:wall,(a+b)/2,(near+far)/2,y+f*rise-.093,b-a,far-near,.186)
  slab(0,17.5,0,14,-1)
  slab(0,13.5,0,14,0)
  slab(13.5,15.5,0,1.68,0)
  slab(13.5,15.5,7.44,14,0)
  slab(15.5,17.5,0,14,0)
  slab(0,11.5,0,14,1)
  slab(11.5,13.5,0,1.68,1)
  slab(11.5,13.5,7.44,14,1)
  slab(13.5,17.5,0,14,1)
  slab(0,9.5,0,14,2)
  slab(9.5,11.5,0,1.68,2)
  slab(9.5,11.5,7.44,14,2)
  slab(11.5,17.5,0,14,2)
  box(wall,17.435,7,y+rise,.13,14,rise*4)
  box(wall,.065,9.69,y+rise,.13,8.62,rise*4)
  k.underFloor(wall,.065,2.69,.13,5.38,y-rise,y,.186)
  box(wall,8.75,13.93,y+rise,17.5,.14,rise*4)
  k.underFloor(brown,8.75,.063,17.5,.126,y-rise,y,.186)
  box(slate,5.71,7,y+rise/2,.14,14,rise)
  box(slate,13.5,4.75,y,.136,9.5,2*rise)
  box(slate,11.5,4.75,y+rise/2,.136,9.5,3*rise)
  box(slate,15.5,4.75,y,.136,9.5,2*rise)
  box(silver,9.5,4.65,y+rise+1.41,.14,6.2,2.82)
  box(silver,9.5,4.65,y+rise*2+.49,.095,6.2,.98)
  for(const [u,base,dir] of [[14.5,0,-1],[12.5,0,1],[10.5,1,1]]){
    for(let i=0;i<18;i++){
      const d=u===10.5?7.28-i*.32:1.84+i*.32,h=y+base*rise+dir*(i+1)*.18
      box(slate,u,d,h-.097,1.96,.322,.194)
      box(silver,u,d+(u===10.5?.138:-.138),h+.004,1.94,.038,.008)
      box(wood,u+.844,d,h+.943,.062,.338,.069)
      if(i%3===0)box(silver,u+.844,d,h+.47,.035,.035,.94)
    }
  }
  box(dark,3.25,11.91,y+.62,5,.48,1.24)
  for(const [u,w] of [[.53,.87],[4.96,1.25]]){
    box(wood,u,6.52,y+.47,w,u<1?7:9.8,.94)
    box(ivory,u,6.52,y+.98,w+.06,u<1?7:9.8,.08)
    for(let i=0;i<4;i++)round(silver,u,3.63+i*1.77,y+1.087,.19,.12)
  }
  for(const f of [-1,1]){
    const h=y+rise*f
    for(const {u,d} of seating){
      box(brown,u,d,h+.364,.26,.47,.728)
      box(f===1?ivory:wood,u,d,h+.766,1.67,.83,.076)
      for(const a of [-1,1]){
        box(brown,u,d+.79*a,h+.222,1.59,.433,.444)
        box(f===1?wood:red,u,d+.98*a,h+.634,1.59,.091,.455)
        round(ivory,u+.41*a,d,h+.835,.151,.061)
        round(a>0?red:saffron,u+.41*a,d,h+.87,.133,.012)
      }
      round(dark,u,d,h+2.74,.012,.55)
      round(f===1?slate:saffron,u,d,h+2.48,.23,.153)
      round(lamp,u,d,h+2.395,.206,.022)
    }
    for(let i=0;i<14;i++)box(f===1?wood:brown,.153,.5+i,h+1.51,.063,.12,3.02)
  }
  for(const {u,d} of billiards){
    const h=y+2*rise
    box(brown,u,d,h+.42,1.35,2.65,.84)
    box(dark,u,d,h+.853,1.81,3.2,.18)
    box(blue,u,d,h+.949,1.65,3.05,.024)
    for(const a of [-1,0,1])round([ivory,red,saffron][a+1],u+a*.37,d+a*.66,h+.99,.034,.062)
    box(lamp,u,d,h+2.53,.42,2.05,.09)
  }
  for(const u of [2.5,12.5,14.5])for(const d of [1,4,8,12])
    box(lamp,u,d,y+rise-.23,.57,.22,.069)
}

export function drawSuite(k:RowKit,side:RowKit){
  k.g.name='개운사길 27 · 원영스위트'
  side.g.name='원영스위트 남측 골목'
  const painted=k.paint('#a47149'),wallTrim=k.paint('#d0bca0')
  const {box,round,silver,dark,slate,grey,wood,ivory,surface,lettering,random}=k
  const {storefront,board,tiles,pane,opaque,marble,cream}=finishes(k)
  const lateral=finishes(side)
  interiors(k)
  storefront(.1,5.68,1.85,.73,silver)
  for(let i=0;i<38;i++)box(i%4===0?wood:painted,i*.148+5.83,.058,y+1.38,.146,.112,2.76)
  box(slate,16.5,4.84,y+4.7,2,9.68,9.4)
  board(16.54,-.126,y+1.67,1.06,.73,'#244682','#fff','27','개운사길')
  board(14.44,.68,y+2.62,1.68,.45,'#9e452e','#fff','TATA SPICE   ↓')
  board(12.48,.68,y+2.62,1.67,.45,'#983846','#fff','도란도란   2F')
  const yellow='#ffce33'
  board(2.9,-.315,y+2.94,5.8,1.03,'#197447',yellow,'BiBiDang','비비당     안암본점')
  board(7.24,-.315,y+2.94,2.88,1.03,'#ce3354',yellow,'도란도란')
  board(9.99,-.315,y+2.94,2.62,1.03,'#a3293c','#fff','한식당  2F')
  board(12.35,-.315,y+2.94,2.1,1.03,'#bd4528','#fff','타타스파이스','TATA SPICE    지하')
  box(slate,6.7,-.076,y+2.94,13.4,.375,1.05)
  lateral.board(11.32,-.18,y+2.94,5.36,1.03,'#177046',yellow,'비비당','BiBiDang')
  side.box(pane,11.31,.054,y+1.21,5.38,.065,2.42)
  for(let i=0;i<=5;i++)side.box(silver,8.62+1.07*i,-.026,y+1.2,.061,.122,2.4)
  for(const v of [.1,1.92,2.39])side.box(silver,11.31,-.044,y+v,5.38,.105,.077)
  lateral.board(12.19,-.19,y+1.07,1.04,1.91,'#184332','#eddca7','비비당','안암본점')
  lateral.board(9.9,-.19,y+1.56,1.42,.43,'#faf7e8','#312725','비비당 안암본점')
  for(const [i,u] of [10.56,11.25,13.17].entries()){
    side.surface(u,-.136,y+1.05,.67,1.48,c=>{
      c.fillStyle='#f8efd8';c.fillRect(0,0,.67,1.48)
      lettering(c,['비빔밥','한 그릇','비비당'][i],.335,.194,.148,.58,'#452918')
      for(const cy of [.55,1.09]){
        c.fillStyle='#392c22';c.beginPath();c.arc(.335,cy,.264,0,Math.PI*2);c.fill()
        for(let j=0;j<97;j++){
          const a=random()*6.283,r=.211*Math.sqrt(random())
          c.fillStyle=['#d6ac67','#fff8de','#702918','#a64522','#61723b'][j%5]
          c.fillRect(.313+Math.cos(a)*r,cy-.021+Math.sin(a)*r,.042,.054)
        }
      }
    })
  }
  surface(4.07,-.085,y+.83,2.94,1.53,c=>{
    c.fillStyle='#e6ddbe';c.fillRect(0,0,3,1.54)
    for(let i=0;i<2;i++){
      const x=.71+i*1.54
      c.fillStyle='#dd993d';c.beginPath();c.arc(x,.56,.48,0,Math.PI);c.fill()
      for(let j=-1;j<=1;j++){c.fillStyle='#254d2e';c.fillRect(x+j*.21-.061,.16,.112,.49)}
      lettering(c,'BiBiDang',x,1.29,.18,1.1,'#184638')
    }
  })
  board(5.33,-.358,y+1.13,.72,2.24,'#ffda38','#433789','이벤트','99,000')
  for(const kit of [k,side]){
    const start=kit===k?0:8.62,n=kit===k?12:6,w=kit===k?.954:.895
    for(let i=0;i<n;i++){
      const u=start+w*(i+.5)
      kit.box(pane,u,.042,y+4.99,w,.066,3.07)
      kit.box(silver,u-w/2,-.044,y+4.96,.063,.135,3.03)
      kit.surface(u,-.085,y+3.95,w-.041,.932,c=>{
        c.fillStyle='#f1dbe3';c.fillRect(0,0,w,1)
        c.fillStyle='#c57999';c.beginPath();c.ellipse(w/2,.41,.36,.31,0,0,Math.PI*2);c.fill()
        for(let j=0;j<49;j++){
          c.fillStyle=['#763f40','#eee1c2','#ac4740','#52734a'][j%4]
          c.fillRect(w/2+(random()-.5)*.49,.39+(random()-.5)*.4,.068,.063)
        }
        lettering(c,['제육볶음','육회비빔밥','불고기','김치찌개'][i%4],w/2,.79,.132,w*.93,'#462631')
      },1,1,96)
    }
    for(const v of [4.46,5.77,6.37])kit.box(silver,start+n*w/2,-.037,y+v,n*w,.15,.087)
  }
  for(const u of [11.52,13.5,15.43])box(slate,u,.22,y+5.49,.143,.44,4.59)
  for(const v of [3.44,3.87,4.3])box(dark,13.47,.44,y+v,3.86,.077,.056)
  box(grey,8.75,7,y+9.46,17.5,14,.21)
  box(marble,8.75,7,y+14.18,17.5,14,9.44)
  tiles(3.01,y+14.18,6.02,9.44,1.25,'#dfdcd4')
  tiles(12.97,y+14.18,4.37,9.44,1.25,'#dbd9d4')
  lateral.tiles(7,y+14.18,14,9.44,1.32,'#e2ded7')
  for(const kit of [k,side]){
    const start=kit===k?0:8.6
    for(let i=0;i<4;i++){
      const u=start+.675+i*1.35
      kit.box(opaque,u,.014,y+8.54,1.33,.13,1.59)
      kit.box(silver,u-.655,-.05,y+8.54,.058,.17,1.62)
      kit.surface(u,-.116,y+8.54,1.09,1.09,c=>{
        c.fillStyle='#152433';c.fillRect(0,0,1.1,1.1)
        c.fillStyle=['#e9b632','#458747','#ac2835','#2b56ba'][i]
        c.beginPath();c.arc(.545,.545,.47,0,2*Math.PI);c.fill()
      })
    }
    kit.box(grey,start+2.7,-.053,y+7.04,5.4,.3,1.15)
    for(let i=0;i<3;i++)kit.box(silver,start+2.7,-.109,y+7.65+i*.88,5.47,.19,.093)
  }
  round(grey,.18,.14,y+7.93,.295,3.02)
  box(opaque,10.44,.18,y+7.99,10.11,.14,2.87)
  for(let j=0;j<4;j++){
    const h=y+6.56+j*3.09
    box(opaque,8.38,-.065,h+1.45,4.7,.17,2.76)
    for(const u of [6.08,7.59,9.11,10.64])box(silver,u,-.187,h+1.45,.069,.13,2.78)
    box(cream,8.36,-.65,h,4.86,1.42,.264)
    for(let i=0;i<15;i++)box(j?ivory:dark,6.05+i*.33,-1.29,h+.615,.029,.037,1.046)
    for(let i=0;i<5;i++)box(j?ivory:dark,8.36,-1.29,h+.25+i*.222,4.73,.055,.046)
    if(j)for(const u of [5.44,11.28])box(opaque,u,-.103,h+1.43,.5,.14,.82)
  }
  for(let i=0;i<4;i++)lateral.sash(1.29+2.27*i,y+8,1.62,1.87,false)
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)lateral.sash(2.32+3.85*i,y+11.01+3.09*j,1.13,1.48,true)
  box(slate,16.44,-.73,y+5.14,.235,1.64,7.92)
  for(const sign of [-1,1]){
    const face=surface(16.44+sign*.127,-.73,y+5.14,1.58,7.9,c=>{
      c.fillStyle='#1b2131';c.fillRect(0,0,1.58,7.9)
      for(let i=0;i<3;i++){
        c.fillStyle=['#dd3936','#204fb5','#6eae56'][i]
        c.beginPath();c.arc(.79,.61+i*1.06,.49,0,Math.PI*2);c.fill()
      }
      c.fillStyle='#dc3466';c.fillRect(0,3.29,1.58,2.68)
      c.fillStyle='#d45231';c.fillRect(0,6,1.58,1.9)
      Array.from('도란도란').forEach((s,i)=>lettering(c,s,.79,3.64+i*.64,.62,1.31,yellow))
      Array.from('타타스파이스').forEach((s,i)=>lettering(c,s,.79,6.17+i*.307,.3,1.4,'white'))
    },1,1,104)
    face.rotation.y=sign*Math.PI/2
  }
  box(k.paint("#8d4d3c"),16.4,-.62,y+.212,2.14,1.24,.424)
  for(let i=0;i<5;i++)box(wallTrim,16.4,-1.25,y+.08*i,2.14,.022,.012)
  board(10.37,-1.57,y+.54,.65,1.07,'#262928','#ffeed2','도란도란','한식당   2F')
  round(silver,4.95,-2.82,y+3.34,.125,6.68)
  for(const v of [1.36,1.54,3.45,3.61])round(dark,4.95,-2.82,y+v,.134,.052)
  board(4.95,-2.98,y+3.91,1.51,.38,'#254689','#fff','개운사길   27 →')
  for(const a of posts){
    round(slate,a,-3.15,y+.44,.069,.88)
    round(silver,a,-3.15,y+.76,.072,.085)
  }
}
