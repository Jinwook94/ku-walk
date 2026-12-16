import { CanvasTexture, CylinderGeometry, LatheGeometry, ShapeUtils, SphereGeometry, SRGBColorSpace, Vector2, type Vector3Tuple } from 'three'
import { vehicleSpecs, wheelPositions, type VehicleModel } from './vehicle-catalog'
import { lerp, VehicleGeometry, type VehicleEnd, type VehicleFascia, type VehicleSurface } from './vehicle-geometry'

const unit=(value:number)=>Math.max(0,Math.min(1,value))
type FacePoint = [number,number]
type Tile = [number,number,number,number]
const atlasWidth=512, atlasHeight=256
const privatePlate:Tile=[0,0,256,56], taxiPlate:Tile=[256,0,256,56], evPlate:Tile=[0,56,256,56]
const hyundai:Tile=[256,56,128,56], kia:Tile=[384,56,128,56]
const ioniqBadge:Tile=[0,112,224,40], sonataBadge:Tile=[224,112,288,40], taxiSign:Tile=[0,152,204,48]

export function vehicleDecals() {
  const canvas=document.createElement('canvas')
  canvas.width=atlasWidth
  canvas.height=atlasHeight
  const ctx=canvas.getContext('2d')!
  function plate([x,y,w,h]:Tile,background:string,label:string) {
    ctx.fillStyle=background
    ctx.fillRect(x+2,y+2,w-4,h-4)
    ctx.strokeStyle='#2a3236'
    ctx.lineWidth=2
    ctx.strokeRect(x+4,y+4,w-8,h-8)
    ctx.fillStyle='#202426'
    ctx.font='bold 37px system-ui,sans-serif'
    ctx.textBaseline='middle'
    ctx.textAlign='center'
    ctx.fillText(label,x+w*.5,y+h*.55,w-25)
    for (const shift of [9,w-9]) {
      ctx.beginPath()
      ctx.arc(x+shift,y+h*.5,1.5,0,Math.PI*2)
      ctx.fill()
    }
  }
  plate(privatePlate,'#eef0e8','000 가 0000')
  plate(evPlate,'#a4c5d5','000 나 0000')
  plate(taxiPlate,'#edcd59','서울 00 아 0000')
  ctx.strokeStyle='#e2e5df'
  ctx.lineWidth=6
  ctx.beginPath()
  ctx.ellipse(320,84,43,20,0,0,2*Math.PI)
  ctx.stroke()
  ctx.fillStyle='#e2e5df'
  ctx.beginPath()
  for (const [i,[x,y]] of [[300,71],[309,71],[305,82],[325,82],[330,71],[339,71],[329,97],[320,97],[324,87],[304,87],[299,97],[291,97]].entries()) {
    if (!i) ctx.moveTo(x,y)
    else ctx.lineTo(x,y)
  }
  ctx.fill()
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.font='bold 36px system-ui,sans-serif'
  ctx.fillText('KIA',448,85,105)
  ctx.font='600 26px system-ui,sans-serif'
  ctx.fillText('I O N I Q   5',112,133,209)
  ctx.fillText('S O N A T A',368,133,250)
  ctx.fillStyle='#36444a'
  ctx.font='bold 30px system-ui,sans-serif'
  ctx.fillText('택 시',102,177,182)
  const texture=new CanvasTexture(canvas)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  return texture
}

function fascia(mesh:VehicleGeometry,project:VehicleFascia,end:VehicleEnd,detail:boolean,far=false) {
  const point=(x:number,y:number,offset:number)=>project(end,x,y,offset)
  function shape(surface:VehicleSurface,outline:FacePoint[],offset=.007,tile?:Tile) {
    const step=detail ? .067 : far ? .28 : .155
    const origin=new Vector2(Math.min(...outline.map(([x])=>x)),Math.min(...outline.map(([,y])=>y)))
    const width=Math.max(...outline.map(([x])=>x))-origin.x
    const height=Math.max(...outline.map(([,y])=>y))-origin.y
    const projected:Vector3Tuple[]=[]
    const textureCoords:number[]=[]
    const outlineVectors=outline.map(([x,y])=>new Vector2(x,y))
    const append=([x,y]:FacePoint)=>{
      projected.push(point(x,y,offset))
      if (!tile) return
      const [u,v,w,h]=tile
      textureCoords.push((u+.5+(w-1)*(x-origin.x)/width)/atlasWidth,
        1-(v+h-.5-(h-1)*(y-origin.y)/height)/atlasHeight)
    }
    function clip(polygon:FacePoint[],axis:0|1,limit:number,sign:number) {
      const result:FacePoint[]=[]
      for (let i=0;i<polygon.length;i++) {
        const p=polygon[i],next=polygon[(i+1)%polygon.length]
        const inside=sign*(p[axis]-limit)>=0,nextInside=sign*(next[axis]-limit)>=0
        if (inside) result.push(p)
        if (inside===nextInside) continue
        const t=(limit-p[axis])/(next[axis]-p[axis])
        result.push([lerp(p[0],next[0],t),lerp(p[1],next[1],t)])
      }
      return result
    }
    const triangles=ShapeUtils.triangulateShape(outlineVectors,[])
    const columns=Math.ceil(width/step),rows=Math.ceil(height/step)
    for (const triangle of triangles) {
      const polygon=triangle.map(i=>outline[i])
      const [a,b,c]=polygon
      if ((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0) polygon.reverse()
      for (let column=0;column<columns;column++) {
        const left=origin.x+width*column/columns,right=origin.x+width*(column+1)/columns
        const strip=clip(clip(polygon,0,left,1),0,right,-1)
        if (strip.length<3) continue
        for (let row=0;row<rows;row++) {
          const bottom=origin.y+height*row/rows,top=origin.y+height*(row+1)/rows
          const piece=clip(clip(strip,1,bottom,1),1,top,-1)
          for (let i=1;i<piece.length-1;i++) {
            append(piece[0])
            append(piece[i])
            append(piece[i+1])
          }
        }
      }
    }
    if (projected.length) mesh.triangles(surface,projected,tile ? textureCoords : undefined)
  }
  function strip(surface:VehicleSurface,route:FacePoint[],size:number,offset=.013) {
    for (let i=1;i<route.length;i++) {
      const [x,y]=route[i-1],[nx,ny]=route[i]
      const length=Math.hypot(nx-x,ny-y)
      if (!length) continue
      const ax=-(ny-y)*size*.5/length, ay=(nx-x)*size*.5/length
      shape(surface,[[x-ax,y-ay],[nx-ax,ny-ay],[nx+ax,ny+ay],[x+ax,y+ay]],offset)
    }
  }
  function rect(surface:VehicleSurface,x:number,y:number,w:number,h:number,offset=.01) {
    shape(surface,[[x-w*.5,y-h*.5],[x+w*.5,y-h*.5],[x+w*.5,y+h*.5],[x-w*.5,y+h*.5]],offset)
  }
  function decal(tile:Tile,x:number,y:number,w:number,h:number,offset=.024) {
    shape('decals',[[x-w*.5,y-h*.5],[x+w*.5,y-h*.5],[x+w*.5,y+h*.5],[x-w*.5,y+h*.5]],offset,tile)
  }
  return {shape,strip,rect,decal}
}

function ioniq(mesh:VehicleGeometry,detail:boolean,project:VehicleFascia) {
  const front=fascia(mesh,project,1,detail), rear=fascia(mesh,project,-1,detail)
  front.shape('trim',[[-.849,.758],[-.70,.708],[.70,.708],[.849,.758],[.821,.838],[-.821,.838]])
  front.strip('satin',[[-.733,.576],[-.522,.567],[-.417,.507],[.417,.507],[.522,.567],[.733,.576]],.032)
  front.shape('trim',[[-.788,.407],[-.615,.367],[.615,.367],[.788,.407],[.70,.532],[.483,.508],[.402,.473],[-.402,.473],[-.483,.508],[-.70,.532]])
  for (const direction of [-1,1]) {
    for (const x of [.493,.687]) {
      const at=x*direction
      front.rect('trim',at,.782,.171,.092,.018)
      front.strip('front',[[at-.074,.810],[at-.074,.757],[at+.074,.757],[at+.074,.811]],detail ? .016 : .025,.026)
      if (detail) {
        front.rect('metal',at,.788,.091,.034,.026)
        front.rect('reverse',at-.024,.790,.026,.021,.029)
        front.rect('reverse',at+.024,.790,.024,.021,.029)
      }
    }
    front.rect('indicator',direction*.801,.768,.027,.024,.026)
  }
  front.rect('trim',0,.597,.505,.101,.015)
  front.decal(evPlate,0,.598,.48,.101)
  front.decal(hyundai,0,.829,.098,.039,.036)
  rear.shape('trim',[[-.862,.953],[-.676,.938],[.676,.938],[.862,.953],[.845,1.046],[-.845,1.046]])
  rear.strip('satin',[[-.846,.473],[-.575,.465],[-.493,.423],[.493,.423],[.575,.465],[.846,.473]],.039)
  rear.shape('trim',[[-.782,.326],[-.521,.275],[.521,.275],[.782,.326],[.725,.405],[.547,.422],[.478,.393],[-.478,.393],[-.547,.422],[-.725,.405]])
  const rows=detail?3:1,columns=detail?13:3
  for (const direction of [-1,1]) {
    for (let row=0;row<rows;row++) for (let column=0;column<columns;column++) {
      const x=direction*lerp(.528,.826,(column+.5)/columns)
      rear.rect('rear',x,lerp(.962,1.029,(row+.5)/rows),.27/columns,.055/rows,.019)
    }
    rear.rect('reflector',direction*.715,.416,.21,.028,.025)
    if (detail) for (let i=0;i<6;i++) rear.rect('satin',direction*(.55+i*.037),.631,.023,.038,.015)
  }
  rear.rect('trim',0,.701,.557,.142,.013)
  rear.decal(evPlate,0,.709,.49,.105)
  rear.decal(ioniqBadge,0,.987,.58,.046)
  rear.decal(hyundai,0,1.079,.092,.037,.017)
  addRoofSpoiler(mesh,'ioniq-5',1.483,-1.747)
}

function sonata(mesh:VehicleGeometry,detail:boolean,taxi:boolean,project:VehicleFascia) {
  const front=fascia(mesh,project,1,detail),rear=fascia(mesh,project,-1,detail)
  front.shape('trim',[[-.814,.641],[-.746,.368],[-.535,.313],[.535,.313],[.746,.368],[.814,.641]])
  front.strip('trim',[[-.828,.703],[-.642,.727],[.642,.727],[.828,.703]],.055,.016)
  front.strip('front',[[-.817,.713],[-.632,.731],[.632,.731],[.817,.713]],.017,.024)
  for (const side of [-1,1]) {
    const pocket:FacePoint[]=[[.58*side,.457],[.778*side,.453],[.792*side,.636],[.612*side,.635]]
    front.shape('trim',side>0 ? pocket : pocket.reverse(),.014)
    for (const y of [.529,.587]) front.rect('reverse',side*.686,y,.145,.04,.022)
    front.rect('indicator',side*.755,.652,.064,.021,.026)
  }
  if (detail) {
    for (const y of [.403,.444,.484,.526,.565,.606]) front.rect('satin',0,y,1.037,.007,.017)
    front.decal(hyundai,0,.759,.084,.033,.024)
  }
  front.rect('trim',0,.473,.505,.11,.022)
  front.decal(taxi?taxiPlate:privatePlate,0,.476,.48,.108,.029)
  rear.shape('trim',[[-.84,.784],[-.63,.792],[.63,.792],[.84,.784],[.826,.921],[-.826,.921]])
  rear.strip('rear',[[-.804,.822],[-.626,.861],[.626,.861],[.804,.822]],.025,.025)
  for (const side of [-1,1]) {
    rear.rect('rear',side*.789,.853,.032,.134,.021)
    rear.rect('indicator',side*.668,.800,.105,.023,.020)
    rear.rect('reflector',side*.714,.391,.202,.029,.026)
  }
  rear.shape('trim',[[-.778,.283],[-.541,.251],[.541,.251],[.778,.283],[.725,.366],[-.725,.366]])
  rear.decal(sonataBadge,0,.768,.77,.048)
  rear.rect('trim',0,.606,.493,.107,.012)
  rear.decal(taxi?taxiPlate:privatePlate,0,.604,.47,.095)
  if (taxi) {
    mesh.box('trim',[0,1.447,.127],[.46,.034,.212])
    mesh.box('reverse',[0,1.512,.127],[.415,.106,.169])
    const [u,v,w,h]=taxiSign,left=u/atlasWidth,right=(u+w)/atlasWidth
    const top=1-v/atlasHeight,bottom=1-(v+h)/atlasHeight
    for (const side of [-1,1]) {
      const z=.127+side*.087
      mesh.polygon('decals',[[-side*.192,1.47,z],[side*.192,1.47,z],[side*.192,1.558,z],[-side*.192,1.558,z]],
        false,[left,bottom,right,bottom,right,top,left,top])
    }
  }
}

function carnival(mesh:VehicleGeometry,detail:boolean,project:VehicleFascia) {
  const front=fascia(mesh,project,1,detail),rear=fascia(mesh,project,-1,detail)
  front.shape('trim',[[-.762,.883],[-.679,.653],[-.54,.568],[.54,.568],[.679,.653],[.762,.883],[.628,.905],[-.628,.905]])
  front.strip('satin',[[-.739,.879],[-.651,.654],[-.54,.580],[.54,.580],[.651,.654],[.739,.879]],.023,.019)
  if (detail) for (let x=-.612;x<=.612;x+=.052) for (const y of [.649,.713,.777,.841]) {
    if (Math.abs(x)>.556&&y<.7) continue
    front.shape('satin',[[x-.008,y-.018],[x+.017,y-.007],[x+.004,y+.025],[x-.014,y+.017]],.018)
  }
  for (const side of [-1,1]) {
    front.rect('trim',side*.807,.756,.128,.289,.015)
    front.strip('front',[[side*.816,.655],[side*.816,.869],[side*.742,.913],[side*.508,.908]],.021,.025)
    for (const y of [.706,.762,.818]) front.rect('reverse',side*.835,y,.041,.037,.027)
    rear.rect('rear',side*.829,1.031,.037,.237,.022)
    rear.rect('indicator',side*.818,.945,.024,.054,.027)
  }
  front.shape('trim',[[-.841,.392],[-.675,.346],[.675,.346],[.841,.392],[.732,.506],[-.732,.506]])
  front.strip('satin',[[-.749,.395],[-.551,.38],[.551,.38],[.749,.395]],.028)
  front.decal(privatePlate,0,.513,.48,.101)
  front.decal(kia,0,.923,.112,.045)
  rear.shape('trim',[[-.904,1.121],[-.804,1.113],[.804,1.113],[.904,1.121],[.858,1.186],[-.858,1.186]])
  rear.strip('rear',[[-.839,1.071],[-.839,1.148],[-.492,1.163],[-.012,1.158],[.49,1.163],[.839,1.148],[.839,1.071]],.027,.027)
  rear.shape('trim',[[-.892,.403],[-.698,.306],[.698,.306],[.892,.403],[.781,.522],[-.781,.522]])
  rear.strip('satin',[[-.823,.417],[-.658,.390],[.658,.390],[.823,.417]],.047)
  rear.rect('paint',0,.719,.548,.137,.023)
  rear.decal(privatePlate,0,.719,.48,.10,.028)
  rear.decal(kia,0,1.078,.105,.042)
  addRoofSpoiler(mesh,'carnival',1.61,-2.27)
}

function addRoofSpoiler(mesh:VehicleGeometry,model:VehicleModel,y:number,z:number) {
  const width=vehicleSpecs[model].width
  const widthFactor=model==='ioniq-5' ? .357 : .389
  const tip=width*widthFactor
  mesh.rows('paint',[
    [[-tip*.95,y-.048,z-.16],[0,y-.025,z-.20],[tip*.95,y-.048,z-.16]],
    [[-tip,y-.013,z-.115],[0,y+.011,z-.15],[tip,y-.013,z-.115]],
    [[-tip,y+.016,z+.14],[0,y+.038,z+.16],[tip,y+.016,z+.14]],
  ])
  mesh.rows('trim',[
    [[-tip*.92,y-.054,z-.162],[0,y-.037,z-.201],[tip*.92,y-.054,z-.162]],
    [[-tip*.95,y-.048,z-.16],[0,y-.025,z-.20],[tip*.95,y-.048,z-.16]],
  ],true)
  mesh.box('stop',[0,y-.043,z-.20],[width*.32,.011,.012])
}

type CityModel = Exclude<VehicleModel,'ioniq-5'|'sonata-the-edge'|'carnival'>
type Lamp = {route:FacePoint[];width:number}
type FasciaDesign = {
  hood:number;tail:number;grille:[bottom:number,top:number,width:number];front:Lamp;rear:Lamp
  linkedFront?:boolean;linkedRear?:boolean; kia?:boolean
}

const cityDesign:Record<CityModel,FasciaDesign>={
  avante:{hood:.762,tail:.925,grille:[.319,.676,.81],
    front:{route:[[.41,-.034],[.606,-.012],[.821,.035]],width:.018},
    rear:{route:[[.557,-.024],[.755,-.024],[.808,.037]],width:.029},linkedRear:true},
  grandeur:{hood:.792,tail:.959,grille:[.341,.682,.83],
    front:{route:[[.595,0],[.815,-.006],[.87,-.031]],width:.022},
    rear:{route:[[.59,-.068],[.806,-.066],[.873,-.084]],width:.024},linkedFront:true,linkedRear:true},
  tucson:{hood:.975,tail:1.064,grille:[.435,.920,.87],
    front:{route:[[.53,-.044],[.652,-.056],[.692,-.148],[.797,-.128],[.85,-.035]],width:.025},
    rear:{route:[[.511,-.012],[.703,-.018],[.803,-.073],[.802,-.177]],width:.026},linkedRear:true},
  sportage:{hood:.948,tail:1.097,grille:[.423,.908,.84],
    front:{route:[[.626,.01],[.761,-.023],[.731,-.199],[.809,-.224]],width:.025},
    rear:{route:[[.551,-.016],[.737,-.028],[.804,-.074],[.792,-.145]],width:.026},kia:true},
  sorento:{hood:1.012,tail:1.083,grille:[.464,.959,.78],
    front:{route:[[.509,-.006],[.738,-.02],[.808,-.098],[.804,-.268]],width:.027},
    rear:{route:[[.654,.024],[.767,.013],[.802,-.071],[.797,-.21]],width:.033},kia:true},
  santafe:{hood:1.033,tail:.937,grille:[.459,.928,.82],
    front:{route:[[.567,-.015],[.567,-.173],[.567,-.098],[.8,-.098],[.8,-.019],[.8,-.172]],width:.028},
    rear:{route:[[.62,.04],[.62,-.095],[.62,-.025],[.835,-.025],[.835,.04],[.835,-.096]],width:.031},kia:false},
  seltos:{hood:.954,tail:1.095,grille:[.416,.907,.80],
    front:{route:[[.52,-.025],[.735,-.022],[.826,-.087],[.819,-.225]],width:.022},
    rear:{route:[[.53,-.025],[.753,-.021],[.815,-.071],[.809,-.221]],width:.027},linkedRear:true,kia:true},
  ray:{hood:.854,tail:1.003,grille:[.352,.493,.80],
    front:{route:[[.63,.02],[.809,.013],[.838,-.151],[.697,-.178]],width:.024},
    rear:{route:[[.71,.02],[.835,-.004],[.84,-.196],[.751,-.231]],width:.025},kia:true},
  porter:{hood:.939,tail:.696,grille:[.449,.624,.73],
    front:{route:[[.598,-.013],[.787,-.015],[.814,-.111],[.79,-.221],[.652,-.225]],width:.031},
    rear:{route:[[.612,-.092],[.814,-.092],[.814,-.147],[.612,-.147],[.612,-.092]],width:.029}},
}

function cityFascia(mesh:VehicleGeometry,model:CityModel,detail:boolean,project:VehicleFascia,far:boolean) {
  const spec=vehicleSpecs[model]
  const {hood,tail,grille,front:head,rear:taillight,linkedFront,linkedRear,kia:badge}=cityDesign[model]
  const front=fascia(mesh,project,1,detail,far),rear=fascia(mesh,project,-1,detail,far)
  const [bottom,top,opening]=grille, width=spec.width*.5
  front.shape('trim',[[-opening*width,top],[-opening*width*.79,bottom+.011],[-width*.50,bottom],
    [width*.50,bottom],[opening*width*.79,bottom+.011],[opening*width,top]])
  if (detail && model!=='ray') {
    for (let y=bottom+.041;y<top-.014;y+=.054) {
      const span=lerp(opening*.72,opening,(y-bottom)/(top-bottom))*width
      front.rect('satin',0,y,span*1.93,.007,.016)
    }
  }
  for (const side of [-1,1]) {
    const route=(lamp:Lamp,height:number):FacePoint[]=>lamp.route.map(([x,y])=>[side*x*width,height+y])
    const f=route(head,hood),r=route(taillight,tail)
    front.strip('trim',f,head.width+.043,.016)
    front.strip('front',f,head.width,.032)
    rear.strip('trim',r,taillight.width+.033,.015)
    rear.strip('rear',r,taillight.width,.027)
    const [fx,fy]=f.at(-1)!,[rx,ry]=r.at(-1)!
    front.rect('indicator',fx,fy-.026,.055,.014,.031)
    rear.rect('indicator',rx,ry-.031,.067,.017,.031)
    rear.rect('reflector',side*width*.74,Math.max(.246,spec.body[0][4]+.07),.153,.020,.022)
    if (model==='sorento') rear.rect('rear',side*width*.64,tail-.081,.025,.174,.024)
    if (model==='tucson' && detail) front.strip('front',[[side*.38*width,hood-.074],[side*.47*width,hood-.108],
      [side*.52*width,hood-.187]],.021,.021)
    if (model==='grandeur') front.rect('reverse',side*width*.742,hood-.112,.156,.062,.021)
  }
  if (linkedFront) front.rect('front',0,hood,width*1.19,.022,.028)
  if (linkedRear) rear.rect('rear',0,tail+taillight.route[0][1],width*taillight.route[0][0]*2.02,.023,.03)
  if (!far) {
    if (detail) front.decal(badge ? kia : hyundai,0,hood+.019,.087,.034,.023)
    front.decal(privatePlate,0,bottom+.09,.47,.097,.025)
    rear.decal(privatePlate,0,model==='porter' ? .585 : tail-.25,.47,.096,.025)
    rear.rect('stop',0,tail+.04,.24,.012,.025)
  }
  if (model==='porter') {
    mesh.box('trim',[0,.802,-.988],[1.55,.031,2.82])
    for (const side of [-1,1]) {
      mesh.box('paint',[side*.823,.932,-1.020],[.085,.275,2.822])
      mesh.box('satin',[side*.823,1.075,-1.020],[.089,.025,2.833])
      if (detail) for (const z of [-1.89,-1.11,-.34]) {
        mesh.box('satin',[side*.872,.886,z],[.024,.092,.041])
      }
    }
    mesh.box('paint',[0,.934,-2.466],[1.621,.272,.085])
    mesh.box('satin',[0,1.077,-2.466],[1.64,.032,.089])
    mesh.box('paint',[0,1.157,.405],[1.632,.725,.077])
    if (detail) for (const y of [1.25,1.39,1.53]) mesh.box('trim',[0,y,.36],[1.44,.026,.051])
  }
}

export function dressVehicle(model:VehicleModel,detail:boolean,taxi:boolean,mesh:VehicleGeometry,
  sideAt:(z:number,y:number,side:number,offset?:number)=>Vector3Tuple,project:VehicleFascia,
  panelAt:(z:number,fraction:number,offset?:number)=>Vector3Tuple,far=false) {
  if (model==='ioniq-5') ioniq(mesh,detail,project)
  else if (model==='sonata-the-edge') sonata(mesh,detail,taxi,project)
  else if (model==='carnival') carnival(mesh,detail,project)
  else cityFascia(mesh,model,detail,project,far)

  if (far) return
  const spec=vehicleSpecs[model]
  const {width}=spec
  const sillY=model==='carnival' ? 1.186 : model==='ioniq-5' ? 1.029 : model==='porter' ? 1.077 : spec.cabin.at(-2)![2]
  const mirrorZ=model==='carnival' ? 1.068 : model==='ioniq-5' ? 1.048 : model==='porter' ? 1.9 : spec.cabin.at(-2)![0]-.18
  for (const side of [-1,1]) {
    const mirrorY=sillY+.158
    const x=side*(width*.5+.042)
    const segments=detail ? 16 : 8
    mesh.line('trim',[[side*width*.422,mirrorY-.071,mirrorZ+.017],[x,mirrorY-.038,mirrorZ+.015]],.026)
    mesh.add('paint',new SphereGeometry(1,segments,8).scale(.103,.057,.113).rotateY(side*-.25).translate(x,mirrorY,mirrorZ))
    mesh.add('trim',new SphereGeometry(1,segments,6).scale(.089,.048,.026).rotateY(side*-.25).translate(x,mirrorY-.005,mirrorZ-.078))
    mesh.add('glass',new SphereGeometry(1,segments,6).scale(.073,.037,.012).rotateY(side*-.25).translate(x,mirrorY-.005,mirrorZ-.098))
    if (detail) {
      mesh.box('reverse',[side*(width*.5+.097),mirrorY-.03,mirrorZ+.083],[.051,.014,.009])
      for (const trailing of model==='porter' ? [] : [false,true]) {
        const start=trailing ? -vehicleSpecs[model].length*.5+.12 : model==='carnival' ? 1.47 : 1.31
        const end=trailing ? model==='carnival' ? -2.45 : -1.97 : vehicleSpecs[model].length*.5-.13
        const panel=Array.from({length:12},(_,i)=>{
          const t=i/11
          return panelAt(lerp(start,end,t),side*lerp(.686,.797,trailing ? 1-t : t))
        })
        mesh.line('trim',panel,.0028,3)
      }
      const handles=model==='ioniq-5' ? [-.83,.28] : model==='carnival' ? [-.18,.188] : model==='porter' ? [1.21] : [-.685,.314]
      for (const z of handles) {
        mesh.line('trim',[sideAt(z-.088,sillY-.145,side,.006),sideAt(z+.083,sillY-.139,side,.006)],.013)
        mesh.line(model==='ioniq-5'?'paint':'metal',[
          sideAt(z-.072,sillY-.14,side,.017),sideAt(z+.066,sillY-.134,side,.017),
        ],.009)
      }
      const lines=model==='carnival'?[-1.495,-.08,.696]:model==='ioniq-5' ? [-1.164,-.365,.906] : model==='porter' ? [1.04,2.03] : [-1.15,-.37,.821]
      for (const z of lines) mesh.line('trim',[
        sideAt(z-.047,.304,side,.003),sideAt(z-.014,.519,side,.003),
        sideAt(z,sillY-.173,side,.003),sideAt(z+.011,sillY-.018,side,.003),
      ],.0036)
      if (model==='ioniq-5') {
        mesh.line('satin',[[-1.25,.807],[-.62,.699],[.26,.563],[.98,.45]].map(([z,y])=>sideAt(z,y,side,.007)),.006)
        const points=[[-1.964,.823],[-1.771,.823],[-1.767,.940],[-1.956,.941]].map(([z,y])=>sideAt(z,y,side,.005))
        if (side===1) mesh.line('trim',[...points,points[0]],.0035)
      }
    }
  }
  if (model==='carnival') {
    for (const side of [-1,1]) {
      const x=side*.662
      mesh.line('satin',[[x,1.728,-1.74],[x,1.768,-1.359],[x,1.775,-.89],[x,1.757,-.139],[x,1.719,.44]],.019)
    }
  }
}

export function buildWheel(model:VehicleModel,detail:boolean,far=false) {
  const {tireRadius:r,tireWidth:w,rimRadius:rim}=vehicleSpecs[model]
  const mesh=new VehicleGeometry()
  if (far) {
    const tire=new CylinderGeometry(r,r,w,9).rotateZ(-Math.PI/2)
    const wheel=new CylinderGeometry(rim*.87,rim*.87,w+.009,8).rotateZ(-Math.PI/2)
    mesh.add('rubber',tire)
    mesh.add('metal',wheel)
    return mesh
  }
  const profile=[
    [rim*.98,-w*.48],[r*.85,-w*.51],[r*.946,-w*.50],[r*.987,-w*.39],
    [r,-w*.28],[r,w*.28],[r*.987,w*.40],[r*.947,w*.49],[r*.845,w*.51],[rim*.98,w*.474],
  ].map(([radius,x])=>new Vector2(radius,x))
  const tireProfile=detail ? profile : [profile[0],profile[2],profile[4],profile[5],profile[7],profile[9]]
  mesh.add('rubber',new LatheGeometry(tireProfile,detail ? 42 : 13).rotateZ(-Math.PI/2))
  const depth=w*.91,out=depth*.5
  mesh.add('trim',new CylinderGeometry(rim*.98,rim*.98,depth,detail?40:14).rotateZ(-Math.PI/2))
  const ring=[[rim*.898,out-.004],[rim*.948,out+.011],[rim*.995,out+.006],[rim*.997,out-.011]]
  mesh.add('metal',new LatheGeometry(ring.map(([radius,x])=>new Vector2(radius,x)),detail?40:14).rotateZ(-Math.PI/2))
  mesh.add('metal',new CylinderGeometry(rim*.228,rim*.228,.027,detail?22:9).rotateZ(-Math.PI/2).translate(out,0,0))
  const point=(rad:number,angle:number,x=out+.016):Vector3Tuple=>[x,rad*Math.cos(angle),rad*Math.sin(angle)]
  const spokeCount=model==='ioniq-5'?5:model==='sonata-the-edge'?10:6
  for (let i=0;i<spokeCount;i++) {
    const a=i*Math.PI*2/spokeCount
    const wide=model==='ioniq-5' ? .24 : .12
    mesh.polygon('metal',[
      point(rim*.192,a-.13),point(rim*.981,a-wide*.9),point(rim*.944,a+wide),
      point(rim*.60,a+.20),point(rim*.25,a+.28),
    ])
    if (detail && model!=='sonata-the-edge') {
      mesh.polygon('trim',[point(rim*.34,a+.05,out+.018),point(rim*.874,a+.075,out+.018),point(rim*.88,a+.13,out+.018),point(rim*.51,a+.169,out+.018)])
    }
  }
  if (detail) {
    for (let i=0;i<5;i++) {
      const a=i*2*Math.PI/5
      mesh.add('trim',new CylinderGeometry(.009,.009,.012,7).rotateZ(-Math.PI/2)
        .translate(...point(rim*.166,a,out+.019)))
    }
    for (const x of [-.25,.25]) {
      mesh.add('trim',new LatheGeometry([new Vector2(r*.996,w*x-.002),new Vector2(r*1.001,w*x),new Vector2(r*.996,w*x+.002)],40).rotateZ(-Math.PI/2))
    }
  }
  return mesh
}

export function addStaticWheels(model:VehicleModel,detail:boolean,target:VehicleGeometry,far=false) {
  const pieces=buildWheel(model,detail,far).take()
  for (const {side,x,y,z} of wheelPositions(model)) for (const [surface,geometry] of pieces) {
    const part=geometry.clone()
    if (side<0) part.rotateY(Math.PI)
    target.add(surface,part.translate(x,y,z))
  }
  for (const geometry of pieces.values()) geometry.dispose()
}
