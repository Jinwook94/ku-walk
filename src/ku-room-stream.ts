import type {SceneWork} from './scene-work'
import {Group} from 'three'
import {campusLocal,campusWorld,campusYaw,type CampusRect} from './ku-campus-layout'
import {partitionFloorBoxes} from './ku-floor-boxes'
import {MetroFixtures} from './metro-fixtures'
import {renderMemory} from './render-memory'

type Disposable={dispose():void}
type Room={
  name:string,rect:CampusRect,low:number,high:number,
  build:(root:Group,fixtures:MetroFixtures,resources:Disposable[])=>void,
  release?:()=>void,
}

// Only visual fittings are streamed. Doors, stairs, floor heights, collision
// and moving lifts are owned by their original, synchronous route controllers.
export function campusRooms(parent:Group,bind:(group:Group)=>()=>void,work?:SceneWork){
  const rooms:Room[]=[]
  let opened=0,closed=0
  function mount(room:Room){
    const root=new Group()
    root.name=room.name
    const [x,z]=campusWorld(0,0)
    root.position.set(x,0,z)
    root.rotation.y=campusYaw
    const fixtures=new MetroFixtures(partitionFloorBoxes)
    const resources:Disposable[]=[fixtures]
    room.build(root,fixtures,resources)
    fixtures.attach(root)
    parent.add(root)
    const unbind=bind(root)
    opened++
    room.release=()=>{
      unbind()
      root.removeFromParent()
      for(const item of resources)item.dispose()
      room.release=undefined
      closed++
    }
  }
  return {
    add(name:string,rect:CampusRect,low:number,high:number,build:Room['build']){
      rooms.push({name,rect,low,high,build})
    },
    update(x:number,y:number,z:number,inside=true){
      const [u,v]=campusLocal(x,z)
      // Keep the next room ready across open doors. Separate enter and
      // leave thresholds on both axes stop repeated rebuilds at landings.
      const enter:{room:Room,distance:number}[]=[]
      for(const room of rooms){
        const [left,front,right,back]=room.rect
        const dx=Math.max(0,left-u,u-right),dz=Math.max(0,front-v,v-back)
        const vertical=Math.max(room.low-y,y-room.high,0)
        // The plaza slab separates a pedestrian at ground level from the
        // basement directly underfoot. Retain it on the stairs and patios.
        const above=!inside && room.name.endsWith('-b1') &&
          (v< -5 || y>room.high+(room.release?1.2:.5))
        const radius=room.release?(renderMemory.level?60:80):45
        if(above || dx*dx+dz*dz>radius*radius || vertical>(room.release?8:4))room.release?.()
        else if(!room.release)enter.push({room,distance:Math.hypot(dx,dz,vertical)})
      }
      // Evict the previous building before allocating a jump destination.
      // Recompute this queue from the current pose every frame. A jump can
      // discard optional work but must render the destination immediately.
      for(const {room,distance} of enter.sort((a,b)=>a.distance-b.distance)){
        if(work && distance>12 && !work.available)break
        if(work)work.run('buildings',()=>mount(room))
        else mount(room)
      }
    },
    dispose(){for(const room of rooms)room.release?.()},
    snapshot:()=>({total:rooms.length,active:rooms.filter(r=>r.release).map(r=>r.name),opened,closed}),
  }
}
