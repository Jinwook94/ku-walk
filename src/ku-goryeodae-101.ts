import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  bongousseCounter, bongoussePlan, bongousseTables, goryeodae101Base, goryeodae101Depth, goryeodae101Out,
  goryeodae101Point, goryeodae101Roof, goryeodae101Width, totoTeaCounter, totoTeaPlan,
} from './ku-goryeodae-101-layout'
import { kuForecourtAggregate } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Sign=(key:Parameters<typeof anamSign>[0])=>number
type At=(u:number,d:number,h:number)=>Vertex
const ink=(v:string)=>new Color(v)
const plaster=ink('#e2dcce'), white=ink('#e5e1d7'), granite=ink('#ada59a')
const peach=ink('#ba846d'), red=ink('#734839'), trim=ink('#b8947c')
const black=ink('#2e3535'), steel=ink('#858d86'), glassTint=ink('#4f7775')
const pale=ink('#779a92'), stone=ink('#969489'), teaWall=ink('#d5c68d')
const teaGreen=ink('#507975'), yellow=ink('#d0ae48'), wood=ink('#776252')
const darkWood=ink('#5c4d43'), counterWhite=ink('#c4c9c9'), lamp=ink('#f2ebd4')
const up:[0,1,0]=[0,1,0], down:[0,-1,0]=[0,-1,0]

function room(wall:Wall,plan:typeof totoTeaPlan|typeof bongoussePlan,sides:Color,floor:Color,floorKind:number) {
  const {left,right,depth,soffit}=plan
  wall.deck(left,right,plan.floor,-depth,.15,floor,floorKind)
  wall.deck(left,right,soffit,-depth,.025,white,20,down)
  wall.side(left,plan.floor,soffit,-depth,.035,1,sides,20)
  wall.side(right,plan.floor,soffit,-depth,.035,-1,sides,20)
  wall.surface(left,right,plan.floor,soffit,sides,-depth,20)
}

function glassShop(wall:Wall,glazing:GeometryBatch|undefined,plan:typeof totoTeaPlan|typeof bongoussePlan,top:number) {
  const {left,right,floor,doorLeft,doorRight}=plan
  const panes=[[left,doorLeft],[doorRight,right]]
  for (const [l,r] of panes) {
    if(glazing) wall.translucentPane(glazing,l+.035,r-.035,floor+.079,top-.045,glassTint,.105,.25)
    else wall.glass(l+.035,r-.035,floor+.079,top-.045,glassTint,2,.105,.51)
    for(let u=l+1.12;u<r-.10;u+=1.12) wall.fixture(u-.020,u+.020,floor,top,.094,.143,steel,6)
  }
  for(const u of [left,doorLeft,doorRight,right]) wall.fixture(u-.042,u+.044,floor,top+.037,.076,.151,steel,6)
  wall.fixture(left,right,top-.04,top+.018,.040,.149,steel,6)
  wall.fixture(left,right,floor-.09,floor+.032,.018,.172,steel,6)
  // The sliding leaves park against the fixed storefront panes.
  for(const u of [doorLeft-.66,doorRight+.69]) {
    wall.fixture(u-.016,u+.016,floor+.028,top-.02,.134,.178,steel,6)
    wall.fixture(u-.030,u+.031,.94,1.32,.163,.228,steel,6)
  }
  wall.deck(doorLeft,doorRight,floor,-.012,.218,granite,kuForecourtAggregate)
  wall.ramp(doorLeft,doorRight,.212,.594,floor,floor-.101,granite)
}

function teaShop(batch:GeometryBatch,wall:Wall,glazing:GeometryBatch|undefined,at:At,sign:Sign) {
  const t=totoTeaPlan,c=totoTeaCounter
  room(wall,t,teaWall,stone,45)
  glassShop(wall,glazing,t,2.49)
  wall.fixture(.14,5.22,2.53,3.16,-.04,.151,white,20)
  wall.signFace(sign('totoTeaSign'),3.68,.57,3.08,2.855,.158)
  wall.shopAwning(.96,5.17,2.61,2.43,.49,plaster,white)
  wall.fixture(.25,2.75,.30,2.34,.10,.131,white,20)
  for(const [l,r] of [[.34,1.22],[1.32,2.67]]) {
    wall.signFace(sign('totoTeaMenu'),r-l,1.84,(l+r)*.5,1.27,.140)
  }
  wall.fixture(.15,.28,-.24,2.53,-.05,.15,granite,21,1)
  wall.fixture(4.99,5.24,-.26,2.58,-.05,.15,granite,21,1)
  wall.surface(t.left,t.right,.32,1.63,teaGreen,-t.depth+.019,20)
  wall.fixture(c.left,c.right,t.floor,1.01,-c.far,-c.near,counterWhite,20)
  wall.fixture(c.left-.041,c.right+.046,1.01,1.081,-c.far-.05,-c.near+.053,white,20)
  const longSide=wall.segment([c.left,-c.far],[c.left,-c.near])
  longSide.signFace(sign('totoTeaSign'),.76,.30,1.53,.55,-.007,false,true)
  wall.fixture(4.02,4.38,1.11,1.49,-2.81,-2.59,white,20)
  wall.panel(4.06,4.34,1.16,1.45,black,-2.577,6)
  wall.fixture(3.97,4.48,1.04,1.11,-2.85,-2.46,steel,6)
  for(const u of [3.74,3.92,4.11,4.31,4.56]) {
    tube(batch,at(u,4.33,1.09),at(u,4.33,1.44),.059,white,.073,15)
  }
  wall.fixture(c.right-.53,c.right-.11,1.06,1.48,-4.98,-4.56,teaGreen,20)
  const notes=wall.segment([t.left+.027,-4.94],[t.left+.027,-1.14])
  notes.signFace(sign('totoTeaNotes'),3.64,1.35,notes.width*.5,1.39,.016)
  wall.fixture(.29,.57,t.floor,.57,-4.21,-1.84,wood,20)
  wall.deck(1.75,2.49,t.soffit-.015,-3.40,-2.77,lamp,19,down)
  for(const [u,d] of [[.65,2.73],[4.65,3.61]]) wall.deck(u-.047,u+.047,t.soffit-.025,-d-.81,-d+.81,white,19,down)
}

function burgerShop(batch:GeometryBatch,wall:Wall,glazing:GeometryBatch|undefined,at:At,sign:Sign) {
  const b=bongoussePlan,c=bongousseCounter
  room(wall,b,yellow,darkWood,kuForecourtAggregate)
  glassShop(wall,glazing,b,2.42)
  wall.fixture(5.36,11.46,2.42,2.64,-.051,.132,black,20)
  wall.fixture(5.36,11.46,2.64,3.31,-.036,.131,granite,21,1)
  wall.signFace(sign('bongousseSign'),5.88,.67,8.43,2.982,.154)
  wall.signFace(sign('bongousseBranch'),.80,.145,10.65,2.529,.143)
  wall.fixture(5.24,5.46,-.23,2.50,-.06,.15,granite,21,1)
  wall.fixture(11.42,11.52,-.23,2.52,-.06,.16,granite,21,1)
  wall.panel(b.doorRight,b.right,1.17,1.276,white,.139,6)
  for(const u of [7.91,8.92,9.94,10.92]) wall.signFace(sign('bongousseDoor'),.82,.093,u,1.222,.148)
  for(const u of [6.10,8.69,10.72]) {
    tube(batch,at(u,-.152,3.07),at(u,-.367,3.37),.019,steel)
    tube(batch,at(u,-.364,3.313),at(u,-.364,3.30),.071,lamp,.076,8)
  }

  for(const [i,box] of bongousseTables.entries()) {
    const u=(box.left+box.right)*.5,d=(box.near+box.far)*.5
    const near=d-.39,far=d+.39
    wall.fixture(box.left,box.right,.766,.814,-far,-near,black,20)
    for(const x of [box.left+.075,box.right-.071]) for(const z of [near+.05,far-.05]) {
      wall.fixture(x-.019,x+.019,b.floor,.77,-z-.022,-z+.022,steel,6)
    }
    for(const facing of [-1,1]) {
      const z=d+facing*.50
      const seats=i>2?[u]:[u-.32,u+.32]
      for(const x of seats) {
        wall.fixture(x-.211,x+.211,.567,.637,-z-.19,-z+.19,yellow,20)
        wall.fixture(x-.21,x+.21,.625,.995,-z-facing*.19-.026,-z-facing*.19+.026,yellow,20)
        for(const side of [-1,1]) for(const offset of [-.14,.14]) {
          const feet=x+.174*side
          wall.fixture(feet-.012,feet+.012,b.floor,.574,-z+offset-.014,-z+offset+.014,steel,6)
        }
      }
    }
  }
  wall.fixture(c.left,c.right,b.floor,1.06,-c.far,-c.near,yellow,20)
  wall.fixture(c.left-.034,c.right+.036,1.06,1.125,-c.far-.046,-c.near+.040,black,20)
  wall.fixture(9.63,10.06,1.12,1.51,-8.25,-8.16,black,20)
  wall.signFace(sign('bongousseOrder'),1.13,.24,8.09,1.843,-8.11)
  wall.fixture(5.53,6.19,b.floor,2.15,-8.91,-7.86,white,20)
  wall.glass(5.59,6.13,.41,2.01,pale,1,-7.841,.28)
  for(const y of [.75,1.11,1.48,1.81]) wall.fixture(5.61,6.11,y,y+.027,-8.67,-7.89,white,6)
  for(const d of [1.28,2.67,4.18,5.70,7.22]) for(const u of [6.33,8.66,10.96]) {
    tube(batch,at(u,d,b.soffit-.024),at(u,d,b.soffit-.011),.076,lamp,.076,18)
  }
  for(const d of [2.67,5.85]) wall.deck(b.left,b.right,b.soffit-.10,-d-.11,-d+.12,white,20,down)
}

function upperShell(batch:GeometryBatch,at:At) {
  const roof=goryeodae101Roof, depth=goryeodae101Depth
  const outline=[[3.39,1.77],[10.71,1.77],[11.02,1.86],[11.26,2.06],[11.41,2.36],
    [11.46,2.72],[11.46,depth-.72],[3.38,depth-.72]] as const
  const ring=outline.map(([u,d])=>new Vector2(...goryeodae101Point(u,d)))
  for(const [a,b,c] of ShapeUtils.triangulateShape(ring,[])) {
    const p=(i:number):Vertex=>at(outline[i][0],outline[i][1],roof-.045)
    batch.tri(p(a),p(b),p(c),trim,up,20)
  }
  for(const [i,p] of outline.entries()) {
    const next=outline[(i+1)%outline.length],a=at(p[0],p[1],0),b=at(next[0],next[1],0)
    const dx=b[0]-a[0],dz=b[2]-a[2],span=Math.hypot(dx,dz)
    const face=new Wall(batch,a,b,[-dz/span,0,dx/span],roof)
    face.surface(0,span,3.18,roof,peach,0,21,1)
    face.fixture(-.035,span+.035,roof-.131,roof+.019,-.04,.132,red,6)
    for(const y of [3.25,5.52,8.16,10.82]) face.fixture(0,span,y-.051,y+.061,-.029,.065,red,21,1)
    for(const [row,y] of [3.53,5.91,8.53].entries()) {
      if(i===0 || (i>0 && i<=5)) {
        const l=i===0?.14:0,r=i===0?span-.024:span
        face.glass(l,r,y,y+1.90,i>0?pale:glassTint,2,.032,.64)
        face.fixture(l,r,y-.052,y+.014,.029,.091,black,6)
        if(i===0 || i===5) for(let u=l+.04;u<r;u+=.781) {
          face.fixture(u-.019,u+.019,y,y+1.90,.031,.084,black,6)
          if(row<2) {
            for(let n=1;n<=4;n++) face.surface(u+.04,Math.min(r,u+.65),y+n*.067,y+n*.067+.018,pale,.060,6)
          }
        }
      }
      if(i===7) {
        for(const u of [1.49,5.13,8.91]) {
          face.fixture(u-.025,u+1.17,y-.04,y+1.62,-.02,.226,red,21,1)
          face.glass(u+.04,u+1.10,y,y+1.52,pale,2,.228,.5)
          face.fixture(u+.55,u+.59,y+.03,y+1.47,.230,.263,black,6)
        }
        if(row>0) {
          face.fixture(1.79,2.50,y+.06,y+.70,.25,.531,white,20)
          face.disc(2.17,y+.37,.545,.202,steel)
        }
      }
    }
    if(i===0) {
      for(const u of [1.58,4.32]) face.glass(u,u+1.13,12.32,12.72,blueUpper,1,.024,.52)
    } else if(i===7) {
      face.glass(1.60,2.69,11.38,12.75,pale,2,.23,.5)
      face.fixture(1.56,2.74,11.33,11.42,.02,.28,red,6)
      for(const u of [.34,span-.79]) face.fixture(u-.036,u+.036,3.39,roof-.34,.03,.112,red,6)
    }
  }
}

const blueUpper=ink('#67817e')

export function drawGoryeodae101(batch:GeometryBatch,glazing:GeometryBatch|undefined,geo:Geography) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z), base=goryeodae101Base(ground), w=goryeodae101Width
  const at:At=(u,d,y)=>{
    const [x,z]=goryeodae101Point(u,d)
    return [x,base+y,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),[...goryeodae101Out],goryeodae101Roof)
  const sign:Sign=key=>anamSign(key,geo.data.storefronts?.length ?? 0)
  wall.deck(0,w,3.32,-goryeodae101Depth,.055,granite,20)
  for(const face of [wall.segment([0,0],[0,-goryeodae101Depth]),
    wall.segment([w,-goryeodae101Depth],[w,0]),wall.segment([w,-goryeodae101Depth],[0,-goryeodae101Depth])]) {
    face.surface(0,face.width,-.67,3.32,granite,0,21,1)
  }
  for(const [l,r] of [[0,.24],[5.13,5.48],[11.44,w]]) wall.surface(l,r,-.54,3.33,granite,.007,21,1)
  wall.fixture(w-.72,w-.052,.18,2.46,.017,.119,white,20)
  wall.glass(w-.60,w-.16,1.04,2.24,glassTint,2,.129,.38)
  wall.fixture(w-.63,w-.576,.98,1.33,.152,.191,steel,6)
  teaShop(batch,wall,glazing,at,sign)
  burgerShop(batch,wall,glazing,at,sign)
  upperShell(batch,at)
}
