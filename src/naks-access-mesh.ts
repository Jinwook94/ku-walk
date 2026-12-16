import { Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, type Scene } from 'three'
import { MetroFixtures, metroSign } from './metro-fixtures'
import { naksAccessCover, naksAccessHeight, naksBeltEnd, naksHallElevation, naksPassageHeight, type NaksAccess } from './naks-access-layout'
import { buildNaksEscalator, naksEscalatorMaterials } from './naks-escalator'
import { stairRise, streetStepDepth } from './stations'

export function buildNaksAccess(scene:Scene,links:readonly NaksAccess[]) {
  const walking=new MeshStandardMaterial({color:'#9e9b8d',roughness:.78})
  walking.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 landingTile;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      landingTile=(modelMatrix*instanceMatrix*vec4(position,1.0)).xyz;
    `)
    shader.fragmentShader='varying vec3 landingTile;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 cell=landingTile.xz/.56;
      vec2 border=min(fract(cell),1.0-fract(cell));
      vec2 pixel=min(vec2(.4),fwidth(cell));
      float grout=smoothstep(.014,.042+max(pixel.x,pixel.y),min(border.x,border.y));
      float mortar=fract(dot(floor(cell),vec2(.287,.392)));
      diffuseColor.rgb*=.77+.16*grout+.07*mortar;
    `)
  }
  const skirt=new MeshStandardMaterial({color:'#757d7d',roughness:.70})
  const wall=new MeshStandardMaterial({color:'#c7cac4',roughness:.67})
  wall.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 accessTile;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      accessTile=(modelMatrix*instanceMatrix*vec4(position,1.0)).xyz;
    `)
    shader.fragmentShader='varying vec3 accessTile;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 grid=vec2(accessTile.x/.54,accessTile.y/.27);
      vec2 edge=min(fract(grid),1.0-fract(grid));
      vec2 pixel=min(vec2(.45),fwidth(grid));
      float grout=smoothstep(.014,.038+max(pixel.x,pixel.y),min(edge.x,edge.y));
      float pigment=fract(sin(dot(floor(grid),vec2(47.13,29.61)))*8327.7);
      diffuseColor.rgb*=.62+.28*grout+.10*pigment;
    `)
  }
  const ceiling=new MeshStandardMaterial({color:'#a6afa9',roughness:.84})
  const rail=new MeshStandardMaterial({color:'#a5afb1',metalness:.29,roughness:.39})
  const joint=new MeshStandardMaterial({color:'#626863',roughness:.92})
  const light=new MeshBasicMaterial({color:'#e4f2e9'})
  const tactile=new MeshStandardMaterial({color:'#d0a43e',roughness:.78})
  const fallback=new MetroFixtures()
  const upperFlight=new Group()
  const passages=new Map<NaksAccess,{group:Group; fixtures:MetroFixtures}>()
  scene.add(upperFlight)
  const signs:ReturnType<typeof metroSign>[]=[]
  const escalators:ReturnType<typeof buildNaksEscalator>[]=[]
  const palette=links.some(link=>link.stairs.powered) ? naksEscalatorMaterials() : undefined
  for (const link of links) {
    const group=new Group()
    const fixtures=new MetroFixtures()
    scene.add(group)
    passages.set(link,{group,fixtures})
    const {x,z,direction,width,run,upperRun,upperHeight,lowerSteps,lowerTread,number,stairs}=link
    const at=(distance:number)=>x+direction*distance
    const rise=upperHeight/lowerSteps
    const lowerEnd=stairs.powered ? naksBeltEnd(link) : upperRun+lowerTread*lowerSteps
    const floor=(d:number)=>naksAccessHeight(link,d)
    const ramp=(a:number,b:number,y0:number,y1:number,z0:number,h:number,w:number,material:MeshStandardMaterial) => {
      if(b-a<.02) return
      const dx=direction*(b-a),dy=y1-y0
      fixtures.box(material,at((a+b)*.5),(y0+y1)*.5,z0,Math.hypot(dx,dy),h,w,0,Math.atan(dy/dx))
    }
    if(stairs.powered && palette) {
      escalators.push(buildNaksEscalator(group,fixtures,link,stairs.powered,palette))
      fixtures.box(walking,at(-.56),upperHeight-.10,z,1.12,.20,width)
      const shoulder=stairs.powered.lane+stairs.powered.beltWidth*.5
      const margin=width*.5-shoulder
      if(margin>.13) for(const side of [-1,1]) {
        ramp(stairs.powered.beltStart,lowerEnd,upperHeight-.076,-.076,z+side*(shoulder+margin*.5),
          .14,margin,skirt)
      }
    } else {
      for(let i=0;i<lowerSteps;i++) {
        const a=upperRun+i*lowerTread, y=upperHeight-(i+1)*rise
        fixtures.box(walking,at(a+lowerTread*.5),y-.103,z,lowerTread+.004,.206,width)
        fixtures.box(joint,at(a+.034),y+.002,z, .038,.009,width-.067)
      }
    }
    fixtures.box(walking,at((lowerEnd+run)*.5),-.11,z,run-lowerEnd+.019,.22,width)
    fixtures.box(tactile,at(run-.34),.009,z,.265,.018,width-.16)
    const roofStart=naksAccessCover(link)
    const soffit=floor(roofStart)+naksPassageHeight-.08
    const crown=stairs.y-naksHallElevation+.16
    if(crown>soffit) fixtures.box(skirt,at(roofStart),(crown+soffit)*.5,z,.22,crown-soffit,width+.10)
    for(const [a,b] of [[roofStart,lowerEnd],[Math.max(lowerEnd,roofStart),run]]) {
      const startY=floor(a),endY=floor(b)
      ramp(a,b,startY+naksPassageHeight,endY+naksPassageHeight,z,.17,width+.18,ceiling)
      for(const side of [-1,1]) {
        const edge=z+side*(width*.5+.050)
        ramp(a,b,startY+1.19,endY+1.19,edge,2.83,.105,wall)
        ramp(a,b,startY+.115,endY+.115,edge-side*.016,.31,.115,skirt)
        if(!stairs.powered) ramp(a,b,startY+.89,endY+.89,edge-side*.14,.05,.05,rail)
      }
    }
    const beforeCover=Math.min(roofStart,run)
    for (const side of [-1,1]) {
      const start=upperRun-.045
      const edge=z+side*(width*.5+.041)
      if(stairs.powered) {
        const top=stairs.y-naksHallElevation+.10,bottom=floor(beforeCover)-.23
        fixtures.box(wall,at((start+beforeCover)*.5),(top+bottom)*.5,edge,beforeCover-start,top-bottom,.105)
      } else {
        ramp(start,beforeCover,floor(start)+1.18,floor(beforeCover)+1.18,edge,2.70,.10,wall)
        ramp(start,beforeCover,floor(start)+.89,floor(beforeCover)+.89,edge-side*.14,.05,.05,rail)
      }
      if(stairs.powered?.riseOverRun) {
        fixtures.box(wall,at(lowerEnd-.10),.64,edge,.82,1.48,.102)
      }
    }
    for(let v=roofStart+1.10; v<run-.13; v+=2.45) {
      const y=floor(v)+naksPassageHeight-.188
      fixtures.box(rail,at(v),y,z,.19,.075,1.24)
      fixtures.box(light,at(v),y-.04,z,.106,.016,1.12)
    }
    for(const side of [-1,1]) {
      fixtures.box(rail,at(run-.024),1.30,z+side*(width*.5-.08),.085,2.60,.072)
    }
    fixtures.box(rail,at(run-.022),naksPassageHeight-.027,z,.09,.077,width)
    const label=metroSign(number+'번 출구','Exit '+number,'#e7bd4a',Math.min(width-.15,2.6),.40)
    signs.push(label)
    const face=new Mesh(label.geometry,label.material)
    face.position.set(link.join+direction*.036,2.33,z)
    face.rotation.y=direction*Math.PI*.5
    group.add(face)
    const hallWay=direction*Math.sign(z)<0 ? '대합실 →' : '← 대합실'
    const guide=metroSign(hallWay,'Concourse','#379268',2.95,.49)
    signs.push(guide)
    const guideFace=new Mesh(guide.geometry,guide.material)
    guideFace.position.set(link.join+direction*5.31,2.72,z)
    guideFace.rotation.y=-direction*Math.PI*.5
    group.add(guideFace)
    fixtures.attach(group)
    if(stairs.powered) continue
    for(let i=0;i<stairs.steps;i++) {
      const a=streetStepDepth(stairs,i), b=streetStepDepth(stairs,i+1)
      const y=upperHeight+(stairs.steps-i-1)*stairRise
      fallback.box(walking,at((a+b)*.5),y-.11,z,b-a+.010,.22,width)
    }
    const top=upperHeight+stairs.steps*stairRise
    for(const side of [-1,1]) {
      fallback.box(wall,at(upperRun*.5),top*.5+.62,z+side*(width*.5+.05),upperRun,top+1.70,.11)
    }
    fallback.box(walking,at(-.55),top-.10,z,1.10,.20,width)
  }
  fallback.attach(upperFlight)
  return {upperFlight,setPortal:(link?:NaksAccess)=>{
    for(const [entrance,{group}] of passages) group.visible=!link || entrance===link
  },advanceEscalator:(dt:number)=>{
    for(const escalator of escalators) escalator.advance(dt)
  },dispose:()=>{
    for(const escalator of escalators) escalator.dispose()
    palette?.dispose()
    for(const {fixtures} of passages.values()) fixtures.dispose()
    fallback.dispose()
    for(const sign of signs)sign.dispose()
    for(const material of [walking,skirt,wall,ceiling,rail,joint,light,tactile])material.dispose()
  }}
}
