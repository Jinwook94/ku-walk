import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { geumgangJeonju } from './naks-shop-layout'

const orange=new Color('#df9230')
const brick=new Color('#987b68')
const ivory=new Color('#d9d4c7')
const stone=new Color('#b1a297')
const cream=new Color('#bfb09a')
const ceilingPanel=new Color('#acaa9f')
const gray=new Color('#948f86')
const glass=new Color('#78837a')
const coal=new Color('#292b29')
const timber=new Color('#715340')
const chair=new Color('#be9f6b')
const red=new Color('#a83d40')
const down:Normal=[0,-1,0]

function momsTouch(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,left=w*.096,right=w*.973,floor=3.98,ceiling=5.78
  wall.fixture(left,right,5.79,6.73,-.03,.32,orange,21,.23)
  wall.naksSign('naksGeumgangMoms',offset,(left+right)*.5,6.25,.352)
  wall.naksSign('naksGeumgangAddress',offset,right-.52,5.96,.353)
  wall.fixture(left,right,3.85,4.018,-.10,.158,ivory)
  wall.fixture(left,right,ceiling-.02,ceiling+.055,-.08,.172,ivory)
  for(const [a,b] of [[.110,.341],[.367,.641],[.674,.935]]) {
    const l=w*a,r=w*b
    if(glazing) wall.translucentPane(glazing,l+.035,r-.028,floor+.046,ceiling-.042,glass,.11,.28)
    else wall.surface(l+.035,r-.028,floor+.046,ceiling-.042,glass,.113,22,.55)
    wall.fixture(l-.045,l+.045,floor,ceiling,-.07,.151,ivory)
    wall.fixture(r-.043,r+.040,floor,ceiling,-.07,.151,ivory)
    for(let u=l+.35;u<r-.22;u+=.53) {
      wall.fixture(u-.16,u+.16,floor+.26,floor+.31,-.72,-.40,chair,42)
      for(const x of [u-.137,u+.137]) {
        wall.fixture(x-.014,x+.014,floor+.07,floor+.63,-.441,-.414,chair,42)
      }
      wall.surface(u-.151,u+.15,floor+.52,floor+.59,chair,-.412,42)
    }
  }
  for(const [l,r] of [[left,w*.110],[w*.341,w*.367],[w*.641,w*.674],[w*.935,right]]) {
    wall.fixture(l,r,floor,ceiling,-.054,.109,orange,21,.33)
  }
  wall.deck(left,right,floor,-4.55,.09,gray,42)
  wall.deck(left,right,ceiling,-4.55,.09,ceilingPanel,42,down)
  wall.surface(left,right,floor,ceiling,cream,-4.55,42)
  wall.side(left,floor,ceiling,-4.55,0,1,ivory,42)
  wall.side(right,floor,ceiling,-4.55,0,-1,ivory,42)
  for(let u=left+1.10;u<right-.7;u+=2.25) {
    wall.round(u,-1.67,ceiling-.073,ceiling-.015,.195,.23,coal)
    wall.deck(u-.114,u+.114,ceiling-.078,-1.80,-1.54,ivory,34,down)
  }
}

export function geumgangRestaurants(wall:Wall,offset:number,glazing?:GeometryBatch) {
  momsTouch(wall,offset,glazing)
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,soffit,depth,landing,tables,counter,kitchen}=geumgangJeonju
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const header=2.54
  wall.panel(w*.097,w*.973,3.02,3.93,coal,.285)
  wall.naksSign('naksGeumgangJeonju',offset,w*.544,3.50,.320)
  wall.shopAwning(w*.096,w*.976,3.045,2.73,1.10,red,new Color('#bd5859'))
  wall.fixture(0,.28,0,3.91,-.10,.045,brick,23,.42)
  wall.fixture(.28,l-.18,2.82,4.00,-.10,.045,brick,23,.42)
  wall.fixture(l-.18,l,0,3.91,-.10,.045,brick,23,.42)
  wall.entrance(.28,l-.18,.22,2.82,1.03,coal,stone)
  wall.naksSign('naksGeumgangMomsEntry',offset,l*.51,2.64,.065)
  wall.fixture(l-.06,l+.01,.18,3.04,-.086,.143,brick)
  wall.fixture(a,b,header-.025,header+.027,-.041,.12,stone)
  wall.fixture(l,r,soffit-.09,soffit,-.096,.27,coal)
  wall.surface(l,r,header+.025,soffit-.09,glass,-.045,22,.52)
  for(let x=l+.43;x<r-.14;x+=1.30) wall.deck(x-.067,x+.066,soffit-.093,.192,.257,ivory,34,down)

  wall.deck(l,r,floor,-depth,landing.depth,timber,42)
  wall.ramp(a-.23,b+.23,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,stone)
  wall.fixture(l,a-.23,.083,floor,landing.depth-.022,landing.depth+.004,timber)
  wall.fixture(b+.23,r,.083,floor,landing.depth-.022,landing.depth+.004,timber)
  for(const [low,high] of [[l,a],[b,r]]) {
    const panels=Math.max(1,Math.round((high-low)/1.38))
    const pane=(high-low)/panels
    for(let i=0;i<panels;i++) {
      const x=low+pane*i,end=x+pane
      if(glazing) wall.translucentPane(glazing,x+.031,end-.031,floor+.18,header,glass,.066,.32)
      else wall.surface(x+.031,end-.031,floor+.18,header,glass,.068,22,.46)
      wall.fixture(x-.020,x+.021,floor,header,-.04,.097,gray)
    }
    wall.fixture(high-.023,high+.022,floor,header,-.04,.10,gray)
    wall.fixture(low,high,floor+.011,floor+.179,-.041,.091,coal)
  }
  wall.side(b+.024,floor+.06,header-.052,-.82,.063,-1,glass,22,.42)
  for(const y of [floor+.043,header-.037]) wall.fixture(b+.008,b+.06,y-.019,y+.018,-.84,.084,gray)
  wall.fixture(b+.007,b+.073,floor+.69,floor+1.14,-.804,-.757,gray)
  wall.naksSign('naksGeumgangMenu',offset,w*.616,1.29,.141)
  wall.naksSign('naksGeumgangPrice',offset,w*.811,1.99,.141)
  wall.naksSign('naksGeumgangOpen',offset,w*.222,2.145,.114)

  wall.surface(l,r,floor,soffit,cream,-depth,42)
  wall.side(l,floor,soffit,-depth,0,1,cream,42)
  wall.side(r,floor,soffit,-depth,0,-1,cream,42)
  wall.deck(l,r,soffit,-depth,.06,ceilingPanel,42,down)
  wall.surface(l,r,floor,1.20,timber,-depth+.021,42)
  wall.side(l+.021,floor,1.20,-depth,0,1,timber,42)
  wall.side(r-.021,floor,1.20,-depth,0,-1,timber,42)
  for(const d of [-1.61,-4.08,-6.59]) {
    for(const u of [w*.26,w*.51,w*.80]) {
      wall.deck(u-.19,u+.19,soffit-.013,d-.23,d+.23,gray,6,down)
      wall.deck(u-.141,u+.141,soffit-.017,d-.181,d+.181,ivory,34,down)
    }
  }
  for(const {left,right,near,far} of tables) {
    const l=w*left,r=w*right,u=(l+r)*.5,d=-(near+far)*.5
    wall.fixture(l+.24,r-.24,floor+.71,floor+.77,d-.29,d+.29,timber,42)
    for(const x of [l+.27,r-.27]) wall.fixture(x-.026,x+.026,floor+.02,floor+.72,d-.14,d+.14,coal)
    for(const direction of [-1,1]) {
      const z=d+direction*.39
      wall.fixture(u-.26,u+.26,floor+.415,floor+.49,z-.24,z+.24,coal,42)
      wall.fixture(u-.26,u+.26,floor+.48,floor+.89,z+direction*.18-.026,z+direction*.18+.026,timber,42)
    }
  }
  wall.fixture(w*counter.left,w*counter.right,floor,1.14,-counter.far,-counter.near,timber,42)
  wall.fixture(w*kitchen.left,w*kitchen.right,floor,2.66,-kitchen.far,-kitchen.near,cream,42)
}
