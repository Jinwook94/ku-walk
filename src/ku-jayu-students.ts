import {
  DataTexture,DataUtils,HalfFloatType,LinearFilter,Matrix4,RepeatWrapping,RGBAFormat,Vector3,
  Group,InstancedMesh,Mesh,MeshStandardMaterial,BoxGeometry,CanvasTexture,SRGBColorSpace,MeshBasicMaterial,PlaneGeometry,
} from 'three'
import type { Geography } from './geo'
import { castBatches,type PedestrianAsset,type PedestrianLighting } from './pedestrian-models'
import { jayuBenches,jayuCafeTables,jayuChairs,jayuDatum,jayuPoint,jayuStepSeats,jayuTop,jayuView } from './ku-jayu-maru-layout'
import { eyelidClosure } from './ku-students'

const seats=[
  {model:4,role:'stretch',u:jayuBenches[0][0],d:jayuBenches[0][1],turn:.23,height:1.8,dye:[0,13,21],traits:[.46,-.4,-.45,.1]},
  {model:3,role:'rest',u:jayuBenches[1][0]-.33,d:jayuBenches[1][1],turn:-.2,height:1.65,dye:[5,14,21],traits:[-.8,.75,.55,.75]},
  {model:1,role:'nap',u:jayuBenches[2][0],d:jayuBenches[2][1],turn:Math.PI/2,height:1.59,dye:[4,13,22],traits:[.1,.3,-.2,-.4]},
  {model:7,role:'relax',u:jayuBenches[3][0]+.19,d:jayuBenches[3][1],turn:.18,height:1.69,dye:[0,17,21],traits:[-.65,-.6,-4.6,-.75]},
  {model:2,role:'study',...jayuChairs[1][2],height:1.77,dye:[6,13,22],traits:[.6,-.5,-5.1,-.85]},
  {model:5,role:'speak',...jayuChairs[3][0],height:1.64,dye:[0,14,21],traits:[.4,-.2,.2,.1]},
  {model:0,role:'listen',...jayuChairs[3][1],height:1.79,dye:[3,16,22],traits:[-.74,.4,.65,.68]},
  {model:6,role:'quiet',...jayuStepSeats[0],height:1.78,dye:[0,14,21],traits:[-.3,.5,-.35,-.45]},
  {model:3,role:'chat',...jayuStepSeats[1],height:1.66,dye:[8,13,22],traits:[.6,-.5,.3,-.36]},
  {model:4,role:'reply',...jayuStepSeats[2],height:1.76,dye:[0,16,21],traits:[-.6,.7,-.9,-.55]},
  {model:1,role:'watch',...jayuStepSeats[3],height:1.63,dye:[3,18,23],traits:[-.6,-.2,-3.5,-.65]},
] as const

type Seat=typeof seats[number]
const frames=32
const {fromHalfFloat,toHalfFloat}=DataUtils
const pitch=(x:number)=>new Matrix4().makeRotationX(x)
const yaw=(x:number)=>new Matrix4().makeRotationY(x)
function pivot(p:Vector3,r:Matrix4){
  return r.setPosition(p.clone().sub(p.clone().applyMatrix4(r)))
}

// Reuse the campus cast's rest pose, including its hand and facial weights.
// Bake joint transforms once; the existing GPU skinning interpolates each loop.
export function seatMotion(asset:PedestrianAsset,role:Seat['role'],height:number,drop?:number){
  const {width,data}=asset.animation.image
  if(!data)throw new Error("Missing student pose texture")
  const stride=width*4,rest=(asset.frames+1)*stride
  const rows=new Uint16Array(stride*frames)
  const bind=Array.from({length:width/3},(_,i)=>{
    const m=new Matrix4(),p=rest+12*i
    for(let j=0;j<12;j++)m.elements[j%4*4+(j>>2)]=fromHalfFloat(data[p+j])
    return m
  })
  const nap=role==='nap',study=role==='study',talk=role==='speak'||role==='listen'
  const friends=role==='chat'||role==='reply'
  const across=role==='chat' ? 1 : role==='reply' ? -1 : 0
  const h=asset.height
  const legs=asset.attention!.legs!.map(({start,points})=>{
    const hip=new Vector3(...points[0]).applyMatrix4(bind[start])
    const knee=new Vector3(...points[1]).applyMatrix4(bind[start+1])
    if(drop!==undefined){
      // Solve the raised knee from the available drop, then keep the sole flat.
      const ankle=new Vector3(...points[2]).applyMatrix4(bind[start+2])
      const shinPitch=(role==='watch' ? -.57 : -.36)+(hip.x>0 ? .055 : -.055)
      const calf=ankle.clone().sub(knee).applyMatrix4(pitch(shinPitch))
      const dy=ankle.y-calf.y-(drop+.108)*h/height
      const leg=knee.clone().sub(hip)
      const angle=Math.atan2(leg.z,-leg.y)-Math.acos(Math.max(-1,Math.min(1,-dy/Math.hypot(leg.y,leg.z))))
      const thigh=pivot(hip,pitch(angle))
      const shin=thigh.clone().multiply(pivot(knee,pitch(shinPitch-angle)))
      const foot=shin.clone().multiply(pivot(ankle,pitch(-shinPitch)))
      return {start,thigh,shin,foot,hip}
    }
    // Shorter legs need a steeper thigh angle for the soles to meet the deck.
    const angle=nap ? -.36 : -1.43+(1.77-height)*.62
    const thigh=pivot(hip,pitch(angle))
    const shin=thigh.clone().multiply(pivot(knee,pitch(nap ? .71 : (role==='stretch' ? -.34 : -.11)-angle)))
    return {start,thigh,shin,foot:shin,hip}
  })
  const pelvis=legs[0].hip.clone().lerp(legs[1].hip,.5)
  for(let f=0;f<frames;f++){
    const phase=2*Math.PI*f/frames,breath=Math.sin(phase)
    const lean=role==='quiet' ? .31 : friends ? .12 : nap ? 0 : study ? .23 : talk ? .12 : role==='rest' ? .16 : -.07
    const torso=pivot(pelvis,yaw(across*.18).multiply(pitch(lean+.014*breath)))
    const nod=role==='quiet' ? .2 : friends ? .04+.085*Math.sin(phase*2) : study ? .33 : nap ? .23 : talk ? .08+.08*Math.sin(phase*2) : .03
    const head=torso.clone().multiply(pivot(new Vector3(0,h*.85,.02),pitch(nod)))
    const gesture=role==='speak'?.5+.5*breath:0
    const arms=[1,-1].map(side=>{
      const shoulder=new Vector3(side*.101*h,h*.813,.025)
      const elbow=new Vector3(side*.149*h,h*.664,.038)
      const reach=drop!==undefined ? -.55 : study ? -.19 : talk ? -.32 : nap ? -.09 : role==='relax' ? -.15 : -.43
      const upper=torso.clone().multiply(pivot(shoulder,pitch(reach)))
      const flex=friends ? (side===across ? -1.12-.34*breath : -.74) :
        role==='quiet' ? -.85 : role==='watch' ? -.96 : study ? -1.23+.04*Math.sin(phase*5+side) :
        talk ? -1.19-(side===1 ? .62*gesture : -.14) : nap ? -.79 : role==='relax' ? -.84 : -.48
      const fore=upper.clone().multiply(pivot(elbow,yaw(-side*(nap ? 1.28 : role==='quiet' ? .77 : study ? .5 : .34)).multiply(pitch(flex))))
      return {upper,fore}
    })
    const m=new Matrix4()
    for(let i=0;i<bind.length;i++){
      const leg=legs.find(l=>i>=l.start && i<=l.start+4)
      const arm=i>=40 && i<=62?arms[1]:i>=11 && i<=33?arms[0]:undefined
      const r=leg ? (i===leg.start ? leg.thigh : i===leg.start+1 ? leg.shin : leg.foot) : arm ? (i===11||i===40?arm.upper:arm.fore)
        : i>=4 && i<=9 ? head : torso
      m.multiplyMatrices(r,bind[i])
      for(let j=0;j<12;j++)rows[f*stride+i*12+j]=toHalfFloat(m.elements[j%4*4+(j>>2)])
    }
  }
  const animation=new DataTexture(rows,width,frames,RGBAFormat,HalfFloatType)
  animation.minFilter=animation.magFilter=LinearFilter
  animation.wrapT=RepeatWrapping
  animation.needsUpdate=true
  return {animation,pelvis}
}

function laptop(parent:Group,level:number){
  const body=new Group()
  const [u,d]=jayuCafeTables[1],[x,z]=jayuPoint(u,d+.214)
  body.position.set(x,level+.781,z)
  body.rotation.y=jayuView(u,d,u,d+1)[2]
  parent.add(body)
  const metal=new MeshStandardMaterial({color:0x818a94,metalness:.37,roughness:.35})
  const black=new MeshStandardMaterial({color:0x202631})
  const cube=new BoxGeometry()
  function box(w:number,h:number,l:number,y:number,z:number,mat=metal){
    const part=new Mesh(cube,mat)
    part.scale.set(w,h,l)
    part.position.set(0,y,z)
    body.add(part)
    return part
  }
  box(.36,.019,.246,.01,0)
  box(.321,.004,.128,.021,-.025,black)
  box(.115,.003,.06,.02,.077,black)
  const lid=box(.36,.232,.012,.13,-.14,black)
  lid.rotation.x=-.21
  const c=document.createElement('canvas')
  c.width=384;c.height=240
  const ctx=c.getContext('2d')!
  ctx.fillStyle='#172337';ctx.fillRect(0,0,384,240)
  ctx.fillStyle='#35516b';ctx.fillRect(0,0,384,20)
  for(let i=0;i<15;i++){
    ctx.fillStyle=['#7bc5fa','#cbd6e5','#78d4bc','#e99a87'][i%4]
    ctx.fillRect(22+i%4*17,34+i*13,48+(i*67)%216,5)
  }
  const map=new CanvasTexture(c)
  map.colorSpace=SRGBColorSpace
  const panel=new Mesh(new PlaneGeometry(.337,.205),new MeshBasicMaterial({map}))
  panel.rotation.copy(lid.rotation)
  panel.position.copy(lid.position)
  panel.translateZ(.007)
  body.add(panel)
  return ()=>{cube.dispose();metal.dispose();black.dispose();panel.geometry.dispose();panel.material.dispose();map.dispose()}
}

export function createJayuStudents(geo:Geography,world:Group,assets:PedestrianAsset[],lighting:PedestrianLighting){
  const root=new Group()
  world.add(root)
  const level=(u:number)=>jayuDatum(u,(x,z)=>geo.meshHeight(x,z))+jayuTop
  const disposeLaptop=laptop(root,level(jayuCafeTables[1][0]))
  const shade=document.createElement('canvas')
  shade.width=shade.height=64
  const ctx=shade.getContext('2d')!
  const fade=ctx.createRadialGradient(32,32,0,32,32,32)
  fade.addColorStop(0,'rgba(24,17,20,.65)')
  fade.addColorStop(1,'rgba(24,17,20,0)')
  ctx.fillStyle=fade
  ctx.fillRect(0,0,64,64)
  const shadowMap=new CanvasTexture(shade)
  const shadows=new InstancedMesh(new PlaneGeometry(1,1).rotateX(-Math.PI/2),
    new MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}),seats.length)
  root.add(shadows)
  const cast=seats.map((seat,index)=>{
    const asset=assets[seat.model],nap=seat.role==='nap'
    const step='rise' in seat ? seat : undefined
    const base=level(seat.u)+(step ? step.rise-jayuTop : 0)
    const {animation,pelvis}=seatMotion(asset,seat.role,seat.height,step?.drop)
    const hairTint=seat.traits[3]>.6 ? '#463e32' : asset.hairTint
    const batch=castBatches({...asset,animation,hairTint},1,lighting)
    const scale=seat.height/asset.height
    const [x,z,angle]=jayuView(seat.u,seat.d,seat.u,seat.d-1)
    const footprint=yaw(angle+seat.turn)
      .multiply(new Matrix4().makeTranslation(0,0,step ? .47 : nap ? 0 : .19))
      .scale(new Vector3(nap ? .8 : .95,1,step ? .65 : nap ? 2.25 : 1.4))
    footprint.elements[12]+=x
    footprint.elements[13]+=base-(step?.drop??0)+.014
    footprint.elements[14]+=z
    shadows.setMatrixAt(index,footprint)
    const pose=yaw(angle+seat.turn).multiply(pitch(nap?-Math.PI/2:0))
      .scale(new Vector3(scale*.94,scale,scale*.95))
      .multiply(new Matrix4().makeTranslation(-pelvis.x,-pelvis.y,-pelvis.z))
    pose.elements[12]+=x
    pose.elements[13]+=base+(step ? .108 : nap ? .581 : .564)
    pose.elements[14]+=z
    for(const {mesh,outfit,traits} of batch.meshes){
      root.add(mesh)
      mesh.setMatrixAt(0,pose)
      outfit!.setXYZW(0,seat.dye[0],seat.dye[1],seat.dye[2],0)
      traits!.setXYZW(0,seat.traits[0],seat.traits[1],seat.traits[2],seat.traits[3])
    }
    return {batch,animation,seat,x,z}
  })
  const [cx,cz]=jayuPoint(0,6)
  return {
    advance(clock:number,x:number,z:number){
      root.visible=(cx-x)**2+(cz-z)**2<85**2
      if(!root.visible)return
      for(const [index,{batch,seat,x:a,z:b}] of cast.entries()){
        const close=(a-x)**2+(b-z)**2<15**2
        const {mesh,poses}=batch.meshes[close?0:1]
        batch.meshes[close?1:0].mesh.count=0
        mesh.count=1
        const t=clock/(seat.role==='study'?2.4:4.7)+index*.41
        const across=seat.role==='chat' ? 1 : seat.role==='reply' ? -1 : 0
        const gaze=seat.role==='rest'||seat.role==='watch' ? .32 : .073
        const turn=across*(.61+.24*Math.sin(clock*1.34+index*.85))
        poses.setXYZW(0,(t%1)*frames,seat.role==='nap'?1:eyelidClosure(clock,index*.13),
          turn+gaze*Math.sin(t*6.28),across*.13+.06*Math.cos(t*12.56))
        poses.needsUpdate=true
      }
    },
    dispose(){
      root.removeFromParent()
      disposeLaptop()
      shadows.geometry.dispose()
      shadows.material.dispose()
      shadowMap.dispose()
      shadows.dispose()
      for(const {batch,animation} of cast){batch.dispose();animation.dispose()}
    },
  }
}
