import type { Group } from 'three'
import type { Geography } from './geo'
import { createRowKit } from './ku-anam138'
import { southWalk } from './ku-anam-south-walk'

export function addAnamMast(world:Group,geo:Geography){
  const [x,z]=southWalk[1].at(.109,.929)
  const k=createRowKit(world,{x,z,ax:-.775,az:-.632,width:1})
  const {g,box,silver,round,grey,dark,surface,lettering,ivory}=k
  g.name='안암로 · 정문 남측 단속 표지'
  g.position.y=geo.meshHeight(x,z)
  round(silver,0,0,3.78,.142,7.15)
  for(const y of [.36,2.75,3.51,5.35,6.5])round(grey,0,0,y,.157,.093)
  box(silver,-4.02,0,6.52,8.04,.125,.148)
  box(grey,-.94,0,5.9,2.23,.066,.071,-.558)
  box(silver,-7.64,0,6.79,.091,.091,.48)
  box(ivory,-7.64,0,7.04,.351,.769,.287)
  box(dark,-7.64,-.386,7.04,.263,.038,.189)
  box(silver,-7.64,0,7.194,.394,.903,.043)
  box(grey,-7.97,0,6.675,.181,.388,.159)
  for(const back of [false,true]){
    const face=(u:number,y:number,w:number,h:number,draw:(c:CanvasRenderingContext2D)=>void)=>{
      surface(u,back?.176:-.176,y,w,h,draw,.999).rotation.y=back?Math.PI:0
    }
    const disc=(u:number,y:number,r:number,speed:boolean)=>face(u,y,2*r,2*r,c=>{
      const fill=(radius:number,color:string)=>{
        c.beginPath();c.arc(r,r,radius,0,2*Math.PI);c.fillStyle=color;c.fill()
      }
      fill(r,back?'#898d90':'#b91c23')
      if(back)return
      fill(.813*r,speed?'white':'#105e9d')
      if(speed)lettering(c,'50',r,r,.95*r,1.34*r,'#181818')
      else{
        c.translate(r,r);c.rotate(.77);c.fillStyle='#b91c23';c.fillRect(-r,-.034,2*r,.068)
        c.rotate(-.77);lettering(c,'주정차금지',0,0,.11,.525,'white')
      }
    })
    disc(-5.92,6.52,.466,true)
    disc(-.52,3.81,.321,false)
    face(-.52,2.36,1.12,.959,c=>{
      c.beginPath();c.moveTo(0,0);c.lineTo(1.12,0);c.lineTo(.56,.957);c.closePath()
      c.fillStyle=back?'#8d9295':'#af1c1f';c.fill()
      if(back)return
      c.beginPath();c.moveTo(.105,.061);c.lineTo(1.015,.061);c.lineTo(.56,.827);c.fillStyle='white';c.fill()
      lettering(c,'천천히',.56,.215,.184,.624,'#161616')
      lettering(c,'SLOW',.56,.421,.112,.316,'#161616')
    })
  }
  box(grey,-.52,0,3.28,.056,.077,1.455)
  for(const y of [2.75,3.51])box(silver,-.27,0,y,.53,.074,.064)
  box(grey,-.52,0,3.168,.648,.08,.569)
  box(grey,-4.264,0,6.52,2.31,.16,.523)
  surface(-.52,-.047,3.168,.63,.552,c=>{
    c.fillStyle='white';c.fillRect(0,0,.63,.552)
    lettering(c,'견인구역',.315,.129,.095,.54,'black')
    for(let i=0;i<4;i++)c.fillRect(.09,.236+i*.064,.45,.012)
  })
  surface(-4.264,-.084,6.52,2.28,.49,c=>{
    c.fillStyle='#eeb12f';c.fillRect(0,0,2.28,.49)
    lettering(c,'신호과속단속장비',1.14,.245,.294,2.106,'#201e16')
  })
  k.f.attach(g)
  return {dispose(){world.remove(g);for(const r of k.resources)r.dispose()}}
}
