import type {Group} from 'three'
import type {Geography} from './geo'
import {createRowKit,type RowKit} from './ku-anam138'
import {center,centerSide,centerPoint,rampRun} from './chamsari-center-layout'

function elevation(k:RowKit,width:number,front:boolean){
  const {box,surface,gradient,dark,slate,silver,glass,random}=k
  const cladding=k.paint('#ddd8ce'),aluminium=k.paint('#8f9495')
  const span=width-4.2,mid=width/2
  const panels=front?10:12
  box(slate,mid,.06,12.55,width-.86,.17,2.27)
  for(const left of [true,false]){
    const edge=left?0:width-2.1
    const rounded=(front!==left)
    const inset=rounded?.49:0
    const u=edge+1.05+(left?1:-1)*inset/2
    box(slate,u,.16,6.08,2.1-inset,.37,15.18)
    for(let i=0;i<2;i++)for(let j=0;j<9;j++){
      const w=(2.1-inset)/2
      box(cladding,u+(i-.5)*w,-.059,1.71+j*1.409,w-.019,.096,1.394)
    }
    for(const y of [4.64,8.18,11.48])box(silver,u,-.111,y,2.1-inset,.033,.166)
  }
  for(let i=0;i<panels;i++){
    const w=span/panels
    box(cladding,2.1+(i+.5)*w,-.059,12.51,w-.016,.096,2.26)
  }
  for(const [y,h] of [[4.91,1.78],[8.5,1.76]]){
    box(aluminium,mid,.15,y,span,.16,h)
    surface(mid,.05,y,span,h,c=>{
      gradient(c,span,h,'#88919f','#c5c7c4')
      for(let j=0;j<panels;j++){
        c.fillStyle=random()>.48?'#dbe7ff20':'#29334022'
        c.fillRect(j*span/panels,0,span/panels,h)
      }
    },1,1,65)
  }
  for(const [y,h] of [[2.4,3.2],[6.71,1.83],[10.37,1.98]]){
    if(y>4 || !front){
      surface(mid,.17,y,span,h,c=>{
        gradient(c,span,h,y>4?'#293440':'#413727',y>4?'#526173':'#81745e')
        for(let i=0;i<panels;i++){
          const w=span/panels,x=i*w
          if(random()>.73){
            c.fillStyle='#99a9a799';c.fillRect(x,0,w,h*.84)
            for(let t=0;t<h*.84;t+=.047){c.fillStyle='#758383';c.fillRect(x,t,w,.009)}
          }
          for(let j=0;j<12;j++){
            c.fillStyle='#10151718';c.fillRect(x+random()*w,h*(.56+random()*.4),.09,h*.39)
          }
        }
      },1,1,86)
    }
    box(silver,mid,.08,y-h/2,span,.14,.076)
    box(dark,mid,.08,y+h/2,span,.14,.054)
    if(!front||y>4)box(glass,mid,.12,y,span,.02,h)
    else for(const x of [3.74,width-3.74])box(glass,x,.08,y,3.26,.022,h)
  }
  for(let i=0;i<=panels;i++){
    const u=2.1+span*i/panels
    const start=front && Math.abs(u-mid)<1.86?4.01:.77
    box(aluminium,u,.003,(start+11.43)/2,.089,.24,11.43-start)
    box(silver,u-.018,-.123,(start+11.43)/2,.028,.022,11.43-start)
  }
}

function sign(k:RowKit,u:number,d:number,y:number,w:number,small=false){
  k.surface(u,d,y,w,1.04,c=>{
    k.gradient(c,w,1.04,'#634440','#3a2b29')
    for(let i=0;i<7;i++){
      c.strokeStyle='#b9d1ce';c.lineWidth=.016;c.beginPath()
      c.arc(.41,.47,.056+i*.036,0,Math.PI*1.75);c.stroke()
    }
    k.lettering(c,'청소년그루터기재단',w/2+.28,small?.36:.5,.346,w-.9,'#f1eee4')
    if(small)k.lettering(c,'그루터기다문화센터',w/2,.772,.215,w-.96,'#f8f7f2')
  })
}

function lobby(k:RowKit,geo:Geography){
  const {box,wall,ivory,dark,lamp,wood,glass,silver}=k
  const brown=k.paint('#66443e')
  box(wall,6.9,10.96,6.12,13.8,9.76,14.96)
  box(wall,6.9,3.29,8.82,13.8,5.58,9.48)
  box(wall,6.9,3.04,-.69,13.8,6.08,1.38)
  for(const u of [1.05,12.96])box(ivory,u,3.26,2.01,1.7,5.64,4.02)
  box(ivory,7.1,3.1,4.02,9.83,6,.12)
  box(wood,7.1,6.05,1.52,3.51,.12,3.04)
  for(const u of [6.55,7.65]){
    box(dark,u,5.95,1.29,1.07,.095,2.58)
    box(silver,u,5.89,1.69,.86,.04,1.35)
  }
  for(const u of [3.75,10.45])box(k.grey,u,.08,.41,3.3,.22,.82)
  box(wood,4.23,4.38,.52,2.01,1.07,1.04)
  box(wood,11.3,3.04,.29,.85,3.04,.58)
  for(const u of [4,7.1,10.2])box(lamp,u,3,3.95,.48,1.67,.056)
  for(const t of [-1,1]){
    box(brown,7.1+t*1.56,-.22,1.51,.46,.55,3.02)
    box(glass,7.1+t*1.13,-.11,1.39,.42,.02,2.78)
    box(silver,7.1+t*.92,-.12,1.39,.068,.104,2.78)
    box(silver,7.1+t*1.11,-.154,1.12,.35,.094,.052)
    box(glass,7.1+t*.87,.32,1.39,.025,.9,2.78)
    box(silver,7.1+t*.84,.74,1.39,.052,.053,2.78)
  }
  box(brown,7.1,-.22,3.42,3.6,.55,1.28)
  sign(k,7.1,-.508,3.42,3.57)
  const run=rampRun,drop=center.base-geo.meshHeight(...centerPoint(7.1,-run))
  const a=Math.atan2(drop,run)
  // Stair-free approach with stainless handrails. Roll in the frame of the ramp.
  const along=(m:Parameters<typeof box>[0],u:number,h:number,w:number,t:number)=>
    k.f.box(m,u,h-drop/2,run/2,Math.hypot(run,drop),t,w,-Math.PI/2,-a)
  along(k.grey,7.1,-.086,2.67,.17)
  for(const x of [5.81,8.39]){
    for(let j=0;j<=9;j++)box(silver,x,-run*j/9,.46-drop*j/9,.05,.05,.92)
    for(const y of [.13,.7,.93])along(silver,x,y,.053,.053)
  }
}

function garden(k:RowKit,geo:Geography){
  const {box,f,surface,silver,dark,green,leaf,random,red,gold}=k
  box(dark,7.96,-.33,.19,11.76,.82,1.55)
  surface(7.96,-.757,.17,11.76,1.53,c=>{
    k.gradient(c,11.76,1.53,'#96938e','#585557')
    for(let i=0;i<27000;i++){
      c.fillStyle=random()>.46?'#c9c5bd7a':'#181a1999'
      c.fillRect(random()*11.76,random()*1.53,.016,.016)
    }
    for(let i=0;i<20;i++){
      c.fillStyle='#393939';c.fillRect(i*.588,0,.016,1.53)
    }
  },1,1,106)
  box(silver,7.96,-.37,.94,11.76,.85,.083)
  const colors=[red,k.paint('#cf7fae'),k.ivory,gold]
  for(let j=0;j<121;j++){
    const u=2.18+j*.096,d=-.27-random()*.34
    box(j%3?green:leaf,u,d,1.04,.2,.27,.16+random()*.16)
    box(colors[j%4],u,d,1.16+random()*.088,.068,.09,.06,j)
  }
  const ground=(u:number)=>geo.meshHeight(centerSide.x+1.01,centerSide.z-u)-center.base
  for(let i=0;i<=13;i++){
    const u=.66+i*1.41,y=ground(u)
    box(silver,u,-1.01,y+.396,.071,.074,.792)
    box(red,u,-1.01,y+.735,.078,.08,.07)
    box(gold,u,-1.01,y+.661,.078,.08,.064)
    if(i===13)break
    const chain=(t:number)=>y+.703+t*(ground(u+1.41)-y)-.78*t*(1-t)
    for(let j=0;j<8;j++){
      const y0=chain(j/8),y1=chain((j+1)/8)
      f.box(silver,u+(j+.5)*1.41/8,(y0+y1)/2,1.01,.19,.023,.022,0,Math.atan2(y1-y0,1.41/8))
    }
  }
  box(k.wall,18.11,5.23,2.7,4.54,10.44,6.62)
  sign(k,18.12,-.072,4.13,3.98,true)
  surface(18.12,-.059,2.25,3.55,2.71,c=>{
    k.gradient(c,3.55,2.71,'#86a89a','#d3d2a8')
    for(const x of [.51,2.93]){
      c.fillStyle='#817147';c.fillRect(x,.5,.056,1.74)
      for(let j=0;j<7;j++){
        c.fillStyle='#246854';c.beginPath();c.ellipse(x,.58,.092,.51,j*.8,0,7);c.fill()
      }
    }
    c.fillStyle='#f8c952';c.beginPath();c.arc(1.68,.63,.29,0,7);c.fill()
    k.lettering(c,'WE LOVE',2.04,1.89,.32,1.7,'#243a3b')
    k.lettering(c,'SUMMER',2.04,2.26,.32,1.7,'#243a3b')
  })
}

export function addCenter(world:Group,geo:Geography){
  const front=createRowKit(world,center),side=createRowKit(world,centerSide)
  for(const k of [front,side]){k.g.position.y=center.base;k.g.name=center.name}
  lobby(front,geo)
  elevation(front,14.2,true)
  elevation(side,15.84,false)
  const panel=front.paint('#dcd6ce')
  for(let j=0;j<10;j++){
    const a=(j+.5)*Math.PI/20
    for(let i=0;i<9;i++)front.f.box(panel,13.71+.592*Math.sin(a),1.71+i*1.409,-.49+.592*Math.cos(a),.099,1.394,.041,a)
  }
  garden(side,geo)
  for(const k of [front,side])k.f.attach(k.g)
  return {dispose(){for(const k of [front,side]){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
