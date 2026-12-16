import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {slab} from './chamsari-slab'
import {row45,alley45,step45,stair45,backRise,shop45,ventiY,greekY,ricoY,upper45,lower45,
  booths45,greekCases,ventiBars} from './chamsari-45-layout'
import {front45} from './chamsari-45-front'

function steps(k:RowKit,u:number,w:number,side:boolean,up=false){
  const {start,run,count,rise}=step45
  const rail=u+(up?1:-1)*(w/2-.064)
  const sign=up?1:-1
  for(let j=0;j<count;j++){
    const d=start+(j+.5)*run,y=stair45(d,side,up)
    k.box(up?k.wood:k.slate,u,d,y-.122,w,run,.244)
    k.box(k.silver,u,d-sign*(run/2-.014),y-.007,w,.027,.014)
    if(j%4===0)k.box(k.silver,rail,d,y+.416,.039,.048,.832)
    if(j%3===0)k.box(k.lamp,rail,d,y+.26,.027,.089,.042)
  }
  const r=side?backRise:rise
  k.f.box(k.silver,rail,(stair45(0,side,up)+stair45(7,side,up))/2+.84,-start-count*run/2,
    Math.hypot(r,run)*count,.048,.053,Math.PI/2,sign*Math.atan(r/run))
}

function structure(k:RowKit,n:RowKit){
  const {box,wall,grey,dark,ivory,silver,wood,lamp}=k
  const top=upper45+3.54
  box(dark,7.71,7.275,lower45-.108,15.42,14.55,.216)
  for(const [u,d,w,t] of [[15.351,7.275,.138,14.55],
    [7.71,14.48,15.42,.14],[12.171,3.481,.144,6.962],[13.79,3.991,.119,6.018],[3.525,12.46,7.05,.145]])
    box(wall,u,d,(top+lower45)/2,w,t,top-lower45)
  box(wall,.069,6.23,(ventiY+lower45)/2,.138,12.46,ventiY-lower45)
  box(wall,6.085,.074,(ventiY+lower45)/2,12.17,.148,ventiY-lower45)
  box(wall,.069,10.146,25.948,.138,4.628,3.86)
  box(wall,.069,13.491,29.12,.138,2.118,4.62)
  box(wood,2.605,3.72,ventiY-.104,5.21,7.44,.208)
  box(ivory,6.99,3.72,greekY-.106,3.56,7.44,.212)
  slab(k,grey,[[0,7.44],[8.77,7.44],[8.77,0],[12.17,0],[12.17,6.98],[15.42,6.98],
    [15.42,14.55],[7.05,14.55],[7.05,12.46],[0,12.46]],ricoY-.21,ricoY)
  box(grey,13.795,.655,ricoY-.106,3.25,1.31,.212)
  box(grey,.655,13.505,ventiY-.11,1.31,2.09,.22)
  slab(k,ivory,[[0,0],[12.17,0],[12.17,6.59],[15.42,6.59],[15.42,14.55],[0,14.55]],upper45-.211,upper45)
  box(dark,7.71,7.275,top+.106,15.42,14.55,.212)
  box(ivory,5.21,3.72,25.916,.146,7.44,3.83)
  box(ivory,8.77,3.72,25.916,.146,7.44,3.83)
  box(wall,6.085,7.44,25.916,12.17,.148,3.83)
  box(silver,13.03,6.892,ricoY+1.52,1.56,.104,3.22)
  box(dark,13.79,.084,29.132,3.26,.168,4.61)
  for(const u of [12.226,15.28])box(grey,u,.012,ricoY+1.21,.212,.2,2.44)
  for(const u of [.149,1.986])n.box(n.grey,u,.043,ventiY+1.238,.233,.211,2.52)
  for(const d of [2.13,5.61,9.16,12.49])for(const u of [2.97,6.96,10.42]){
    box(lamp,u,d,upper45+3.461,.126,1.106,.055)
    if(d<7.4)box(lamp,u,d,upper45-.279,1.184,.094,.063)
  }
  for(const u of [3.312,9.235])box(lamp,u,5.604,23.796,.046,10.768,.029)
  const planks=k.surface(6.121,7.237,upper45+.006,11.96,14.174,c=>{
    k.gradient(c,12,14.18,'#79716a','#554e48')
    c.strokeStyle='#392e294a';c.lineWidth=.012
    for(let i=0;i<20;i++)for(let j=0;j<24;j++)c.strokeRect(i*.602,j*.602,.598,.598)
  },1,1,64)
  planks.rotation.x=-Math.PI/2
  for(const u of [1.16,6.37,10.98])box(k.slate,u,13.821,upper45+1.76,.353,.556,3.52)
  steps(k,12.989,1.482,false)
  steps(k,14.558,1.416,false,true)
  steps(n,1.068,1.824,true)
  frontage(k,.168,5.124,1.272,ventiY,26.658)
  frontage(k,5.291,8.69,6.331,greekY,26.764)
  frontage(k,8.846,12.09,0,ricoY,26.78)
}

function booths(k:RowKit){
  const {box,paint,dark,lamp,glass,surface,gradient,lettering}=k
  const midnight=paint('#20223a'),ruby=paint('#833446'),trim=paint('#c69961')
  const y=lower45
  for(const u of [3.308,9.234]){
    k.surface(u,.155,y+1.489,1.217,2.786,c=>{
      gradient(c,1.22,2.79,'#241a2d','#101326')
      lettering(c,'RICOSTAR',.611,.937,.179,1.134,'#f6cb5f')
      for(let i=0;i<24;i++){
        c.fillStyle=i%2?'#c65898':'#6ab8c9';c.fillRect(.047+i*.047,1.82,.029,-.118-.42*k.random())
      }
    }).rotation.y=Math.PI
    const floor=surface(u,5.59,y+.006,1.066,10.845,c=>{
      gradient(c,1.07,10.85,'#252234','#23222b')
      for(let i=0;i<17;i++){
        c.fillStyle='#16131d';c.fillRect(0,.658*i,1.07,.017)
      }
      for(const x of [.037,1.018]){c.fillStyle='#936b62';c.fillRect(x,0,.018,10.85)}
    },1,1,86)
    floor.rotation.x=-Math.PI/2
  }
  for(const [i,{u,d,face}] of booths45.entries()){
    const back=face>0?u+.046:u+2.244,door=face>0?u+2.246:u+.044
    for(const z of [d+.037,d+2.139])box(midnight,u+1.145,z,y+1.46,2.29,.074,2.92)
    box(dark,back,d+1.088,y+1.46,.092,2.176,2.92)
    box(ruby,back+face*.257,d+1.088,y+.234,.506,1.942,.468)
    box(ruby,back+face*.086,d+1.088,y+.793,.156,1.944,.659)
    for(const z of [d+.264,d+1.912]){
      box(midnight,door,z,y+1.46,.082,.528,2.92)
      box(trim,door+face*.049,z,y+1.242,.021,.428,2.354)
      box(glass,door+face*.066,z,y+1.33,.02,.393,2.091)
    }
    box(dark,door,d+1.088,y+2.544,.089,1.12,.752)
    box(lamp,u+1.143,d+1.088,y+2.811,.482,.12,.044)
    const plaque=surface(door+face*.059,d+1.088,y+2.406,.826,.414,c=>{
      gradient(c,.83,.42,'#391e3b','#211e2c')
      lettering(c,'RICO  '+String(i+1).padStart(2,'0'),.413,.204,.177,.752,'#ffdc89')
    })
    plaque.rotation.y=face*Math.PI/2
    // Display on the side partition keeps the booth door clear.
    box(dark,u+1.233,d+.106,y+1.463,1.172,.069,.736)
    const screen=surface(u+1.233,d+.15,y+1.463,1.068,.659,c=>{
      gradient(c,1.07,.66,'#32477c','#190f2f')
      for(let j=0;j<23;j++){
        c.fillStyle=j%2?'#34b5a7':'#b860a5'
        c.fillRect(.082+j*.04,.554,.028,-(.03+k.random()*.295))
      }
      lettering(c,'RICOSTAR',.536,.137,.107,.816,'#ffdb76')
    },1,1,100)
    screen.rotation.y=Math.PI
  }
}

function coffee(k:RowKit){
  const {box,dark,wood,ivory,silver,round,paint}=k
  const packaging=[paint('#3f6651'),paint('#c97633'),paint('#b7423a'),ivory]
  for(const [cases,y] of [[ventiBars,ventiY],[greekCases,greekY]] as const){
    for(const [a,b,l,t] of cases){
      const u=(a+b)/2,d=(l+t)/2,w=b-a,h=t-l
      box(cases===ventiBars?wood:ivory,u,d,y+.502,w,h,1.004)
      box(silver,u,d,y+1.016,w,h,.049)
      for(let j=0;j<6;j++){
        const x=w>h?a+w*(j+.5)/6:u,z=w>h?d:l+h*(j+.5)/6
        round(packaging[j%4],x,z,y+1.14,.074,.201)
        round(ivory,x,z,y+1.249,.079,.023)
      }
    }
  }
  box(dark,3.582,3.082,ventiY+1.443,1.316,.61,.449)
  for(const u of [3.191,3.622,4.024])box(silver,u,2.741,ventiY+1.379,.059,.091,.216)
  box(k.slate,3.782,.129,ventiY+.536,2.613,.256,1.072)
  for(let j=0;j<3;j++){
    const x=1.01+j*1.59
    k.surface(x,7.35,ventiY+2.041,1.464,1.351,c=>{
      k.gradient(c,1.47,1.36,'#332627','#17161b')
      k.lettering(c,['COFFEE','BEVERAGE','DESSERT'][j],.732,.173,.136,1.296,'#ff8249')
      for(let i=0;i<8;i++){
        c.fillStyle='#e3d8cd';c.fillRect(.101,.371+i*.117,.612+.334*k.random(),.026)
        c.fillRect(1.192,.371+i*.117,.175,.026)
      }
    })
  }
}

export function add45(world:Group){
  const k=createRowKit(world,row45),n=createRowKit(world,alley45)
  structure(k,n)
  booths(k)
  coffee(k)
  front45(k,n)
  for(const kit of [k,n]){kit.g.name=shop45.name;kit.f.attach(kit.g)}
  return {dispose(){for(const kit of [k,n]){
    world.remove(kit.g)
    for(const r of kit.resources)r.dispose()
  }}}
}
