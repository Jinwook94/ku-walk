import {
  CanvasTexture,Group,Mesh,MeshBasicMaterial,MeshStandardMaterial,PlaneGeometry,
  SphereGeometry,SRGBColorSpace,Vector3,
} from 'three'
import type {Geography} from './geo'
import {castBatches,type PedestrianAsset,type PedestrianLighting} from './pedestrian-models'
import {dakjang,dakjangHoops,dakjangPoint} from './ku-dakjang-layout'
import {approachTime,attack,moves,basket,ballRadius,practiceShot,stance,reach,rate} from './ku-free-throw'
import {basketballRig} from './ku-basketball-motion'
import {strideFrame,type StudentStride} from './ku-student-stride'
import {eyelidClosure} from './ku-students'

const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const clamp=(x:number)=>Math.min(1,Math.max(0,x))
function smooth(x:number){
  const t=clamp(x)
  return t*t*(3-2*t)
}
const wrap=(angle:number)=>Math.atan2(Math.sin(angle),Math.cos(angle))
function texture(shadow=false){
  const c=document.createElement('canvas')
  c.width=shadow?64:512
  c.height=shadow?64:256
  const ctx=c.getContext('2d')!
  if(shadow){
    const fade=ctx.createRadialGradient(32,32,0,32,32,32)
    fade.addColorStop(0,'rgba(14,18,24,.8)')
    fade.addColorStop(1,'rgba(14,18,24,0)')
    ctx.fillStyle=fade
    ctx.fillRect(0,0,64,64)
  }else{
    ctx.fillStyle='#da5816'
    ctx.fillRect(0,0,512,256)
    ctx.fillStyle='#c85419'
    for(let y=0;y<256;y+=3)for(let x=y%2;x<512;x+=3)ctx.fillRect(x,y,1,1)
    ctx.strokeStyle='#2a1d19'
    ctx.lineWidth=7
    for(const x of [0,128,256,384,512]){
      ctx.beginPath()
      ctx.moveTo(x,0)
      ctx.lineTo(x,256)
      ctx.stroke()
    }
    for(const sign of [-1,0,1]){
      ctx.beginPath()
      for(let x=0;x<=512;x++)ctx.lineTo(x,128+sign*(54+27*Math.cos(x*Math.PI/128)))
      ctx.stroke()
    }
  }
  const map=new CanvasTexture(c)
  map.colorSpace=SRGBColorSpace
  return map
}

export function createBasketball(geo:Geography,world:Group,assets:PedestrianAsset[],lighting:PedestrianLighting,strides:StudentStride[]){
  const group=new Group()
  group.name='닭장 자유투 연습'
  group.visible=false
  world.add(group)
  const sphere=new SphereGeometry(ballRadius,24,16)
  const leather=new MeshStandardMaterial({map:texture(),roughness:.79})
  const plane=new PlaneGeometry(1,1).rotateX(-Math.PI/2)
  const shade=texture(true)
  function shadow(){
    const mesh=new Mesh(plane,new MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}))
    group.add(mesh)
    return mesh
  }
  const [cx,cz]=dakjangPoint(19,17.5)
  const players=[
    {hoop:2,model:0,height:1.94,shirt:2,pants:13,delay:approachTime},
    {hoop:3,model:4,height:1.86,shirt:0,pants:16,delay:2.85},
    {hoop:1,model:1,height:1.69,shirt:10,pants:19,delay:1.75},
  ].map(({hoop,model,height,shirt,pants,delay})=>{
    const {u,d}=dakjangHoops[hoop],side=d<10?1:-1
    const point=(x:number,z:number)=>dakjangPoint(u+x,d+side*(basket.boardOffset+z))
    const terrain=(x:number,z:number)=>geo.meshHeight(...point(x,z))
    const base=terrain(0,stance)+dakjang.lift
    // Cache the court grade so predicting several hundred flight samples
    // never requires hundreds of terrain lookups during a frame.
    const grid=Array.from({length:7},(_,i)=>Array.from({length:8},(_,j)=>
      terrain(2*i-6,2*j-2)+dakjang.lift-base))
    const floor=(x:number,z:number)=>{
      const a=Math.max(0,Math.min(6,x/2+3)),b=Math.max(0,Math.min(7,z/2+1))
      const i=Math.min(5,Math.floor(a)),j=Math.min(6,Math.floor(b))
      return mix(mix(grid[i][j],grid[i+1][j],a-i),mix(grid[i][j+1],grid[i+1][j+1],a-i),b-j)
    }
    const rimY=terrain(0,basket.rimOffset)+basket.height-base
    const [bx,bz]=point(0,0),[ax,az]=point(0,1)
    const heading=Math.atan2(bx-ax,bz-az)
    const asset=assets[model]
    const stride=strides[model]
    const rig=basketballRig(asset,height,model===1)
    const batch=castBatches({...asset,animation:rig.animation},1,lighting)
    const size=height/asset.height
    const scale=new Vector3(size,size,size)
    const player=new Group()
    const ball=new Mesh(sphere,leather)
    const foot=shadow(),contact=shadow()
    foot.scale.set(.86,1,1.1)
    group.add(ball)
    for(const {mesh,outfit,traits} of batch.meshes){
      group.add(mesh)
      outfit!.setXYZW(0,shirt,pants,23,0)
      traits!.setXYZW(0,.18*hoop-.42,.24,.14,.1)
    }
    let elapsed=-delay,spinStart=0
    function plan(){
      const move=hoop===2 ? moves[Math.floor(Math.random()*moves.length)] : undefined
      const play=move && attack(move,height,rimY,floor,Math.random)
      const shot=play?.shot ?? practiceShot(height,rimY,floor,Math.random)
      const last=shot.path[shot.path.length-1]
      const catchAt=(shot.path.length-1)/rate
      const start=play?.landing ?? stance
      const startX=play?.landingX ?? 0
      const range=Math.hypot(last.x-startX,last.z-start)
      const dx=(last.x-startX)/range,dz=(last.z-start)/range
      const distance=range-reach
      const out=Math.atan2(-side*dx,-dz)
      const go=Math.max(.83,catchAt-.3-distance/1.7)
      const back=catchAt+1.04
      const pickupX=startX+dx*distance,pickupZ=start+dz*distance
      const returnLength=Math.hypot(pickupX,stance-pickupZ)
      const turn=Math.atan2(side*pickupX,pickupZ-stance)
      const home=back+returnLength/1.46+.2
      return {move,play,shot,last,catchAt,start,pickupX,pickupZ,returnLength,distance,out,turn,go,back,home,
        end:home+(play ? .85 : 2.15)+Math.random()*.87}
    }
    let cycle:ReturnType<typeof plan>|undefined
    function advance(dt:number,clock:number,x:number,z:number){
      cycle??=plan()
      elapsed+=dt
      if(elapsed>=cycle.end){
        elapsed-=cycle.end+(cycle.play ? approachTime : 0)
        spinStart=(spinStart+cycle.last.spin)%(2*Math.PI)
        cycle=plan()
      }
      const {move,play,shot,last,catchAt,start,pickupX,pickupZ,returnLength,distance,out,turn,go,back,home,end}=cycle
      const t=elapsed
      // Ease in and out over a single step; preserve a steady cadence in between.
      const progress=(time:number,length:number)=>{
        const a=Math.min(.16,length/3),s=Math.max(0,Math.min(time,length))
        const ramp=(v:number)=>v*v/(2*a)
        return (s<a?ramp(s):s>length-a?length-a-ramp(length-s):s-a/2)/(length-a)
      }
      const leaving=progress(t-go,catchAt-.22-go),returning=progress(t-back,home-back)
      const motion=play?.motion(t)
      const air=motion?.air ?? 0
      const px=mix(motion?.lateral ?? 0,pickupX,leaving)-pickupX*returning
      const pz=mix(mix(motion?.depth ?? start,pickupZ,leaving),stance,returning)
      const [wx,wz]=point(px,pz)
      const ground=base+floor(px,pz)
      const yaw=heading+out*smooth((t-go+.43)/.49)+wrap(turn-out)*smooth((t-catchAt-.48)/.6)
        -turn*smooth((t-home+.1)/.54)
      const approach=play && t<0 ? stance-pz : 0
      const cycles=(distance*leaving+returnLength*returning+approach)/(stride.length*size)
      const steps=strideFrame(stride,cycles-Math.floor(cycles))/asset.frames
      const walk=motion && t<0 ? smooth(approach/.32)*smooth((-t-motion.half-.13)/.21)*(1-motion.retreat)
        : smooth(Math.min(leaving,1-leaving)*distance/.32)+smooth(Math.min(returning,1-returning)*returnLength/.32)
      const pickup=smooth((t-catchAt+.47)/.47)*(1-smooth((t-catchAt)/.52))
      const until=t<0?-t:end-t+(play ? approachTime : 0)
      const load=motion ? smooth((until-motion.half+.05)/.19)*(1-smooth((until-motion.half-.14)/.18))
        : smooth((.93-until)/.36)*(1-smooth((.52-until)/.41))
      const lift=smooth((.53-until)/.37)
      const extend=move==='dunk' ? smooth((.32-until)/.2) : smooth((.19-until)/.19)
      const follow=t<0 ? 0 : move==='dunk' ? 1-smooth((t-.08)/.39) : 1-smooth((t-.31)/.51)
      const loose=smooth((t-.4)/.48)*(1-smooth((t-catchAt+.57)/.46))
      const stretch=Math.max(extend,follow)
      const forward=mix(.365,reach,Math.max(pickup,stretch))+.058*lift*(1-extend)
      const hold=height*(.62-.11*load+.32*lift+.20*extend)+.012*Math.sin(clock*3.7)*(1-lift)
      const ballY=mix(mix(hold,height*1.14,follow),last.y-floor(last.x,last.z),pickup)
      const landingBend=motion ? .47*Math.max(0,1-Math.abs(t-motion.half-.075)/.15) : 0
      const bend=.58*load+landingBend+pickup*(.76+(.55-ballY)*.65)
      const lean=.075+.14*load+.1*walk+pickup*(.75+(.55-ballY)*.76)
      const watch=Math.max(lift,smooth((t+.35)/.36)*(1-smooth((t-1.12)/.69)))
      rig.pose(ballY,forward,bend,lean,-.16-.32*watch+.72*pickup+.29*walk,walk,steps,loose,follow,
        smooth(air/.31),move==='layup')
      player.position.set(wx,ground+air,wz)
      player.rotation.y=yaw
      player.scale.copy(scale)
      player.updateMatrix()
      const near=(wx-x)**2+(wz-z)**2<22**2
      const {mesh,poses}=batch.meshes[near?0:1]
      batch.meshes[near?1:0].mesh.count=0
      mesh.count=1
      mesh.setMatrixAt(0,player.matrix)
      mesh.instanceMatrix.needsUpdate=true
      poses.setXYZW(0,0,eyelidClosure(clock,delay),0,0)
      poses.needsUpdate=true
      foot.position.set(wx,ground+.031,wz)
      foot.rotation.y=yaw
      let surface=ground
      if(t>=0 && t<catchAt){
        const f=t*rate,i=Math.floor(f),a=shot.path[i],b=shot.path[i+1]
        const lateral=mix(a.x,b.x,f-i),depth=mix(a.z,b.z,f-i)
        const [bx,bz]=point(lateral,depth)
        ball.position.set(bx,base+mix(a.y,b.y,f-i),bz)
        ball.rotation.set(spinStart+mix(a.spin,b.spin,f-i),heading,0,'YXZ')
        surface=base+floor(lateral,depth)
      }else{
        ball.position.set(wx+Math.sin(yaw)*forward,ground+air+ballY,wz+Math.cos(yaw)*forward)
        ball.rotation.set(spinStart+(t<0?0:last.spin),yaw,0,'YXZ')
      }
      const gap=Math.max(0,ball.position.y-surface-ballRadius)
      contact.position.set(ball.position.x,surface+.032,ball.position.z)
      contact.scale.setScalar(.39+gap*.19)
      contact.material.opacity=.97/(1+gap*1.7)
    }
    return {advance,dispose(){
      rig.animation.dispose()
      batch.dispose()
      foot.material.dispose()
      contact.material.dispose()
    }}
  })
  return {
    advance(dt:number,clock:number,x:number,z:number){
      group.visible=(cx-x)**2+(cz-z)**2<85**2
      if(group.visible)for(const p of players)p.advance(dt,clock,x,z)
    },
    dispose(){
      group.removeFromParent()
      for(const p of players)p.dispose()
      sphere.dispose();leather.map?.dispose();leather.dispose()
      shade.dispose();plane.dispose()
    },
  }
}
