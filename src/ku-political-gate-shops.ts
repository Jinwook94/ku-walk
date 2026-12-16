import { todamMesh } from './ku-todam'
import { elimMesh } from './ku-elim'
import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Building, Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { elimName, flowerDoorDepth, flowerDoorInset, politicalFlower, politicalFlowerBuckets, politicalFlowerName, politicalGacha, politicalGachaName } from './ku-political-gate-shops-layout'

const ink=(s:string)=>new Color(s)
const brick=ink('#895247'), coping=ink('#927465'), darkBrick=ink('#6a5148')
const cream=ink('#e1cf92'), yellow=ink('#ecad37'), yellowLight=ink('#f8cf65')
const charcoal=ink('#35383b'), slate=ink('#7b7974'), tin=ink('#a5aaa8')
const dark=ink('#303735'), glass=ink('#53615e'), paleGlass=ink('#9ba39b')
const frame=ink('#777064'), cement=ink('#9a968e'), offWhite=ink('#dfd9ca')
const foliage=ink('#506b3e'), burlap=ink('#b89a69'), pipe=ink('#65564e')
const machine=ink('#dad9d0'), bowl=ink('#b7c7c4')
const capsuleTints=[ink('#cf766c'),ink('#d5ab54'),ink('#81a4a8'),ink('#a890ab'),ink('#d4b17d')]
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
type Sign=(key:Parameters<typeof anamSign>[0])=>number

function windowBay(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.fixture(left-.063,right+.063,low-.065,high+.065,-.042,.041,charcoal)
  wall.glass(left,right,low,high,glass,1,.05,.69)
  wall.fixture((left+right)*.5-.020,(left+right)*.5+.02,low,high,.043,.084,frame)
  wall.fixture(left-.078,right+.083,low-.071,low-.032,.020,.147,cement)
}

function storefrontFrame(wall:Wall,glaze:GeometryBatch,shop:typeof politicalFlower) {
  const {left,right,doorLeft,doorRight,floor,soffit,depth}=shop.plan
  const transom=soffit-.32
  const flower=shop===politicalFlower
  for(const [l,r] of [[left,doorLeft],[doorRight,right]]) {
    wall.translucentPane(glaze,l+.033,r-.035,floor+.035,transom-.035,paleGlass,.074,.25)
    wall.fixture(l,r,floor,floor+.068,-.061,.141,frame)
  }
  wall.translucentPane(glaze,left,right,transom+.021,soffit-.020,paleGlass,.079,.25)
  for(const y of [transom,soffit]) wall.fixture(left,right,y-.024,y+.031,-.066,.135,frame)
  for(const u of [left,doorLeft,doorRight,right]) wall.fixture(u-.035,u+.035,floor,soffit,-.075,.135,frame)
  if(!flower)for(const u of [doorLeft,doorRight]) {
    wall.side(u,floor+.071,transom-.042,-.79,-.08,u===doorLeft ? 1 : -1,paleGlass,22,.32)
    wall.fixture(u-.024,u+.028,floor,transom,-.824,-.780,frame)
    wall.fixture(u-.036,u+.044,1.02,1.23,-.754,-.721,tin)
  }
  wall.fixture(doorLeft,doorRight,floor-.024,floor+.013,-.135,.27,tin)
  wall.deck(left,right,floor+.003,-depth,.05,cement,45)
  wall.deck(left-.014,right+.014,soffit-.004,-depth-.021,0,offWhite,42,down)
  wall.side(left+.004,floor,soffit,-depth,0,1,offWhite,42)
  wall.side(right-.004,floor,soffit,-depth,0,-1,offWhite,42)
  wall.surface(left,right,floor,soffit,offWhite,-depth,42)
}

function flowerPot(batch:GeometryBatch,point:(u:number,d:number)=>[number,number],u:number,d:number,
                   base:number,size:number,variant:number) {
  const [x,z]=point(u,d)
  const h=.32+size*.42
  const p=(dy:number):Vertex=>[x,base+dy,z]
  const clay=variant%3===1 ? offWhite : variant%3===2 ? dark : burlap
  tube(batch,p(0),p(h),size*.40,clay,size*.63,10)
  tube(batch,p(h-.03),p(h),size*.65,clay,size*.65,10)
  for(let i=0;i<9;i++) {
    const a=i*2.399,spread=size*(.17+(i%4)*.12),y=base+h+.27+(i%5)*.049
    const tip:Vertex=[x+Math.cos(a)*spread,y,z+Math.sin(a)*spread]
    tube(batch,[x,y-.29,z],tip,.012,foliage,.008,5)
    const leaf:Vertex=[x+Math.cos(a)*(spread+.17),y-.13,z+Math.sin(a)*(spread+.17)]
    batch.tri(tip,leaf,[leaf[0]-.055,y-.142,leaf[2]+.07],foliage,up,6)
    if((i+variant)%3) {
      const tint=capsuleTints[(i+variant)%capsuleTints.length]
      for(const petal of [0,Math.PI*2/3,Math.PI*4/3]) {
        const dx=Math.cos(a+petal)*.027,dz=Math.sin(a+petal)*.027
        tube(batch,[tip[0],tip[1]-.018,tip[2]],[tip[0]+dx,tip[1]+.039,tip[2]+dz],.017,tint,.034,7)
      }
    }
  }
}

function flowerWindow(wall:Wall,glaze:GeometryBatch,sign:Sign) {
  const {doorLeft:a,doorRight:b,floor}=politicalFlower.plan
  const brass=ink('#997747'),linen=ink('#e3cc94')
  // One glazed leaf folds back against the right return. The other pull
  // stays beside the fixed display glass.
  const leaf=wall.segment([b,.06],[b-flowerDoorInset,-flowerDoorDepth])
  leaf.translucentPane(glaze,.02,1.52,floor+.05,2.2,glass,.016,.36)
  for(const x of [0,1.5])leaf.fixture(x,x+.039,floor,2.2,0,.047,brass)
  for(const y of [floor,2.14])leaf.fixture(0,1.54,y,y+.06,0,.053,brass)
  for(const [panel,u] of [[wall,a-.054],[leaf,1.31]] as const){
    panel.round(u,.211,.88,1.38,.019,.019,brass)
    for(const y of [.88,1.35])panel.fixture(u-.019,u+.019,y,y+.035,.045,.21,brass)
  }
  for(let i=0;i<21;i++){
    const top=3.22+i*.087,hem=3.22+i*.043
    const fold=i%2===0 ? linen : burlap
    wall.face([[hem,.68],[hem+.045,.68],[top+.088,2.24],[top,2.24]],-.145,fold)
  }
  wall.signFace(sign('politicalFlowerGlass'),1.05,.48,4.22,1.40,.11)
  const petals=[ink('#92342c'),ink('#df8449'),ink('#ae4a33'),foliage]
  for(let i=0;i<24;i++){
    const t=i*Math.PI/12,x=4.69+.196*Math.cos(t),y=1.55+.2*Math.sin(t)
    wall.disc(x,y,.14,.056,petals[i%4])
    wall.disc(x+.015,y+.01,.145,.025,petals[(i+1)%4])
  }
  wall.fixture(3.36,4.77,.47,.53,.14,.39,tin)
  for(const u of [3.4,4.72])wall.fixture(u-.02,u+.02,.03,.47,.32,.36,tin)
  for(let i=0;i<7;i++){
    const x=3.48+.19*i
    wall.round(x,.24,.53,.65,.062,.086,i%2 ? offWhite : darkBrick)
    wall.leaves(x,.23,.65,.23+.07*Math.cos(i*3),.28)
  }
}

function flowerFacade(batch:GeometryBatch,wall:Wall,glaze:GeometryBatch|undefined,
                      sign:Sign,base:number,ground:(x:number,z:number)=>number) {
  const w=wall.width
  const {left,right,soffit,floor}=politicalFlower.plan
  wall.surface(0,w,-.71,floor,darkBrick,0,21,8)
  wall.surface(0,.07,floor,soffit,darkBrick,0,21,8)
  wall.surface(1.51,1.62,floor,soffit,darkBrick,0,21,8)
  wall.surface(2.94,left,floor,soffit,darkBrick,0,21,8)
  wall.surface(right,w,floor,soffit,darkBrick,0,21,8)
  wall.surface(0,w,soffit,3.31,darkBrick,0,21,8)
  wall.surface(0,w,3.31,10.12,brick,0,21,8)
  wall.fixture(0,w,9.96,10.12,-.022,.105,coping,21)
  wall.fixture(2.04,2.084,6.24,10.01,.061,.115,tin)
  wall.fixture(1.88,2.084,6.2,6.25,.061,.115,tin)
  for(const y of [3.01,3.08,3.125])wall.fixture(0,3.28,y,y+.021,.05,.088,charcoal)
  windowBay(wall,.13,1.88,7.25,8.44)
  for(const y of [4.58,7.24]){
    windowBay(wall,2.53,2.99,y,y+1.53)
    for(const [l,r] of [[4.01,4.78],[5.61,6.32]])windowBay(wall,l,r,y+.36,y+1.08)
  }
  wall.fixture(0,1.51,2.27,2.73,.01,.17,cement,21)
  wall.fixture(1.625,2.94,2.23,2.56,0,.19,offWhite)
  if(glaze)todamMesh(wall,batch,glaze,sign,base)
  wall.fixture(1.42,3.08,2.29,2.87,.027,.29,offWhite)
  wall.signFace(sign('todamSmall'),1.61,.55,2.25,2.58,.302)
  wall.fixture(1.53,2.98,2.96,3.6,.034,.14,frame)
  wall.signFace(sign('bamRed'),1.41,.59,2.25,3.28,.155)
  wall.fixture(.24,2.36,4.53,5.81,.02,.122,charcoal)
  wall.signFace(sign('bamPrint'),2.06,1.22,1.3,5.17,.132)
  wall.fixture(3.13,7.9,3.55,4.18,.042,.30,offWhite)
  wall.signFace(sign('politicalTodam'),4.71,.53,5.51,3.87,.31)
  wall.fixture(2.91,8.42,2.42,3.28,-.055,.33,cream)
  wall.fixture(2.88,3.18,-.27,2.54,-.21,.275,cream)
  wall.fixture(8.01,8.43,-.27,2.54,-.19,.322,cream)
  for(const u of [3.34,4.88,6.47,7.92]){
    wall.fixture(u-.026,u+.026,3.27,3.36,.12,.62,tin)
    wall.fixture(u-.142,u+.142,3.28,3.39,.56,.78,offWhite)
    wall.deck(u-.122,u+.122,3.275,.58,.77,cream,14,down)
  }
  wall.signFace(sign('politicalFlowerStar'),1.94,.335,5.35,3.076,.366)
  wall.signFace(sign('politicalFlowerWord'),2.08,.336,5.35,2.756,.366)
  wall.fixture(3.51,7.43,2.563,2.609,.28,.57,tin)
  wall.ramp(3.08,8.08,.34,1.08,2.56,2.26,yellow)
  wall.fixture(3.08,8.08,2.13,2.27,1.051,1.092,yellowLight)
  wall.side(3.31,.11,2.18,-.04,.59,1,cream,44)
  wall.side(7.92,.12,2.16,-.05,.56,-1,cream,44)
  wall.signFace(sign('politicalFlowerSmall'),.47,.54,7.84,1.14,.35)
  if(glaze){
    storefrontFrame(wall,glaze,politicalFlower)
    flowerWindow(wall,glaze,sign)
  }
  const {obstacles}=politicalFlower.plan
  for(const {left,right,near,far} of obstacles) {
    wall.fixture(left,right,.15,.78,-far,-near,darkBrick,42)
  }
  for(const [i,[u,d,size]] of politicalFlowerBuckets.entries()) {
    flowerPot(batch,politicalFlower.point,u,d,ground(...politicalFlower.point(u,d))+.186,size,i)
  }
  for(const [i,[u,d,size]] of [[3.70,1.12,.34],[4.20,2.31,.28],[7.15,2.2,.32],[4.47,3.53,.34],[5.67,3.54,.30],[6.74,3.52,.39]].entries()) {
    flowerPot(batch,politicalFlower.point,u,d,base+.783,size,i+2)
  }
  wall.deck(3.60,7.71,2.50,-3.58,-3.42,cream,14,down)
}

function gachaMachines(wall:Wall,sign:Sign) {
  const {plan}=politicalGacha
  for(const [row,{left,right,near,far}] of plan.obstacles.entries()) {
    const span=Math.max(right-left,far-near)
    const along=(right-left)>=(far-near)
    const count=Math.max(1,Math.floor(span/.622)),pitch=span/count
    for(let index=0;index<count;index++) {
      const l=along ? left+index*pitch : left
      const r=along ? left+(index+1)*pitch-.042 : right-.022
      const from=along ? near : near+index*pitch
      const to=along ? far : near+(index+1)*pitch-.036
      const face=along ? wall.segment([r,-from],[l,-from]) :
        row===2 ? wall.segment([l,-from],[l,-to]) : wall.segment([r,-to],[r,-from])
      wall.fixture(l,r,.11,.18,-to,-from,frame,42)
      for(const level of [.18,1.02]) {
        wall.fixture(l,r,level,level+.84,-to,-from,machine,42)
        face.panel(.044,face.width-.046,level+.32,level+.762,bowl,.021,22)
        face.signFace(sign('politicalGachaCard'),face.width*.77,.263,face.width*.5,level+.556,.029)
        face.panel(.074,.162,level+.104,level+.207,dark,.026)
        face.round(face.width*.68,.055,level+.152,level+.247,.058,.053,tin,frame,6)
      }
    }
  }
  wall.deck(.81,6.23,2.478,-1.11,-.99,offWhite,14,down)
  wall.deck(.88,6.20,2.476,-3.34,-3.20,offWhite,14,down)
}

function gachaFacade(wall:Wall,glaze:GeometryBatch|undefined,sign:Sign) {
  const w=wall.width
  const {left,right}=politicalGacha.plan
  for(const [l,r] of [[0,left],[right,w]]) wall.surface(l,r,-.22,2.71,slate,0,21,8)
  wall.surface(0,w,2.67,3.32,slate,0,21,8)
  wall.fixture(0,w,3.27,3.61,-.049,.18,charcoal)
  wall.ramp(.025,w-.019,.16,.99,2.85,2.59,slate)
  wall.fixture(0,w,2.555,2.645,.960,1.058,offWhite,21)
  wall.fixture(w-2.66,w-.25,2.91,3.26,.06,.17,offWhite)
  wall.signFace(sign('politicalGachaBrand'),2.39,.17,w-1.455,3.135,.177)
  wall.signFace(sign('politicalGachaName'),2.38,.155,w-1.455,2.989,.178)
  if(glaze) storefrontFrame(wall,glaze,politicalGacha)
  wall.panel(3.62,6.43,.29,1.10,offWhite,.102)
  wall.signFace(sign('politicalGachaBrand'),2.71,.31,5.025,.865,.109)
  wall.signFace(sign('politicalGachaName'),2.67,.29,5.025,.53,.111)
  wall.panel(.655,1.985,1.52,2.0,offWhite,.124)
  wall.signFace(sign('politicalGachaBrand'),1.26,.208,1.32,1.871,.140)
  wall.signFace(sign('politicalGachaName'),1.26,.184,1.32,1.66,.141)
  gachaMachines(wall,sign)
}

export function politicalGateShopMesh(batch:GeometryBatch,glaze:GeometryBatch|undefined,geo:Geography,building:Building) {
  const [height,,,,name,[ring]]=building
  if(name===elimName && glaze) {
    elimMesh(batch,glaze,geo)
    return true
  }
  if(name!==politicalFlowerName && name!==politicalGachaName) return false
  const flowers=name===politicalFlowerName
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=(flowers ? politicalFlower : politicalGacha).base(ground)
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length ?? 0)
  const vertices=ring.filter((_,i)=>i%2===0).map((x,i)=>new Vector2(x,ring[i*2+1]))
  const rooftop=(i:number):Vertex=>[vertices[i].x,base+height,vertices[i].y]
  for(const [a,b,c] of ShapeUtils.triangulateShape(vertices,[])) {
    batch.tri(rooftop(a),rooftop(b),rooftop(c),flowers ? darkBrick : charcoal,up,21)
  }
  for(const [i,a] of vertices.entries()) {
    const b=vertices[(i+1)%vertices.length],w=a.distanceTo(b)
    const face=new Wall(batch,[a.x,base,a.y],[b.x,base,b.y],[(a.y-b.y)/w,0,(b.x-a.x)/w],height)
    if(i===0) {
      if(flowers) flowerFacade(batch,face,glaze,sign,base,ground)
      else gachaFacade(face,glaze,sign)
      continue
    }
    face.surface(0,w,-.84,height,flowers ? brick : slate,0,21,8)
    face.fixture(0,w,height-.16,height+.06,-.06,.078,flowers ? coping : charcoal,21)
    if(flowers) {
      if(i===4){
        face.fixture(.07,w-.08,3.83,5.55,0,.064,charcoal)
        face.signFace(sign('bamMono'),w*.48,1.63,w*.268,4.69,.079)
        face.signFace(sign('bamColor'),w*.466,1.63,w*.736,4.69,.079)
        windowBay(face,.12,w*.49,7.22,8.48)
        windowBay(face,w*.52,w-.12,7.22,8.48)
        face.fixture(.01,w,0,2.59,0,.064,charcoal)
        face.glass(.104,w-.1,.21,2.42,glass,1,.08,.115)
        continue
      }
      if(i===3){
        face.surface(.04,w-.03,0,2.63,offWhite,.017,21,1)
      }
      for(const y of [4.43,7.22]) {
        for(let u=.82;u+1.75<w;u+=3.08) windowBay(face,u,u+1.63,y,y+1.04)
      }
      if(i===1) {
        face.surface(.25,w-.30,0,1.59,cement,.055,21,1)
        face.fixture(.52,w-.66,2.30,2.71,0,.137,offWhite)
        face.signFace(sign('politicalTodam'),Math.min(5.8,w-1.38),.31,w*.49,2.507,.146)
      }
    }
  }
  return true
}
