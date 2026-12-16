import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { anamSign } from './anam-signs'
import { hanaPlazaNormal, hanaPlazaPoint } from './ku-hana-plaza-layout'
import { hanaGsBase, hanaGsDoor, hanaGsWall, hanaRearPortal, hanaRearFloor } from './ku-hana-gs-layout'

const ashlar=new Color('#a9a39c'),trim=new Color('#b9b3ab'),smooth=new Color('#adaaa9')
const recess=new Color('#6b6660'),aluminium=new Color('#8c8b84'),dark=new Color('#363737')
const sky=new Color('#779397'),frost=new Color('#91a6a1'),blind=new Color('#9d9a88')
const inside=new Color('#4d5557'),green=new Color('#146e63'),white=new Color('#d4d7d1')
const rough=9.35

// Naver rQb-3cp_aOOi4geiduHOeA, September 2026. The two tall eastern
// lights are paired; a single lancet terminates the opposite end.
function vent(wall:Wall,x:number,y:number,width:number) {
  wall.surface(x,x+width,y,y+.34,dark,.086,6)
  for(let i=0;i<5;i++) wall.surface(x,x+width,y+.062*i,y+.062*i+.024,aluminium,.098,6)
}

function tallWindow(wall:Wall,u:number,grille:boolean) {
  const w=.61,spring=8.94,low=3.67
  wall.surface(u-w-.05,u+w+.05,low,spring,recess,.027,6)
  wall.surface(u-w,u+w,low,spring,sky,.046,22,1.62)
  const crown=(t:number)=>spring+.81*Math.pow(Math.max(0,1-Math.abs(t)**1.53),.62)
  for(let i=0;i<14;i++) {
    const t=i/7-1,a=u+t*w,b=a+w/7,h=crown(t),k=crown(t+1/7)
    wall.face([[a,spring],[b,spring],[b,k],[a,h]],.046,sky,22,1.62)
    wall.face([[a,h],[b,k],[u+(b-u)*1.19,k+.11],[u+(a-u)*1.19,h+.11]],.144,trim,21)
  }
  for(const side of [-1,1]) {
    const x=u+side*(w+.07)
    wall.fixture(x-.065,x+.065,low,spring+.11,.01,.151,trim,21)
  }
  for(const h of [4.47,5.28,5.66,6.47,7.26,8.06,8.88]) {
    wall.surface(u-w,u+w,h,h+.047,aluminium,.075,6)
  }
  wall.surface(u-.028,u+.028,low,spring+.76,aluminium,.08,6)
  if(grille) {
    vent(wall,u-w+.02,5.32,w-.055)
    vent(wall,u+.035,5.32,w-.055)
  } else {
    wall.surface(u+.04,u+w-.02,3.72,4.44,inside,.082,6)
    wall.surface(u+.04,u+w-.02,4.15,4.44,dark,.083,6)
  }
}

function pane(wall:Wall,u:number,y:number,h:number,level:number,slot:number) {
  const w=level===1?.86:.91
  wall.surface(u-w-.026,u+w+.026,y-.04,y+h+.06,recess,.025,6)
  wall.surface(u-w,u+w,y,y+h,level===3?inside:frost,.046,22,1.62)
  if(level===1) {
    for(let j=0;j<8;j++) {
      const edge=u-w+.028+j*.195
      wall.surface(edge,edge+.166,y+.04,y+h-.05,j%3===0?sky:frost,.052,22,1.58)
    }
    wall.surface(u-w,u+w,y+h*.49,y+h*.49+.048,green,.10,6)
  }
  for(const side of [-1,1]) {
    const x=u+side*(w+.068)
    wall.fixture(x-.064,x+.064,y-.04,y+h+.04,.006,.164,trim,21)
  }
  wall.fixture(u-w-.13,u+w+.13,y+h,y+h+.11,0,.184,trim,21)
  wall.fixture(u-w-.14,u+w+.14,y-.09,y,.01,.21,trim,21)
  if(level===3) {
    // Vertical blinds behind the upper guard rails; dark open transoms below.
    wall.surface(u-w,u+w,y+.86,y+h,blind,.052,6)
    for(let j=-12;j<=12;j++) wall.surface(u+j*.07,u+j*.07+.021,y+.86,y+h,recess,.059,6)
    for(let j=-10;j<=10;j++) wall.surface(u+j*.085,u+j*.085+.024,y+.46,y+1.13,dark,.126,6)
    for(const z of [.45,1.12]) wall.fixture(u-w,u+w,y+z,y+z+.046,.108,.15,dark)
    if(slot!==3) wall.surface(u-w+.04,u-.046,y+.03,y+.44,dark,.066,6)
  } else if(slot===2 || slot===4) {
    vent(wall,u-w+.03,y+h-.39,w-.064)
  }
  for(const x of [u-w,u,u+w]) wall.surface(x-.024,x+.024,y,y+h,aluminium,.081,6)
  for(const t of level===3?[.24,.58]:level===2?[.34,.68]:[.23,.49]) {
    wall.surface(u-w,u+w,y+t*h,y+t*h+.039,aluminium,.082,6)
  }
}

function parapet(wall:Wall,left:number,right:number,y:number,n:number) {
  const stride=(right-left)/n
  wall.fixture(left,right,y-.17,y+.15,-.19,.2,trim,21)
  for(let i=0;i<n;i++) {
    const u=left+i*stride
    wall.fixture(u,u+stride*.69,y+.12,y+.51,-.19,.14,ashlar,21,rough)
    wall.fixture(u-.024,u+stride*.69+.024,y+.49,y+.55,-.22,.17,trim,21)
  }
}

export function drawHanaCampusWall(batch:GeometryBatch,glazing:GeometryBatch|undefined,base:number,eave:number,
  ground:(x:number,z:number)=>number,signOffset:number) {
  const a=hanaPlazaPoint(0,hanaGsWall),b=hanaPlazaPoint(23.03,hanaGsWall)
  const normal:Normal=[-hanaPlazaNormal[0],0,-hanaPlazaNormal[2]]
  const make=(target:GeometryBatch)=>new Wall(target,[a[0],base,a[1]],[b[0],base,b[1]],normal,eave)
  const wall=make(batch),transparent=make(glazing ?? batch)
  const shopFloor=hanaGsBase(ground)-base
  const floor=hanaRearFloor(ground)-base
  const {left,right,depth}=hanaRearPortal
  wall.surface(0,wall.width,3.42,eave,ashlar,0,21,rough)
  wall.surface(0,left,-2.86,3.42,ashlar,0,21,rough)
  wall.surface(5.83,left,.06,3.36,smooth,.016,21)
  wall.surface(0,6.31,9.98,10.22,trim,.035,21)
  wall.surface(right,hanaGsDoor.left,-2.86,3.42,smooth,0,21)
  wall.surface(hanaGsDoor.right,wall.width,-2.86,3.42,smooth,0,21)
  wall.surface(hanaGsDoor.left,hanaGsDoor.right,shopFloor+2.72,3.42,smooth,0,21)
  wall.surface(left,right,-2.86,floor,trim,0,21)
  wall.surface(left,right,floor+2.36,3.42,smooth,0,21)
  wall.fixture(0,wall.width,3.34,3.51,-.04,.24,trim,21)
  wall.fixture(0,wall.width,9.97,10.12,-.04,.18,trim,21)
  for(const u of [1.83,4.71,21.64]) tallWindow(wall,u,u===4.71)
  for(const [i,u] of [7.73,10.51,13.29,16.07,18.85].entries()) {
    pane(wall,u,3.68,2.01,2,i)
    pane(wall,u,7.09,2.14,3,i)
    if(i) pane(wall,u,.18,2.79,1,i)
  }
  pane(wall,21.66,.76,1.84,1,4)
  for(const u of [9.13,11.91,14.69,17.47]) {
    wall.fixture(u-.196,u+.196,.048,9.62,-.022,.265,ashlar,21,rough)
    wall.fixture(u-.238,u+.238,9.53,9.79,-.06,.348,trim,21)
    wall.fixture(u-.239,u+.239,3.28,3.48,-.055,.34,trim,21)
  }
  // Five actual openings under the raised parapet rather than painted slits.
  wall.fixture(0,6.36,eave-.22,eave+.09,-.31,.18,trim,21)
  for(let i=0;i<6;i++) {
    const u=i*1.123
    wall.fixture(u,u+.739,eave+.09,eave+.66,-.27,.15,ashlar,21,rough)
  }
  wall.fixture(0,6.36,eave+.66,eave+1.18,-.27,.15,ashlar,21,rough)
  parapet(wall,0,6.36,eave+1.18,7)
  parapet(wall,6.36,20.16,eave,5)
  wall.fixture(20.16,wall.width,eave-.04,eave+.18,-.19,.19,ashlar,21,rough)
  parapet(wall,20.16,wall.width,eave+.21,3)

  wall.deck(left,right,floor,-depth,0,smooth,45)
  wall.deck(left,right,floor+2.36,-depth,.01,white,6,[0,-1,0])
  for(const x of [left,right]) {
    wall.side(x,floor,floor+2.36,-depth,0,x===left?1:-1,inside,21)
    wall.fixture(x-.041,x+.041,floor,floor+2.36,-.065,.045,aluminium)
  }
  wall.surface(left,right,floor,floor+2.36,inside,-depth,6)
  wall.glass(left+.08,right-.08,floor+.07,floor+2.18,sky,1,-depth+.035,1.62)
  wall.deck(left+.36,right-.36,floor+2.32,-depth+.16,-depth+.38,white,14,[0,-1,0])
  wall.surface(left,right,floor+2.03,floor+2.36,sky,.016,22,1.62)
  wall.fixture(left,right,floor+1.99,floor+2.04,-.02,.061,aluminium)
  const slide=left+hanaRearPortal.slide
  transparent.surface(left,slide,floor+.04,floor+1.99,sky,.019,38,.16)
  wall.fixture(slide-.024,slide+.024,floor,floor+2.01,-.025,.041,aluminium)
  wall.fixture(slide-.11,slide-.085,floor+.8,floor+1.19,.04,.099,dark)
  wall.fixture(left-.28,left+.27,floor,floor+1.36,.22,.32,green)
  wall.signFace(anamSign('hanaPlazaBank',signOffset),.51,.088,left,floor+1.17,.327)
  wall.fixture(left-.33,left+.32,floor,floor+.06,.13,.41,dark)
  for(const h of [.38,.64,.89]) wall.surface(left-.16,left+.19,floor+h,floor+h+.021,white,.334,6)
  for(const x of [left-.65,left-.43]) {
    wall.round(x,.25,floor,floor+.19,.083,.107,white)
    wall.round(x,.25,floor+.19,floor+.35,.088,.055,green)
  }
}
