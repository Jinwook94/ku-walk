import {porch} from './chamsari-mattacco-porch'
import type {RowKit} from './ku-anam138'
import {width as w,depth as l,base as y,upper,core,door,fixtures27,landing27} from './chamsari-mattacco-layout'

const white='#fff7e8',red='#a23133',ink='#282126',yellow='#eab04e'
function tiles(k:RowKit,a:number,b:number,low:number,high:number,small=false){
  const width=b-a,h=high-low
  k.surface((a+b)/2,-.021,(low+high)/2,width,h,c=>{
    const pitch=small?.069:.236,step=small?.069:.294
    c.fillStyle=small?'#797471':'#9e9da0';c.fillRect(0,0,width,h)
    for(let i=0;i<width;i+=pitch)for(let j=0;j<h;j+=step){
      const v=Math.floor((small?202:191)+k.random()*19)
      c.fillStyle='rgb('+v+','+(v-2)+','+(v+1)+')'
      c.fillRect(i,j,pitch-.006,step-.006)
    }
    for(let i=0;i<width*8;i++){
      c.fillStyle='#3933300c';c.fillRect(k.random()*width,0,k.random()*.063,h*k.random())
    }
  },1,1,small?191:102)
}
function sash(k:RowKit,u:number,h:number,a:number){
  const {box,silver,slate}=k
  box(slate,u,-.048,h,a+.132,.072,1.373)
  k.surface(u,-.091,h,a,1.282,c=>{
    k.gradient(c,a,1.282,'#2c4858','#84939b')
    c.fillStyle='#121b2e55';c.fillRect(a*.5,0,a*.5,1.282)
    c.fillStyle='#eee8ce35'
    for(let i=0;i<a*.414;i+=.048)c.fillRect(i,0,.027,1.282)
    c.beginPath();c.moveTo(0,.981);c.lineTo(a,.246);c.lineTo(a,.585);c.lineTo(0,1.243);c.fill()
  })
  for(const d of [-.5,0,.5])box(silver,u+d*a,-.123,h,.049,.085,1.364)
  for(const s of [-1,1])box(silver,u,-.13,h+s*.672,a+.095,.162,.06)
}
function building(k:RowKit,sides:RowKit[]){
  const {box,dark,glass,wall,silver}=k
  tiles(k,0,w,y+5.793,y+12.615)
  for(const h of [8.116,11.197])for(const [u,a] of [[3.368,1.276],[6.265,1.754],[9.145,1.754]])sash(k,u,y+h,a)
  box(wall,1.088,.078,y+4.312,2.176,.18,3.276)
  tiles(k,0,core,y+2.673,y+5.896)
  for(const [i,m] of sides.entries()){
    const width=i===2?w:l
    tiles(m,0,i===0?width-landing27:width,y-.34,y+12.615)
    if(i===0)tiles(m,width-landing27,width,y+2.476,y+12.615)
    for(const h of [4.632,8.116,11.197])for(const u of [3.507,7.411])sash(m,u,y+h,1.345)
    for(const u of i===0?[.307,width-landing27-.18]:[.307,width-.272])m.round(m.grey,u,-.087,y+5.964,.052,12.519)
  }
  for(let i=0;i<3;i++){
    const u=3.61+i*2.866
    box(glass,u,.053,upper+1.127,2.591,.026,2.248)
    box(dark,u,-.021,upper+1.985,2.599,.038,.065)
    box(silver,u,-.098,upper+.058,2.709,.274,.116)
    box(k.ivory,u,.136,upper+2.032,2.47,.03,.376)
    for(const s of [-1,1]){
      const x=u+s*1.289
      box(dark,x,.037,upper+1.155,.083,.139,2.31)
      if(s===-1||i===2){
        box(wall,x+s*.106,.049,upper+1.134,.207,.162,2.268)
        tiles(k,x+s*.106-.105,x+s*.106+.105,upper,upper+2.26)
      }
      const p=u+s*.249
      box(dark,p,.204,upper+.293,.018,.022,.403)
      for(const [j,mat] of [k.gold,k.ivory,k.green].entries())box(mat,p+s*.126,.213,upper+.467-j*.047,.231,.016,.047)
    }
  }
  box(wall,(core+w)/2,.076,y+6.273,w-core,.179,.954)
  const gold=k.paint(yellow)
  box(gold,6.369,-.311,y+6.157,8.864,.694,1.025)
  k.surface(6.369,-.664,y+6.157,8.858,1.023,c=>{
    k.gradient(c,8.858,1.023,'#f7c459','#dc982c')
    for(let j=1;j<8;j++){c.fillStyle='#69512e4d';c.fillRect(j*1.107,0,.01,1.023)}
    c.font='.462px Georgia';c.textAlign='center';c.fillStyle='#44656d';c.fillText('BenareS',4.429,.616)
    c.font='.158px sans-serif';c.fillText('INDIAN CURRY HOUSE',4.429,.908)
  })
  box(gold,1.725,-.355,y+3.027,1.198,.747,1.598)
  k.surface(1.725,-.735,y+3.027,1.187,1.587,c=>{
    k.gradient(c,1.187,1.587,'#efa936','#cf9029')
    c.fillStyle='#5a616b';c.beginPath();c.arc(.59,.634,.237,3,6.45);c.fill()
    k.lettering(c,'♛',.59,.367,.268,.485,white)
    k.lettering(c,'BenareS',.59,1.078,.245,1.07,'#415864')
    k.lettering(c,'INDIAN CURRY HOUSE',.59,1.293,.085,1.109,'#415864')
  })
}
function menu(k:RowKit,u:number,d:number,b:number,a:number,h:number,variant:number){
  k.surface(u,d,b,a,h,c=>{
    k.gradient(c,a,h,variant===0?'#f2e7e3':variant===1?'#edd0cf':'#3a302d',variant===2?'#261f22':'#ddd2c5')
    const fg=variant===2?white:red
    k.lettering(c,['오븐구이','사이드 메뉴','포장!'][variant],a/2,.149,.131,a-.057,fg)
    if(variant===2)k.lettering(c,'11,900원~',a/2,.394,.122,a-.039,'#ffd459')
    const cols=variant===0?3:variant===1?2:1,rows=variant===0?7:variant===1?5:2
    const spacing=(h-.488)/rows
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=a*(i+.5)/cols,z=.424+(j+.53)*spacing,r=Math.min(a/cols,spacing)*.419
      c.fillStyle='#f4e0ca';c.beginPath();c.arc(x,z,r,0,7);c.fill()
      for(let m=0;m<32;m++){
        const t=k.random()*6.28,f=k.random()*r*.69
        c.fillStyle=['#b54418','#6f2716','#f6ab44','#8c5023','#70300f','#607129'][m%6]
        c.beginPath();c.arc(x+Math.sin(t)*f,z+Math.cos(t)*f,r*.176,0,7);c.fill()
      }
    }
  })
}
function counter(k:RowKit){
  const {box,dark,glass,silver,wall,surface,lettering:t}=k
  // The grille is a service window. Keep both the tile skin and the wall clear of the opening.
  for(const [a,b,low,top] of [[core,3.213,0,2.368],[4.881,5.782,0,2.368],[3.213,4.881,0,.813],[3.213,4.881,2.065,2.368]]){
    box(wall,(a+b)/2,.069,y+(low+top)/2,b-a,.137,top-low)
    tiles(k,a,b,y+low,y+top,true)
  }
  for(const x of [3.238,4.047,4.856])box(dark,x,-.075,y+1.439,.057,.197,1.254)
  for(const h of [.836,2.041])box(dark,4.047,-.075,y+h,1.664,.197,.051)
  for(const x of [3.655,4.442])box(glass,x,-.118,y+1.452,.767,.029,1.197)
  surface(3.655,-.163,y+1.479,.529,.379,c=>{
    c.fillStyle=white;c.beginPath();c.ellipse(.172,.11,.047,.081,-.34,0,7);c.fill()
    t(c,'Mattacco',.263,.229,.108,.499,white);t(c,'Chicken',.316,.314,.066,.33,white)
  },.999)
  surface(4.047,-.472,y+.785,1.739,.09,c=>{
    c.fillStyle=ink;c.fillRect(0,0,1.739,.09);t(c,'Oven Bake & Roast Chicken',.869,.044,.063,1.508,white)
  })
  box(silver,4.047,-.226,y+.813,1.756,.471,.061)
  for(const [b,label] of [[2.176,'100% 오븐구이'],[.497,'Mattacco Chicken']] as const){
    surface(4.047,-.083,y+b,1.612,.258,c=>{
      c.fillStyle=b>1?red:ink;c.fillRect(0,0,1.612,.258);t(c,label,.806,.136,.164,1.526,white)
    })
  }
  for(const [u,label] of [[2.385,'오븐구이 치킨'],[5.567,'Mattacco   Chicken'],[10.563,'Take-out']] as const){
    box(dark,u,.007,y+1.18,.393,.183,2.36)
    surface(u,-.112,y+1.18,.373,2.314,c=>{
      c.fillStyle='#2b2a2b';c.fillRect(0,0,.373,2.314);c.translate(.186,1.157);c.rotate(Math.PI/2)
      t(c,label,0,0,.211,2.248,white)
    })
  }
  const left=door+.65
  box(glass,(left+10.46)/2,.058,y+1.337,10.46-left,.026,2.043)
  box(dark,(left+10.46)/2,.061,y+.248,10.46-left,.145,.496)
  for(let i=0;i<5;i++)box(dark,left+i*(10.46-left)/4,.034,y+1.222,.067,.148,2.444)
  box(dark,door,.037,y+2.321,1.303,.138,.133)
  k.f.box(glass,door-.604,y+1.119,-.663,1.239,2.185,.027,1.527)
  for(const h of [.075,2.184])box(dark,door-.611,.659,y+h,.069,1.276,.104)
  box(dark,door-.564,1.283,y+1.112,.053,.055,2.157)
  box(k.red,door-.519,1.137,y+1.061,.039,.035,.462)
  menu(k,7.511,-.081,y+1.205,.794,2.015,0)
  menu(k,8.366,-.087,y+1.209,.818,2.003,1)
  menu(k,2.821,-.569,y+.942,.566,1.647,2)
  box(dark,2.821,-.365,y+.056,.563,.389,.112)
  box(dark,2.821,-.468,y+.942,.572,.18,1.653)
  box(k.ivory,1.974,-.663,y+.836,.569,.176,1.613)
  surface(1.974,-.767,y+.836,.557,1.589,c=>{
    k.gradient(c,.557,1.589,'#f0e0c0','#d95829')
    t(c,'베나레스',.278,.119,.093,.517,ink);t(c,'런치 세트',.278,.428,.096,.521,white)
    t(c,'9,500원',.278,.577,.097,.52,white)
    for(let i=0;i<4;i++){c.fillStyle=i%2?'#f1c178':'#ab4f21';c.beginPath();c.arc(.278,.996,.242-i*.041,0,7);c.fill()}
  })
  box(dark,1.974,-.663,y+.037,.569,.552,.074)
  for(const [i,[u,d,a,b]] of fixtures27.slice(0,3).entries()){
    box(dark,u,d,y+.792,a,b,.054)
    const n=i?2:11
    for(let j=0;j<=n;j++)box(dark,u+(i?0:(j/n-.5)*a),d+(i?(j/n-.5)*b:0),y+.389,.032,.039,.778)
  }
  box(dark,(core+w)/2,-.49,y-.105,w-core,1.011,.21)
}
function sign(k:RowKit){
  const {box,surface,lettering:t,dark}=k
  const a=w-core,u=(core+w)/2
  box(dark,u,-.173,y+2.923,a,.42,1.213)
  surface(u,-.392,y+2.923,a,1.157,c=>{
    k.gradient(c,a,1.157,'#989397','#cec2bb')
    for(let j=0;j<730;j++){
      c.fillStyle='#44372c12';c.fillRect(k.random()*a,k.random()*.987,.012,.014+k.random()*.141)
    }
    for(const [i,x] of [.39,1.061,a-1.099,a-.37].entries()){
      const big=i===1||i===2,b=big?.713:.583
      c.fillStyle=big?red:ink;c.beginPath();c.roundRect(x-b/2,.624-b/2,b,b,.055);c.fill()
      for(const j of [0,1])t(c,[['가맹문의','1661-3392'],['Take','Out'],['오븐','구이'],['고대점','953-5592']][i][j],x,.631+(j-.5)*b*.381,big?.266:.105,b*.909,white)
    }
    c.fillStyle='#e3cd9c';c.beginPath();c.roundRect(2.908,.307,.542,.551,.075);c.fill()
    c.fillStyle='#222124';c.beginPath();c.ellipse(3.201,.64,.111,.217,-.41,0,7);c.fill()
    for(let i=0;i<3;i++){c.fillStyle='#b62222';c.beginPath();c.arc(3.086+i*.077,.413-.087*(i%2),.065,0,7);c.fill()}
    for(const [i,ch] of ['맛','닭','꼬'].entries()){
      const x=3.81+i*.666,z=[.628,.438,.779][i]
      t(c,ch,x+.032,z+.031,.623,.721,ink);t(c,ch,x,z,.599,.702,'#ead3a1')
    }
    t(c,'맛있는 닭에 꽂혔다',5.855,.253,.162,1.603,'#683126')
  })
  const burgundy=k.paint('#7a3139')
  k.f.box(burgundy,u,y+2.289,.764,.943,.059,a+.065,Math.PI/2,.203)
  for(let i=0;i<7;i++)k.f.box(k.slate,u+(i/6-.5)*a,y+2.257,.764,.948,.033,.023,Math.PI/2,.203)
  surface(u,-1.234,y+2.124,a+.065,.176,c=>{
    k.gradient(c,a+.065,.176,'#913f4a','#c07977')
    t(c,'MATTACCO  CHICKEN',1.067,.084,.109,1.972,white)
    t(c,'OVEN BAKE & ROAST CHICKEN',5.657,.084,.121,3.999,white)
  })
  surface(2.023,-.21,y+2.043,.264,.223,c=>{
    c.fillStyle='#19243a';c.fillRect(0,0,.264,.223);t(c,'27',.132,.136,.127,.21,white)
  })
}
export function front27(k:RowKit,sides:RowKit[]){
  building(k,sides);counter(k);sign(k);porch(k)
}
