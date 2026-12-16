import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {base51,ramp51,bays51,fixtures51,floor51,pitch51,rise51,row51,run51,stair51,steps51,turn51} from './chamsari-51-layout'
import {drawFront51} from './chamsari-51-front'

function structure(k:RowKit){
  const {box,grey,ivory,dark,silver,wood,wall,lamp}=k
  const roof=floor51(6),bottom=floor51(-1)
  for(let i=-1;i<=6;i++){
    const y=floor51(i)
    const mat=i===1?wood:i===2?dark:i===3?wall:i===0?ivory:grey
    if(i===0){
      box(mat,7.85,6.71,y-.113,15.7,13.42,.226)
      box(mat,17.175,.7,y-.113,2.95,1.4,.226)
    }else box(mat,9.325,6.71,y-.113,18.65,13.42,.226)
    if(i===6)break
    for(const u of [1.45,4.82,8.43,11.38,14.34,17.63])for(const d of [1.48,4.56,7.12,10.34,12.48]){
      if(i===0&&u>15.7)continue
      box(lamp,u,d,y+3.574,i===2?2.3:.29,i===2?.064:1.31,.05)
    }
  }
  box(wall,9.325,13.345,(roof+bottom)/2,18.65,.15,roof-bottom)
  box(wall,18.574,6.71,(roof+bottom)/2,.152,13.42,roof-bottom)
  box(wall,.067,6.71,base51-pitch51/2,.134,13.42,pitch51)
  box(wall,.067,9.8,base51+pitch51/2,.134,7.24,pitch51)
  box(wall,9.325,.069,bottom+pitch51/2,18.65,.138,pitch51)
  box(wall,15.7,3.76,base51,.151,7.52,pitch51*2)
  for(const u of [6.72,12.04])box(ivory,u,6.71,base51+1.87,.119,13.42,3.74)
  for(const [a,b] of [[0,6.34],[8.01,13.42]])box(wood,5.97,(a+b)/2,floor51(1)+1.86,.131,b-a,3.72)
  for(const [a,b,c] of bays51)frontage(k,a,b,c,base51,base51+2.64)
  for(const u of [.068,6.71,12.04,15.7,18.565])box(grey,u,.086,base51+1.9,.145,.249,3.8)
  for(let i=0;i<4;i++){
    const d=i===0?-.795:-1.59-(i-.5)*.31,w=i===0?1.59:.31
    box(grey,9.325,d,base51-i*.15-.409,18.65,w,.818)
    box(silver,9.325,d-w/2+.028,base51-i*.15-.006,18.65,.052,.014)
  }
  for(let i=0;i<22;i++){
    const y=base51-(i+1)*rise51,d=1.4+(i+.5)*run51
    box(dark,17.17,d,y-.122,2.78,run51,.244)
    box(silver,17.17,d-run51/2+.018,y-.006,2.78,.036,.012)
    if(i%4===0)box(lamp,18.46,d,y+.248,.065,.137,.087)
  }
  box(dark,17.18,7.46,base51+1.82,2.84,.121,3.64)
}

function northStair(k:RowKit){
  const {box,ivory,wall,grey,silver,dark,lamp}=k
  const roof=floor51(6)
  box(wall,-4.569,9.8,(roof+base51)/2,.142,7.24,roof-base51)
  box(wall,-2.32,13.34,(roof+base51)/2,4.64,.16,roof-base51)
  box(wall,-2.32,9.683,(roof+base51)/2,.11,turn51-stair51,roof-base51)
  for(const [a,b] of [[6.17,6.34],[8.13,13.42]])box(wall,.007,(a+b)/2,(roof+floor51(1))/2,.135,b-a,5*pitch51)
  box(grey,-2.32,9.8,roof-.105,4.64,7.24,.21)
  const angle=Math.atan(ramp51)
  k.f.box(grey,-2.32,base51-.28-.13,-3.09,6.18/Math.cos(angle),.256,4.64,Math.PI/2,angle)
  for(let i=0;i<6;i++){
    const y=floor51(i)
    box(ivory,-2.32,(6.18+stair51)/2,y-.099,4.64,stair51-6.18,.198)
    box(lamp,-2.31,7.15,y+3.57,2.11,.17,.056)
    if(i>0)box(k.glass,-2.32,6.224,y+1.86,4.41,.076,3.72)
    if(i===5)break
    box(grey,-2.32,(turn51+13.42)/2,y+pitch51/2-.113,4.64,13.42-turn51,.226)
    for(const up of [true,false]){
      const u=up?-3.47:-1.17
      for(let j=0;j<steps51;j++){
        const d=stair51+(j+.5)*run51,t=y+rise51*(up?j+1:21-j)
        box(grey,u,d,t-.135,2.19,run51,.27)
        box(silver,u,d+(up?-1:1)*(run51/2-.016),t-.007,2.19,.032,.014)
        if(j%3===0)box(lamp,up?-4.48:-.092,d,t+.318,.059,.13,.08)
      }
    }
  }
  for(const [u,y] of [[-1.17,base51],[-3.47,floor51(5)]])box(dark,u,stair51+.052,y+1.83,2.19,.104,3.66)
}

function finishes(k:RowKit){
  const {surface,gradient,lettering,box,wood,dark}=k
  const rooms=[
    ['OZ   BOARD GAME CAFE','#292636','#383342','#493e43'],
    ['OFF BEAUTY','#a89e90','#8d8374','#796c62'],
    ['daiso','#aca396','#978e81','#8c8376'],
    ['LEVEL UP   PC CAFE','#22242b','#272c37','#22262d'],
    ['BEOLTOON','#947357','#71513b','#785542'],
    ['GYMBOXX','#37393c','#2b2c2e','#393b3e'],
    ['GYMBOXX','#383b40','#2c3034','#37393a'],
  ]
  rooms.forEach(([name,base,a,b],j)=>{
    const y=floor51(j-1),w=j===1?15.63:18.49
    const floor=surface(w/2,6.71,y+.008,w,13.24,c=>{
      const pitch=j===2||j===4?.21:.72
      c.fillStyle=base;c.fillRect(0,0,w,13.24)
      for(let iz=0;iz<13.24/pitch;iz++)for(let ix=-1;ix<w/.72;ix++){
        c.fillStyle=k.random()<.4?a:b
        c.fillRect(ix*.72+(iz%2&&pitch<.3?.36:0),iz*pitch,.706,pitch-.012)
      }
    },1,1,63)
    floor.rotation.x=-Math.PI/2
    const right=j===1?15.61:18.479
    const sign=surface(right-.014,6.814,y+1.857,12.84,3.518,c=>{
      gradient(c,12.84,3.52,j===4?'#deb447':'#26272a',j===1?'#674187':'#11181c')
      for(let i=0;i<93;i++){
        c.fillStyle='#ffffff0a';c.fillRect(i*.142,0,.048,3.52)
      }
      lettering(c,name,6.42,1.513,1.169,10.88,j===4?'#241f22':'#fff')
      c.fillStyle=['#ea4b67','#ac87db','#bc433d','#376a97','#3c302b','#d23332','#d23332'][j]
      c.fillRect(1.261,2.487,10.3,.071)
    },1,1,93)
    sign.rotation.y=-Math.PI/2
  })
  for(let j=0;j<6;j++){
    const y=floor51(j)
    const panel=surface(-4.477,7.14,y+1.636,1.079,1.715,c=>{
      gradient(c,1.08,1.72,'#393638','#222126')
      lettering(c,(j+1)+'F',.54,.361,.482,.94,'#f0e4d7')
      for(const [i,label] of ['6   GYMBOXX','5   GYMBOXX','4   벌툰','3   PC CAFE','2   다이소','1   스타벅스'].entries())
        lettering(c,label,.54,.721+i*.162,.117,.886,5-i===j?'#f6b648':'#fff')
    })
    panel.rotation.y=Math.PI/2
  }
  box(wood,3.35,13.19,base51+1.736,6.49,.16,3.473)
  for(let i=0;i<3;i++){
    const x=1.171+2.14*i
    box(dark,x,13.073,base51+2.321,1.981,.077,1.326)
    surface(x,13.022,base51+2.321,1.946,1.291,c=>{
      gradient(c,1.95,1.29,'#1e2c26','#232623')
      lettering(c,['ESPRESSO','COFFEE','TEA'][i],.973,.209,.166,1.773,'#f7f1da')
      for(let q=0;q<6;q++){
        c.fillStyle='#c5c4b0';c.fillRect(.135,.434+q*.124,.743+k.random()*.544,.029)
        c.fillRect(1.55,.434+q*.124,.244,.029)
      }
    })
  }
}

function rooms(k:RowKit){
  const {box,round,wood,dark,ivory,grey,silver,lamp,random,paint}=k
  const fabric=paint('#5e3837'),leather=paint('#252327'),teal=paint('#215346')
  const colors=['#f1cb9d','#b05138','#aa928a','#587aa1','#e3d6c2','#455450'].map(c=>paint(c))
  const monitors=['#365d96','#5d346c','#277489'].map(c=>paint(c))
  fixtures51.forEach((items,index)=>{
    const y=floor51(index-1)
    for(const {u,d,w,t,kind} of items){
      switch(kind){
        case 'counter':
          box(wood,u,d,y+.506,w,t,1.012)
          box(ivory,u,d,y+1.036,w+.047,t+.048,.048)
          box(dark,u+.9,d,y+1.293,.81,.48,.47)
          for(const a of [-1.12,-.89,-.66])round(ivory,u+a,d,y+1.162,.078,.203)
          break
        case 'seat':
        case 'game':
          round(dark,u,d,y+.354,.064,.708)
          round(kind==='game'?teal:wood,u,d,y+.741,t*.266,.073)
          for(const s of [-1,1]){
            box(wood,u,d+s*t*.386,y+.207,w*.74,.321,.414)
            box(fabric,u,d+s*(t/2-.047),y+.58,w*.74,.092,.673)
          }
          if(kind==='game')for(let j=0;j<3;j++)box(colors[j+1],u,d,y+.82+j*.069,.41,.263,.066)
          break
        case 'rack':
        case 'book':{
          const n=kind==='rack'?5:7
          box(ivory,u,d,y+.905,.086,t,1.81)
          for(let j=0;j<n;j++){
            const top=y+.112+.32*j
            box(kind==='rack'?ivory:wood,u,d,top,w,t,.043)
            const count=Math.floor(t/.23)
            for(let l=0;l<count;l++){
              const h=.14+random()*.137
              box(colors[Math.floor(random()*colors.length)],u,d+t*((l+.5)/count-.5),top+.022+h/2,w-.06,t/count-.018,h)
            }
          }
          break
        }
        case 'desk':
          box(dark,u,d+.389,y+.726,w,.869,.089)
          for(const s of [-1,1]){
            const x=u+s*.618
            box(leather,x,d+.559,y+.346,.15,.59,.694)
            box(dark,x,d+.65,y+1.192,1.019,.096,.637)
            box(monitors[Math.floor(random()*3)],x,d+.598,y+1.192,.951,.022,.552)
            box(grey,x,d+.177,y+.79,.56,.181,.038)
            round(grey,x,d-.421,y+.218,.061,.436)
            box(leather,x,d-.421,y+.49,.58,.571,.111)
            box(leather,x,d-.72,y+.902,.59,.141,.898)
          }
          break
        case 'machine':
          box(grey,u,d,y+.096,w,t,.192)
          box(dark,u,d,y+.205,w-.167,t-.132,.044)
          for(const a of [-.41,.41])box(silver,u+a,d+.64,y+.683,.055,.065,1.16)
          box(dark,u,d+.64,y+1.29,.948,.258,.29)
          box(monitors[2],u,d+.503,y+1.29,.367,.023,.219)
          break
        case 'screen':
          box(fabric,u,d+.76,y+.342,w,.544,.684)
          box(dark,u,d-.95,y+1.33,w,.25,.958)
          box(monitors[1],u,d-.812,y+1.33,w-.155,.032,.842)
          for(const a of [-.907,.907])box(wood,u+a,d,y+1.42,.057,t,2.84)
      }
    }
  })
}

export function add51(world:Group){
  const k=createRowKit(world,row51),entry=createRowKit(world,{...row51,x:row51.x+6.18})
  const north=createRowKit(world,{...row51,ax:-1,az:0})
  structure(k)
  northStair(k)
  frontage(entry,-4.55,-.07,-2.67,base51,base51+2.79)
  rooms(k)
  finishes(k)
  drawFront51(k,entry,north)
  const kits=[k,entry,north]
  for(const kit of kits){kit.g.name='고려대로24길 51';kit.f.attach(kit.g)}
  return {dispose(){for(const kit of kits){
    world.remove(kit.g)
    for(const item of kit.resources)item.dispose()
  }}}
}
