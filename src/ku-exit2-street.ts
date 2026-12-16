import { CatmullRomCurve3,Mesh,TubeGeometry,Vector3,TorusGeometry } from 'three'
import type { RowKit } from './ku-anam138'
import type { Geography } from './geo'
import { cuCornerPole,exit2Bins,exit2Point,exit2Pole,kuAnamExit2 } from './ku-anam-exit2-layout'

export function drawExit2Street(k:RowKit,geo:Geography){
  const {box,round,paint,dark,slate,silver,grey,red,green,leaf,ivory,gold,surface,lettering,random}=k
  const floor=(u:number,d:number)=>geo.meshHeight(...exit2Point(u,d))+kuAnamExit2.lift
  const blue=paint('#36678b'),zinc=paint('#797d77')
  for(const [i,u] of exit2Bins.entries()){
    const d=-1.38,y=floor(u,d),m=i?blue:green
    box(slate,u,d,y+.067,.577,.561,.126)
    box(zinc,u,d,y+.517,.568,.548,.86)
    box(m,u,d,y+.982,.587,.579,.176)
    box(silver,u,d,y+1.088,.607,.59,.049)
    for(const side of [-1,1]){
      box(dark,u,d+side*.295,y+.988,.397,.017,.121)
      const label=surface(u,d+side*.283,y+.68,.465,.228,c=>{
        c.fillStyle=i?'#36658b':'#24554c';c.fillRect(0,0,.465,.228)
        lettering(c,i?'재활용':'일반쓰레기',.232,.081,.058,.412,'white')
        lettering(c,i?'RECYCLING':'WASTE',.232,.166,.039,.376,'white')
      })
      if(side===1)label.rotation.y=Math.PI
    }
  }
  const {u,d}=exit2Pole,y=floor(u,d)
  round(grey,u,d,y+5.28,.148,10.56)
  for(const h of [1.65,2.82,4.27,6.04,8.87,9.57])round(slate,u,d,y+h,.165,.054)
  box(silver,u+.051,d,y+3.89,.382,.316,.584)
  box(dark,u,d,y+9.478,1.984,.124,.107)
  const corner=cuCornerPole.u,base=floor(corner,d)
  round(grey,corner,d,base+5.23,.171,10.46)
  for(const h of [1.11,2.56,4.92,5.33,6.78,8.33,9.49])round(slate,corner,d,base+h,.182,.067)
  for(const h of [6.77,8.37,9.48])box(silver,corner,d,base+h,2.05,.095,.118)
  for(const offset of [-.68,0,.68]){
    round(zinc,corner+offset,d,base+7.31,.266,1.01)
    for(const h of [6.87,7.74])round(silver,corner+offset,d,base+h,.283,.064)
    round(dark,corner+offset,d,base+7.92,.081,.204)
  }
  for(const s of [-1,0,1]){
    const offset=.818*s
    for(const [x,h] of [[u,y],[corner,base]])round(ivory,x+offset,d,h+9.62,.062,.206)
    const points=[[-20.55,y+8.986],[u,y+9.72],[-3,y+8.41],[10,y+8.08],[23,base+8.55],[corner,base+9.72]]
    const wire=new Mesh(new TubeGeometry(new CatmullRomCurve3(points.map(([x,h])=>new Vector3(x+offset,h,-d))),38,.014,5,false),dark)
    k.g.add(wire);k.resources.push(wire.geometry)
  }
  for(const sign of [-1,1]){
    const x=u+sign*.278
    round(silver,x,d,y+6.783,.142,.582)
    round(dark,x,d,y+7.068,.15,.056)
  }
  // The pale roadside banner sits in front of the rail, below the shop windows.
  surface(11.698,-2.105,floor(11.698,-2.035)+.626,6.08,.664,c=>{
    c.fillStyle='#ebe7df';c.fillRect(0,0,6.08,.664)
    lettering(c,'즐거운 한가위',.985,.194,.177,1.723,'#da6335')
    lettering(c,'보내세요!',1.183,.456,.199,1.466,'#da6335')
    lettering(c,'위성정당 없는',3.16,.193,.161,2.102,'#3b777e')
    lettering(c,'정당명부제 보장하자!',3.154,.452,.203,2.419,'#22252a')
    lettering(c,'정의당',5.226,.329,.225,1.054,'#404042')
  })
  for(const [x,z] of [[4.176,-1.316],[14.66,-1.429],[16.02,-1.361]]){
    const h=floor(x,z)
    for(let j=0;j<2;j++){
      const ring=new Mesh(new TorusGeometry(.323,.025,6,22),dark)
      ring.position.set(x+(j-.5)*1.021,h+.341,-z);k.g.add(ring);k.resources.push(ring.geometry)
      for(let a=0;a<7;a++)box(silver,x+(j-.5)*1.021,z,h+.341,.628,.008,.008,a*Math.PI/7)
    }
    box(slate,x-.243,z,h+.49,.656,.036,.043,.448)
    box(slate,x+.24,z,h+.495,.647,.032,.039,-.495)
    box(slate,x,z,h+.691,.69,.038,.036)
    box(dark,x-.248,z,h+.837,.256,.139,.046)
    box(zinc,x+.367,z,h+.66,.033,.038,.715,.323)
    box(dark,x+.269,z,h+.993,.041,.483,.043)
  }
  for(const [x,z] of [[6.634,-1.526],[7.422,-1.315]]){
    const h=floor(x,z)
    round(slate,x,z,h+.187,.286,.374)
    for(let j=0;j<26;j++)box(j%2?leaf:green,x+(random()-.5)*.785,z+(random()-.5)*.404,h+.346+random()*.631,.244,.185,.137,random()*2.5)
  }
  const stand=floor(3.96,3.784)
  box(red,3.959,3.783,stand+.849,.44,.13,1.698)
  surface(3.959,3.709,stand+.849,.439,1.696,c=>{
    for(const [j,t] of [...'전자담배'].entries())lettering(c,t,.219,.236+j*.403,.239,.364,'white')
  })
  box(gold,u,d-.163,y+.872,.194,.025,.33)
}
