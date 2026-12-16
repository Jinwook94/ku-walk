import {
  CanvasTexture, Group, Mesh, MeshStandardMaterial,
  RepeatWrapping, SphereGeometry, SRGBColorSpace,
} from 'three'
import { ellipsoid, segment, sculpt, sculptGeometry, graniteMaterial, type Field, type Vec } from './ku-stone-carving'
import coastlines from './assets/ku/tiger-globe-coasts.json'
import type { Geography } from './geo'
import { tigerCenter, tigerCourtLevel, tigerYaw } from './ku-tiger-layout'

function tigerField() {
  const parts:Field[]=[
    ellipsoid([.27,3.455,-.026],[.69,.215,.237],-.03),
    ellipsoid([-.19,3.465,-.030],[.29,.26,.257],-.22),
    ellipsoid([.731,3.423,-.040],[.305,.217,.242],-.21),
    ellipsoid([-.445,3.459,-.014],[.247,.206,.179],.05),
    ellipsoid([-.591,3.450,.028],[.183,.168,.163],.34),
    ellipsoid([-.699,3.442,.067],[.126,.094,.138],.18),
    ellipsoid([-.669,3.301,.079],[.141,.059,.117],.16),
    ellipsoid([-.597,3.365,.081],[.106,.128,.125],.1),
    ellipsoid([-.533,3.571,.166],[.078,.077,.052],.16),
    ellipsoid([-.552,3.572,-.078],[.075,.066,.054],.33),
    ellipsoid([-.302,3.267,.168],[.187,.171,.111],.58),
    segment([-.28,3.32,.175],[-.51,3.079,.213],.10,.061),
    ellipsoid([-.594,3.067,.205],[.168,.062,.092],.19),
    segment([-.254,3.30,-.187],[-.453,3.095,-.205],.081,.054),
    ellipsoid([-.522,3.078,-.198],[.141,.060,.079],.16),
    ellipsoid([.739,3.377,.148],[.291,.122,.128],.43),
    segment([.85,3.39,.157],[.546,3.202,.203],.117,.075),
    segment([.546,3.202,.203],[.854,3.097,.180],.069,.066),
    ellipsoid([.887,3.048,.164],[.144,.059,.085],.47),
    segment([.805,3.34,-.198],[.590,3.166,-.208],.085,.064),
    ellipsoid([.732,3.089,-.209],[.154,.061,.078],-.29),
  ]
  const tail:Vec[]=[[.887,3.494,-.07],[1.075,3.410,-.093],[1.171,3.254,-.089],[1.172,3.080,-.031],[1.052,2.937,.035]]
  for (let i=1;i<tail.length;i++) parts.push(segment(tail[i-1],tail[i],.058-i*.006,.056-i*.006))
  const cuts:Field[]=[
    ellipsoid([-.736,3.359,.112],[.116,.055,.154],.17),
    ellipsoid([-.653,3.495,.193],[.036,.018,.028],.27),
    ellipsoid([-.675,3.504,-.070],[.026,.015,.029],.2),
    ellipsoid([-.528,3.579,.207],[.047,.037,.017]),
    ellipsoid([-.807,3.465,.087],[.022,.016,.050],.45),
  ]
  for (const side of [-1,1]) {
    for (const [i,at] of [-.16,-.026,.105,.234,.371,.506,.635,.764].entries()) {
      const z=.202+(i>1 && i<7 ? .013 : 0)
      cuts.push(segment([at,3.644,side*.073],[at+.047,3.536,side*z],.012,.012),
        segment([at+.047,3.536,side*z],[at+.023,3.414,side*(z+.019)],.012,.008))
    }
    for (const toe of [.165,.219,.272]) cuts.push(segment([-.745,3.103,toe*side],[-.641,3.111,toe*side],.010,.006))
  }
  return sculpt(parts,cuts,.052)
}

function figuresField():Field {
  const human=(head:Vec,shoulder:Vec,hip:Vec,legs:readonly Vec[],arms:readonly Vec[]):Field=>{
    const [hx,hy,hz]=head
    const [sx,sy,sz]=shoulder
    const [px,py,pz]=hip
    const parts=[
      ellipsoid(head,[.125,.174,.116],-.11),
      ellipsoid([hx+.015,hy-.071,hz+.061],[.090,.091,.087]),
      ellipsoid([hx,hy+.103,hz-.011],[.121,.086,.115],.32),
      ellipsoid([hx+.025,hy-.013,hz+.114],[.031,.038,.033]),
      segment([hx,hy-.10,hz],shoulder,.075,.106),
      segment(shoulder,[px,py+.11,pz],.168,.135),
      ellipsoid([sx,sy-.031,sz+.023],[.184,.135,.122],.14),
      ellipsoid(hip,[.19,.105,.129],.16),
    ]
    for (const i of [0,2]) {
      const knee=legs[i],foot=legs[i+1],side=i===0 ? -.083 : .083
      parts.push(segment([px+side,py,pz],knee,.106,.073),segment(knee,foot,.073,.045),
        ellipsoid([foot[0]-.028,foot[1]-.012,foot[2]+.045],[.09,.050,.099],.09))
      const elbow=arms[i],hand=arms[i+1]
      parts.push(segment([sx+side*1.8,sy-.01,sz],elbow,.071,.057),segment(elbow,hand,.057,.037),
        ellipsoid(hand,[.051,.047,.036],.28))
    }
    return sculpt(parts,[
      ellipsoid([hx-.043,hy+.026,hz+.106],[.023,.012,.019]),
      ellipsoid([hx+.056,hy+.026,hz+.106],[.023,.012,.019]),
      ellipsoid([hx+.011,hy-.063,hz+.125],[.042,.009,.013]),
    ],.035)
  }
  const figures=[
    human([-2.78,1.193,.07],[-2.784,1.02,.09],[-2.89,.556,.35],
      [[-3.197,.65,.51],[-3.389,.526,.75],[-2.69,.62,.75],[-3.018,.504,.89]],
      [[-3.04,.885,.47],[-3.24,.733,.54],[-2.61,.817,.24],[-2.53,.525,.55]]),
    human([-2.335,1.437,-.234],[-2.36,1.244,-.196],[-2.446,.735,.019],
      [[-2.79,.827,.322],[-2.71,.552,.91],[-2.25,.893,.39],[-2.32,.587,.62]],
      [[-2.51,1.076,.083],[-2.438,1.142,.224],[-2.171,1.041,.097],[-2.355,.969,.177]]),
    human([-1.987,1.159,.353],[-1.953,.966,.344],[-1.720,.638,.534],
      [[-1.50,.727,.634],[-1.54,.535,1.018],[-1.73,.74,.804],[-1.94,.551,1.045]],
      [[-2.175,.818,.494],[-2.19,.551,.66],[-1.712,.860,.472],[-1.509,.790,.655]]),
  ]
  return (x,y,z)=>Math.min(figures[0](x,y,z),figures[1](x,y,z),figures[2](x,y,z))
}

function stoneSheet() {
  const canvas=document.createElement('canvas')
  canvas.width=2048
  canvas.height=1024
  const ctx=canvas.getContext('2d')!
  const pixels=ctx.createImageData(canvas.width,canvas.height)
  let seed=78462
  for (let i=0;i<pixels.data.length;i+=4) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const tone=152+((seed>>>24)/255-.5)*51
    pixels.data[i]=tone+10
    pixels.data[i+1]=tone+8
    pixels.data[i+2]=tone
    pixels.data[i+3]=255
  }
  ctx.putImageData(pixels,0,0)
  const stone=new CanvasTexture(canvas)
  stone.colorSpace=SRGBColorSpace
  stone.wrapS=RepeatWrapping
  stone.anisotropy=8
  return {canvas,ctx,stone}
}

function globeMaps() {
  const {canvas,ctx,stone}=stoneSheet()
  const width=canvas.width,height=canvas.height
  const toX=(lon:number)=>width*(.25+(lon-122)/360)
  const toY=(lat:number)=>height*(.5-lat/180)
  ctx.beginPath()
  for (const lon of [-180,-135,-90,-45,0,45,90,135,180]) {
    for (const wrap of [-width,0,width]) {
      const x=toX(lon)+wrap
      ctx.moveTo(x,0);ctx.lineTo(x,height)
    }
  }
  for (const lat of [-60,-30,0,30,60]) {
    const y=toY(lat)
    ctx.moveTo(0,y);ctx.lineTo(width,y)
  }
  ctx.lineWidth=3
  ctx.strokeStyle='#6b685e'
  ctx.stroke()
  for (const ring of coastlines) for (const wrap of [-width,0,width]) {
    ctx.beginPath()
    ring.forEach(([lon,lat],i)=>{
      const x=toX(lon)+wrap,y=toY(lat)
      if (i===0) ctx.moveTo(x,y)
      else ctx.lineTo(x,y)
    })
    ctx.strokeStyle='#514c42'
    ctx.lineWidth=7
    ctx.lineJoin='round'
    ctx.stroke()
    ctx.save()
    ctx.translate(-1,1)
    ctx.strokeStyle='#b9b2a0'
    ctx.lineWidth=2
    ctx.stroke()
    ctx.restore()
  }
  return stone
}

export function carveTiger(granite:MeshStandardMaterial){
  const tiger=sculptGeometry(tigerField(),[.15,3.387,0],[1.215,.66,.445],61,granite)
  const figures=sculptGeometry(figuresField(),[-2.49,.965,.32],[1.27,.75,1.0],52,granite)
  return {tiger,figures}
}

export function tigerMaterials(){
  const coats=globeMaps()
  const granite=graniteMaterial()
  const earthMaterial=new MeshStandardMaterial({map:coats,bumpMap:coats,bumpScale:.014,roughness:.96})
  return {granite,earthMaterial,dispose(){
    for(const asset of [granite,earthMaterial,coats])asset.dispose()
  }}
}

export function addKuTigerSculpture(geo:Geography,world:Group,{granite,earthMaterial}:ReturnType<typeof tigerMaterials>,prepared?:ReturnType<typeof carveTiger>) {
  const group=new Group()
  group.name='Korea University granite tiger statue'
  group.position.set(tigerCenter[0],tigerCourtLevel((x,z)=>geo.meshHeight(x,z)),tigerCenter[1])
  group.rotation.y=tigerYaw
  world.add(group)
  const earth=new SphereGeometry(1.20,64,44).scale(1,1.03,1)
  const globe=new Mesh(earth,earthMaterial)
  globe.position.set(.38,1.89,0)
  const {tiger,figures}=prepared??carveTiger(granite)
  for (const mesh of [globe,new Mesh(tiger,granite),new Mesh(figures,granite)]) {
    mesh.castShadow=true
    mesh.receiveShadow=true
    group.add(mesh)
  }
  return {dispose(){
    group.removeFromParent()
    for (const asset of [earth,tiger,figures]) asset.dispose()
  }}
}
