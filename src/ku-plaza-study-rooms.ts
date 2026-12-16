import {PaintedTexture} from './ku-artwork'
import {
  CanvasTexture, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, type Group,
} from 'three'
import {
  campusB1, plazaStudyColumns, plazaStudyDesks, plazaStudyFloors, plazaStudyRooms,
  plazaStudyWalls, plazaStudyWindow, studyDoorJambs, studyGateHousings, studyKiosks,
} from './ku-campus-layout'
import type { MetroFixtures } from './metro-fixtures'

export function addPlazaStudyRooms(group:Group, fixtures:MetroFixtures) {
  const resources:{dispose():void}[]=[]
  const material=(color:string,roughness=.72,metalness=0)=>{
    const surface=new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.085})
    surface.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.17;
        reflectedLight.directSpecular *= 0.25;
        reflectedLight.indirectDiffuse *= 0.78;
      `)
    }
    resources.push(surface)
    return surface
  }
  const paint=material('#c5bdab'), column=material('#b2a99c'), trim=material('#756658')
  const ceiling=material('#cfd0c8'), aluminum=material('#a3aba7',.42,.50)
  const gateMetal=material('#989a91',.39,.48), rubber=material('#373934')
  const glass=material('#88aba6',.28), frost=material('#ced5cf',.45)
  glass.transparent=frost.transparent=true
  glass.depthWrite=frost.depthWrite=false
  glass.opacity=.21
  frost.opacity=.77
  const top=material('#bab8ae',.6), panels=material('#777d7c'), darker=material('#545858')
  const seating=material('#424347'), lampBody=material('#a9a99a'), carpet=material('#817d75'), stone=material('#b3a48c',.46)
  const light=new MeshBasicMaterial({color:'#fff7e3'})
  const screen=new MeshBasicMaterial({color:'#b2c8d7'})
  const green=new MeshBasicMaterial({color:'#679943'})
  resources.push(light,screen,green)

  const box=(m:MeshStandardMaterial|MeshBasicMaterial,u:number,h:number,v:number,w:number,y:number,d:number,angle=0,roll=0)=>
    fixtures.box(m,u,campusB1+h,-v,w,y,d,angle,roll)
  const slab=(m:MeshStandardMaterial,l:number,f:number,r:number,b:number,height:number)=>{
    const geometry=new PlaneGeometry(r-l,b-f)
    const uv=geometry.attributes.uv
    for(let i=0;i<uv.count;i++) uv.setXY(i,(l+uv.getX(i)*(r-l))/.62,(f+uv.getY(i)*(b-f))/.62)
    const mesh=new Mesh(geometry,m)
    mesh.rotation.x=-Math.PI/2
    mesh.position.set((l+r)/2,campusB1+height,-(f+b)/2)
    group.add(mesh)
    resources.push(geometry)
  }
  const grain=document.createElement('canvas')
  grain.width=grain.height=96
  const ctx=grain.getContext('2d')!
  const pixels=ctx.createImageData(96,96)
  let seed=105
  for(let i=0;i<pixels.data.length;i+=4) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const value=181+(seed>>>27)
    pixels.data[i]=value
    pixels.data[i+1]=value-2
    pixels.data[i+2]=value-5
    pixels.data[i+3]=255
  }
  ctx.putImageData(pixels,0,0)
  ctx.fillStyle='#b5afa4'
  ctx.fillRect(0,0,96,1)
  ctx.fillRect(0,0,1,96)
  const tile=new CanvasTexture(grain)
  tile.colorSpace=SRGBColorSpace
  tile.wrapS=tile.wrapT=RepeatWrapping
  carpet.map=stone.map=tile
  resources.push(tile)
  const stripes=document.createElement('canvas')
  stripes.width=8
  stripes.height=128
  const film=stripes.getContext('2d')!
  film.fillStyle='#fff'
  film.fillRect(0,0,8,128)
  film.fillStyle='#929292'
  for(let row=6;row<128;row+=10) film.fillRect(0,row,8,1)
  const stripMap=new CanvasTexture(stripes)
  frost.alphaMap=stripMap
  resources.push(stripMap)

  for(const [l,f,r,b] of plazaStudyFloors) {
    box(ceiling,(l+r)/2,3.22,(f+b)/2,r-l,.06,b-f)
    for(let u=l+1.12;u<r-.48;u+=2.24) {
      for(let v=f+1.05;v<b-.52;v+=2.13) {
        box(aluminum,u,3.178,v,1.29,.038,.33)
        for(const offset of [-.10,0,.10]) box(light,u,3.155,v+offset,1.21,.014,.060)
      }
    }
  }
  for(const {rooms,vestibule} of plazaStudyRooms) {
    for(const bounds of rooms) slab(carpet,...bounds,.012)
    slab(stone,...vestibule,.015)
  }
  for(const [l,f,r,b] of plazaStudyWalls) {
    box(paint,(l+r)/2,1.63,(f+b)/2,r-l+.18,3.26,b-f+.18)
    box(trim,(l+r)/2,.071,(f+b)/2,r-l+.203,.142,b-f+.203)
  }
  for(const [u,v] of plazaStudyColumns) {
    box(column,u,1.625,v,.60,3.25,.60)
    box(trim,u,.18,v,.626,.36,.626)
  }

  function pane(u:number,v:number,w:number,d:number,side:boolean) {
    const span=side?d:w
    const bays=Math.max(1,Math.round(span/2.025))
    box(glass,u,1.55,v,w,3.10,d)
    box(frost,u+(side?.014:0),1.23,v+(side?0:.014),side?.023:w,1.63,side?d:.023)
    for(const y of [.055,.44,1.12,2.09,3.10]) {
      box(aluminum,u,y,v,side?.077:w,.066,side?d:.077)
    }
    for(let i=0;i<=bays;i++) {
      const offset=span*(i/bays-.5)
      box(aluminum,u+(side?0:offset),1.55,v+(side?offset:0),.065,3.1,.065)
    }
  }
  const {u:windowU,v0,v1}=plazaStudyWindow
  pane(windowU,(v0+v1)/2,.035,v1-v0,true)
  for(const {number,name,english,direction,entrance,door,vestibule,rooms,gate:[gateLeft,gateRight]} of plazaStudyRooms) {
    const l=Math.min(vestibule[0],rooms[0][0]),r=Math.max(vestibule[2],rooms[0][2])
    const back=vestibule[3]
    const [lower,upper]=studyDoorJambs
    for(const [from,to] of [[l,gateLeft],[gateRight,r]]) pane((from+to)/2,entrance,to-from,.028,false)
    const gateMid=(gateLeft+gateRight)/2
    box(glass,gateMid,2.83,entrance,gateRight-gateLeft,.54,.034)
    box(aluminum,gateMid,2.535,entrance,gateRight-gateLeft,.064,.070)
    pane(door,(entrance+lower)/2,.03,lower-entrance,true)
    pane(door,(upper+back)/2,.03,back-upper,true)
    box(aluminum,door,2.46,(lower+upper)/2,.083,.068,upper-lower)
    for(const v of [lower,upper]) {
      const u=door+direction*.415
      box(glass,u,1.22,v,.83,2.42,.019)
      box(frost,u,1.16,v+.013,.82,1.53,.018)
      for(const h of [.05,.45,2.06,2.42]) box(aluminum,u,h,v,.83,.045,.043)
      for(const x of [door,door+direction*.83]) box(aluminum,x,1.21,v,.043,2.42,.041)
      box(rubber,door+direction*.71,1.13,v,.027,.61,.075)
    }

    const map=new PaintedTexture(1024,216,(sign,label)=>{
      sign.fillStyle='#e5e2d9'
      sign.fillRect(0,0,label.width,label.height)
      sign.fillStyle='#722339'
      sign.fillRect(0,0,188,label.height)
      sign.fillStyle='#fff5ee'
      sign.font='600 82px system-ui,sans-serif'
      sign.fillText(String(number),21,137)
      sign.fillStyle='#302f2d'
      sign.font='600 63px system-ui,sans-serif'
      sign.fillText(name,230,104)
      sign.font='42px system-ui,sans-serif'
      sign.fillText(english,232,171)
    })
    map.colorSpace=SRGBColorSpace
    const ink=new MeshBasicMaterial({map,toneMapped:false})
    const geometry=new PlaneGeometry(2.02,.43)
    const placard=new Mesh(geometry,ink)
    placard.position.set(gateMid,campusB1+2.814,-entrance+.039)
    group.add(placard)
    resources.push(geometry,ink,map)
  }
  for(const [u,v] of studyGateHousings) {
    box(gateMetal,u,.48,v,.29,.96,.96)
    box(aluminum,u,.975,v,.298,.032,.971)
    box(rubber,u,.999,v-.28,.126,.014,.16)
    box(green,u,1.009,v-.273,.071,.008,.063)
  }
  const glassScreen=new PlaneGeometry(.316,.23)
  resources.push(glassScreen)
  for(const [u,v] of studyKiosks) {
    box(gateMetal,u,.51,v,.51,1.02,.51)
    box(aluminum,u,1.083,v+.014,.50,.17,.46)
    box(rubber,u,1.157,v+.069,.371,.015,.267)
    const display=new Mesh(glassScreen,screen)
    display.rotation.x=-.66
    display.position.set(u,campusB1+1.224,-v+.009)
    group.add(display)
    box(green,u,1.127,v-.171,.093,.014,.046)
  }

  for(const {u,v,count,pitch,double,number} of plazaStudyDesks) {
    const laptop=number===105
    const width=count*pitch
    const depth=double?1.07:.54
    box(top,u,.751,v,width,.066,depth)
    const partitionHeight=laptop?.40:.52
    const partitionV=v+(double?0:depth/2)
    box(panels,u,.79+partitionHeight/2,partitionV,width,partitionHeight,.047)
    for(let i=0;i<=count;i++) {
      const x=u-width/2+i*pitch
      box(panels,x,.79+partitionHeight/2,v,.039,partitionHeight,depth-.05)
      if(i%3===0 || i===count) box(darker,x,.375,v,.050,.70,depth-.11)
    }
    for(const side of double?[-1,1]:[-1]) {
      for(let index=0;index<count;index++) {
        const x=u-width/2+(index+.5)*pitch
        const chairV=v+side*(double?.715:.48)
        box(seating,x,.455,chairV,.423,.063,.396)
        box(seating,x,.709,chairV+side*.171,.416,.326,.052)
        for(const dx of [-.165,.165]) {
          for(const dz of [-.163,.163]) box(darker,x+dx,.223,chairV+dz,.032,.432,.032)
        }
        if(laptop) {
          box(rubber,x,.793,partitionV+side*.114,.165,.012,.059)
          box(aluminum,x,.803,partitionV+side*.114,.085,.009,.024)
        } else {
          box(lampBody,x,1.237,partitionV+side*.073,pitch*.78,.066,.100)
          box(light,x,1.201,partitionV+side*.083,pitch*.70,.006,.069)
        }
      }
    }
  }
  return {dispose() { for(const resource of resources) resource.dispose() }}
}
