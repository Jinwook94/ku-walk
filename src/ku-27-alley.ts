import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'

const shops=new Set(['The Very Waffle','BÁNH MÌ 362','시시마라탕','22-6 셔터',
  '휴그린 프로틴 카페','원앙 부동산 중개인 사무소','RECORDISM','철판 볶음밥'])

// Ground-floor bays on the cross alley, from the storefront looking out.
// Keep shelves, seats and the counter behind the plan's obstacle boundaries.
export function crossAlley(k:RowKit,unit:Unit){
  const {label,w,depth:d,front}=unit
  if(!shops.has(label))return false
  const {box,paint,ivory,dark,wood,green,leaf,silver,glass,slate,lamp,gold,red,round,surface,lettering}=k
  const y=front.base,m=w/2,{doorLeft:l,doorRight:r}=front.plan
  const cream='#f4ece3',ink='#262023',wine='#8e1923'
  const blush=paint('#e9aaa7'),teal=paint('#16504d')
  const sign=(s:string,x:number,h:number,width:number,height:number,bg:string,fg:string,depth=.26,size=.61)=>{
    box(dark,x,-depth+.069,y+h,width,.13,height)
    surface(x,-depth,y+h,width,height,c=>{
      k.gradient(c,width,height,bg,bg)
      lettering(c,s,width/2,height*.51,height*size,width*.92,fg)
    },1,1,155)
  }
  const vertical=(s:string,x:number,h:number,width:number,height:number,bg:string,fg:string)=>{
    box(dark,x,-.124,y+h,width,.18,height)
    surface(x,-.22,y+h,width,height,c=>{
      k.gradient(c,width,height,bg,bg)
      for(const [j,a] of [...s].entries())lettering(c,a,width/2,(j+.5)*height/s.length,
        Math.min(width*.8,height/s.length*.81),width*.88,fg)
    },1,1,204)
  }
  const canopy=(cloth:typeof teal,depth:number)=>{
    for(let i=0;i<14;i++)box(cloth,m,-(i+.5)*depth/14,y+2.73-i*.022,w-.04,depth/14+.007,.054)
    box(cloth,m,-depth,y+2.36,w-.04,.07,.19)
    for(const x of [.1,w-.1])box(silver,x,-depth/2,y+2.405,.025,depth,.029)
  }
  const bench=(x:number,width:number)=>{
    for(let i=0;i<5;i++)box(gold,x,-.18-.084*i,y+.42,width,.074,.052)
    for(const u of [x-width*.41,x+width*.41])for(const z of [-.19,-.51])box(gold,u,z,y+.2,.042,.042,.4)
  }
  if(label==='22-6 셔터'){
    box(ivory,m,0,y+1.71,w,.21,3.42)
    for(let j=0;j<30;j++)box(paintMetal(j),m,-.14,y+.061+j*.09,w-.28,.092,.081)
    box(silver,m,-.18,y+2.91,w-.17,.24,.39)
    for(let j=0;j<2;j++){
      const x=.55+1.07*j
      box(ivory,x,.78,y+3.99,.92,.54,.7)
      for(let a=0;a<10;a++)box(slate,x,.499,y+3.73+a*.055,.78,.032,.019)
    }
    return true
  }
  function paintMetal(j:number){return j%11===0?silver:k.grey}
  const waffle=label==='The Very Waffle',rice=label==='철판 볶음밥',office=label.startsWith('원앙')
  const hug=label.startsWith('휴그린'),banh=label==='BÁNH MÌ 362',mala=label==='시시마라탕'
  const trim=rice?teal:office?silver:banh||hug?ivory:dark
  // Reflective rails and the door leaf folded back along the jamb.
  for(const [a,b] of [[.105,l],[r,w-.105]]){
    box(glass,(a+b)/2,.018,y+1.28,b-a,.037,2.5)
    for(const u of [a,b])box(trim,u,0,y+1.31,.053,.095,2.62)
    for(const h of [.06,2.54])box(trim,(a+b)/2,0,y+h,b-a,.11,.094)
    if(office||rice)box(trim,(a+b)/2,0,y+.83,b-a,.092,.046)
  }
  box(glass,r-.035,.61,y+1.25,.038,1.22,2.49)
  box(trim,r-.035,1.22,y+1.25,.036,.048,2.49)
  box(silver,r-.1,1.06,y+1.17,.033,.053,.62)
  box(trim,m,0,y+2.62,w,.13,.16)
  box(hug?ivory:k.tile,m,d*.49,y-.019,w-.29,d*.97,.04)
  const lining=waffle?paint('#bca187'):hug||office?ivory:paint('#d9c9b5')
  box(lining,m,d-.161,y+1.33,w-.28,.021,2.66)
  for(const x of [.15,w-.15]){
    box(lining,x,d/2,y+1.33,.023,d-.28,2.66)
    box(trim,x,d/2,y+.105,.045,d-.26,.205)
    for(let i=0;i<Math.floor(d/1.5);i++){
      const u=x<m?x+.023:x-.023,t=1.03+i*1.43
      box(trim,u,t,y+1.78,.032,.68,.93)
      box(ivory,u+(x<m?.024:-.024),t,y+1.78,.024,.59,.81)
    }
  }
  if(!office){
    const width=Math.min(w-.63,3.33)
    surface(m,d-.19,y+1.91,width,.97,c=>{
      k.gradient(c,width,.97,'#302d2a','#19171b')
      lettering(c,label,width/2,.161,.166,width*.84,cream)
      for(let i=0;i<4;i++){
        const x=width*(i+.5)/4
        c.fillStyle='#f5e6ce';c.beginPath();c.arc(x,.539,.211,0,Math.PI*2);c.fill()
        c.fillStyle=waffle?'#d39742':['#c25a33','#816545','#57703f','#a94521'][i]
        c.beginPath();c.arc(x,.539,.165,0,Math.PI*2);c.fill()
        if(waffle)for(let j=-2;j<=2;j++){
          c.fillStyle='#704120';c.fillRect(x+j*.05,.42,.011,.234);c.fillRect(x-.119,.54+j*.05,.235,.011)
        }
        c.fillStyle='#d8ccc1';c.fillRect(x-.136,.831,.272,.025)
      }
    },1,1,95)
  }
  if(waffle){
    box(dark,m,0,y+3.13,w,.2,.93)
    canopy(blush,.91)
    sign(label,m,2.37,w-.1,.24,'#e8b8b6',ink,.97,.78)
    surface(.64,-.14,y+3.22,.8,.78,c=>{
      k.gradient(c,.8,.78,cream,cream)
      c.beginPath()
      for(let i=0;i<24;i++){
        const a=i*Math.PI/12,r=i%2?.299:.345
        c.lineTo(.4+r*Math.cos(a),.39+r*Math.sin(a))
      }
      c.closePath();c.lineWidth=.021;c.strokeStyle=ink;c.stroke()
      lettering(c,'The Very',.4,.32,.086,.44,ink)
      lettering(c,'Waffle',.4,.45,.116,.43,ink)
    })
    bench(.55,.88)
    box(wood,m,1.93,y+.47,w-.32,.5,.95)
    box(ivory,m,1.93,y+.98,w-.3,.53,.054)
    for(const x of [.82,1.58]){
      box(dark,x,1.93,y+1.07,.48,.41,.12)
      round(gold,x,1.93,y+1.146,.166,.033)
      for(let j=-2;j<=2;j++)for(const axis of [0,1])
        box(wood,x+(axis?0:j*.047),1.93+(axis?j*.047:0),y+1.166,axis?.26:.012,axis?.012:.26,.009)
    }
    box(lamp,m,1.05,y+2.61,1.95,.1,.043)
    return true
  }
  if(banh){
    sign(label,m,3.12,w-.04,.9,'#313842',cream)
    canopy(k.wall,1.06)
    for(let i=0;i<37;i++)box(wood,.07+i*(w-.14)/36,-1.102,y+2.35,.023,.03,.179)
    sign(label,.69,2.38,1.24,.223,'#56473b',cream,1.131)
    box(ivory,(r+w)/2,-.31,y+.81,w-r,.058,.051)
    for(let i=0;i<5;i++)box(ivory,r+.04+(w-r-.08)*i/4,-.31,y+.43,.039,.05,.86)
    const poster=surface((w+r)/2,-.087,y+1.54,w-r-.07,1.31,c=>{
      c.translate((w-r-.07)/2,.65);c.rotate(-.86)
      for(const [i,color] of ['#ba7329','#f2c681','#608338','#9e431d','#e5ad5a'].entries()){
        c.fillStyle=color;c.beginPath();c.ellipse(0,0,.63,.26-i*.044,0,0,Math.PI*2);c.fill()
      }
    },.995)
    poster.name='Bánh mì window decal'
  }else if(mala){
    sign(label,m,3.01,w,.73,'#b72c37','#ffd36d',.33)
    sign(unit.upper,m,3.69,w,.6,'#e8e2e0','#33292b',.32,.41)
    vertical('光年中餐',w-.29,1.35,.49,2.43,'#b82a32','#f6ca5f')
    vertical('백식당',.23,1.64,.35,1.78,cream,ink)
    sign('22-6',.23,.56,.34,.209,'#173980',cream,.23)
    for(let i=0;i<7;i++)box(dark,m,.23+i*.35,y+2.52,.08,.18,.14)
  }else if(hug){
    box(ivory,m,-.067,y+3.13,w,.2,1.17)
    for(const [i,s] of ['휴그린','프로틴','카페'].entries())
      sign(s,w*[.2,.537,.84][i],3.31,w*[.332,.342,.266][i],.69,'#eee6e1',i===1?'#674236':'#609f39',.19,.78)
    sign('HUGREEN PROTEIN CAFE',m,2.82,w-.16,.29,'#eee6e1',ink,.19)
    round(ivory,w-.58,-.29,y+.3,.217,.58)
    round(wood,w-.58,-.29,y+.89,.038,1.07)
    for(let j=0;j<16;j++){
      box(j%2?leaf:green,w-.58+Math.sin(j*2.4)*.275,-.29+Math.cos(j*2.4)*.215,y+1.3+j*.038,.26,.21,.189)
    }
    sign('사전행사',r+.53,1.2,.82,1.67,'#e3b2a7',cream,.41,.104)
  }else if(office){
    sign('원앙 부동산 중개인 사무소',m,3.25,w,.72,'#e96f3d','#233f92',.26,.47)
    // The striped alley gate fills the gap before Recordism.
    box(silver,w+.377,.18,y+1.11,.76,.07,2.22)
    for(let i=0;i<19;i++)box([k.grey,silver,silver,silver,blush,silver,gold][i%7],w+.377,.124,y+.062+i*.114,.72,.037,.098)
    sign('928-2615',m,2.76,w,.26,'#243e7c',cream,.26)
    for(let row=0;row<3;row++)sign(['원룸','주택','상가'][row],.72,1.86-.336*row,.87,.3,'#e96f3d',cream,.102)
  }else if(label==='RECORDISM'){
    sign(label,m,2.92,w,.61,'#221e20',cream,.203,.53)
    sign('정연빌딩',m,3.66,w,.72,'#b6a49b','#577940',.17)
    sign('22-2',w-.31,2.03,.51,.315,'#173980',cream)
  }else if(rice){
    canopy(teal,1.1)
    sign('볶음밥',m,3.34,w-.38,1.08,cream,'#701d2b',.25,.58)
    sign('철판',m-.56,3.75,.56,.18,cream,'#701d2b',.264)
    surface(m+1.3,-.269,y+3.36,.84,.67,c=>{
      c.strokeStyle=wine;c.lineWidth=.06;c.beginPath()
      c.moveTo(.02,.34);c.lineTo(.42,.05);c.lineTo(.82,.34);c.moveTo(.17,.22)
      c.lineTo(.17,.61);c.lineTo(.67,.61);c.lineTo(.67,.22);c.stroke()
    },.999)
    bench(.86,1.16)
    sign('포장 · 배달',.93,.93,1.41,.46,cream,wine,.11)
  }
  const counter=d<4?d-.87:d-1.48
  const top=office?wood:hug?ivory:k.tile
  box(top,m,counter,y+.47,w-.37,1.04,.94)
  box(office?slate:ivory,m,counter,y+.96,w-.36,1.14,.07)
  box(dark,m,counter,y+1.19,.44,.14,.375)
  for(const x of [.67,w-.67]){
    box(lamp,x,m,y+2.62,.097,Math.min(w,d)-.6,.056)
    if(office){
      box(wood,x,1.67,y+.37,.62,.54,.72)
      box(dark,x,1.95,y+.86,.62,.07,.58)
    }else if(label==='RECORDISM'||hug){
      for(let j=0;j<5;j++){
        box(top,x,1.87,y+.29+j*.39,.88,1.05,.044)
        for(let i=0;i<5;i++){
          const z=1.53+i*.17
          if(hug)round([silver,ivory,green][(i+j)%3],x,z,y+.45+j*.39,.068,.245)
          else box([dark,ivory,slate,red][(i+j)%4],x,z,y+.469+j*.39,.34,.14,.318)
        }
      }
    }else{
      for(const z of [2.17,4.12]){
        box(wood,x,z,y+.78,.83,.94,.07)
        round(slate,x,z,y+.4,.068,.78)
        for(const dir of [-1,1]){
          round(dark,x,z+.68*dir,y+.23,.15,.45)
          round(rice?teal:red,x,z+.68*dir,y+.46,.207,.063)
        }
        if(rice)box(slate,x,z,y+.819,.51,.6,.02)
        else round(ivory,x,z,y+.85,.134,.063)
      }
    }
  }
  return true
}
