import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {slab} from './chamsari-slab'
import {octRow,octShop,outline,octFloor as floor,octStart as start,octEnd as end,octRun as run,
  octStep,octCount,iceCases,octTables,bevelRow} from './chamsari-octopus-layout'
import {octFront} from './chamsari-octopus-front'

const y=floor(0)
function shell(k:RowKit){
  const {box,dark,wood,grey,wall,ivory,lamp,silver}=k
  const brick=k.paint('#8b4b41')
  slab(k,grey,outline,floor(-1)-.19,floor(-1))
  slab(k,brick,outline,floor(4),floor(4)+.24)
  slab(k,wood,[[0,-1.12],[8.89,-1.12],[11.71,1.7],[11.71,10.77],[10.84,10.77],[10.84,2.42],[8.42,0],[0,0]],y-.301,y-.071)
  for(let i=0;i<10;i++)box(dark,4.42,-.11*i,y-.069,8.84,.009,.004)
  for(let i=0;i<8;i++)box(dark,10.87+.11*i,6.59,y-.069,.01,8.31,.004)
  for(const [u,d,w,l] of [[.066,5.385,.132,10.77],[5.42,10.705,10.84,.13]])
    box(brick,u,d,y+5.04,w,l,16.8)
  for(let n=-1;n<=3;n++){
    const b=floor(n),front=n===2
    if(n>=0){
      box(ivory,1.135,5.385,b-.083,2.27,10.77,.166)
      slab(k,n===1?wood:grey,[[5.25,0],...outline.slice(1,4),[5.25,10.77]],b-.083,b)
    }
    for(const u of [2.27,5.25]){
      const a=front?start:0,l=n===0||front?10.77:end+.15
      if(n===-1)k.underFloor(wall,u,(a+l)/2,.152,l-a,b,y,.083)
      else box(n===0?ivory:wall,u,(a+l)/2,b+1.68,.152,l-a,3.36)
    }
    if(n===0||front)box(grey,3.76,start/2,b-.093,2.98,start,.186)
    if(n===1||n===3)box(grey,3.76,(10.77+end)/2,b-.093,2.98,10.77-end,.186)
    if(n<3)box(wall,3.76,4.248,b+1.68,.124,6.076,3.36)
    for(const d of [1.78,4.77,7.76])for(const u of [1.126,7.756])box(lamp,u,d,b+3.145,.147,1.192,.048)
    box(lamp,3.76,9.36,b+3.143,.8,.129,.05)
  }
  box(ivory,3.015,end/2,floor(3)-.092,1.49,end,.184)
  for(let n=-1;n<=2;n++){
    const up=n%2===0,u=up?4.49:3.01,rail=up?5.068:2.452
    for(let i=0;i<octCount;i++){
      const d=start+(i+.5)*run,b=octStep(n,d)
      box(up?grey:dark,u,d,b-.112,1.367,run,.224)
      box(silver,u,d+(up?-.12:.12),b-.009,1.367,.025,.018)
      if(i%3===0)box(silver,rail,d,b+.416,.036,.04,.832)
      if(i%5===0)box(lamp,rail,d,b+.236,.044,.081,.052)
    }
    k.f.box(silver,rail,floor(n)+2.51,-(start+end)/2,Math.hypot(end-start,3.36),.049,.052,Math.PI/2,
      Math.atan2(up?3.36:-3.36,end-start))
  }
}
function stores(k:RowKit){
  const {box,glass,lamp,silver,ivory,dark,wall}=k
  const colors=[k.gold,k.red,k.green,k.paint('#bf6186'),k.paint('#3585ac')]
  frontage(k,.123,2.16,1.13,y,y+2.41)
  for(const d of iceCases){
    box(ivory,.46,d,y+.437,.632,1.79,.874)
    box(silver,.46,d,y+.897,.635,1.788,.061)
    for(let i=0;i<9;i++)for(let a=0;a<3;a++)
      box(colors[(i+2*a)%5],.282+a*.171,d-.758+i*.185,y+.934,.16,.172,.049)
    box(glass,.46,d,y+.98,.636,1.799,.027)
    for(const t of [-.862,0,.862])box(silver,.46,d+t,y+.99,.634,.044,.053)
  }
  box(wall,1.119,9.879,y+.736,1.954,.719,1.472)
  box(dark,1.151,9.752,y+1.748,.56,.16,.722)
  box(lamp,1.151,9.664,y+1.748,.47,.026,.586)
  for(const [u,d,w,l] of [[5.612,5.17,.533,8.23],[7.94,10.19,4.84,.747],[10.502,6.922,.492,6.5]]){
    box(dark,u,d,y+1.035,w,l,2.07)
    const side=l>w,dir=u>9?-1:1
    for(let i=0;i<4;i++){
      const a=side?u+dir*w/2:u,b=side?d:d-l/2,t=y+.591+i*.424
      box(silver,a,b,t,side?.033:w,side?l:.033,.036)
      box(colors[i],a,b,t+.197,side?.042:w*.88,side?l*.91:.042,.191)
    }
  }
}
function rooms(k:RowKit){
  const {box,dark,wood,lamp,silver,ivory,round,red,glass,surface,lettering,gradient}=k
  const b=floor(1),g=floor(-1),blue=k.paint('#167c8e')
  for(const [u,d] of octTables){
    box(wood,u,d,b+.735,1.404,.857,.064)
    box(dark,u,d,b+.35,.296,.263,.7)
    round(ivory,u,d,b+.79,.237,.049)
    for(let j=0;j<8;j++)box(j%2?red:k.leaf,u+.142*Math.sin(j),d+.142*Math.cos(j),b+.842,.063,.074,.061)
    round(dark,u,d,b+2.739,.018,.817)
    round(k.gold,u,d,b+2.309,.179,.147)
    round(lamp,u,d,b+2.218,.163,.038)
    for(const s of [-1,1]){
      box(wood,u,d+s*.696,b+.447,1.408,.424,.067)
      box(dark,u,d+s*.906,b+.662,1.399,.057,.417)
      for(const a of [-1,1]){
        box(dark,u+a*.581,d+s*.691,b+.212,.046,.311,.424)
        round(silver,u+a*.49,d+s*.212,b+.824,.08,.11)
      }
    }
  }
  box(blue,7.15,.185,g+1.568,3.61,.113,3.136)
  box(blue,7.946,1.981,g+1.571,5.069,.119,3.142)
  box(dark,7.943,2.088,g+1.722,3.473,.104,1.722)
  surface(7.943,2.147,g+1.722,3.374,1.628,c=>{
    gradient(c,3.38,1.63,'#144056','#4ca9bd')
    lettering(c,'Go:zit',1.688,.63,.557,2.46,'#ffe393')
    lettering(c,'Lounge',1.688,1.171,.31,2.13,'#fff')
  }).rotation.y=Math.PI
  box(ivory,8.02,4.94,g+.747,2.189,3.55,.083)
  for(const a of [-1,1])for(let i=0;i<5;i++){
    const u=8.02+a*1.373,d=3.55+i*.688
    box(blue,u,d,g+.417,.409,.514,.099)
    box(blue,u+a*.192,d,g+.721,.046,.507,.557)
    for(const s of [-1,1])box(silver,u+s*.164,d,g+.194,.044,.372,.388)
    if(i%2===0)box(dark,u-a*.519,d,g+.345,.057,.057,.69)
  }
  box(glass,1.14,1.104,g+1.473,1.986,.023,2.945)
}

export function addOct(world:Group){
  const main=createRowKit(world,octRow),corner=createRowKit(world,bevelRow)
  const east=createRowKit(world,{...octRow,x:octRow.x+10.84,z:octRow.z-2.42,ax:0,az:-1})
  shell(main)
  stores(main)
  rooms(main)
  octFront(main,corner,east)
  const kits=[main,corner,east]
  for(const k of kits){k.g.name=octShop.name;k.f.attach(k.g)}
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
