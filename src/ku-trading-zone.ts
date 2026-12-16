import { CanvasTexture, PlaneGeometry, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Shape, type Material } from 'three'
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js'
import type { MetroFixtures } from './metro-fixtures'
import { hyundaiLevels } from './ku-hyundai-layout'

// May 2026 opening, KUBS news 4457. Dimensions fitted to the open theatre.
export function addTradingZone(group:Group,f:MetroFixtures) {
  const base=hyundaiLevels[2]
  const resources:{dispose():void}[]=[]
  function finish(color:string,roughness=.5,metalness=0) {
    const m=new MeshStandardMaterial({color,roughness,metalness})
    resources.push(m)
    return m
  }
  const lacquer=finish('#101118',.14,.25),brass=finish('#d99439',.24,.42)
  const leather=finish('#272632'),ivory=finish('#fffdf3',.2),wood=finish('#34231c',.68)
  const tile=finish('#b9b7b2',.3),seam=finish('#969594'),light=new MeshBasicMaterial({color:'#fffce8'})
  resources.push(light)
  function box(m:Material,u:number,v:number,y:number,w:number,d:number,h:number,roll=0) {
    f.box(m,u,base+y,-v,w,h,d,0,roll)
  }
  for(let i=0;i<8;i++)for(const u of [290.44,293.56]){
    const v=93.6+i*1.2,h=4-i*.48
    box(leather,u,v,h-.18,2.04,1.19,.48)
    for(let j=-1;j<=1;j++)box(leather,u+j*.68,v-.51,h+.17,.668,.16,.32)
  }
  box(tile,292,110.5,.006,13.98,14.98,.012)
  for(let i=1;i<14;i++)box(seam,285+i,110.5,.013,.008,15,.002)
  for(let i=1;i<15;i++)box(seam,292,103+i,.013,14,.008,.002)
  for(let i=0;i<16;i++){
    const v=111.2+i*.16
    box(wood,292,v,.019,14,.158,.01)
    box(wood,292,v,3.53,14,.159,.29)
  }
  for(let i=0;i<12;i++)box(light,286+i,111.35,3.38,.13,.13,.018)
  box(wood,285,109,1.1,.1,12,.066)
  box(wood,286.66,109,.031,3.1,4,.034)
  box(lacquer,287.3,110.65,.49,.12,.12,.94)
  box(lacquer,287.3,110.65,.98,.29,.44,.05)
  box(ivory,287.3,110.65,1.01,.26,.4,.012)

  // Soft contact on the polished floor without adding shadow-map lights.
  const c=document.createElement('canvas')
  c.width=c.height=96
  const ctx=c.getContext('2d')!
  const fade=ctx.createRadialGradient(48,48,0,48,48,48)
  fade.addColorStop(0,'rgba(0,0,0,.58)')
  fade.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=fade
  ctx.fillRect(0,0,96,96)
  const tex=new CanvasTexture(c)
  const shadow=new MeshBasicMaterial({map:tex,transparent:true,depthWrite:false})
  const plane=new PlaneGeometry()
  resources.push(tex,shadow,plane)
  function contact(u:number,v:number,w:number,d:number,y=.016){
    const mesh=new Mesh(plane,shadow)
    mesh.rotation.x=-Math.PI/2
    mesh.position.set(u,base+y,-v)
    mesh.scale.set(w,d,1)
    group.add(mesh)
  }
  contact(286.55,109,2.36,3.55,.05)
  contact(289.31,116.1,2.55,2.96)
  contact(289.29,114.74,1.24,.78)
  box(tile,289.16,117.84,1.81,2.28,.15,3.62)
  box(tile,286.9,117.84,1.81,2.24,.15,3.62)
  for(const u of [286.7,289.12])box(light,u,117.19,3.66,.16,.16,.02)
  // Smooth unions keep the four feet and folded crest continuous.
  const plaster=finish('#fff6e5',.93)
  const n=44,art=new MarchingCubes(n,plaster,false,false,18000)
  art.isolation=0
  const join=(a:number,b:number)=>Math.min(a,b)-Math.max(.17-Math.abs(a-b),0)**2/.68
  for(let k=0;k<n;k++)for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=2*i/n-1,y=2*j/n-1,z=2*k/n-1
    let d=Math.hypot(x/.49,(y-.13)/.4,z/.8)-1
    d=join(d,Math.hypot(x/.42,(y-.33)/.35,(z+.48)/.32)-1)
    d=join(d,Math.hypot(x/.4,(y-.58)/.24,(z+.46+(y-.58)*.65)/.18)-1)
    const foot=Math.hypot(Math.abs(x)-.255,Math.abs(z)-.44-.044*Math.cos(y*8))
    d=join(d,Math.max(foot-.178-.075*Math.cos(y*7),-y-.81,y))
    art.field[i+n*(j+n*k)]=-d+.013*Math.sin(49*x+31*z)*Math.sin(57*y-13*z)
  }
  art.update()
  art.scale.set(1.35,1.49,1.58)
  art.position.set(286.55,base+1.25,-109)
  group.add(art)
  resources.push(art.geometry)

  // Baby grand, keyboard facing the wood strip.
  const body=new Shape()
  body.moveTo(0,0)
  body.lineTo(1.46,0)
  body.bezierCurveTo(1.46,1.24,.96,.64,.83,1.34)
  body.bezierCurveTo(.73,1.82,0,1.7,0,1.44)
  body.closePath()
  function plate(m:Material,h:number,thickness:number,angle=0) {
    const geo=new ExtrudeGeometry(body,{depth:thickness,bevelSize:.008,bevelThickness:.006,bevelSegments:2})
    const mesh=new Mesh(geo,m)
    mesh.rotation.set(-Math.PI/2,0,angle,'ZXY')
    mesh.position.set(288.56,base+h,-115.55)
    group.add(mesh)
    resources.push(geo)
  }
  plate(lacquer,.67,.26)
  plate(brass,.94,.014)
  plate(lacquer,.98,.037,.54)
  for(let j=0;j<42;j++){
    const length=j<21?1.41:1.41-(j-20)*.048
    box(lacquer,288.6+j*.031,115.57+length/2,.962,.005,length,.004)
  }
  box(lacquer,289.7,115.92,1.29,.029,.029,.75,-.19)
  box(lacquer,289.29,115.43,.703,1.49,.3,.072)
  for(let j=0;j<52;j++){
    const u=288.64+j*.0255
    box(ivory,u,115.42,.756,.0246,.24,.036)
    if(![1,4].includes(j%7)&&j<51)box(lacquer,u+.01275,115.47,.788,.014,.14,.03)
  }
  for(const [u,v] of [[288.64,115.61],[289.94,115.61],[288.93,117]]){
    contact(u,v,.36,.36)
    box(lacquer,u,v,.39,.077,.077,.67)
    box(brass,u,v,.069,.087,.087,.094)
  }
  for(const side of [-1,1])box(lacquer,289.29+side*.09,115.72,.39,.038,.04,.58)
  box(lacquer,289.29,115.72,.134,.26,.12,.08)
  for(const s of [-1,0,1])box(brass,289.29+s*.07,115.62,.099,.038,.17,.03)
  box(leather,289.29,114.74,.49,.69,.42,.12)
  for(const s of [-1,1])for(const t of [-1,1])box(lacquer,289.29+s*.28,114.74+t*.16,.23,.045,.045,.46)
  return {dispose(){for(const item of resources)item.dispose()}}
}
