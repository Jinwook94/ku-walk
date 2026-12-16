import { Group, Mesh } from 'three'
import { playerVehicleModel, playerVehicleSpec, wheelPositions } from './vehicle-catalog'
import { buildWheel, vehicleDecals } from './vehicle-details'
import { buildVehicle, createVehicleMaterials, createVehicleShadow } from './vehicle-model'

export function createVehicle() {
  const body=new Group()
  body.name=playerVehicleSpec.name
  const shell=new Group()
  body.add(shell)

  const spec=playerVehicleSpec
  const materials=createVehicleMaterials(vehicleDecals(),'#7c9aa8')
  const contact=createVehicleShadow()
  const shadow=new Mesh(contact.geometry,contact.material)
  shadow.scale.set(spec.width*1.56,1,spec.length*1.18)
  shadow.position.y=.006
  body.add(shadow)

  for (const [surface,geometry] of buildVehicle(playerVehicleModel,false)) {
    shell.add(new Mesh(geometry,materials[surface]))
  }
  const fallback=shell.children.slice() as Mesh[]
  const wheels:{pivot:Group;spin:Group;front:boolean;side:number}[]=[]
  let phase:'fallback'|'loading'|'ready'|'failed'='fallback'
  let pending:Promise<void>|undefined

  function load() {
    if (pending) return pending
    phase='loading'
    pending=Promise.resolve().then(()=>{
      const detailed=buildVehicle(playerVehicleModel,true,false,false)
      const wheel=buildWheel(playerVehicleModel,true).take()
      for (const [surface,geometry] of detailed) shell.add(new Mesh(geometry,materials[surface]))
      for (const {side,x,y,z,front} of wheelPositions(playerVehicleModel)) {
        const pivot=new Group()
        const axle=new Group()
        const spin=new Group()
        pivot.position.set(x,y,z)
        if (side<0) axle.rotation.y=Math.PI
        for (const [surface,geometry] of wheel) spin.add(new Mesh(geometry,materials[surface]))
        pivot.add(axle)
        axle.add(spin)
        shell.add(pivot)
        wheels.push({pivot,spin,front,side})
      }
      for (const mesh of fallback) {
        mesh.removeFromParent()
        mesh.geometry.dispose()
      }
      phase='ready'
    }).catch(error=>{
      phase='failed'
      console.error('IONIQ 5 model assembly failed',error)
    })
    return pending
  }

  return {
    body,
    load,
    get detailed() { return phase==='ready' },
    get phase() { return phase },
    update(speed:number,steering:number,braking:boolean,dt:number,darkness:number) {
      const settle=1-Math.exp(-dt*9)
      shell.rotation.z+=(-steering*Math.min(.016,Math.abs(speed)*.0015)-shell.rotation.z)*settle
      shell.rotation.x+=((braking && Math.abs(speed)>2 ? .014 : 0)-shell.rotation.x)*settle
      shell.position.y=Math.abs(shell.rotation.x)*spec.wheelbase*.51+Math.abs(shell.rotation.z)*spec.width*.46
      for (const wheel of wheels) {
        wheel.spin.rotation.x=(wheel.spin.rotation.x+wheel.side*speed*dt/spec.tireRadius)%(2*Math.PI)
        if (wheel.front) wheel.pivot.rotation.y=steering*.32
      }
      materials.rear.emissiveIntensity=braking ? 2.4 : .67+darkness*.45
      materials.stop.emissiveIntensity=braking ? 2.7 : .04
      materials.front.emissiveIntensity=.52+darkness*1.47
    },
  }
}
