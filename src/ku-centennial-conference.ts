import {PaintedTexture} from './ku-artwork'
import {
  BufferGeometry, type CanvasTexture, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import {
  campusB1, centennialConferenceAxis as axis, centennialConferenceEntry, centennialConferenceHeight,
  centennialConferenceRoom, centennialConferenceSeats, centennialConferenceStage, centennialConferenceTiers, centennialStageEdge,
} from './ku-campus-layout'

export function addCentennialConference(scene:Group,batch:MetroFixtures) {
  const resources:{dispose():void}[]=[]
  const finish=(color:string,roughness=.59,metalness=0)=>{
    const material=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.10})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= .21;
        reflectedLight.directSpecular *= .32;
        reflectedLight.indirectDiffuse *= .79;
      `)
    }
    resources.push(material)
    return material
  }
  const oak=finish('#ae8153',.52), lightOak=finish('#c6a173',.43), walnut=finish('#765137')
  const fabric=finish('#655b59',.81), carpet=finish('#64605d',.85), stepEdge=finish('#a6a49c',.51)
  const acoustic=finish('#4f4643',.86), dark=finish('#363436',.53), steel=finish('#8c8987',.35,.51)
  const projection=finish('#e2dfd7',.74)
  const warm=new MeshBasicMaterial({color:'#ffd79b',toneMapped:false})
  const cool=new MeshBasicMaterial({color:'#d3e5eb',toneMapped:false})
  resources.push(warm,cool)
  type Material=MeshStandardMaterial|MeshBasicMaterial
  const box=(mat:Material,u:number,h:number,v:number,w:number,y:number,d:number,yaw=0)=>
    batch.box(mat,u,campusB1+h,-v,w,y,d,yaw)
  function texture(width:number,height:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
    const map=new PaintedTexture(width,height,paint)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    resources.push(map)
    return map
  }
  function picture(map:CanvasTexture,u:number,h:number,v:number,w:number,y:number,yaw:number) {
    const material=new MeshBasicMaterial({map,transparent:true,alphaTest:.10,toneMapped:false})
    const geometry=new PlaneGeometry(w,y)
    const mesh=new Mesh(geometry,material)
    mesh.rotation.y=yaw
    mesh.position.set(u,campusB1+h,-v)
    scene.add(mesh)
    resources.push(material,geometry)
  }
  const grain=texture(256,256,ctx=>{
    const data=ctx.createImageData(256,256)
    for(let y=0;y<256;y++) for(let x=0;x<256;x++) {
      const waves=Math.sin(y*.21+2*Math.sin(x*.025))+Math.sin(y*.71+x*.062)
      const value=214+waves*5+Math.sin(y*1.41)*2
      data.data.set([value,value-16,value-38,255],(y*256+x)*4)
    }
    ctx.putImageData(data,0,0)
  })
  walnut.map=lightOak.map=oak.map=grain
  carpet.map=texture(128,128,ctx=>{
    let seed=109
    const map=ctx.createImageData(128,128)
    for(let i=0;i<map.data.length;i+=4) {
      seed=(Math.imul(1664525,seed)+1013904223)>>>0
      const value=146+((seed>>>27)-15)*1.04
      map.data.set([value,value-3,value-6,255],i)
    }
    ctx.putImageData(map,0,0)
  })
  carpet.map.wrapS=carpet.map.wrapT=RepeatWrapping
  carpet.map.repeat.set(12,9)
  fabric.map=carpet.map

  const [front,low,back,high]=centennialConferenceRoom
  const {opening:[doorL,doorR],leaf}=centennialConferenceEntry
  const {going,start,step,count}=centennialConferenceTiers
  const depth=back-front, width=high-low
  const mid=(front+back)/2, centerV=(low+high)/2
  const ceilingHeight=4.10
  const lowest=-step*count
  // The stepped platforms and their seating all use the same floor elevations as the player.
  for(let i=-1;i<count;i++) {
    const a=i<0?front:start+i*going
    const z=i<0?start:i===count-1?back:a+going
    const y=i<0?0:-(i+1)*step
    box(carpet,(a+z)/2,y-.14,centerV,z-a,.28,width)
    if(i>=0) {
      for(const v of [73.99,79.56,87.03,92.78]) box(stepEdge,a+.014,y+.003,v,.027,.012,v===79.56||v===87.03?1.15:.64)
    }
  }
  const ceilingBacking=finish('#8e7c68')
  box(ceilingBacking,mid,ceilingHeight+.064,centerV,depth,.13,width)
  for(const v of [low,high]) {
    box(walnut,mid,(ceilingHeight+lowest)/2,v,depth,ceilingHeight-lowest,.191)
    const insideWall=v+(v<axis?.115:-.115)
    for(let u=front+1.17;u<back-2;u+=5.72) {
      box(warm,u+1.78,1.58,insideWall,3.57,2.12,.032)
      box(acoustic,u+1.78,1.58,insideWall+(v<axis?.025:-.025),3.37,1.93,.072)
      for(const h of [.29,2.83]) box(oak,u+1.78,h,insideWall,3.77,.054,.071)
    }
    for(const h of [-.92,-.38,.20,.79,1.38,1.97,2.56,3.14,3.71]) {
      box(dark,mid,h,v+(v<axis?.102:-.102),depth,.009,.022)
    }
  }
  const frontY=ceilingHeight/2
  for(const [a,z] of [[low,doorL],[doorR,high]]) {
    box(oak,front,frontY,(a+z)/2,.185,ceilingHeight,z-a)
    box(steel,front,.078,(a+z)/2,.203,.156,z-a)
  }
  box(oak,front,3.327,(doorL+doorR)/2,.197,1.566,doorR-doorL)
  for(const v of [doorL,doorR]) {
    box(steel,front,1.269,v,.109,2.538,.052)
    box(walnut,front+leaf/2,1.243,v,leaf,2.479,.052)
    for(const h of [.055,2.448]) box(steel,front+leaf/2,h,v,leaf,.052,.062)
    box(steel,front+leaf-.11,1.105,v,.122,.045,.093)
  }
  box(steel,front,2.540,(doorL+doorR)/2,.122,.078,doorR-doorL+.066)
  const plaque=texture(930,344,ctx=>{
    ctx.fillStyle='#a4a6a6'
    ctx.fillRect(0,0,930,344)
    ctx.fillStyle='#6f2334'
    ctx.fillRect(0,0,162,344)
    ctx.fillStyle='#ffffff'
    ctx.font='730 51px Avenir Next, system-ui'
    ctx.fillText('B109',13,187)
    ctx.fillStyle='#232526'
    ctx.font='720 74px Apple SD Gothic Neo,sans-serif'
    ctx.fillText('국제원격회의실',202,151,685)
    ctx.font='560 39px Avenir Next,sans-serif'
    ctx.fillText('International Conference Room',204,222,672)
  })
  picture(plaque,front-.103,2.711,doorR+.935,1.42,.525,-Math.PI/2)

  const screenWidth=8.36, screenHeight=3.02
  box(oak,back,(ceilingHeight+lowest)/2,centerV,.198,ceilingHeight-lowest,width)
  for(let v=low+1.56;v<high-.7;v+=1.56) box(walnut,back-.101,1.31,v,.019,5.44,.012)
  for(const h of [-.62,.22,1.04,1.88,2.71,3.55]) box(walnut,back-.105,h,axis,.016,.008,width)
  box(dark,back-.162,1.669,axis,.058,screenHeight+.16,screenWidth+.18)
  box(projection,back-.201,1.658,axis,.031,screenHeight,screenWidth)
  for(const v of [axis-8.45,axis+8.45]) {
    box(acoustic,back-.108,2.38,v,.095,.62,1.60)
    box(walnut,back-.111,.58,v,.128,2.28,1.47)
    box(steel,back-.194,.49,v+.42,.071,.047,.12)
  }

  function curvedStrip(material:Material,h:number,a:number,z:number,edge:(v:number)=>number,span:number) {
    const positions:number[]=[], uv:number[]=[]
    const segments=32
    for(let i=0;i<=segments;i++) {
      const v=a+(z-a)*i/segments
      const u=edge(v)
      positions.push(u,campusB1+h,-v,u+span,campusB1+h,-v)
      uv.push(0,i/segments,1,i/segments)
    }
    const triangles:number[]=[]
    for(let i=0;i<segments;i++) triangles.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new Float32BufferAttribute(positions,3))
    geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
    geometry.setIndex(h>3?triangles.reverse():triangles)
    geometry.computeVertexNormals()
    scene.add(new Mesh(geometry,material))
    resources.push(geometry)
  }
  const {rise,halfWidth}=centennialConferenceStage
  const [stageLow,stageHigh]=[axis-halfWidth,axis+halfWidth]
  curvedStrip(lightOak,lowest+rise,stageLow,stageHigh,centennialStageEdge,4.10)
  for(let v=stageLow+.098;v<stageHigh;v+=.197) {
    const u=centennialStageEdge(v)
    box(walnut,u+.070,lowest+rise/2,v,.145,rise,.209)
    box(lightOak,u+.023,lowest+rise-.013,v,.091,.038,.215)
    if(Math.abs(v-axis)>=halfWidth-1.17) for(let s=0;s<3;s++) {
      const h=rise*(s+1)/3
      box(oak,u-.79+(s+.5)*.267,lowest+h/2,v,.269,h,.200)
    }
  }
  box(walnut,back-2.19,lowest+rise+.59,axis+5.45,.61,1.18,.72)
  box(dark,back-2.22,lowest+rise+1.191,axis+5.45,.68,.085,.78)
  box(steel,back-2.096,lowest+rise+1.328,axis+5.58,.018,.191,.020)

  for(const [index,u] of [107.6,110.1,112.6,115.1,117.6,120.1,122.6].entries()) {
    const curve=(v:number)=>u+.0072*(v-axis)**2
    curvedStrip(warm,ceilingHeight-.04,low+.06,high-.06,curve,.073)
    curvedStrip(steel,ceilingHeight-.078,low+.045,high-.045,v=>curve(v)+.067,.25)
    curvedStrip(oak,ceilingHeight-.140,low+.042,high-.042,v=>curve(v)+.27,.71)
    for(const v of [axis-6.41,axis-2.4,axis+2.36,axis+6.38]) {
      box(cool,curve(v)+.19,ceilingHeight-.088,v,.143,.014,.102)
      if(index%2===0) {
        box(dark,curve(v)+.53,3.83,v,.226,.205,.211)
        box(cool,curve(v)+.53,3.717,v,.140,.024,.14)
      }
    }
  }
  for(const u of [123.17,125.24]) {
    box(dark,u,3.887,axis,.106,.104,13.81)
    for(let v=axis-5.86;v<axis+6.3;v+=1.19) {
      box(dark,u,3.716,v,.26,.266,.208)
      box(cool,u+.130,3.676,v,.019,.099,.142)
    }
  }

  for(const {u,v,row} of centennialConferenceSeats) {
    const y=centennialConferenceHeight(u,v)-campusB1
    const yaw=.012*(v-axis)
    box(dark,u+.347,y+.361,v,.142,.72,.617,yaw)
    box(steel,u+.35,y+.36,v-.284,.145,.71,.065,yaw)
    box(lightOak,u+.236,y+.754,v,.473,.063,.641,yaw)
    box(fabric,u-.213,y+.447,v,.405,.111,.471,yaw)
    box(fabric,u-.424,y+.685,v,.109,.453,.469,yaw)
    for(const side of [-1,1]) {
      box(dark,u-.166,y+.269,v+side*.253,.045,.537,.033,yaw)
      box(walnut,u-.205,y+.625,v+side*.255,.353,.046,.055,yaw)
    }
    if(row%2===0) box(stepEdge,u+.019,y+.762,v-.229,.048,.013,.052,yaw)
  }
  return {dispose(){for(const item of resources) item.dispose()}}
}
