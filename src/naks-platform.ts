import {
  BufferGeometry, CanvasTexture, CylinderGeometry, Float32BufferAttribute, Group, InstancedMesh,
  Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, type Material,
} from 'three'
import { limit } from './geo'
import { MetroFixtures } from './metro-fixtures'
import { naksDoorX } from './metro-layout'
import type { TrainSound } from './ride-audio'
import { naksTrain, trainPhaseAt } from './transit-phases'

const edge = 4.1
const end = 101
const cars = 10
const halfTrain = cars*10
const directions = [-1,1] as const
const stationGreen = '#197c40'

export function naksPlatformFinish(material:MeshStandardMaterial,surface:'floor'|'wall'|'ceiling'|'tactile') {
  material.onBeforeCompile=shader=>{
    shader.vertexShader = 'varying vec3 naksSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec4 localSurface=vec4(position,1.0);
      #ifdef USE_INSTANCING
        localSurface=instanceMatrix*localSurface;
      #endif
      naksSurface=(modelMatrix*localSurface).xyz;
    `)
    const tile=surface==='wall' ? 'vec2(naksSurface.x/2.21,naksSurface.y/.58)' : 'naksSurface.xz/.62'
    shader.fragmentShader='varying vec3 naksSurface;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 blocks=${tile};
      vec2 boundary=min(fract(blocks),1.0-fract(blocks));
      float pixel=min(.11,max(fwidth(blocks.x),fwidth(blocks.y)));
      float grout=1.0-smoothstep(.006,.017+pixel,min(boundary.x,boundary.y));
      diffuseColor.rgb*=1.0-grout*${surface==='wall' ? '.64' : surface==='ceiling' ? '.43' : surface==='floor' ? '.17' : '.06'};
      ${surface==='floor' ? `
      vec3 r=reflect(normalize(naksSurface-cameraPosition),vec3(0.0,1.0,0.0));
      vec2 reflected=naksSurface.xz+r.xz*(2.94/max(.12,r.y));
      float edgeLight=exp(-13.0*abs(abs(reflected.y)-4.43));
      float centerLight=exp(-10.0*abs(abs(reflected.y)-7.51));
      float fixture=1.0-smoothstep(.11,.21,abs(fract(reflected.x/4.8)-.5));
      diffuseColor.rgb+=vec3(.15,.17,.18)*(edgeLight+centerLight*fixture*.70);
      ` : ''}
      ${surface==='tactile' ? `
      vec2 dotGrid=naksSurface.xz/.036;
      vec2 fromCenter=fract(dotGrid)-.5;
      float width=max(fwidth(dotGrid.x),fwidth(dotGrid.y));
      float rim=1.0-smoothstep(.17,.27+width,length(fromCenter));
      float detail=1.0-smoothstep(.14,.96,width);
      diffuseColor.rgb*=1.0+rim*detail*(.18+.64*fromCenter.y);
      ` : ''}
    `)
  }
  material.customProgramCacheKey=()=> 'naks-platform-'+surface
}

function signSurface(width:number,height:number,paint:(ctx:CanvasRenderingContext2D)=>void) {
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  paint(canvas.getContext('2d')!)
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  return new MeshBasicMaterial({map,alphaTest:.44,toneMapped:false})
}

function platformSign(direction:number,header:boolean) {
  return signSurface(1024,128,ctx=>{
    const flip=header ? direction<0 : direction>0
    const neighbors=flip ? ['서울대입구','사당'] : ['사당','서울대입구']
    const english=flip ? ['Seoul Nat’l Univ.','Sadang'] : ['Sadang','Seoul Nat’l Univ.']
    const numbers=flip ? ['228','226'] : ['226','228']
    const text=(s:string,x:number,y:number,font:string,color:string,maxWidth=440)=>{
      ctx.fillStyle=color
      ctx.font=font+' system-ui, sans-serif'
      ctx.textAlign='center'
      ctx.fillText(s,x,y,maxWidth)
    }
    const circle=(number:string,x:number,y:number,r:number,color:string,ink:string)=>{
      ctx.fillStyle=color
      ctx.beginPath()
      ctx.arc(x,y,r,0,Math.PI*2)
      ctx.fill()
      text(number,x,y+r*.37,'600 '+Math.round(r*1.07)+'px',ink,r*1.8)
    }
    if(header) {
      ctx.fillStyle='#edf1f0'
      ctx.fillRect(0,0,1024,128)
      ctx.fillStyle=stationGreen
      ctx.fillRect(0,115,1024,10)
      circle(numbers[0],98,60,19,'#328954','#fff')
      circle('227',396,57,26,'#328954','#fff')
      text(neighbors[0],206,53,'600 23px','#1d3027',165)
      text(english[0],206,74,'500 14px','#34443d',165)
      text('낙성대 (강감찬)',553,52,'650 32px','#161e22',246)
      text('Nakseongdae (Ganggamchan)',553,75,'600 17px','#29372f',263)
      text('落星垈  ナクソンデ',553,94,'500 13px','#34443d',230)
      text(neighbors[1],823,53,'600 24px','#1d3027',174)
      text(english[1],823,75,'500 14px','#34443d',174)
      text('→',968,72,'500 41px','#27382d',56)
      return
    }
    ctx.fillStyle=stationGreen
    ctx.fillRect(0,37,1024,55)
    ctx.beginPath()
    ctx.roundRect(267,4,491,120,60)
    ctx.fill()
    ctx.fillStyle='#f3f5f2'
    ctx.beginPath()
    ctx.roundRect(277,14,471,100,50)
    ctx.fill()
    circle(numbers[0],35,64,17,'#e5ede8','#236941')
    circle('227',335,64,34,'#217a43','#fff')
    circle(numbers[1],784,64,17,'#e5ede8','#236941')
    text(neighbors[0],146,61,'650 28px','#fff',153)
    text(english[0],146,79,'550 14px','#e9f7ef',156)
    text(neighbors[1],891,61,'650 28px','#fff',153)
    text(english[1],891,79,'550 14px','#e9f7ef',156)
    text('←',237,74,'500 34px','#fff',39)
    text('→',995,74,'500 32px','#fff',39)
    text('낙성대 (강감찬)',535,57,'700 39px','#1c2221',320)
    text('Nakseongdae (Ganggamchan)',535,81,'650 18px','#252a27',313)
    text('落星垈  ナクソンデ',535,100,'500 13px','#333d34',240)
  })
}

function numberedSigns(room:Group) {
  const numbers=signSurface(768,280,ctx=>{
    for(let i=0;i<40;i++) {
      const x=(i%8)*96,y=Math.floor(i/8)*56
      ctx.fillStyle='#182224'
      ctx.fillRect(x+1,y+1,94,54)
      ctx.fillStyle='#e4e4d8'
      ctx.textAlign='center'
      ctx.font='600 30px system-ui'
      ctx.fillText((Math.floor(i/4)+1)+'-'+(i%4+1),x+48,y+38,82)
    }
  })
  const xyz:number[]=[], uv:number[]=[]
  for(const direction of directions) for(let car=1;car<=cars;car++) for(let door=1;door<=4;door++) {
    const index=(car-1)*4+door-1
    const x=naksDoorX(direction,car,door),z=direction*(edge+.096)
    const left=x-direction*.19,right=x+direction*.19
    xyz.push(left,2.54,z,right,2.54,z,right,2.74,z,left,2.54,z,right,2.74,z,left,2.74,z)
    const u=index%8/8,v=1-Math.floor(index/8)/5
    uv.push(u,v-.2,u+.125,v-.2,u+.125,v,u,v-.2,u+.125,v,u,v)
  }
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(xyz,3))
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
  room.add(new Mesh(geometry,numbers))
  return {geometry,material:numbers}
}

function buildNaksTrain(room:Group,direction:number,metal:Material,green:Material,black:Material,interior:Material,
  window:Material,light:Material,seat:Material) {
  const train=new Group()
  const left=new Group(),right=new Group()
  const parts=[new MetroFixtures(),new MetroFixtures(),new MetroFixtures()]
  const [body,first,second]=parts
  const track=direction*(edge-1.88)
  const outside=track+direction*1.43
  for(let car=0;car<cars;car++) {
    const center=(car-4.5)*20
    body.box(metal,center,-.23,track,19.62,.40,2.87)
    body.box(metal,center,2.64,track,19.62,.32,2.77)
    body.box(interior,center,2.43,track+direction*.27,18.1,.038,.09)
    body.box(light,center,2.40,track+direction*.27,18.1,.025,.061)
    body.box(interior,center,1.17,track-direction*1.38,19.55,2.42,.07)
    body.box(black,center-9.86,1.19,track,.28,2.60,2.35)
    for(const gap of [-10,-5,0,5,10]) {
      const endPanel=Math.abs(gap)===10
      const x=center+gap-(endPanel ? Math.sign(gap)*.63 : 0)
      const width=endPanel ? 1.12 : 3.57
      body.box(metal,x,.64,outside,width,1.28,.081)
      body.box(metal,x,2.35,outside,width,.36,.081)
      body.box(green,x,.79,outside+direction*.05,width,.26,.026)
      body.box(window,x,1.65,outside,width,1.01,.052)
      body.box(seat,x,.49,track-direction*.97,width*.86,.135,.66)
      body.box(seat,x,.77,track-direction*1.20,width*.86,.46,.13)
      body.box(metal,x,.95,track+direction*.61,.04,1.9,.039)
    }
    for(const delta of [-7.5,-2.5,2.5,7.5]) for(const [i,leaf] of [first,second].entries()) {
      const x=center+delta+(i===0 ? -.365 : .365)
      leaf.box(metal,x,.65,outside+direction*.008,.721,1.29,.064)
      leaf.box(metal,x,2.17,outside+direction*.008,.721,.38,.064)
      leaf.box(window,x,1.58,outside+direction*.008,.72,.78,.052)
      leaf.box(green,x,.79,outside+direction*.045,.723,.26,.022)
    }
  }
  const cabX=direction*99.8
  body.box(metal,cabX,1.19,track,.21,2.68,2.85)
  body.box(black,cabX+direction*.114,2.01,track,.025,.71,2.34)
  for(const z of [track-.94,track+.94]) body.box(light,cabX+direction*.146,.51,z,.022,.122,.17)
  body.attach(train)
  first.attach(left)
  second.attach(right)
  train.add(left,right)
  room.add(train)
  return {train,left,right,track,dispose:()=>parts.forEach(part=>part.dispose())}
}

export function buildNaksPlatform(room:Group,boxes:MetroFixtures,surfaces:{
  light:Material; tileWall:Material; base:Material; glass:Material; edgeStrip:Material; rail:Material
}) {
  const {light,tileWall,base,glass,edgeStrip,rail}=surfaces
  if(edgeStrip instanceof MeshStandardMaterial) naksPlatformFinish(edgeStrip,'tactile')
  const materials:Material[]=[]
  const standard=(color:string,roughness:number,metalness=0)=>{
    const m=new MeshStandardMaterial({color,roughness,metalness})
    materials.push(m)
    return m
  }
  const frame=standard('#303838',.44,.31)
  const fascia=standard('#e5e9e8',.38,.06)
  const green=standard('#1e8148',.57,.07)
  const equipment=standard('#94605a',.61)
  const rubber=standard('#444938',.84)
  const amber=new MeshBasicMaterial({color:'#db7550',toneMapped:false})
  materials.push(amber)
  const paneGroups=directions.map(side=>{
    const left=new Group(),right=new Group()
    const panels=[new MetroFixtures(),new MetroFixtures()]
    for(const [i,leaf] of panels.entries()) {
      for(let car=1;car<=cars;car++) for(let door=1;door<=4;door++) {
        const x=naksDoorX(side,car,door)+(i===0 ? -.408 : .408)
        const z=side*edge
        leaf.box(frame,x-.393,1.28,z,.047,2.48,.108)
        leaf.box(frame,x+.393,1.28,z,.047,2.48,.108)
        leaf.box(frame,x,2.49,z,.81,.061,.106)
        leaf.box(frame,x,.10,z,.81,.15,.106)
        leaf.box(glass,x,1.29,z,.76,2.31,.039)
        leaf.box(rubber,x,1.03,z+side*.059,.72,.031,.018)
        leaf.box(rail,x+(i===0 ? .28 : -.28),1.15,z+side*.066,.033,.226,.021)
      }
    }
    panels[0].attach(left)
    panels[1].attach(right)
    room.add(left,right)
    return {left,right,dispose:()=>panels.forEach(panel=>panel.dispose())}
  })
  const signGeometry=new PlaneGeometry(1,1)
  const signMeshes:InstancedMesh[]=[]
  const placement=new Matrix4()
  const sign=(material:Material,points:number[],y:number,z:number,facing:number,width:number,height:number)=>{
    const mesh=new InstancedMesh(signGeometry,material,points.length)
    placement.makeScale(width*facing,height,1)
    placement.elements[10]=facing
    for(const [i,x] of points.entries()) {
      placement.setPosition(x,y,z)
      mesh.setMatrixAt(i,placement)
    }
    mesh.computeBoundingSphere()
    signMeshes.push(mesh)
    room.add(mesh)
  }
  const exit=signSurface(240,150,ctx=>{
    ctx.fillStyle='#0b875f'
    ctx.fillRect(0,0,240,150)
    ctx.strokeStyle='#e9fff1'
    ctx.lineWidth=5
    ctx.strokeRect(5,5,230,140)
    ctx.fillStyle='#fff'
    ctx.textAlign='left'
    ctx.font='700 43px system-ui'
    ctx.fillText('나가는 곳',21,66,181)
    ctx.font='550 28px system-ui'
    ctx.fillText('Exit',22,111,104)
    ctx.font='650 42px system-ui'
    ctx.fillText('↑',163,111,50)
  })
  materials.push(exit)
  const ventPoints:number[][]=[]
  for(let x=-94;x<99;x+=7.4) {
    boxes.box(tileWall,x,1.13,0,.55,3.67,.60)
    boxes.box(base,x,-.67,0,.61,.23,.66)
  }
  for(const side of directions) {
    const z=side*edge
    boxes.box(fascia,0,2.74,z,end*2,.48,.26)
    boxes.box(green,0,2.525,z+side*.146,end*2,.032,.018)
    boxes.box(light,0,2.904,side*4.43,end*2,.025,.047)
    boxes.box(edgeStrip,0,.010,side*4.54,end*2,.017,.34)
    boxes.box(frame,0,.038,z,end*2,.074,.16)
    for(let i=0;i<39;i++) {
      const x=-95+i*5
      boxes.box(glass,x,1.29,z-side*.062,3.25,2.40,.046)
      boxes.box(frame,x,2.48,z-side*.062,3.32,.085,.105)
      boxes.box(frame,x,.11,z-side*.062,3.32,.15,.104)
    }
    for(let x=-100;x<=100;x+=5) {
      boxes.box(frame,x-1.65,1.29,z,.082,2.49,.19)
      boxes.box(frame,x+1.65,1.29,z,.082,2.49,.19)
      for(const lamp of [-1,0,1]) boxes.box(amber,x+2.5+lamp*.061,2.524,z+side*.145,.031,.032,.018)
    }
    for(const x of [-99.64,99.64]) boxes.box(frame,x,1.29,z,2.73,2.49,.175)
    for(let x=-98;x<100;x+=2.5) boxes.box(frame,x,.006,side*5.23,.35,.009,.35)
    for(let x=-94;x<99;x+=4.8) {
      boxes.box(frame,x,2.936,side*7.51,1.24,.049,.59)
      for(const offset of [-.17,.17]) boxes.box(light,x,2.902,side*(7.51+offset),1.11,.024,.12)
    }
    for(let x=-88.5;x<96;x+=7.2) ventPoints.push([x,side*5.91])

    const wall=platformSign(side,false), header=platformSign(side,true)
    materials.push(wall,header)
    const signPositions=[-83,-62,-37,-12,13,38,63,87]
    sign(wall,signPositions,1.71,side*9.867,-side,5.24,.62)
    sign(header,signPositions.map(x=>x+2),2.761,side*4.249,side,5.45,.32)
    sign(exit,[-70,-34,36,69],2.53,side*5.67,side,.48,.30)
    for(const x of [-70,-34,36,69]) {
      boxes.box(rail,x-.125,2.79,side*5.67,.022,.25,.025)
      boxes.box(rail,x+.125,2.79,side*5.67,.022,.25,.025)
    }
    for(const x of [-62,-13,38,87]) {
      boxes.box(rail,x,.455,side*9.55,2.18,.116,.49)
      for(const offset of [-.89,.89]) {
        boxes.box(frame,x+offset,.252,side*9.55,.062,.504,.42)
        boxes.box(rail,x+offset,.597,side*9.53,.062,.037,.43)
      }
      boxes.box(equipment,x+3.21,1.30,side*9.81,.39,1.88,.158)
      boxes.box(fascia,x+3.21,1.37,side*9.724,.238,.91,.018)
    }
    for(const x of [-16,25]) {
      boxes.box(tileWall,x,1.12,side*9.71,.90,2.19,.211)
      boxes.box(base,x,1.15,side*9.573,.67,1.82,.09)
      boxes.box(light,x,1.87,side*9.521,.67,.17,.023)
    }

  }
  const ventGeo=new CylinderGeometry(.24,.235,.036,18)
  const vent=new InstancedMesh(ventGeo,rail,ventPoints.length)
  const grilleMaterial=signSurface(128,128,ctx=>{
    for(let radius=59;radius>=8;radius-=10) {
      ctx.fillStyle=radius===59 ? '#c5c5bc' : '#a8a99f'
      ctx.beginPath()
      ctx.arc(64,64,radius,0,Math.PI*2)
      ctx.fill()
      ctx.fillStyle='#424944'
      ctx.beginPath()
      ctx.arc(64,64,radius-4,0,Math.PI*2)
      ctx.fill()
    }
  })
  materials.push(grilleMaterial)
  const grilleGeo=new PlaneGeometry(.47,.47).rotateX(Math.PI*.5)
  const grilles=new InstancedMesh(grilleGeo,grilleMaterial,ventPoints.length)
  const matrix=new Matrix4()
  ventPoints.forEach(([x,z],i)=>{
    vent.setMatrixAt(i,matrix.makeTranslation(x,2.902,z))
    grilles.setMatrixAt(i,matrix.makeTranslation(x,2.879,z))
  })
  vent.computeBoundingSphere()
  grilles.computeBoundingSphere()
  room.add(vent,grilles)
  const numbers=numberedSigns(room)
  const carriage=standard('#b8c2bf',.35,.29)
  const cabin=standard('#c2d2bb',.61)
  const window=new MeshStandardMaterial({color:'#83948b',transparent:true,opacity:.24,depthWrite:false,roughness:.25})
  const seat=standard('#52695a',.59)
  materials.push(window)
  const service=directions.map(side=>buildNaksTrain(room,side,carriage,green,frame,cabin,window,light,seat))
  const trainSound:TrainSound={x:0,z:service[0].track,speed:0,departing:false,phase:'stopped'}
  const doorOpenings=[0,0]
  let clock=0
  function advance(dt:number,observerX:number,observerZ:number) {
    clock=(clock+dt)%67
    for(const [i,side] of directions.entries()) {
      const t=(clock+(i===0 ? 1 : 3.6))%67
      const phase = trainPhaseAt(t,naksTrain)
      const arrive = phase === 'arriving'
      const move=arrive ? (67-t)/21 : limit((t-naksTrain.departure)/19,0,1)
      const asset=service[i]
      const trainDoors=limit((t-1.0)/1.14,0,1)*limit((10.90-t)/1.18,0,1)
      const safetyDoors=limit((t-1.24)/1.08,0,1)*limit((11.12-t)/1.24,0,1)
      asset.train.visible=phase !== 'away'
      asset.train.position.x=side*233*move**2*(arrive ? -1 : 1)
      asset.left.position.x=-.77*trainDoors
      asset.right.position.x=.77*trainDoors
      const screen=paneGroups[i]
      screen.left.position.x=-.84*safetyDoors
      screen.right.position.x=.84*safetyDoors
      doorOpenings[i]=safetyDoors
      if ((observerZ<0)===(side<0)) {
        trainSound.x=limit(observerX,asset.train.position.x-halfTrain,asset.train.position.x+halfTrain)
        trainSound.z=asset.track
        trainSound.speed=asset.train.visible ? 466*move/(arrive ? 21 : 19) : 0
        trainSound.phase=phase
        trainSound.departing=phase === 'announcing'
      }
    }
  }
  advance(0,0,-7)
  return {
    trainSound,advance,doorOpenings,
    dispose:()=>{
      service.forEach(asset=>asset.dispose())
      paneGroups.forEach(panes=>panes.dispose())
      for(const mesh of signMeshes) mesh.dispose()
      signGeometry.dispose()
      numbers.geometry.dispose()
      for(const material of [...materials,numbers.material]) {
        if(material instanceof MeshBasicMaterial) material.map?.dispose()
        material.dispose()
      }
      vent.dispose()
      ventGeo.dispose()
      grilles.dispose()
      grilleGeo.dispose()
    },
  }
}
