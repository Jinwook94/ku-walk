import { addExit2Shops } from './ku-exit2-shops'
import type { Group } from 'three'
import type { Geography } from './geo'
import { createRowKit } from './ku-anam138'
import { stationSignPosts } from './ku-anam-median'

export function addStationDirections(world:Group,geo:Geography){
  const [{point:[x,z]},{point:[a,b]}]=stationSignPosts
  const k=createRowKit(world,{x,z,ax:-.039,az:-.999,width:1})
  const {g,surface,lettering,round,box,grey,dark,silver,ivory}=k
  g.name='안암역 교차로 · 고려대로24길과 개운사길'
  g.position.y=geo.meshHeight(x,z)
  round(silver,0,0,3.69,.184,7.04)
  box(silver,-3.417,0,6.94,6.85,.25,.256)
  box(grey,-.788,0,6.392,1.894,.091,.092,-.613)
  box(grey,-3.996,0,5.92,5.58,.102,1.53)
  for(const u of [-6.45,-4.86,-3.19,-1.55])box(silver,u,.074,6.034,.057,.081,1.924)
  surface(-3.996,-.056,5.92,5.57,1.51,c=>{
    c.fillStyle='#1753a8';c.fillRect(0,0,5.57,1.51)
    c.fillStyle='#117160';c.fillRect(0,0,5.57,.49)
    c.strokeStyle='white';c.lineWidth=.021
    c.strokeRect(.023,.023,5.524,1.464)
    c.beginPath();c.moveTo(0,.49);c.lineTo(5.57,.49)
    for(const u of [1.89,3.73]){c.moveTo(u,0);c.lineTo(u,.49)}
    c.moveTo(2.78,.49);c.lineTo(2.78,1.51);c.stroke()
    for(const [i,t] of ['↶ 안암오거리','↑ 보문역','개운사 →'].entries())
      lettering(c,t,.945+i*1.844,.251,.274,1.721,'white')
    lettering(c,'고려대로 24길',1.62,.839,.357,2.04,'white')
    lettering(c,'Goryeodae-ro 24-gil',1.62,1.242,.216,2.101,'white')
    lettering(c,'개 운 사 길',3.967,.839,.369,1.983,'white')
    lettering(c,'Gaeunsa-gil',3.967,1.242,.225,1.881,'white')
    for(const u of [.172,5.414]){
      c.lineWidth=.104;c.beginPath();c.moveTo(u,1.022)
      c.lineTo(u+(u<1?.247:-.247),.722);c.moveTo(u,1.01);c.lineTo(u+(u<1?.247:-.247),1.317);c.stroke()
    }
  })
  box(grey,-5.912,0,7.478,1.799,.112,.571)
  surface(-5.912,-.059,7.478,1.79,.557,c=>{
    c.fillStyle='#137564';c.fillRect(0,0,1.79,.557)
    c.strokeStyle='white';c.lineWidth=.021;c.strokeRect(.024,.023,1.74,.51)
    lettering(c,'안 암 역',.896,.289,.342,1.539,'white')
  })
  const u=-(a-x)*.039-(b-z)*.999,d=-(a-x)*.999+(b-z)*.039
  const h=geo.meshHeight(a,b)-g.position.y
  round(silver,u,d,h+3.382,.137,6.415)
  box(silver,u+3.46,d,h+6.3,6.92,.117,.111)
  box(grey,u+1.13,d,h+5.91,2.39,.078,.082,.327)
  for(const [offset,size] of [[6.35,.34],[6.793,.19]]){
    box(grey,u+offset,d,h+6.522,.072,.071,.462)
    box(ivory,u+offset,d,h+6.777,size,.661,size*.86)
    box(dark,u+offset,d+.34,h+6.777,size*.72,.031,size*.58)
  }
  box(grey,u+1.761,d,h+4.313,1.877,.072,.496)
  box(grey,u+.88,d,h+4.315,1.759,.054,.057)
  surface(u+1.761,d-.041,h+4.313,1.868,.479,c=>{
    c.fillStyle='#194691';c.fillRect(0,0,1.868,.479)
    lettering(c,'← 고려대로24길',.935,.151,.179,1.689,'white')
    lettering(c,'Goryeodae-ro 24-gil',.935,.356,.109,1.61,'white')
  })
  k.f.attach(g)
  const shops=addExit2Shops(world,geo)
  return {dispose(){shops.dispose();world.remove(g);for(const r of k.resources)r.dispose()}}
}
