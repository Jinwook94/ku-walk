import {
  CanvasTexture, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, type Texture,
} from 'three'
import type { VehicleModel } from './vehicle-catalog'
import { addStaticWheels, dressVehicle } from './vehicle-details'
import { VehicleGeometry, vehicleBody, vehicleCabin, type VehicleSurface } from './vehicle-geometry'

export function buildVehicle(model:VehicleModel, detail:boolean, taxi=false, wheels=true, far=false) {
  const mesh=new VehicleGeometry()
  const {sideAt,endAt,panelAt}=vehicleBody(model,detail,mesh,far)
  vehicleCabin(model,detail,mesh,far)
  dressVehicle(model,detail,taxi,mesh,sideAt,endAt,panelAt,far)
  if (wheels) addStaticWheels(model,detail,mesh,far)
  return mesh.take()
}

export function createVehicleMaterials(atlas:Texture, paint='#ffffff'):Record<VehicleSurface,MeshStandardMaterial> {
  return {
    paint:new MeshPhysicalMaterial({
      color:paint,metalness:.54,roughness:.29,clearcoat:.95,clearcoatRoughness:.15,envMapIntensity:1.12,
    }),
    glass:new MeshPhysicalMaterial({
      color:'#14212b',metalness:.15,roughness:.21,specularIntensity:.42,
      clearcoat:.29,clearcoatRoughness:.16,envMapIntensity:.58,
    }),
    rearGlass:new MeshPhysicalMaterial({
      color:'#101e27',metalness:.16,roughness:.25,specularIntensity:.26,
      clearcoat:.10,clearcoatRoughness:.21,envMapIntensity:.43,
    }),
    satin:new MeshStandardMaterial({color:'#8e9397',metalness:.50,roughness:.37}),
    trim:new MeshStandardMaterial({color:'#22262b',metalness:.14,roughness:.53}),
    metal:new MeshStandardMaterial({color:'#bfc5c9',metalness:.78,roughness:.26}),
    rubber:new MeshStandardMaterial({color:'#252529',roughness:.86}),
    front:new MeshStandardMaterial({
      color:'#e9eff0',emissive:'#ccdfff',emissiveIntensity:.48,roughness:.22,
    }),
    rear:new MeshStandardMaterial({
      color:'#af101f',emissive:'#f10b21',emissiveIntensity:.69,roughness:.24,
    }),
    stop:new MeshStandardMaterial({
      color:'#6e101a',emissive:'#f61422',emissiveIntensity:.04,roughness:.29,
    }),
    reflector:new MeshStandardMaterial({color:'#601525',metalness:.23,roughness:.31}),
    indicator:new MeshStandardMaterial({
      color:'#9c4116',emissive:'#ad4d13',emissiveIntensity:.12,roughness:.24,
    }),
    reverse:new MeshStandardMaterial({
      color:'#b5bbbc',metalness:.3,roughness:.25,
    }),
    decals:new MeshStandardMaterial({map:atlas,alphaTest:.36,roughness:.64,polygonOffset:true,polygonOffsetFactor:-1}),
  }
}

export function createVehicleShadow() {
  const canvas=document.createElement('canvas')
  canvas.width=128
  canvas.height=256
  const ctx=canvas.getContext('2d')!
  function shadow(x:number,y:number,rx:number,ry:number,opacity:number) {
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(rx,ry)
    const fade=ctx.createRadialGradient(0,0,0,0,0,1)
    fade.addColorStop(0,'rgba(8,12,15,'+opacity+')')
    fade.addColorStop(.54,'rgba(8,12,15,'+(opacity*.86)+')')
    fade.addColorStop(1,'rgba(8,12,15,0)')
    ctx.fillStyle=fade
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
  }
  for (const end of [58,198]) {
    shadow(64,end,62,54,.44)
    for (const x of [28,100]) shadow(x,end,25,29,.58)
  }
  shadow(64,128,60,108,.55)
  const texture=new CanvasTexture(canvas)
  const geometry=new PlaneGeometry(1,1).rotateX(-Math.PI/2)
  const material=new MeshBasicMaterial({
    map:texture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  })
  geometry.addEventListener('dispose',()=>{
    texture.dispose()
    material.dispose()
  })
  return {geometry,material}
}
