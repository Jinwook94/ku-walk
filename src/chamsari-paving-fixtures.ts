import {CatmullRomCurve3,Mesh,TubeGeometry,Vector3,type Group} from 'three'
import type {Geography} from './geo'
import {createRowKit,type RowKit} from './ku-anam138'
import {hillFixtures} from './chamsari-hill-fixtures'
import {lot49} from './chamsari-lot49'
import {fromAnam,grillBoard,lanePosts,posts,rails,railU} from './chamsari-paving-layout'

function turn(k:RowKit,y:number,left:boolean){
  const {box,surface,lettering,ivory}=k
  surface(0,-.208,y+3.175,.729,.729,c=>{
    c.translate(.364,.364)
    c.beginPath();c.arc(0,0,.356,0,Math.PI*2);c.fillStyle='#f6f0dd';c.fill()
    c.save();c.scale(left?1:-1,1)
    c.beginPath();c.moveTo(.121,.191);c.lineTo(.121,.014)
    c.quadraticCurveTo(.121,-.089,-.009,-.089)
    c.lineTo(-.14,-.089);c.lineWidth=.079;c.strokeStyle='#171a20';c.stroke()
    c.beginPath();c.moveTo(-.243,-.089);c.lineTo(-.054,-.232);c.lineTo(-.054,.056)
    c.fillStyle='#171a20';c.fill();c.restore()
    c.strokeStyle='#ce2529';c.lineWidth=.058;c.beginPath();c.arc(0,0,.318,0,Math.PI*2)
    c.moveTo(-.226,-.226);c.lineTo(.226,.226);c.stroke()
  },.998)
  box(ivory,0,-.16,y+2.436,.817,.065,.658)
  surface(0,-.202,y+2.436,.808,.652,c=>{
    c.fillStyle='#f1efe6';c.fillRect(0,0,.808,.652)
    c.fillStyle='#215997';c.fillRect(.015,.014,.778,.368)
    lettering(c,left?'➜':'⬅',.404,.205,.32,.745,'#ffffff')
    lettering(c,'일방통행',.404,.516,.166,.753,'#202025')
  })
}
function crossing(k:RowKit,y:number){
  k.box(k.gold,0,-.144,y+3.82,.804,.051,1.332)
  k.surface(0,-.177,y+3.82,.796,1.322,c=>{
    k.gradient(c,.8,1.33,'#ffbd2b','#ed9c16')
    k.lettering(c,'보행자주의',.398,.122,.105,.742,'#1c1715')
    c.fillStyle='#22519d';c.beginPath();c.moveTo(.398,.234);c.lineTo(.772,.844);c.lineTo(.026,.844);c.fill()
    c.fillStyle='#fff';c.beginPath();c.arc(.396,.49,.045,0,6.284);c.fill()
    c.strokeStyle='#fff';c.lineWidth=.033;c.beginPath()
    c.moveTo(.316,.77);c.lineTo(.407,.636);c.lineTo(.392,.542);c.lineTo(.301,.651)
    c.moveTo(.392,.542);c.lineTo(.505,.638);c.moveTo(.407,.636);c.lineTo(.495,.757);c.stroke()
    for(let i=0;i<6;i++)c.fillRect(.206+i*.067,.779,.042,.033)
    c.fillStyle='#be2928';c.beginPath();c.moveTo(.398,1.281);c.lineTo(.753,.882);c.lineTo(.044,.882);c.fill()
    c.fillStyle='#fff';c.beginPath();c.moveTo(.398,1.204);c.lineTo(.66,.921);c.lineTo(.135,.921);c.fill()
  })
}
export function addLaneFixtures(world:Group,geo:Geography){
  const [x,z]=fromAnam(railU,0),[a,b]=fromAnam(railU,1)
  const k=createRowKit(world,{x,z,ax:a-x,az:b-z,width:1})
  const kits=[k,lot49(world,geo),hillFixtures(world,geo)]
  for(const [x,z] of lanePosts){
    const post=createRowKit(world,{x,z,ax:1,az:0,width:1})
    kits.push(post)
    const y=geo.meshHeight(x,z)+.2
    post.round(post.dark,0,0,y+.036,.095,.09)
    post.round(post.red,0,0,y+.361,.047,.686)
    for(const t of [.437,.524,.611])post.round(post.ivory,0,0,y+t,.049,.042)
  }
  const [gx,gz]=grillBoard
  const base=geo.meshHeight(gx,gz)+.198
  for(const sign of [1,-1]){
    const face=createRowKit(world,{x:gx,z:gz,ax:.96*sign,az:.28*sign,width:1})
    kits.push(face)
    face.box(face.slate,0,-.239,base+.042,.641,.127,.094)
    const board=face.surface(0,-.131,base+.861,.591,1.676,c=>{
      face.gradient(c,.591,1.676,'#dd4236','#aa2328')
      face.lettering(c,'숯불 바비큐',.294,.128,.078,.507,'#fff9eb')
      face.lettering(c,'산적',.294,.379,.235,.539,'#fff9eb',true)
      for(const [i,label] of ['숯불치킨','바비큐','생맥주'].entries()){
        const y=.742+i*.295
        c.fillStyle='#f1bb72';c.fillRect(.054,y-.117,.481,.009)
        face.lettering(c,label,.294,y,.096,.49,'#ffe7c6')
      }
    })
    board.rotation.x=.144
  }
  for(const d of rails){
    const y=geo.meshHeight(...fromAnam(railU,d))+.2
    const path=[[-.74,-.04],[-.74,.427],[-.721,.515],[-.635,.595],[-.509,.611],
      [.509,.611],[.635,.595],[.721,.515],[.74,.427],[.74,-.04]]
    const curve=new CatmullRomCurve3(path.map(([u,t])=>new Vector3(d+u,y+t,0)))
    const tube=new TubeGeometry(curve,28,.049,10,false)
    k.g.add(new Mesh(tube,k.slate));k.resources.push(tube)
    for(const s of [-1,1]){
      k.round(k.gold,d+s*.74,0,y+.431,.053,.077)
      k.round(k.dark,d+s*.74,0,y+.023,.078,.043)
    }
  }
  for(const [j,[x,z]] of posts.entries()){
    const y=geo.meshHeight(x,z)
    const m=createRowKit(world,{x,z,ax:j===2?.58:0,az:j===0?-1:j===1?1:-.815,width:1})
    kits.push(m)
    const h=j===2?4.58:9.242
    m.round(m.grey,0,0,y+h/2,j===2?.068:.149,h)
    m.round(m.slate,0,0,y+.366,.162,.336)
    for(const dy of [1.445,2.161,2.658,3.281,3.907])m.round(m.silver,0,0,y+dy,j===2?.081:.158,.059)
    if(j<2){
      turn(m,y,j===0)
      m.box(m.dark,0,0,y+8.735,1.23,.097,.086)
      for(const t of [-.492,0,.492])m.round(m.ivory,t,0,y+8.877,.063,.222)
    }
    if(j===2)crossing(m,y-.548)
    if(j===1)crossing(m,y+.285)
  }
  for(const m of kits){m.g.name='안암로 · 보행 난간과 삼거리 표지';m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
