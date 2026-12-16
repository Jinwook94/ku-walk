import {PaintedTexture} from './ku-artwork'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { type BufferGeometry, RepeatWrapping, CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { banquetDoors, banquetTables, poscoSixthY, poscoUpperPlan, stepEnd, stepStart, upperStepY } from './ku-posco-sixth-route'

// KUBS LG-POSCO gallery, photos 10–11. Endpoints follow mapped walls;
// the room footprints, stair and furniture layout are fitted to the shell.
export function addPoscoSixth(group:Group,f:MetroFixtures){
  const resources:{dispose():void}[]=[]
  function surface(color:string,roughness=.62,metalness=0){
    const m=new MeshStandardMaterial({color,roughness,metalness})
    resources.push(m)
    return m
  }
  const plaster=surface('#b39c77'),ceiling=surface('#948576'),carpet=surface('#40302c')
  const walnut=surface('#522015',.45),trim=surface('#391d13'),brass=surface('#b68451',.33,.34)
  const linen=surface('#b2a798'),tile=surface('#958978',.29),steel=surface('#727676',.29,.54)
  const light=new MeshBasicMaterial({color:'#fff4d3',toneMapped:false})
  const shade=new MeshBasicMaterial({color:'#e2e8e5'})
  const glass=new MeshStandardMaterial({color:'#678e94',transparent:true,opacity:.34,depthWrite:false})
  resources.push(light,shade,glass)
  // A small deterministic weave repeats across the carpet.
  const swatch=document.createElement('canvas')
  swatch.width=swatch.height=128
  const weave=swatch.getContext('2d')!
  for(let i=0;i<128;i++)for(let j=0;j<128;j++){
    const t=147+((i*53+j*61+i*j*3)%79)+(i%4===j%4?29:0)
    weave.fillStyle='rgb('+t+','+t+','+t+')'
    weave.fillRect(i,j,1,1)
  }
  const pattern=new CanvasTexture(swatch)
  pattern.colorSpace=SRGBColorSpace
  pattern.wrapS=pattern.wrapT=RepeatWrapping
  pattern.repeat.set(15,12)
  carpet.map=pattern
  resources.push(pattern)
  const y=poscoSixthY
  function box(m:Material,u:number,v:number,h:number,w:number,d:number,t:number,yaw=0,roll=0){
    f.box(m,u,y+h,-v,w,t,d,yaw,roll)
  }
  function sign(text:string,u:number,v:number,h:number,w:number,angle:number){
    const map=new PaintedTexture(768,144,ctx=>{
      ctx.fillStyle='#61262a'
      ctx.fillRect(0,0,768,144)
      ctx.fillStyle='#f9eddb'
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      ctx.font='600 72px sans-serif'
      ctx.fillText(text,384,75,724)
    })
    map.colorSpace=SRGBColorSpace
    const plane=new Mesh(new PlaneGeometry(w,w*144/768),new MeshBasicMaterial({map}))
    plane.position.set(u,y+h,-v)
    plane.rotation.y=angle
    group.add(plane)
    resources.push(plane.geometry,plane.material,map)
  }
  const {aisle,wing,stair,hall}=poscoUpperPlan
  function slab([a,b,c,d]:readonly number[],m:Material,offset=0){
    box(m,(a+c)/2,(b+d)/2,offset-.086,c-a,d-b,.172)
    box(ceiling,(a+c)/2,(b+d)/2,offset+3.01,c-a,d-b,.14)
  }
  function wall(u:number,v:number,w:number,d:number,offset=0){
    box(plaster,u,v,offset+1.48,w,d,2.96)
    box(walnut,u,v,offset+.46,w+.025,d+.025,.92)
    box(trim,u,v,offset+.92,w+.052,d+.052,.066)
    box(walnut,u,v,offset+2.72,w+.03,d+.03,.27)
    box(trim,u,v,offset+.052,w+.05,d+.05,.104)
  }
  const low=upperStepY(stepStart)-y
  slab([stair[0],stair[1],stepStart,stair[3]],tile,low)
  slab([stepEnd,aisle[3],stair[2],stair[3]],tile)
  wall(stair[0],68.77,.12,3.7,low)
  wall(190.525,70.62,2.35,.12,low)
  wall(stair[2],68.43,.12,4.38)
  wall(200.175,70.62,2.95,.12)
  const run=stepEnd-stepStart
  for(let j=0;j<22;j++){
    const u=stepStart+(j+.5)*run/22,h=upperStepY(u)-y
    box(tile,u,68.77,h-.13,run/22+.002,3.7,.26)
    box(trim,u-.138,68.77,h,.028,3.7,.012)
    box(ceiling,u,68.77,h+3.04,run/22+.004,3.7,.22)
    if(j%6===2)box(light,u,68.77,h+2.91,.22,1.14,.04)
    for(const v of [66.92,70.62])box(plaster,u,v,h+1.44,run/22+.004,.13,3.14)
  }
  for(const v of [67.07,70.47])box(steel,195.2,v,.91+low/2,Math.hypot(run,low),.068,.065,0,Math.atan2(-low,run))
  sign('6층  ·  안영일홀  쿠쿠홀  →',190.52,70.53,low+1.74,2.08,0)
  sign('←  5층  ·  경영본관',200.16,70.53,1.72,2.34,0)
  slab(aisle,carpet)
  slab(wing,tile)
  wall(198.7,64.88,.13,4.08)
  wall(274.82,74.12,.13,22.56)
  wall(271.72,75.82,.13,19.16)
  for(const [a,b] of [[198.7,207.9],[210.3,219.1],[221.5,259.7],[262.32,274.82]])wall((a+b)/2,62.84,b-a,.12)
  for(const [a,b] of [[201.65,259.7],[262.32,271.72]])wall((a+b)/2,66.24,b-a,.12)
  for(const v of [62.84,66.24]){
    box(glass,261.01,v,1.48,2.62,.06,2.96)
    for(const u of [259.7,261.01,262.32])box(steel,u,v,1.47,.08,.14,2.94)
    box(steel,261.01,v,1.03,2.62,.11,.066)
  }
  for(const u of [259.7,262.32]){
    for(const side of [-1,1]){
      box(steel,u,64.54+side*1.09,1.31,.13,.08,2.62)
      box(glass,u,64.54+side*1.39,1.31,.06,.55,2.62)
    }
    box(steel,u,64.54,2.63,.15,3.39,.13)
  }
  for(let v=68;v<85;v+=2.8)box(light,273.27,v,2.91,1.2,.42,.04)
  sign('LG-POSCO경영관   6층',273.27,85.52,2.64,2.63,Math.PI)
  sign('LG-POSCO경영관   6층',262.44,64.54,2.63,2.42,Math.PI/2)
  sign('현대자동차경영관   4층',259.56,64.54,2.63,2.42,-Math.PI/2)
  sign('안영일홀  ·  쿠쿠홀  →',273.27,62.94,1.7,2.52,Math.PI)
  sign('←  현대자동차경영관  4층',274.72,64.54,1.7,2.64,-Math.PI/2)
  sign('LG-POSCO경영관   5층  →',198.81,64.54,1.68,2.5,Math.PI/2)
  for(let u=200;u<274;u+=2.6){
    box(walnut,u,64.54,2.923,1.31,2.45,.05)
    for(const s of [-1,1])box(light,u,64.54+s*.55,2.884,1.2,1.05,.032)
  }
  for(let j=0;j<8;j++)for(const s of [-1,1]){
    const u=228.4+4.06*j,v=64.54+s*1.61
    box(walnut,u,v,1.16,1.04,.1,2.32)
    box(trim,u,v-s*.06,2.33,1.16,.1,.085)
    box(brass,u+.36,v-s*.092,1.02,.17,.075,.042)
    box(plaster,u+1.02,v-s*.04,1.61,.45,.16,1.38)
    box(brass,u+1.02,v-s*.14,1.93,.26,.075,.27)
    box(light,u+1.02,v-s*.21,2.04,.27,.16,.14)
  }
  for(const u of [230.38,246.62]){
    box(brass,u,62.95,1.56,1.04,.085,.23)
    sign('교수연구실   Faculty Office',u,63,1.56,.98,Math.PI)
  }
  slab(hall,carpet)
  for(const u of [203.55,226.7])wall(u,51.72,.14,22.24)
  wall(215.125,40.6,23.15,.14)
  for(const [i,u] of banquetDoors.entries()){
    box(walnut,u,62.84,2.68,2.5,.18,.56)
    sign(i?'쿠쿠홀':'안영일홀',u,62.96,2.65,1.77,Math.PI)
    for(const s of [-1,1]){
      box(trim,u+s*1.2,62.84,1.22,.09,.24,2.44)
      box(walnut,u+s*1.15,62.26,1.19,.08,1.12,2.38)
      box(brass,u+s*1.08,61.86,1.09,.06,.04,.49)
    }
  }
  // Translucent blinds, recessed lighting coffers and movable banquet setting.
  for(let j=0;j<7;j++){
    const u=205.24+j*3.29
    box(linen,u,40.69,1.61,2.93,.13,2.46)
    box(shade,u,40.77,1.61,2.78,.05,2.32)
    box(linen,u,40.81,.98,2.85,.07,.045)
  }
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const u=205.5+i*3.84,v=42.46+j*3.7
    box(light,u,v,2.919,3.06,2.9,.04)
    box(linen,u,v,2.872,2.68,2.52,.054)
    for(const s of [-1,1]){
      box(ceiling,u+s*1.65,v,2.796,.28,3.39,.29)
      box(ceiling,u,v+s*1.56,2.796,3.1,.23,.29)
    }
    if((i+j)%3===0){
      box(brass,u,v,2.793,.86,.86,.12,Math.PI/4)
      box(light,u,v,2.718,.76,.76,.04,Math.PI/4)
    }
  }
  function furniture(geometry:BufferGeometry,material:Material,count:number){
    const instances=new InstancedMesh(geometry,material,count)
    resources.push(instances,geometry)
    group.add(instances)
    return (index:number,u:number,v:number,h:number,angle=0)=>{
      instances.setMatrixAt(index,new Matrix4().makeRotationY(angle).setPosition(u,y+h,-v))
    }
  }
  const count=banquetTables.length
  const cover=surface('#948a81',.92),cloth=surface('#b4aaaa',.86)
  const skirt=new CylinderGeometry(1.02,1.08,.742,144,3)
  const vertices=skirt.getAttribute('position')
  for(let i=0;i<vertices.count;i++){
    const x=vertices.getX(i),z=vertices.getZ(i)
    const scale=1+.029*(.371-vertices.getY(i))*Math.sin(Math.atan2(x,z)*36)
    vertices.setX(i,x*scale)
    vertices.setZ(i,z*scale)
  }
  skirt.computeVertexNormals()
  const table=furniture(skirt,cloth,count)
  const chair=furniture(new RoundedBoxGeometry(.49,.47,.47,2,.055),cover,count*8)
  const back=furniture(new RoundedBoxGeometry(.5,.71,.136,3,.067),cover,count*8)
  const plate=furniture(new CylinderGeometry(.124,.105,.018,24),linen,count*8)
  const tumbler=furniture(new CylinderGeometry(.038,.03,.11,12),glass,count*8)
  const mask=document.createElement('canvas')
  mask.width=mask.height=96
  const ctx=mask.getContext('2d')!
  const fade=ctx.createRadialGradient(48,48,0,48,48,48)
  fade.addColorStop(0,'rgba(0,0,0,.87)')
  fade.addColorStop(.57,'rgba(0,0,0,.64)')
  fade.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=fade
  ctx.fillRect(0,0,96,96)
  const map=new CanvasTexture(mask)
  const shadow=new MeshBasicMaterial({map,transparent:true,depthWrite:false})
  resources.push(map,shadow)
  const underTable=furniture(new PlaneGeometry(4.35,4.35).rotateX(-Math.PI/2),shadow,count)
  const underChair=furniture(new PlaneGeometry(.96,.89).rotateX(-Math.PI/2),shadow,count*8)
  for(const [index,{u,v}] of banquetTables.entries()){
    table(index,u,v,.393)
    underTable(index,u,v,.004)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4,dx=Math.sin(a),dv=-Math.cos(a),n=index*8+i
      chair(n,u+dx*1.29,v+dv*1.29,.236,a)
      underChair(n,u+dx*1.29,v+dv*1.29,.006,a)
      back(n,u+dx*1.51,v+dv*1.51,.595,a)
      plate(n,u+dx*.828,v+dv*.828,.776)
      tumbler(n,u+dx*.701+dv*.18,v+dv*.701-dx*.18,.821)
      box(steel,u+dx*.83+dv*.17,v+dv*.83-dx*.17,.771,.015,.17,.009,a)
    }
  }
  return {dispose(){for(const item of resources)item.dispose()}}
}
