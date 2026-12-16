import {ise,iseBikes} from './gaeunsa-sangun-layout'
import { jegiCycles } from './ku-jegi-island-layout'
import { iceCycles,icePoint,iceGrade } from './ku-goryeodae-104-layout'
import { woodangCycles, woodangGardenPoint } from './ku-woodang-garden-layout'
import { cinemaCourtCycles, kuCinemaPoint } from './ku-media-hall-layout'
import { gateCycles, politicalGatePoint } from './ku-political-gate-layout'
import {
  BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, CylinderGeometry,
  Group, InstancedMesh, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, Quaternion, SphereGeometry,
  SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { bikeStations, bikeSlot, bikeSignOffset, bikeSlotOccupied, type BikeStation } from './bike-station-layout'
import type { Geography } from './geo'
import { donglimStreet, donglimStreetPoint, naksFuelDirection } from './naks-station-layout'
import { libraryBikeCourt, libraryParkedBikes } from './ku-library-bike-layout'
import { kuMemorialBike, kuMemorialPavingLift, kuMemorialPoint } from './ku-memorial-hall-layout'
import { dakjangCycles, dakjangPoint } from './ku-dakjang-layout'
import { lawBicycles, lawParkedCycles } from './ku-law-approach-layout'
import { kuLawCafePoint } from './ku-law-cafe-layout'
import { storeCycles, storePoint } from './ku-centennial-layout'
import { campusWorld } from './ku-campus-layout'
import { courtCycles } from './ku-posco-court-layout'
import { poscoWestBikes, poscoWestPoint } from './ku-posco-west-layout'
import { kuOldLawPoint } from './ku-old-law-layout'

type XYZ = [number,number,number]
const vector=(point:XYZ)=>new Vector3(...point)
const up=new Vector3(0,1,0)
const pieceRotation=new Quaternion()

class Parts {
  private readonly pieces:BufferGeometry[]=[]
  constructor(private readonly detailed=true) {}
  add(geometry:BufferGeometry,color:string) {
    const rgb=new Color(color)
    const tint=new Float32Array(geometry.attributes.position.count*3)
    for(let i=0;i<tint.length;i+=3) rgb.toArray(tint,i)
    geometry.setAttribute('color',new BufferAttribute(tint,3))
    geometry.deleteAttribute('uv')
    this.pieces.push(geometry)
  }
  box(size:XYZ,at:XYZ,color:string) {
    this.add(new BoxGeometry(...size).translate(...at),color)
  }
  bar(from:XYZ,to:XYZ,radius:number,color:string) {
    const a=vector(from),b=vector(to),delta=b.clone().sub(a)
    const piece=new CylinderGeometry(radius,radius,delta.length(),this.detailed?6:4)
    piece.applyQuaternion(pieceRotation.setFromUnitVectors(up,delta.normalize()))
    this.add(piece.translate(...a.lerp(b,.5).toArray()),color)
  }
  tube(path:XYZ[],radius:number,color:string,steps=12) {
    const divisions=this.detailed?steps:Math.max(3,Math.ceil(steps*.55))
    this.add(new TubeGeometry(new CatmullRomCurve3(path.map(vector)),divisions,radius,this.detailed?7:4,false),color)
  }
  finish() {
    const mesh=mergeGeometries(this.pieces)!
    for(const geo of this.pieces) geo.dispose()
    return mesh
  }
}

function bikeGeometry(detailed:boolean) {
  const p=new Parts(detailed)
  const white='#edf1e8',green='#0b8b56',metal='#a6b2ad',rubber='#202425',black='#232928'
  const rear=-.546,front=.545,hub=.329
  for(const z of [rear,front]) {
    const wheel=(r:number,t:number,x:number,paint:string)=>p.add(
      new TorusGeometry(r,t,detailed?6:4,detailed?28:16).rotateY(Math.PI*.5).translate(x,hub,z),paint)
    wheel(.299,.029,0,rubber)
    wheel(.274,.014,0,green)
    if(detailed){
      wheel(.280,.007,.018,'#279f6a')
      wheel(.280,.007,-.018,'#279f6a')
    }
    p.add(new CylinderGeometry(.038,.038,.104,10).rotateZ(Math.PI*.5).translate(0,hub,z),metal)
    const spokes=detailed?14:6
    for(let i=0;i<spokes;i++){
      const angle=i*2*Math.PI/spokes
      p.bar([i%2===0?.033:-.033,hub,z],[0,hub+.269*Math.sin(angle),z+.269*Math.cos(angle)],
        .0026,i%3===0?'#839391':metal)
    }
    // Fenders follow the tyre section and leave the rim visible.
    const fender=new TorusGeometry(.337,.025,5,detailed?22:12,Math.PI*.85)
    fender.rotateZ(.25).rotateY(Math.PI*.5).scale(1.30,1,1).translate(0,hub,z)
    p.add(fender,black)
  }
  p.tube([[0,.78,.331],[0,.59,.387],[0,.392,.179],[0,.354,-.073],[0,.43,-.221],[0,.657,-.287]],.034,white,20)
  p.bar([0,.35,-.096],[0,.78,-.335],.026,white)
  for(const side of [-1,1]){
    p.tube([[side*.052,.714,.354],[side*.056,.522,.438],[side*.056,.329,front]],.017,white,9)
    p.bar([side*.060,.331,rear],[side*.022,.58,-.269],.015,white)
    p.bar([side*.059,.33,rear],[side*.023,.345,-.11],.017,white)
    p.bar([side*.022,.374,-.075],[side*.104,.309,-.085],.011,metal)
    p.box([.091,.026,.065],[side*.117,.295,-.088],black)
    p.box([.013,.01,.054],[side*.159,.297,-.088],'#e5a648')
  }
  p.add(new CylinderGeometry(.088,.088,.034,18).rotateZ(Math.PI*.5).translate(.052,.354,-.096),black)
  p.tube([[.045,.383,-.082],[.049,.362,-.309],[.064,.35,-.544]],.022,white,10)
  p.bar([0,.675,-.301],[0,.865,-.382],.016,metal)
  p.add(new SphereGeometry(1,12,8).scale(.106,.033,.158).translate(0,.887,-.395),black)
  p.box([.095,.054,.035],[0,.54,-.836],'#9b2730')
  p.box([.095,.016,.172],[0,.524,-.612],black)
  p.bar([0,.737,.359],[0,1.103,.276],.025,white)
  p.tube([[-.267,1.13,.261],[-.193,1.14,.296],[-.111,1.068,.357],[0,1.048,.365],
    [.111,1.068,.357],[.193,1.14,.296],[.267,1.13,.261]],.013,metal,15)
  for(const side of [-1,1]){
    p.bar([side*.192,1.139,.292],[side*.293,1.138,.247],.024,black)
    p.tube([[side*.218,1.116,.315],[side*.193,1.046,.424],[side*.089,.936,.433],[side*.047,.728,.418]],
      .004,black,9)
  }
  p.add(new BoxGeometry(.103,.028,.129).rotateX(-.30).translate(0,1.061,.337),'#e8eee7')
  p.add(new BoxGeometry(.067,.008,.077).rotateX(-.30).translate(0,1.080,.347),'#38464b')
  p.box([.075,.072,.039],[0,.747,.502],'#e5f3ec')

  // The tapered wire basket is open, including the base behind the fork.
  const bottom=.787,top=1.010
  for(const [y,w,a,b] of [[bottom,.164,.450,.724],[top,.207,.424,.790]]) {
    p.tube([[-w,y,a],[-w,y,b],[w,y,b],[w,y,a],[-w,y,a]],.009,black,16)
  }
  const meshStep=detailed?1:2
  for(let i=0;i<=8;i+=meshStep){
    const u=(i/4-1)
    p.bar([u*.164,bottom,.724],[u*.207,top,.790],.0048,black)
    p.bar([u*.164,bottom,.450],[u*.207,top,.424],.0048,black)
    p.bar([u*.164,bottom,.450],[u*.164,bottom,.724],.004,black)
  }
  for(const side of [-1,1]) for(let i=1;i<6;i+=meshStep){
    const t=i/6
    p.bar([side*.164,bottom,.450+t*.274],[side*.207,top,.424+t*.366],.0048,black)
  }
  for(let i=1;i<=3;i+=meshStep){
    const u=i/4,y=bottom+(top-bottom)*u
    const w=.164+(.207-.164)*u,a=.450-.026*u,b=.724+.066*u
    p.tube([[-w,y,a],[-w,y,b],[w,y,b],[w,y,a],[-w,y,a]],.004,black,16)
  }
  p.box([.078,.041,.011],[0,.929,.774],green)
  return p.finish()
}

function dockGeometry() {
  const p=new Parts()
  const metal='#829089',base='#616b66'
  p.box([.32,.036,.39],[0,.022,.63],base)
  for(const side of [-1,1]){
    p.tube([[side*.106,.037,.459],[side*.106,.375,.501],[side*.106,.426,.611],
      [side*.106,.413,.716],[side*.106,.076,.794]],.020,metal,9)
    p.box([.092,.025,.097],[side*.106,.046,.749],metal)
  }
  return p.finish()
}

const signWidth=.45,signHeight=1.57,cellWidth=384,cellHeight=1024,atlasColumns=4
function signAtlas() {
  const canvas=document.createElement('canvas')
  canvas.width=atlasColumns*cellWidth
  canvas.height=Math.ceil(bikeStations.length/atlasColumns)*cellHeight
  const ctx=canvas.getContext('2d')!
  for(const [i,station] of bikeStations.entries()){
    const x=i%atlasColumns*cellWidth,y=Math.floor(i/atlasColumns)*cellHeight
    ctx.save()
    ctx.translate(x,y)
    ctx.fillStyle='#e3e8e3'
    ctx.fillRect(0,0,cellWidth,cellHeight)
    ctx.fillStyle='#008555'
    ctx.fillRect(0,0,cellWidth,73)
    ctx.textBaseline='middle'
    ctx.fillStyle='#f2fff6';ctx.font='700 31px system-ui'
    ctx.fillText('서울자전거 따릉이',27,39)
    ctx.fillStyle='#146e50';ctx.beginPath();ctx.arc(153,164,53,0,2*Math.PI);ctx.fill()
    ctx.fillStyle='#162b2b';ctx.beginPath();ctx.arc(224,164,53,0,2*Math.PI);ctx.fill()
    ctx.fillStyle='#e3e8e3';ctx.beginPath();ctx.arc(153,164,25,0,2*Math.PI);ctx.fill()
    ctx.textAlign='center'
    ctx.fillStyle='#202c26';ctx.font='800 35px system-ui'
    ctx.fillText(String(station.id),192,256)
    ctx.font='700 24px system-ui'
    ctx.fillText(station.name,192,300,336)
    ctx.textAlign='left'
    ctx.fillStyle='#13634d';ctx.font='750 24px system-ui'
    ctx.fillText('서울자전거 이용 안내',27,374)
    const lines=[['앱 설치','서울자전거 따릉이 앱을 실행합니다.'],['대여하기','자전거의 QR을 스캔합니다.'],
      ['반납하기','대여소에 세우고 잠금장치를 닫습니다.']]
    for(const [n,[heading,description]] of lines.entries()){
      const top=432+n*100
      ctx.strokeStyle='#769389';ctx.lineWidth=1.4
      ctx.beginPath();ctx.moveTo(27,top-18);ctx.lineTo(357,top-18);ctx.stroke()
      ctx.fillStyle='#1f493b';ctx.font='750 20px system-ui'
      ctx.fillText(`${n+1}. ${heading}`,27,top+9)
      ctx.fillStyle='#3d5049';ctx.font='500 15px system-ui'
      ctx.fillText(description,27,top+45,330)
    }
    ctx.fillStyle='#cbdad1';ctx.fillRect(26,765,332,147)
    ctx.fillStyle='#234f40';ctx.font='750 19px system-ui'
    ctx.fillText('자전거 안전 수칙',41,797)
    ctx.fillStyle='#334d44';ctx.font='500 15px system-ui'
    ctx.fillText('안전모 착용 · 보행자 우선',41,845)
    ctx.fillText('지정 대여소에 반납해 주세요.',41,878)
    ctx.font='700 18px system-ui';ctx.fillText('서울시설공단',27,969)
    ctx.restore()
  }
  const texture=new CanvasTexture(canvas)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  return texture
}

function signFace(i:number,texture:CanvasTexture) {
  const {width,height}=texture.image as HTMLCanvasElement
  const face=new PlaneGeometry(signWidth,signHeight)
  const uv=face.attributes.uv
  for(let j=0;j<uv.count;j++){
    const u=(i%atlasColumns*cellWidth+2+uv.getX(j)*(cellWidth-4))/width
    const v=1-(Math.floor(i/atlasColumns)*cellHeight+2+(1-uv.getY(j))*(cellHeight-4))/height
    uv.setXY(j,u,v)
  }
  return face
}

function tyreShadow() {
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=64
  const context=canvas.getContext('2d')!
  const fade=context.createRadialGradient(32,32,4,32,32,31)
  fade.addColorStop(0,'#14191390')
  fade.addColorStop(1,'#14191300')
  context.fillStyle=fade
  context.fillRect(0,0,64,64)
  return new CanvasTexture(canvas)
}

function privateBicycle(paint:string,stepThrough:boolean) {
  const parts=new Parts(false)
  const tire='#191b19', hardware='#59615c', black='#30342f'
  for(const z of [-.55,.55]) {
    parts.add(new TorusGeometry(.326,.026,5,22).rotateY(Math.PI*.5).translate(0,.35,z),tire)
    parts.add(new TorusGeometry(.300,.009,4,20).rotateY(Math.PI*.5).translate(0,.35,z),hardware)
    parts.bar([-.043,.35,z],[.043,.35,z],.017,hardware)
    for(let i=0;i<10;i++) {
      const a=i*Math.PI/5
      parts.bar([i%2?.029:-.029,.35,z],[0,.35+Math.sin(a)*.292,z+Math.cos(a)*.292],.0024,hardware)
    }
  }
  const seat:XYZ=[0,.75,-.27], bracket:XYZ=[0,.36,-.092], steer:XYZ=[0,.78,.353]
  parts.bar([0,.35,-.55],seat,.018,paint)
  parts.bar([0,.35,-.55],bracket,.016,paint)
  parts.bar(seat,bracket,.024,paint)
  parts.bar(steer,[0,.35,.55],.020,paint)
  parts.bar(bracket,steer,.026,paint)
  if(stepThrough) parts.tube([[0,.56,-.195],[0,.48,.05],steer],.022,paint)
  else parts.bar(seat,steer,.019,paint)
  parts.bar(seat,[0,.906,-.339],.016,hardware)
  parts.add(new SphereGeometry(1,9,5).scale(.083,.023,.138).translate(0,.916,-.341),black)
  parts.bar(steer,[0,1.012,.280],.019,hardware)
  parts.tube([[-.249,1.006,.236],[0,1.035,.277],[.249,1.006,.236]],.013,hardware,10)
  for(const end of [-1,1]) parts.bar([end*.173,1.014,.247],[end*.265,1.005,.233],.022,black)
  parts.add(new CylinderGeometry(.076,.076,.025,13).rotateZ(Math.PI*.5).translate(.044,.361,-.089),black)
  parts.box([.073,.038,.034],[0,.514,-.854],'#a93a39')
  if(stepThrough) {
    parts.box([.346,.039,.263],[0,.791,.577],black)
    for(const u of [-.163,.163]) {
      parts.bar([u,.792,.453],[u,.970,.423],.012,black)
      parts.bar([u,.792,.706],[u,.970,.729],.012,black)
      parts.bar([u,.970,.421],[u,.970,.731],.010,black)
    }
    for(const z of [.424,.730]) parts.bar([-.171,.970,z],[.171,.970,z],.010,black)
  }
  return parts.finish()
}

function donglimBicycleParking(geo:Geography,modelMaterial:MeshStandardMaterial) {
  const group=new Group()
  group.name='낙성대역 4번 출구 · 자전거 거치대'
  const geometry=[
    privateBicycle('#43493d',true),privateBicycle('#26302f',false),privateBicycle('#59473e',false),
  ]
  const axis=Math.atan2(naksFuelDirection[1],naksFuelDirection[0])
  for(const bike of donglimStreet.parking) {
    const [x,z]=donglimStreetPoint(bike.u,bike.v)
    const mesh=new Mesh(geometry[bike.model],modelMaterial)
    mesh.position.set(x,geo.meshHeight(x,z)+.169,z)
    mesh.rotation.set(0,Math.PI-axis+bike.heading,0)
    group.add(mesh)
  }
  return {group,geometry}
}

export function addPoscoParkedBicycles(geo:Geography,world:Group) {
  const bikes=[
    parkCycles(geo,world,courtCycles,campusWorld,'LG-POSCO경영관 · 잔디광장 옆 이륜차',.28),
    greenBicycles(geo,world,poscoWestBikes,poscoWestPoint,'LG-POSCO경영관 · 서측 보도 자전거',()=>.25),
    ...storeCycles.map((bike,i)=>greenBicycles(geo,world,[bike],storePoint,'크림슨스토어 앞 자전거',()=>.251,i?'#82bc37':'#d62b45')),
  ]
  return {dispose(){for(const mesh of bikes)mesh.dispose()}}
}

// Small wheels, rear battery, deep step-through and a separate steering stem.
type CycleModel='ivory'|'lime'|'blue'|'scooter'|'graphite'

// Horizontal sections [height, half-width, tail, nose] for the gate scooter.
function scooterPanel(rows:[number,number,number,number][]){
  const mesh=new BufferGeometry(),positions:number[]=[],indices:number[]=[]
  const steps=20
  const curve=(x:number)=>Math.sign(x)*Math.pow(Math.abs(x),.69)
  for(const [row,[y,width,back,front]] of rows.entries()){
    for(let j=0;j<steps;j++){
      const a=j*Math.PI*2/steps
      positions.push(width*curve(Math.cos(a)),y,(front+back+(front-back)*curve(Math.sin(a)))*.5)
      if(row){
        const l=row*steps+j,r=row*steps+(j+1)%steps
        indices.push(l-steps,l,r,r,r-steps,l-steps)
      }
    }
  }
  mesh.setAttribute('position',new BufferAttribute(new Float32Array(positions),3))
  mesh.setIndex(indices)
  mesh.computeVertexNormals()
  return mesh
}

function parkedCycle(model:CycleModel) {
  const p=new Parts(false)
  const ink='#1f2225',rubber='#151719',alloy='#9a9d99',rim='#494d50'
  const scooter=model==='scooter'||model==='graphite'
  const enamel={ivory:'#aba99f',lime:'#6ca72c',blue:'#1c5795',scooter:'#98978f',graphite:'#1d2024'}[model]
  const hub=scooter ? .248 : .234,offset=scooter ? .607 : .48
  for(const z of [-offset,offset]) {
    const tread=scooter ? .059 : .033
    p.add(new TorusGeometry(hub-tread,tread,7,24).rotateY(Math.PI/2).translate(0,hub,z),rubber)
    const inner=hub-2*tread
    p.add(new TorusGeometry(inner,.011,5,20).rotateY(Math.PI/2).translate(0,hub,z),rim)
    p.add(new CylinderGeometry(scooter ? .084 : .045,scooter ? .084 : .045,.117,12).rotateZ(Math.PI/2).translate(0,hub,z),rim)
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6
      p.bar([i%2 ? .038 : -.038,hub,z],[0,hub+Math.cos(a)*inner,z+Math.sin(a)*inner],scooter ? .008 : .003,alloy)
    }
    p.add(new TorusGeometry(hub+.019,.018,5,14,2.73).rotateZ(.2).rotateY(Math.PI/2)
      .scale(scooter?4:2,1,1).translate(0,hub,z),scooter?enamel:ink)
  }
  const stem:XYZ=[0,.74,offset-.17]
  for(const side of [-1,1]){
    p.bar([side*.055,hub,offset],stem,.021,ink)
    p.bar([side*.055,hub,-offset],[side*.044,.284,-.06],.023,ink)
  }
  p.bar(stem,[0,1.006,offset-.22],.025,ink)
  p.tube([[-.26,1.034,offset-.304],[0,.995,offset-.214],[.26,1.034,offset-.304]],.018,ink)
  for(const side of [-1,1])p.bar([side*.165,1.02,offset-.26],[side*.27,1.035,offset-.31],.022,rubber)
  p.box([.11,.067,.083],[0,.963,offset-.15],ink)
  p.box([.069,.035,.012],[0,.966,offset-.106],'#e7e9d8')
  if(scooter){
    p.box([.32,.064,.61],[0,.248,.026],ink)
    for(const s of [-1,1]){
      p.bar([s*.18,1.02,.36],[s*.294,1.23,.37],.009,alloy)
      p.add(new SphereGeometry(1,9,5).scale(.07,.047,.022).translate(s*.294,1.23,.37),ink)
    }
    if(model==='graphite'){
      p.add(scooterPanel([
        [.22,0,-.23,-.23],[.249,.131,-.453,-.021],[.318,.154,-.49,-.018],
        [.48,.191,-.705,-.045],[.571,.209,-.844,-.065],[.648,.204,-.89,-.077],
        [.681,.171,-.845,-.092],[.687,0,-.42,-.42],
      ]),enamel)
      p.add(scooterPanel([
        [.655,0,-.4,-.4],[.663,.173,-.79,-.062],[.694,.186,-.818,-.05],
        [.747,.17,-.801,-.071],[.763,.133,-.77,-.105],[.774,.127,-.749,-.435],
        [.793,.095,-.713,-.475],[.799,0,-.59,-.59],
      ]),rubber)
      p.add(scooterPanel([
        [.231,0,.235,.235],[.248,.135,.17,.345],[.342,.167,.254,.46],
        [.554,.194,.293,.491],[.738,.18,.321,.525],[.837,.157,.337,.517],
        [.912,.101,.346,.455],[.93,0,.394,.394],
      ]),enamel)
      p.add(new SphereGeometry(1,14,8).scale(.181,.079,.074).translate(0,.985,.368),enamel)
      p.add(new SphereGeometry(1,12,7).scale(.136,.073,.043).translate(0,.824,.499),'#dddcd1')
      p.add(new SphereGeometry(1,12,7).scale(.173,.042,.06).translate(0,.648,-.838),'#bc2a27')
      p.box([.159,.103,.013],[0,.547,-.872],'#cccbbf')
      p.bar([.153,.285,-.34],[.167,.316,-.805],.063,rim)
      p.bar([.167,.316,-.805],[.167,.32,-.834],.043,rubber)
      for(const side of [-1,1]){
        p.bar([side*.14,.698,-.53],[side*.15,.733,-.844],.015,alloy)
        p.bar([side*.12,.287,-.678],[side*.12,.516,-.55],.024,ink)
      }
      p.bar([-.03,.254,-.19],[-.238,.016,-.25],.015,ink)
      return p.finish()
    }
    p.tube([[0,.25,.18],[0,.34,.31],stem],.098,enamel)
    p.add(new SphereGeometry(1,12,9).scale(.183,.217,.402).translate(0,.485,-.345),enamel)
    p.add(new SphereGeometry(1,13,8).scale(.166,.079,.29).translate(0,.719,-.266),ink)
    p.box([.29,.056,.39],[0,.68,-.724],rim)
    p.box([.179,.063,.032],[0,.64,-.904],'#af272c')
    const blue='#233871'
    p.box([.455,.026,.392],[0,.725,-.73],blue)
    for(const y of [.747,.84,.949])for(const side of [-1,1]){
      p.box([.469,.019,.017],[0,y,-.73+side*.188],blue)
      p.box([.017,.019,.39],[side*.225,y,-.73],blue)
    }
    for(let i=-4;i<=4;i++)for(const side of [-1,1]){
      p.box([.013,.21,.014],[i*.055,.84,-.73+side*.188],blue)
      p.box([.013,.21,.014],[side*.225,.84,-.73+i*.046],blue)
    }
    p.add(new SphereGeometry(.123,8,5).translate(.058,.798,-.728),'#887669')
  }else{
    p.tube([[0,.617,-.235],[0,.292,-.102],[0,.292,.122],stem],.044,enamel,16)
    p.bar([0,.303,-.112],[0,.821,-.282],.024,ink)
    p.bar([0,.23,-.48],[0,.57,-.231],.023,ink)
    p.add(new SphereGeometry(1,10,6).scale(.099,.034,.136).translate(0,.836,-.283),rubber)
    p.box([.115,.215,.323],[0,.486,-.437],ink)
    for(const s of [-1,1]){
      p.box([.007,.126,.289],[s*.059,.488,-.437],enamel)
      for(let j=0;j<4;j++)p.box([.008,.055,.016],[s*.063,.492,-.50+j*.034],'#faf6eb')
      p.bar([0,.29,-.101],[s*.11,.29+s*.073,-.12],.014,alloy)
      p.box([.085,.019,.07],[s*.116,.29+s*.073,-.12],ink)
    }
    p.box([.067,.041,.021],[0,.547,-.61],'#bc322b')
    if(model==='blue'){
      p.box([.328,.022,.30],[0,.728,.507],ink)
      for(const s of [-1,1]){
        p.bar([s*.163,.92,.34],[s*.163,.92,.67],.009,ink)
        p.bar([-.163,.92,.505+s*.165],[.163,.92,.505+s*.165],.009,ink)
        for(let j=-3;j<=3;j++){
          p.bar([j*.052,.73,.505+s*.15],[j*.052,.92,.505+s*.165],.005,ink)
          p.bar([s*.163,.73,.505+j*.05],[s*.163,.92,.505+j*.052],.005,ink)
        }
      }
    }
  }
  p.bar([-.03,.254,-.19],[-.238,.016,-.25],.015,ink)
  return p.finish()
}

export function addDakjangBicycles(geo:Geography,world:Group) {
  const court=parkCycles(geo,world,dakjangCycles,dakjangPoint,'닭장 입구',.14)
  const memorial=parkCycles(geo,world,[kuMemorialBike],kuMemorialPoint,'4.18기념관 계단 옆',kuMemorialPavingLift)
  return {dispose(){court.dispose();memorial.dispose()}}
}

export function addLawParkedBicycles(geo:Geography,world:Group) {
  const rail=greenBicycles(geo,world,lawBicycles,kuLawCafePoint,'CJ법학관 · 난간 옆 자전거',d=>d< -6 ? .263 : .207)
  const parked=parkCycles(geo,world,lawParkedCycles,kuLawCafePoint,'법학관 신관',.263)
  return {dispose(){rail.dispose();parked.dispose()}}
}

export function addWoodangCycles(geo:Geography,world:Group){
  return parkCycles(geo,world,woodangCycles,woodangGardenPoint,'우당교양관 · 정면 현관',.211)
}

export function addCinemaCycles(geo:Geography,world:Group){
  return parkCycles(geo,world,cinemaCourtCycles,kuCinemaPoint,'우당교양관 · 서쪽 통로',.214)
}

export function addGateCycles(geo:Geography,world:Group){
  const cutlet=parkCycles(geo,world,iseBikes,ise.point,'개운사길 32 · 이세돈가스',.17)
  const gate=parkCycles(geo,world,gateCycles,politicalGatePoint,'정경대 후문',.224)
  const island=greenBicycles(geo,world,jegiCycles,(x,z)=>[x,z],'고대앞사거리 교통섬 자전거대여소',()=>.244)
  const cycles=[['#ac2630',0,1],['#37383d',1,2],['#9bc83e',2,5],['#254134',5,9]] as const
  const row=cycles.map(([paint,a,b])=>greenBicycles(geo,world,iceCycles.slice(a,b),icePoint,
    '고려대로 104-1 · 보도 자전거',(d,u)=>iceGrade(u,d)-geo.meshHeight(...icePoint(u,d)),paint))
  return {dispose(){cutlet.dispose();gate.dispose();island.dispose();for(const group of row)group.dispose()}}
}

function parkCycles(geo:Geography,world:Group,cycles:readonly {u:number,d:number,angle:number,model:CycleModel}[],
  point:(u:number,d:number)=>readonly [number,number],name:string,lift:number){
  const material=new MeshStandardMaterial({vertexColors:true,roughness:.66,metalness:.13,envMapIntensity:.35})
  const marker=new Object3D()
  const shade=tyreShadow()
  shade.colorSpace=SRGBColorSpace
  const shadows=new InstancedMesh(new PlaneGeometry(.85,1.69).rotateX(-Math.PI*.5),
    new MeshBasicMaterial({map:shade,transparent:true,opacity:.78,depthWrite:false}),cycles.length)
  let count=0
  const meshes=Array.from(new Set(cycles.map(b=>b.model)),model=>{
    const places=cycles.filter(b=>b.model===model)
    const bikes=new InstancedMesh(parkedCycle(model),material,places.length)
    bikes.name=name+' · '+model
    for(const [i,{u,d,angle}] of places.entries()){
      const [x,z]=point(u,d)
      const [bx,bz]=point(u+Math.cos(angle),d+Math.sin(angle))
      const [rx,rz]=point(u-.5*Math.cos(angle),d-.5*Math.sin(angle))
      const [fx,fz]=point(u+.5*Math.cos(angle),d+.5*Math.sin(angle))
      const back=geo.meshHeight(rx,rz),front=geo.meshHeight(fx,fz)
      marker.position.set(x,(back+front)*.5+lift,z)
      marker.rotation.set(Math.atan2(back-front,1),Math.atan2(bx-x,bz-z),.073,'YXZ')
      marker.updateMatrix()
      bikes.setMatrixAt(i,marker.matrix)
      if(model==='graphite')marker.scale.set(1.46,1,1.26)
      marker.position.y+=.022
      marker.rotation.z=0
      marker.updateMatrix()
      shadows.setMatrixAt(count++,marker.matrix)
      marker.scale.set(1,1,1)
    }
    bikes.computeBoundingSphere()
    world.add(bikes)
    return bikes
  })
  shadows.computeBoundingSphere()
  world.add(shadows)
  return {dispose(){
    shadows.removeFromParent()
    shadows.geometry.dispose()
    shadows.material.dispose()
    shadows.dispose()
    shade.dispose()

    for(const bikes of meshes){
      bikes.removeFromParent()
      bikes.geometry.dispose()
      bikes.dispose()
    }
    material.dispose()
  }}
}

function greenBicycles(geo:Geography,world:Group,places:readonly {u:number,d:number,angle:number}[],
  point:(u:number,d:number)=>readonly [number,number],name:string,lift:(d:number,u:number)=>number,paint='#93b43e') {
  const geometry=privateBicycle(paint,true)
  const material=new MeshStandardMaterial({vertexColors:true,roughness:.69,metalness:.08})
  const bikes=new InstancedMesh(geometry,material,places.length)
  bikes.name=name
  const marker=new Object3D()
  for(const [index,{u,d,angle}] of places.entries()) {
    const [x,z]=point(u,d)
    const [bx,bz]=point(u+Math.cos(angle),d+Math.sin(angle))
    marker.position.set(x,geo.meshHeight(x,z)+lift(d,u),z)
    marker.rotation.set(0,Math.atan2(bx-x,bz-z),-.09,'YXZ')
    marker.updateMatrix()
    bikes.setMatrixAt(index,marker.matrix)
  }
  bikes.computeBoundingSphere()
  world.add(bikes)
  return {dispose() {
    bikes.removeFromParent()
    bikes.dispose()
    geometry.dispose()
    material.dispose()
  }}
}

export function addLibraryParkedBicycles(geo:Geography,world:Group) {
  const group=new Group()
  group.name='중앙도서관 · 자전거 보관소'
  const models=[privateBicycle('#4b5651',true),privateBicycle('#31373d',false),privateBicycle('#816955',false)]
  const material=new MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.04,envMapIntensity:.18})
  const marker=new Object3D()
  const origin=kuOldLawPoint(0,0),forward=kuOldLawPoint(0,1)
  const angle=Math.atan2(forward[0]-origin[0],forward[1]-origin[1])
  const meshes=models.map((geometry,model)=>{
    const bikes=libraryParkedBikes.filter(bike=>bike[2]===model)
    const mesh=new InstancedMesh(geometry,material,bikes.length)
    for(const [index,[u,d,,heading]] of bikes.entries()) {
      const [x,z]=kuOldLawPoint(u,d)
      marker.position.set(x,geo.meshHeight(x,z)+libraryBikeCourt.lift,z)
      marker.rotation.set(0,angle+heading,0)
      marker.updateMatrix()
      mesh.setMatrixAt(index,marker.matrix)
    }
    mesh.computeBoundingSphere()
    group.add(mesh)
    return mesh
  })
  world.add(group)
  return {dispose() {
    group.removeFromParent()
    for(const mesh of meshes) mesh.dispose()
    for(const model of models) model.dispose()
    material.dispose()
  }}
}

export function createBikeStations(geo:Geography,world:Group) {
  const geometry=new Set<BufferGeometry>()
  const detailed=bikeGeometry(true),reduced=bikeGeometry(false)
  const dock=dockGeometry(),back=new BoxGeometry(signWidth,signHeight,.044)
  const shadowGeometry=new PlaneGeometry(.72,1.88).rotateX(-Math.PI*.5)
  for(const g of [detailed,reduced,dock,back,shadowGeometry]) geometry.add(g)
  const modelMaterial=new MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.04,envMapIntensity:.18})
  const parking=donglimBicycleParking(geo,modelMaterial)
  world.add(parking.group)
  for(const g of parking.geometry) geometry.add(g)
  const signTexture=signAtlas()
  const signMaterial=new MeshStandardMaterial({map:signTexture,roughness:.82,envMapIntensity:.22})
  const signBackMaterial=new MeshStandardMaterial({color:'#b9c5bb',roughness:.72,envMapIntensity:.18})
  const shadowTexture=tyreShadow()
  shadowTexture.colorSpace=SRGBColorSpace
  const shadowMaterial=new MeshBasicMaterial({map:shadowTexture,transparent:true,opacity:.56,depthWrite:false})
  const transform=new Object3D()
  type Detail = 'hidden' | 'reduced' | 'detailed'
  const groups:{id:number,detail:Detail,group:Group,x:number,z:number,near:InstancedMesh,far:InstancedMesh,shadows:InstancedMesh}[]=[]
  const set=(station:BikeStation,mesh:InstancedMesh,instance:number,u:number,lift=.1)=>{
    const x=station.x+station.cos*u,z=station.z-station.sin*u
    transform.position.set(x,geo.meshHeight(x,z)+lift,z)
    transform.rotation.set(0,station.angle,0)
    transform.updateMatrix()
    mesh.setMatrixAt(instance,transform.matrix)
  }
  for(const [i,station] of bikeStations.entries()){
    const group=new Group()
    group.name=`따릉이 ${station.id} · ${station.name}`
    const slots=new InstancedMesh(dock,modelMaterial,station.docks)
    const near=new InstancedMesh(detailed,modelMaterial,station.docks)
    const far=new InstancedMesh(reduced,modelMaterial,station.docks)
    const shadows=new InstancedMesh(shadowGeometry,shadowMaterial,station.docks)
    near.count=far.count=shadows.count=0
    for(let j=0;j<station.docks;j++){
      const x=bikeSlot(station,j)
      set(station,slots,j,x)
      if(bikeSlotOccupied(station,j)){
        set(station,near,near.count++,x)
        set(station,far,far.count++,x)
        set(station,shadows,shadows.count++,x,.132)
      }
    }
    const offset=bikeSignOffset(station)
    const x=station.x+station.cos*offset+.15*station.sin
    const z=station.z-station.sin*offset+.15*station.cos
    const y=geo.meshHeight(x,z)+.10+signHeight/2
    const board=new Mesh(back,signBackMaterial)
    board.position.set(x,y,z)
    board.rotation.y=station.angle
    const face=signFace(i,signTexture)
    geometry.add(face)
    group.add(slots,near,far,shadows,board)
    for(const side of [-1,1]){
      const print=new Mesh(face,signMaterial)
      print.position.set(x+.024*side*station.sin,y,z+.024*side*station.cos)
      print.rotation.y=station.angle+(side===-1?Math.PI:0)
      group.add(print)
    }
    world.add(group)
    groups.push({id:station.id,detail:'hidden',group,x:station.x,z:station.z,near,far,shadows})
  }
  function advance(x:number,z:number) {
    const [parkingX,parkingZ]=donglimStreet.origin
    parking.group.visible=(x-parkingX)**2+(z-parkingZ)**2<150**2
    for(const station of groups){
      const distance=(station.x-x)**2+(station.z-z)**2
      station.detail = distance>=240**2 ? 'hidden' : distance<32**2 ? 'detailed' : 'reduced'
      station.group.visible=station.detail !== 'hidden'
      station.near.visible=station.detail === 'detailed'
      station.far.visible=station.detail === 'reduced'
      station.shadows.visible=station.detail === 'detailed'
    }
  }
  advance(geo.data.spawn[0],geo.data.spawn[1])
  return {advance,snapshot:()=>groups.map(({id,detail})=>({id,detail})),dispose() {
    for(const {group} of groups) {
      for(const object of group.children) if(object instanceof InstancedMesh) object.dispose()
      group.removeFromParent()
    }
    parking.group.removeFromParent()
    for(const g of geometry) g.dispose()
    for(const m of [modelMaterial,signMaterial,signBackMaterial,shadowMaterial]) m.dispose()
    signTexture.dispose()
    shadowTexture.dispose()
  }}
}
