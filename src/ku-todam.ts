import { Color } from 'three'
import type { GeometryBatch,Vertex } from './meshes'
import type { Wall } from './gwanak-facades'
import type { anamSign } from './anam-signs'
import { drawClippedCrown } from './ku-library-walk'
import { tube } from './traffic-fixtures'
import { shopLevel as floor,sunny,sunnyBoard,sunnyPots,sunnyPosts,todamPoint,todamStair as stair,todamDrop,todamRoom as room,todamTables } from './ku-todam-layout'

type Sign=(k:Parameters<typeof anamSign>[0])=>number
const c=(s:string)=>new Color(s)
const wall=c('#d2c9b7'),white=c('#f2e7d3'),stone=c('#a0998f'),tile=c('#736960'),wood=c('#77462e')
const ash=c('#383538'),black=c('#1f1f20'),metal=c('#aba9a3'),gold=c('#efb750'),lamp=c('#ffe8b9')
const brick=c('#884939'),glass=c('#475551'),leaf=c('#426131'),cream=c('#ddc69f')
const soil=c('#392e25'),earth=c('#9e7150'),sage=c('#8e9881'),pot=c('#584539')

function basement(w:Wall,sign:Sign){
  const {left:l,right:r,start,count,run,rise}=stair
  const {near,far,left,right}=room
  const low=floor-todamDrop(near)
  w.deck(l,r,floor,-start,.01,tile,21)
  w.deck(l,r,2.43,-near,0,wall,6,[0,-1,0])
  for(const u of [l-.055,r])w.fixture(u,u+.055,low,2.44,-near,0,wall)
  for(let i=0;i<count;i++){
    const d=start+i*run,y=floor-(i+1)*rise
    w.fixture(l,r,low-.05,y,-d-run,-d,tile,21)
    w.deck(l,r,y+.004,-d-.047,-d,metal,6)
    if(i%4===0)for(const x of [l+.065,r-.065])w.round(x,-d,y,y+.92,.018,.018,metal)
  }
  const last=start+count*run
  for(const u of [l+.065,r-.065])w.stairRail(u,-start,-last,floor+.89,low+.89,metal)
  w.deck(l,r,low,-near,-last,tile,21)
  w.fixture(l,r,low+2.25,2.44,-near,-near+.09,wood)
  w.signFace(sign('todamSmall'),1.26,.33,(l+r)/2,low+2.49,-near+.101)
  for(const d of [1.53,3.12,4.82]){
    const side=w.segment([r,-d-.46],[r,-d+.46])
    side.signFace(sign('todamMenu'),1.29,.53,.46,floor+1.32-todamDrop(d),-.024,true,true)
    w.fixture(l+.25,r-.25,2.37,2.43,-d-.16,-d,white)
    w.deck(l+.28,r-.28,2.36,-d-.145,-d-.014,lamp,14,[0,-1,0])
  }
  const f=w.raisedBy(low)
  f.deck(left,right,0,-far,-near,stone,45)
  for(let u=left+.4;u<right;u+=.45)f.deck(u,u+.007,.002,-far,-near,tile,6)
  for(let d=near;d<far;d+=.45)f.deck(left,right,.002,-d-.007,-d,tile,6)
  f.deck(left,right,2.53,-far,-near,white,6,[0,-1,0])
  f.fixture(left,right,0,2.54,-far-.1,-far,wall)
  for(const u of [left-.06,right])f.fixture(u,u+.06,0,2.54,-far,-near,wall)
  for(const [a,b] of [[left,l],[r,right]])f.fixture(a,b,0,2.54,-near,-near+.06,wood)
  f.fixture(left,right,0,.93,-far,-far+.55,wood)
  f.fixture(left,right,.93,1,-far,-far+.59,black)
  for(const u of [.21,1.21,3.45,4.52]){
    f.fixture(u-.28,u+.28,1.04,1.08,-far+.14,-far+.48,earth)
    for(const a of [u-.14,u,u+.14]){
      for(let k=0;k<4;k++)f.round(a,-far+.31,1.08+k*.052,1.14+k*.052,.044,.068,white)
    }
  }
  f.fixture(1.34,3.17,1.48,2.07,-far,-far+.014,wood)
  f.signFace(sign('todamSmall'),1.68,.45,2.25,1.78,-far+.025)
  for(const u of [.46,4.1])f.signFace(sign('todamMenu'),1.22,.53,u,1.72,-far+.04,true)
  for(const [u,d] of todamTables){
    f.fixture(u-.42,u+.42,.71,.79,-d-.38,-d+.38,earth)
    f.fixture(u-.4,u+.4,.66,.715,-d-.36,-d+.36,pot)
    for(let i=0;i<6;i++)f.deck(u-.41,u+.41,.791,-d-.35+i*.12,-d-.347+i*.12,pot,6)
    f.round(u,-d,1.906,1.934,.117,.117,lamp,lamp,14)
    f.deck(u-.14,u+.14,1.906,-d-.09,-d+.09,lamp,14,[0,-1,0])
    f.round(u,-d,.01,.71,.13,.058,ash)
    f.round(u,-d,.79,.806,.166,.166,metal)
    f.round(u,-d,.81,.938,.12,.165,black)
    f.round(u,-d,.935,.944,.143,.143,brick)
    for(const a of [u-.61,u+.61]){
      f.round(a,-d,.01,.43,.14,.054,ash)
      f.round(a,-d,.43,.49,.171,.171,pot)
      f.round((a+u)/2,-d,.79,.853,.059,.095,white)
    }
    f.round(u,-d,2.05,2.54,.013,.013,black)
    f.round(u,-d,1.91,2.08,.196,.057,lamp)
  }
}

function roastery(w:Wall,g:GeometryBatch,sign:Sign){
  const {left,right,depth}=sunny
  w.deck(left,right,floor,-depth,0,tile,45)
  w.deck(left,right,2.51,-depth,0,wall,6,[0,-1,0])
  w.fixture(left-.054,left,floor,2.52,-depth,0,ash)
  w.fixture(right,right+.044,floor,2.52,-depth,0,wood)
  w.fixture(left,right,floor,2.52,-depth-.05,-depth,brick,21,9.39)
  for(const x of [left,.185,1.282,1.445])w.fixture(x,x+.04,0,2.46,-.1,.055,wood)
  w.translucentPane(g,.22,1.28,2.12,2.43,glass,.02,.27)
  w.fixture(left,right,2.1,2.16,-.055,.05,wood)
  for(let i=0;i<2;i++){
    const x=.235+i*.529
    w.fixture(x,x+.504,1.903,2.104,-.016,.024,white)
    for(let j=1;j<6;j++)w.surface(x+j*.081,x+j*.081+.006,1.903,2.1,stone,.027,6)
  }
  const door=w.segment([1.28,.786],[1.28,0])
  door.fixture(0,.786,.09,2.1,-.039,.04,wood)
  for(const side of [-1,1]){
    door.fixture(.09,.135,.88,1.31,side<0?-.103:.042,side<0?-.04:.101,metal)
    door.signFace(sign('sunnyMenu'),.69,.29,.42,1.55,side*.049,true,side<0)
  }
  w.fixture(.08,.54,floor,.98,-3.93,-1.37,wood)
  w.fixture(left,right,floor,.98,-4.6,-3.93,wood)
  w.fixture(left,right,.98,1.042,-4.65,-3.91,black)
  w.fixture(.3,1.24,1.043,1.59,-4.49,-4.08,metal)
  w.surface(.34,1.2,1.134,1.428,ash,-4.07,6)
  for(const x of [.47,.78,1.08]){
    w.round(x,-4.008,1.05,1.19,.057,.073,white)
    w.round(x,-4.14,1.59,1.711,.066,.086,white)
    w.disc(x,1.51,-4.065,.038,black)
  }
  for(const d of [1.76,2.43,3.12]){
    w.round(.31,-d,.98,1.199,.114,.114,ash)
    w.round(.31,-d,1.2,1.36,.085,.056,metal)
    w.round(.31,-d,1.37,1.56,.052,.121,glass)
    w.round(.88,-d,2.19,2.52,.01,.01,black)
    w.round(.88,-d,2.05,2.19,.122,.027,lamp)
  }
  w.signFace(sign('sunnyMenu'),1.91,.34,1.52,1.179,.094,true)
}

function terrace(w:Wall,b:GeometryBatch,sign:Sign,base:number){
  const at=(u:number,d:number,y:number):Vertex=>{const [x,z]=todamPoint(u,d);return [x,base+y,z]}
  w.fixture(-2.06,3.07,-.185,floor,0,1.74,stone,21)
  w.deck(.04,3.06,floor+.002,1.65,1.74,tile,6)
  for(let d=.36;d<1.71;d+=.42)w.deck(.04,3.06,floor+.004,d,d+.009,tile,6)
  w.deck(-2.05,.04,floor+.021,-.53,1.739,leaf,20)
  for(const u of [.04,.53,1.02,1.51,2,2.49,2.98])w.deck(u,u+.013,floor+.005,0,1.74,tile,6)
  w.ramp(.24,1.13,1.74,2.13,floor+.01,-.069,ash)
  w.fixture(-2.05,.13,2.72,2.78,-1.55,-1.41,metal)
  for(const u of [-2.01,.12])w.stairRail(u,1.72,-1.47,2.318,2.734,ash)
  for(const side of [-1,1] as const)w.ramp(-2.075,.19,-1.47,1.73,2.76,2.34,cream,side)
  w.fixture(-2.075,.19,2.18,2.35,1.71,1.74,cream)
  for(let i=0;i<38;i++){
    const x=-2.055+i*.059
    w.surface(x,x+.009,2.18,2.343,stone,1.743,6)
    w.ramp(x,x+.009,-1.47,1.73,2.768,2.348,stone)
  }
  for(const u of sunnyPosts){
    w.fixture(u-.036,u+.036,.076,.773,1.62,1.7,pot)
    w.fixture(u-.053,u+.053,.77,.887,1.616,1.707,lamp)
    w.fixture(u-.061,u+.061,.89,.925,1.61,1.712,ash)
    if(u===sunnyPosts[0])continue
    const a=sunnyPosts[sunnyPosts.indexOf(u)-1]
    for(let k=0;k<8;k++){
      const pt=(i:number)=>at(a+(u-a)*i/8,-1.66,.616-.046*Math.sin(i*Math.PI/8))
      tube(b,pt(k),pt(k+1),.009,wall)
    }
  }
  for(const [i,[u,d,r]] of sunnyPots.entries()){
    const h=floor+2*r
    w.round(u,-d,floor,h,.68*r,r,[earth,sage,ash,stone][i%4])
    w.round(u,-d,h,h+.01,.94*r,.94*r,soil)
    if(i===1||i===5||i===7){
      const tall=i===1?1.69:1.2
      tube(b,at(u,d,h),at(u+.07,d,h+tall),.026,wood,.011)
      for(let j=0;j<7;j++){
        const a=j*2.39,y=h+tall*(.27+j*.115),r=.257-j*.021
        const tip=at(u+Math.sin(a)*r,d+Math.cos(a)*r,y+.12)
        tube(b,at(u,d,y-.19),tip,.014,wood,.009)
        drawClippedCrown(b,tip,r*.7,.078,i+j)
        for(let k=0;k<45;k++){
          const angle=2.4*k+j,span=r*(.74+.48*Math.sin(k*.31)),dx=Math.cos(angle),dz=Math.sin(angle)
          const root:Vertex=[tip[0]+dx*span*.28,tip[1]-.021,tip[2]+dz*span*.28]
          const end:Vertex=[tip[0]+span*dx,tip[1]+.097*Math.cos(k*1.73),tip[2]+span*dz]
          const edge:Vertex=[root[0]+.019*dz,root[1]+.024,root[2]-.019*dx]
          b.tri(root,edge,end,k%3?leaf:sage,[dx*.6,.8,dz*.6],20)
        }
      }
    }else{
      drawClippedCrown(b,at(u,d,h+r),r*1.18,r*1.37,i)
      w.leaves(u,-d,h,r*2.18,r)
    }
  }
  const [x,d]=sunnyBoard
  w.fixture(x-.27,x+.27,floor,.16,-d-.153,-d+.151,ash)
  w.fixture(x-.234,x+.234,.16,1.65,-d-.026,-d+.03,black)
  w.signFace(sign('sunnyPrice'),1.456,.44,x,.907,-d+.038,true)
  w.fixture(2.71,3.1,.08,1.81,.28,.35,gold)
  w.signFace(sign('todamMenu'),1.71,.38,2.905,.95,.36,true)
  const banner=w.segment([-2.04,1.13],[-2.04,1.73])
  banner.fixture(0,.6,.15,1.97,-.017,.018,wall)
  banner.signFace(sign('sunnyFlag'),1.8,.59,.3,1.057,.028,true)
  banner.signFace(sign('sunnyFlag'),1.8,.59,.3,1.057,-.027,true,true)
  for(let i=0;i<3;i++){
    const u=2.96+i*.175
    w.fixture(u,u+.145,1.72,1.97,.31,.49,stone)
    w.surface(u+.019,u+.127,1.827,1.94,sage,.495,6)
    w.fixture(u+.054,u+.087,1.98,2.38,.35,.392,black)
  }
}

export function todamMesh(w:Wall,b:GeometryBatch,g:GeometryBatch,sign:Sign,base:number){
  basement(w,sign)
  roastery(w,g,sign)
  terrace(w,b,sign,base)
}
