import {
  DataTexture,DataUtils,HalfFloatType,LinearFilter,Matrix4,Quaternion,RGBAFormat,Vector3,
} from 'three'
import type {PedestrianAsset} from './pedestrian-models'

const up=new Vector3(0,1,0)
const {fromHalfFloat,toHalfFloat}=DataUtils

// Fit a two-bone chain to a new ankle position. Keep the original bending
// plane so the knee continues to point along the captured walking motion.
function solveKnee(hip:Vector3,knee:Vector3,ankle:Vector3,root:Vector3,target:Vector3){
  const thigh=hip.distanceTo(knee),calf=knee.distanceTo(ankle)
  const axis=target.clone().sub(root),d=axis.length()
  axis.normalize()
  const along=(thigh*thigh-calf*calf+d*d)/(2*d)
  const original=ankle.clone().sub(hip).normalize()
  const bend=knee.clone().sub(hip)
  bend.addScaledVector(original,-bend.dot(original))
  // At full extension the captured pole can reverse as the three joint
  // centres become collinear. Ease toward anatomical forward (+Z) before
  // reaching that singularity, then project onto the new bend plane.
  const confidence=Math.min(1,Math.max(0,bend.z/.065))
  bend.x*=confidence
  bend.y*=confidence
  bend.z=Math.max(.045,bend.z)
  bend.addScaledVector(axis,-bend.dot(axis))
  return root.clone().addScaledVector(axis,along)
    .addScaledVector(bend.normalize(),Math.sqrt(Math.max(0,thigh*thigh-along*along)))
}

function turn(start:Vector3,end:Vector3,toStart:Vector3,toEnd:Vector3){
  return new Quaternion().setFromUnitVectors(
    end.clone().sub(start).normalize(),toEnd.clone().sub(toStart).normalize())
}

// Extra rows belong to this world. Cached walk and idle clips are immutable.
// The colour and shadow passes read the very same corrected bone matrices.
export function groundRig(asset:PedestrianAsset,soles:Float32Array[],capacity:number){
  const legs=asset.attention?.legs
  if(!legs)return
  // Ara blends the sole into the shin as well as the foot. Read the
  // actual ratio from a sole vertex on each side before solving the pose.
  const {position,joints,jointWeight}=asset.attributes
  const chains=legs.map(({start,points})=>{
    let blend=0
    for(let i=0;i<position.count;i++){
      if(position.getY(i)*2.1>=.016 || joints.getX(i)!==start+2 || joints.getY(i)!==start+1)continue
      blend=jointWeight.getY(i)/jointWeight.getX(i)
      break
    }
    return {start,points,blend}
  })
  const {width,height,data}=asset.animation.image
  const stride=width*4
  const values=Float32Array.from(data as Uint16Array,fromHalfFloat)
  const buffer=new Uint16Array((height+capacity)*stride)
  buffer.set(data as Uint16Array)
  const animation=new DataTexture(buffer,width,height+capacity,RGBAFormat,HalfFloatType)
  animation.minFilter=animation.magFilter=LinearFilter
  let ready=false,used=0
  animation.onUpdate=()=>{ready=true}
  animation.needsUpdate=true

  function fit(frame:number,gx:number,gz:number){
    if(used>=capacity || Math.abs(gx)+Math.abs(gz)<.002)return frame
    const index=Math.floor(frame),t=frame-index,base=index*stride
    const row=height+used++,out=row*stride
    const interpolate=(i:number)=>values[base+i]*(1-t)+values[base+stride+i]*t
    for(let i=0;i<stride;i++)buffer[out+i]=toHalfFloat(interpolate(i))
    function bone(joint:number){
      const m=new Matrix4()
      for(let k=0;k<12;k++)m.elements[(k%4)*4+(k>>2)]=interpolate(joint*12+k)
      return m
    }
    function corrected(joint:number,from:Vector3,to:Vector3,q:Quaternion){
      const m=new Matrix4().makeRotationFromQuaternion(q)
      m.setPosition(to.clone().sub(from.clone().applyQuaternion(q)))
      return m.multiply(bone(joint))
    }
    function write(joint:number,m:Matrix4){
      for(let k=0;k<12;k++)buffer[out+joint*12+k]=toHalfFloat(m.elements[(k%4)*4+(k>>2)])
    }
    const slope=new Quaternion().setFromUnitVectors(up,new Vector3(-gx,1,-gz).normalize())
    let pelvis=0
    const targets=chains.map(({start,points,blend},side)=>{
      const [hip,knee,ankle]=points.map((v,i)=>new Vector3().fromArray(v).applyMatrix4(bone(start+i)))
      const heel=soles[side*2],toe=soles[side*2+1]
      const sample=(track:Float32Array,k:number)=>track[3*index+k]*(1-t)+track[3*index+3+k]*t
      const lift=Math.min(sample(heel,1),sample(toe,1))
      const q=new Quaternion().slerp(slope,1-Math.min(1,Math.max(0,(lift-.025)/.08)))
      const pivot=new Vector3(ankle.x,0,ankle.z)
      const target=ankle.clone().sub(pivot).applyQuaternion(q).add(pivot)
      target.y+=gx*pivot.x+gz*pivot.z
      // Lower the hips as needed instead of stretching the downhill shin.
      const reach=hip.distanceTo(ankle)
      const horizontal=(hip.x-target.x)**2+(hip.z-target.z)**2
      // Keep a little knee flex as support transfers between legs.
      // A hard reach limit produces a pop at the straight-leg boundary.
      const reserve=Math.min(.012,Math.hypot(gx,gz)*.12)
      const limit=target.y+Math.sqrt(Math.max(0,reach*reach-horizontal))-hip.y-reserve
      pelvis=(pelvis+limit-Math.hypot(pelvis-limit,reserve*2))*.5
      return {start,hip,knee,ankle,target,q,blend}
    })
    if(pelvis<0){
      for(let i=7;i<stride;i+=12)buffer[out+i]=toHalfFloat(interpolate(i)+pelvis)
    }
    for(const {start,hip,knee,ankle,target,q,blend} of targets){
      const root=hip.clone().addScaledVector(up,pelvis)
      const bend=solveKnee(hip,knee,ankle,root,target)
      const shin=corrected(start+1,knee,bend,turn(knee,ankle,bend,target))
      const foot=corrected(start+2,ankle,target,q)
      const rigid=corrected(start+1,ankle,target,q)
      // Cancel the shin rotation in the weighted shoe so the entire sole
      // follows the ankle pitch without bending through the pavement.
      for(let k=0;k<16;k++)foot.elements[k]+=blend*(rigid.elements[k]-shin.elements[k])
      write(start,corrected(start,hip,root,turn(hip,knee,root,bend)))
      write(start+1,shin)
      write(start+2,foot)
      for(let i=3;i<=4;i++)write(start+i,corrected(start+i,ankle,target,q))
    }
    if(ready)animation.addUpdateRange(out,stride)
    animation.needsUpdate=true
    return row
  }
  return {animation,fit,reset(){used=0;animation.clearUpdateRanges()}}
}
