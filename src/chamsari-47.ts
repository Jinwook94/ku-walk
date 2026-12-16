import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {drive47,duck47,end47,gym47,rise47,row47,run47,salon47,split47,stair47,start47,steps47,
  tables47,chairs47,sims47,weights47,shop47} from './chamsari-47-layout'
import {draw47} from './chamsari-47-front'

function shell(k:RowKit){
  const {box,ivory,wood,dark,grey,wall,silver,lamp}=k
  const ceiling=gym47+3.52,brick=k.paint('#75463e')
  const height=ceiling-salon47,mid=salon47+height/2
  for(const u of [.072,11.09])box(brick,u,5.11,mid,.144,10.22,height)
  box(brick,5.58,10.15,mid,11.16,.14,height)
  box(wall,5.58,.064,(duck47+salon47)/2,11.16,.128,duck47-salon47)
  box(dark,5.58,5.11,salon47-.098,11.16,10.22,.196)
  for(const [mat,y] of [[wood,duck47],[ivory,drive47],[grey,gym47]] as const)
    box(mat,3.775,5.11,y-.111,7.55,10.22,.222)
  box(wall,5.58,5.11,ceiling+.093,11.16,10.22,.186)
  box(wood,3.775,8.9,duck47+1.765,7.55,.12,3.53)
  box(grey,9.355,start47/2,duck47-.101,3.61,start47,.202)
  box(ivory,9.355,(10.22+end47)/2,drive47-.107,3.61,10.22-end47,.214)
  box(ivory,8.453,start47/2,gym47-.107,1.806,start47,.214)
  // The upper return flight is directly above the basement descent.
  box(wall,7.55,5.11,duck47+1.747,.15,10.22,3.494)
  box(wall,7.55,3.681,(salon47+duck47)/2,.15,7.362,duck47-salon47)
  box(wall,7.55,3.681,(gym47+drive47)/2,.15,7.362,gym47-drive47)
  box(wall,7.55,5.88,gym47+1.833,.15,8.68,3.67)
  box(wall,split47,4.22,(salon47+gym47)/2,.115,6.22,gym47-salon47)
  box(wall,split47,.569,(drive47+ceiling)/2,.115,1.14,ceiling-drive47)
  box(wall,split47,8.735,(salon47+duck47)/2,.115,2.97,duck47-salon47)
  box(wall,9.355,.095,(ceiling+duck47+2.63)/2,3.61,.19,ceiling-duck47-2.63)
  for(const route of ['drive','salon','gym'] as const){
    const u=route==='drive'?10.188:8.514,rail=route==='drive'?10.86:7.79
    for(let i=0;i<steps47;i++){
      const d=start47+(i+.5)*run47,y=stair47(d,route),right=route==='drive'
      box(route==='salon'?dark:grey,u,d,y-.126,1.682,run47,.252)
      box(silver,u,d+(right?-1:1)*(run47/2-.013),y-.009,1.683,.026,.018)
      if(i%3===0)box(silver,rail,d,y+.419,.042,.042,.838)
      if(i%5===0)box(lamp,rail+(right?.102:-.102),d,y+.254,.038,.121,.081)
    }
    const y=(stair47(0,route)+stair47(8,route))/2
    k.f.box(silver,rail,y+.852,-(start47+end47)/2,steps47*Math.hypot(run47,rise47),.051,.054,Math.PI/2,
      Math.atan2(route==='drive'?rise47:-rise47,run47))
  }
  for(const u of [7.671,11.006])box(ivory,u,-.009,duck47+1.324,.232,.362,2.744)
  for(const u of [8.139,8.97,9.821,10.54]){
    box(dark,u,-.121,duck47+2.483,.129,.133,.18)
    box(lamp,u,-.121,duck47+2.39,.121,.122,.01)
  }
  k.f.box(lamp,7.659,duck47+1.664,-3.152,3.688,.053,.057,Math.PI/2,-.389)
  box(k.slate,8.468,7.156,duck47+1.19,1.703,.13,3.931)
  k.surface(7.678,-.238,duck47+1.021,.258,1.363,c=>{
    k.gradient(c,.26,1.37,'#271f27','#141014')
    for(const [i,t] of [...'아이언맨즈헤어'].entries())k.lettering(c,t,.131,.106+i*.189,.163,.212,'#eee')
  })
  box(grey,5.58,-.146,duck47-.174,11.16,.292,.348)
  box(dark,5.58,-.439,duck47-.273,11.16,.294,.306)
  for(const y of [salon47,duck47,drive47,gym47]){
    for(const d of [1.63,4.76,7.89])box(lamp,3.75,d,y+3.384,.174,1.437,.058)
    box(lamp,8.62,8.516,y+3.388,.133,1.383,.052)
  }
  frontage(k,.136,7.45,3.68,duck47,duck47+2.65)
}

function interiors(k:RowKit){
  const {box,dark,wood,ivory,silver,round,lamp,paint,surface,gradient,lettering}=k
  const burgundy=paint('#74362e'),leather=paint('#322b28'),mirror=paint('#96adb1')
  for(const [h,title,wallColor,tile] of [
    [salon47,'IRON MEN’S HAIR','#231f20','#434042'],[duck47,'','#815237','#623927'],
    [drive47,'고수의운전면허','#212728','#898b88'],[gym47,'근력학교','#353537','#3f4043'],
  ] as const){
    const floor=surface(3.747,5.102,h+.008,7.432,10.132,c=>{
      gradient(c,7.44,10.14,tile,tile)
      const pitch=h===duck47?.148:.613
      c.strokeStyle='#20191a59';c.lineWidth=.009
      for(let i=0;i<10.14/pitch;i++)for(let j=-1;j<13;j++)
        c.strokeRect(j*.61+(i%2&&h===duck47?.305:0),i*pitch,.61,pitch)
    },1,1,64)
    floor.rotation.x=-Math.PI/2
    if(!title)continue
    surface(3.749,h===gym47?10.05:.219,h+1.734,7.176,3.383,c=>{
      gradient(c,7.18,3.39,wallColor,'#19171c')
      c.fillStyle='#ffffff0a'
      for(let j=0;j<85;j++)c.fillRect(.032+j*.085,.004,.046,3.384)
      lettering(c,title,3.588,1.54,.677,5.74,'#eee6da')
      c.fillStyle=h===drive47?'#e5b145':'#bd8867';c.fillRect(1.082,2.172,5.014,.032)
    },1,1,116).rotation.y=h===gym47?0:Math.PI
  }
  for(const {u,d} of tables47){
    box(dark,u,d,duck47+.371,.431,.437,.742)
    box(wood,u,d,duck47+.755,1.746,.956,.082)
    round(silver,u,d,duck47+.807,.337,.027)
    round(dark,u,d,duck47+.826,.286,.016)
    for(let i=-4;i<=4;i++)box(silver,u+i*.056,d,duck47+.838,.012,Math.sqrt(.29**2-(i*.056)**2)*2,.009)
    for(const s of [-1,1]){
      box(wood,u,d+s*.704,duck47+.209,1.725,.336,.418)
      box(burgundy,u,d+s*.831,duck47+.644,1.725,.101,.53)
      round(ivory,u+s*.654,d+.185,duck47+.834,.124,.077)
      round(silver,u+s*.638,d-.261,duck47+.903,.071,.214)
    }
    round(dark,u,d,duck47+2.652,.102,1.43)
    round(silver,u,d,duck47+1.935,.244,.196)
    round(lamp,u,d,duck47+1.824,.176,.021)
  }
  for(let j=0;j<3;j++){
    const u=1.44+2.31*j
    surface(u,8.82,duck47+2.06,1.794,1.51,c=>{
      gradient(c,1.8,1.51,'#43231e','#1d1915')
      lettering(c,['훈제오리','훈제삼겹','옛날통닭'][j],.897,.302,.212,1.46,'#f7d69c')
      for(let i=0;i<5;i++){
        c.fillStyle='#c8ae84';c.fillRect(.18,.606+i*.158,.723+k.random()*.33,.024)
        c.fillRect(1.34,.606+i*.158,.262,.024)
      }
    })
  }
  for(const {u,d} of chairs47){
    const sign=u>3?1:-1
    box(wood,u+sign*.94,d,salon47+.455,.372,1.617,.91)
    box(mirror,u+sign*1.04,d,salon47+1.687,.049,1.353,1.503)
    for(const s of [-1,1])box(lamp,u+sign*.984,d+s*.705,salon47+1.687,.044,.038,1.503)
    round(silver,u,d,salon47+.223,.115,.446)
    round(silver,u,d,salon47+.032,.373,.064)
    box(leather,u,d,salon47+.536,.699,.715,.18)
    box(leather,u-sign*.316,d,salon47+.894,.144,.73,.704)
    for(const s of [-1,1])box(leather,u,d+s*.391,salon47+.731,.611,.088,.143)
  }
  for(const {u,d} of sims47){
    box(dark,u,d,drive47+.109,1.59,2.196,.218)
    box(leather,u,d+.534,drive47+.517,.783,.876,.598)
    box(leather,u,d+.931,drive47+1.062,.775,.172,.941)
    box(dark,u,d-.904,drive47+.809,.131,.137,1.234)
    box(dark,u,d-.866,drive47+1.414,1.761,.139,.949)
    const wheel=surface(u,d-.059,drive47+1.071,.581,.581,c=>{
      c.strokeStyle='#111619';c.lineWidth=.059;c.beginPath();c.arc(.29,.29,.252,0,7);c.stroke()
      c.fillStyle='#32393d';c.fillRect(.026,.267,.531,.043);c.fillRect(.262,.287,.056,.26)
    },.999)
    wheel.rotation.x=-.36
    const display=surface(u,d-.784,drive47+1.414,1.654,.853,c=>{
      gradient(c,1.66,.86,'#77bad9','#eef3ed')
      c.fillStyle='#638557';c.fillRect(0,.371,1.66,.483)
      c.fillStyle='#434348';c.beginPath();c.moveTo(.777,.371);c.lineTo(.889,.371);c.lineTo(1.57,.853);c.lineTo(.084,.853);c.fill()
      c.fillStyle='#ffffeb';for(let i=0;i<4;i++)c.fillRect(.821,.389+i*.123,.022,.091)
    })
    display.rotation.y=Math.PI
  }
  for(const {u,d} of weights47){
    box(dark,u,d,gym47+.05,1.822,1.98,.1)
    box(leather,u,d,gym47+.496,.438,1.72,.123)
    for(const q of [-.65,.65]){
      box(silver,u,d+q,gym47+.254,.084,.089,.4)
      box(silver,u+q,d+.474,gym47+.802,.063,.072,1.473)
    }
    box(silver,u,d+.474,gym47+1.293,1.81,.051,.049)
    for(const q of [-.79,.79])for(let j=0;j<3;j++)
      box(dark,u+q+j*.041,d+.474,gym47+1.293,.038,.364-j*.041,.364-j*.041)
  }
}

export function add47(world:Group){
  const k=createRowKit(world,row47)
  shell(k)
  interiors(k)
  draw47(k)
  k.g.name=shop47.name
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
