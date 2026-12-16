import { BoxGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three'
import { lyceumFrame, lyceumLifts, lyceumPorch, lyceumThird, type lyceumLiftAt } from './ku-station-court-layout'

export type LyceumRide=NonNullable<ReturnType<typeof lyceumLiftAt>> & {elapsed:number}
export function lyceumLiftFrame(ride:LyceumRide) {
  const {elapsed:t,from,to,u,d,car}=ride
  const ease=(start:number,time:number)=>{
    const f=Math.max(0,Math.min(1,(t-start)/time))
    return f*f*(3-2*f)
  }
  const align=ease(0,.64),board=ease(.67,1.06),exit=ease(5.43,1.02)
  const faceExit=to===lyceumThird ? ease(6.12,.95) : 0
  return {faceExit,height:from+(to-from)*ease(2.38,2.38),u:u+(car-u)*align,
    d:d+(8.45-d)*align+2.24*(board-exit)-.68*faceExit,turn:ease(1.78,1.24),
    origin:ease(0,.62)-ease(1.77,.6),destination:ease(4.79,.62)-ease(6.48,.6),done:t>=7.1}
}

export function createLyceumLift() {
  const group=new Group()
  group.position.set(lyceumFrame.x,0,lyceumFrame.z)
  group.rotation.y=Math.atan2(-lyceumFrame.az,lyceumFrame.ax)
  const steel=new MeshStandardMaterial({color:'#a8a9a3',metalness:.28,roughness:.45})
  const trim=new MeshStandardMaterial({color:'#383939'})
  const lamp=new MeshBasicMaterial({color:'#fff1c2'})
  const box=(parent:Group,x:number,y:number,z:number,w:number,h:number,d:number,material:MeshStandardMaterial|MeshBasicMaterial=steel)=>{
    const part=new Mesh(new BoxGeometry(w,h,d),material)
    part.position.set(x,y,z)
    parent.add(part)
    return part
  }
  const panels=lyceumLifts.flatMap(car=>[lyceumPorch.floor,lyceumThird].flatMap(level=>[-1,1].map(side=>{
    const mesh=box(group,car+side*.36,level+1.15,-9.46,.716,2.3,.045)
    return {car,level,side,mesh}
  })))
  const cabin=new Group()
  group.add(cabin)
  box(cabin,0,-.045,-10.6,2.05,.09,2.36,trim)
  box(cabin,0,2.39,-10.6,2.05,.10,2.36)
  box(cabin,0,2.32,-10.6,1.45,.035,1.65,lamp)
  box(cabin,0,1.18,-11.75,2.05,2.36,.07)
  box(cabin,0,.94,-11.67,1.94,.057,.075,trim)
  for(const side of [-1,1]) {
    box(cabin,side,1.18,-10.6,.06,2.36,2.36)
    box(cabin,side*.84,1.18,-9.57,.32,2.36,.05)
  }
  box(cabin,0,2.30,-9.57,1.42,.16,.06,trim)
  box(cabin,.8,1.27,-9.61,.16,.52,.045,trim)
  for(const y of [1.17,1.36]) box(cabin,.8,y,-9.64,.075,.075,.02,lamp)
  const leaves=[-1,1].map(side=>({side,mesh:box(cabin,side*.36,1.14,-9.61,.72,2.28,.04)}))
  function update(ride?:LyceumRide) {
    const frame=ride && lyceumLiftFrame(ride)
    cabin.visible=!!frame
    if(ride && frame) {
      cabin.position.set(ride.car,frame.height,0)
      for(const {side,mesh} of leaves) mesh.position.x=side*(.36+.72*(frame.origin+frame.destination))
    }
    for(const {car,level,side,mesh} of panels) {
      const open=frame && ride?.car===car ? level===ride.from ? frame.origin : frame.destination : 0
      mesh.position.x=car+side*(.36+.72*open)
    }
    return frame
  }
  update()
  return {group,update,disposeMaterials:()=>{steel.dispose();trim.dispose();lamp.dispose()}}
}
