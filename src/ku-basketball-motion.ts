import {DataTexture,DataUtils,HalfFloatType,Matrix4,Quaternion,RGBAFormat,Vector3} from 'three'
import type {PedestrianAsset} from './pedestrian-models'

const {fromHalfFloat,toHalfFloat}=DataUtils
const pitch=(angle:number)=>new Matrix4().makeRotationX(angle)
function pivot(p:Vector3,r:Matrix4){
  return r.setPosition(p.clone().sub(p.clone().applyMatrix4(r)))
}
function aim(start:Vector3,end:Vector3,target:Vector3,tip:Vector3){
  const q=new Quaternion().setFromUnitVectors(end.clone().sub(start).normalize(),tip.clone().sub(target).normalize())
  return new Matrix4().makeRotationFromQuaternion(q).setPosition(target.clone().sub(start.clone().applyQuaternion(q)))
}

// Use the same skin matrices as the campus walkers. The shooting hand has to
// follow a moving target, so only upload one row of joint transforms per player.
export function basketballRig(asset:PedestrianAsset,height:number,female:boolean){
  const {width,data}=asset.animation.image
  if(!data)throw Error('Missing basketball player animation')
  const row=width*4,h=asset.height
  const output=new Uint16Array(row)
  const animation=new DataTexture(output,width,1,RGBAFormat,HalfFloatType)
  const bind=Array.from({length:width/3},(_,i)=>{
    const m=new Matrix4()
    for(let j=0;j<12;j++)m.elements[j%4*4+(j>>2)]=fromHalfFloat(data[(asset.frames+1)*row+i*12+j])
    return m
  })
  const legs=asset.attention!.legs!.map(({start,points})=>{
    const [hip,knee,ankle]=points.map((p,i)=>new Vector3(...p).applyMatrix4(bind[start+i]))
    return {start,hip,knee,ankle}
  })
  const pelvis=legs[0].hip.clone().lerp(legs[1].hip,.5)
  const transforms:Matrix4[]=Array(bind.length)
  const m=new Matrix4()
  // Shoulder, elbow and wrist pivots of the two campus rest rigs, in body heights.
  const arms=[1,-1].map(side=>{
    const joint=(x:number,y:number,z:number)=>new Vector3(side*x*h,y*h,z*h)
    const shoulder=joint(female ? .095 : .11,.797,.011)
    const elbow=joint(female ? .127 : .142,.659,.015)
    const wrist=joint(female ? .155 : .17,female ? .539 : .531,.074)
    return {side,start:side===1?11:40,shoulder,elbow,wrist}
  })
  function pose(ballY:number,forward:number,bend:number,lean:number,look:number,walk:number,cycles:number,loose:number,flick:number,air:number,layup:boolean){
    // Bend both knees while holding the feet fixed on the court.
    const thigh=pivot(legs[0].hip,pitch(-bend))
    const shin=thigh.clone().multiply(pivot(legs[0].knee,pitch(2*bend)))
    const shift=legs[0].ankle.clone().sub(legs[0].ankle.clone().applyMatrix4(shin))
    const translation=new Matrix4().makeTranslation(shift.x,shift.y,shift.z)
    const torso=translation.clone().multiply(pivot(pelvis,pitch(lean)))
    transforms.fill(torso)
    const head=torso.clone().multiply(pivot(new Vector3(0,.83*h,0),pitch(look-lean)))
    transforms.fill(head,4,10)
    for(const [index,{start,hip,knee}] of legs.entries()){
      transforms[start]=translation.clone().multiply(pivot(hip,pitch(-bend)))
      transforms[start+1]=transforms[start].clone().multiply(pivot(knee,pitch(2*bend)))
      if(air){
        // Lead with one knee on the layup, trail the other foot behind.
        const kneeLift=layup && index===0
        transforms[start]=transforms[start].clone().multiply(pivot(hip,pitch(air*(kneeLift ? -1.28 : .15))))
        transforms[start+1]=transforms[start].clone().multiply(pivot(knee,pitch(air*(kneeLift ? 1.34 : .64)+2*bend)))
        transforms.fill(transforms[start+1],start+2,start+5)
      }else transforms.fill(new Matrix4(),start+2,start+5)
    }
    for(const {start,side,shoulder,elbow,wrist} of arms){
      const a=shoulder.clone().applyMatrix4(torso)
      // The shooting hand pushes from below. The guide hand peels away
      // to the side first and does not flick forward with the wrist.
      const raised=Math.max(0,Math.min(1,(ballY/height-.84)/.26))
      const guide=side===1
      const lateral=guide ? .105+.069*raised : -.105+.058*raised
      const target=new Vector3(lateral,ballY-.061-raised*(guide ? .095 : .047),forward-.106).multiplyScalar(h/height)
      target.lerp(new Vector3(side*.157,.54,.065+side*.105*Math.sin(cycles*2*Math.PI)).multiplyScalar(h),guide && layup ? Math.max(loose,air) : loose)
      const axis=target.clone().sub(a)
      const l=shoulder.distanceTo(elbow),r=elbow.distanceTo(wrist)
      const d=Math.min(l+r-.0001,Math.max(.02,axis.length()))
      axis.normalize()
      const mid=(l*l-r*r+d*d)/(2*d)
      const pole=new Vector3(side*.42,-1,-.48)
      pole.addScaledVector(axis,-pole.dot(axis)).normalize()
      const b=a.clone().addScaledVector(axis,mid).addScaledVector(pole,Math.sqrt(Math.max(0,l*l-mid*mid)))
      const c=a.clone().addScaledVector(axis,d)
      transforms[start]=aim(shoulder,elbow,a,b)
      const fore=aim(elbow,wrist,b,c)
      transforms[start+1]=fore
      const palm=new Vector3(-side*.038,.033+(guide ? .035*raised : -.105*flick),.097).lerp(new Vector3(0,-.11,.02),loose)
      const hand=aim(wrist,wrist.clone().add(new Vector3(0,-.10,.045)),c,c.clone().add(palm))
      transforms.fill(hand,start+2,start+23)
    }
    const frame=(cycles%1)*asset.frames
    for(let i=0;i<bind.length;i++){
      m.multiplyMatrices(transforms[i],bind[i])
      const weight=(i>=34 && i<=38 || i>=63) ? walk : 0
      for(let j=0;j<12;j++){
        const index=i*12+j
        let v=m.elements[j%4*4+(j>>2)]
        if(weight){
          const offset=Math.floor(frame)*row+index
          const a=fromHalfFloat(data![offset]),b=fromHalfFloat(data![offset+row])
          v+=(a+(b-a)*(frame%1)-v)*weight
        }
        output[index]=toHalfFloat(v)
      }
    }
    animation.needsUpdate=true
  }
  return {pose,animation}
}
