import { PlaneGeometry, Vector3, type Scene } from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { sportsCenter, sportsLocal, sportsPoint } from './ku-sports-center-layout'
import { sportsDance, sportsFitness, sportsThirdFloor } from './ku-sports-upper-layout'

import { sportsDryWashLift, sportsWashMirror, sportsWashRooms } from './ku-sports-wash-layout'

const surfaces=[
  {
    room:sportsDance,floor:sportsCenter.secondFloor+sportsDance.elevation,
    edge:sportsDance.right,facing:-1,farInset:.251,nearInset:.344,low:.111,high:2.702,
  },
  {
    room:sportsFitness,floor:sportsThirdFloor+sportsFitness.elevation,
    edge:sportsFitness.left,facing:1,farInset:.211,nearInset:.212,low:.336,high:2.74,
  },
  ...sportsWashRooms.map(room=>{
    const mirror=sportsWashMirror(room)
    const far=room.sinkFar-.64
    return {
      room:{left:room.left,right:room.toiletRight,far,near:room.hall},
      floor:(room.floor===1?sportsCenter.floor:sportsCenter.secondFloor)+sportsDryWashLift,
      edge:mirror.u,facing:1,farInset:mirror.far-far,nearInset:room.hall-mirror.near,low:mirror.low,high:mirror.high,
    }
  }),
] as const

type Surface=typeof surfaces[number]

export class SportsMirrors {
  private showing?:Surface
  private mirror?:Reflector

  show(scene:Scene,x:number,y:number,z:number) {
    const [u,d]=sportsLocal(x,z)
    const surface=surfaces.find(({room,floor})=>Math.abs(y-floor)<.35 &&
      u>room.left && u<room.right && d>room.far && d<room.near)
    if(!surface) return
    if(surface!==this.showing){
      this.dispose()
      const {room,edge,facing,farInset,nearInset,low,high,floor}=surface
      const from=room.far+farInset,to=room.near-nearInset
      const [px,pz]=sportsPoint(edge+facing*.040,(from+to)*.5)
      const [endX,endZ]=sportsPoint(edge+facing,(from+to)*.5)
      const mirror=new Reflector(new PlaneGeometry(to-from,high-low),{
        color:0xa5a9a3,textureWidth:512,textureHeight:320,clipBias:.002,multisample:0,
      })
      mirror.position.set(px,floor+(low+high)*.5,pz)
      mirror.lookAt(new Vector3(endX,mirror.position.y,endZ))
      scene.add(mirror)
      this.mirror=mirror
      this.showing=surface
    }
    if(this.mirror) this.mirror.visible=true
  }

  get visible(){return this.mirror?.visible===true}

  hide() {
    if(this.mirror) this.mirror.visible=false
  }

  dispose() {
    this.mirror?.removeFromParent()
    this.mirror?.geometry.dispose()
    this.mirror?.dispose()
    this.mirror=undefined
    this.showing=undefined
  }
}
