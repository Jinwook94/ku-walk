import { CylinderGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, type Group } from 'three'
import { MetroFixtures, metroSign } from './metro-fixtures'
import type { MetroStairs } from './metro-layout'

// Gate rows and blocks registered to the 5 m column grid in B1 sheets 258–259.
// The end walls and equipment dimensions are estimated at pedestrian scale.
const rows = [
  {left:-43.0,right:-17.0,start:-32.4,z:-5.32,total:8},
  {left:-43.0,right:-17.0,start:-32.4,z:5.33,total:8},
  {left:64.9,right:90.5,start:73.7,z:-3.75,total:10},
  {left:64.9,right:90.5,start:74.0,z:4.33,total:11},
] as const
const booth = {x:69.7,z:4.31,radius:1.46}
const railEnd = 8.69
const gatePitch = .79
const cabinetWidth = .236
type Bounds = [left:number,right:number,front:number,back:number]
const rooms:Bounds[] = [
  [-50.1,-43.45,-8.73,-6.02],
  [-11.1,38.8,-8.73,-4.17],
  [-17.25,46.1,4.10,8.73],
  [46.1,47.2,4.27,8.73],
  [61.85,64.75,-8.73,-6.45],
]

export function buildNaksConcourse(room:Group,fixtures:MetroFixtures,wall:MeshStandardMaterial,stone:MeshStandardMaterial,tactile:MeshStandardMaterial) {
  const steel=new MeshStandardMaterial({color:'#b1b9b8',metalness:.28,roughness:.38})
  const black=new MeshStandardMaterial({color:'#343c3a',roughness:.44})
  const glass=new MeshStandardMaterial({color:'#597676',metalness:.27,roughness:.29})
  const green=new MeshBasicMaterial({color:'#47d781'})
  const red=new MeshBasicMaterial({color:'#e95d56'})
  const amber=new MeshBasicMaterial({color:'#e5af53'})
  const signResources:ReturnType<typeof metroSign>[]=[]
  const blocked:Bounds[]=[]
  const sign=(text:string,english:string,accent:string,x:number,z:number,y:number,width:number,height:number,reverse=false)=>{
    const board=metroSign(text,english,accent,width,height)
    const mesh=new Mesh(board.geometry,board.material)
    mesh.position.set(x,y,z)
    if(reverse) mesh.rotation.y=Math.PI
    room.add(mesh)
    signResources.push(board)
  }
  const block=(material:MeshStandardMaterial,left:number,right:number,a:number,b:number,height:number)=>{
    const front=Math.min(a,b),back=Math.max(a,b)
    fixtures.box(material,(left+right)*.5,height*.5,(front+back)*.5,right-left,height,back-front)
    blocked.push([left-.08,right+.08,front-.085,back+.085])
  }
  for(const [left,right,front,back] of rooms) {
    block(wall,left,right,front,back,3.45)
  }
  sign('매표실','Ticket office','#7eba88',-46.65,-5.997,2.07,1.91,.40)
  sign('역무실','Station office','#7eba88',15.3,-4.147,2.18,2.25,.40)
  for(const [x,z] of [[-46.6,-6.0],[14.8,-4.15],[39.1,4.08]]) {
    fixtures.box(steel,x,1.25,z,1.12,2.50,.065)
    fixtures.box(black,x,1.25,z+Math.sign(-z)*.04,.97,2.35,.04)
    fixtures.box(steel,x+.27,1.08,z+Math.sign(-z)*.071,.036,.10,.034)
  }

  for(const {left,right,start,z,total} of rows) {
    const side=Math.sign(z)
    const last=start+(total-1)*gatePitch
    const endA=start-cabinetWidth*.5,endB=last+cabinetWidth*.5
    const barrier=(a:number,b:number,front:number,back:number)=>{
      block(steel,a,b,front,back,.14)
      const transverse=b-a>Math.abs(back-front)
      fixtures.box(steel,(a+b)*.5,1.04,(front+back)*.5,b-a,.062,Math.abs(front-back))
      const spans=Math.ceil((transverse ? b-a : Math.abs(front-back))/1.9)
      for(let i=0;i<=spans;i++) {
        const t=i/spans
        fixtures.box(steel,transverse ? a+(b-a)*t : (a+b)*.5,.51,
          transverse ? (front+back)*.5 : front+(back-front)*t,.045,1.03,.049)
      }
    }
    barrier(left,endA,z-.036,z+.036)
    barrier(endB,right,z-.036,z+.036)
    for(const x of [left,right]) barrier(x-.037,x+.037,z,side*railEnd)
    for(let i=0;i<total;i++) {
      const x=start+i*gatePitch
      const width=i===0||i===total-1 ? cabinetWidth+.037 : cabinetWidth
      block(steel,x-width*.5,x+width*.5,z-.64,z+.64,.985)
      fixtures.box(black,x,1.025,z,width+.022,.085,1.24)
      fixtures.box(amber,x,1.072,z-side*.33,.108,.013,.138)
      fixtures.box(i===total-1 ? red : green,x,.879,z-side*.648,.106,.075,.016)
      fixtures.box(black,x,.54,z+side*.651,.144,.232,.016)
    }
    fixtures.box(tactile,(start+last)*.5,.009,z-side*.99,last-start,.018,.28)
    const eastbound=z<0
    sign(eastbound ? '②  사당 방면 ↓' : '②  서울대입구 방면 ↓',
      eastbound ? 'Line 2  Sadang' : 'Line 2  Seoul Nat’l Univ.','#4abb80',
      (start+last)*.5,z-side*.37,2.69,3.29,.45,z>0)
  }

  const boothBase=new CylinderGeometry(booth.radius,booth.radius,1.18,16)
  const boothTop=new CylinderGeometry(booth.radius+.065,booth.radius+.065,.17,16)
  const boothGlass=new CylinderGeometry(booth.radius-.035,booth.radius-.035,.98,16)
  for(const [geometry,material,y] of [[boothBase,stone,.59],[boothTop,steel,2.21],[boothGlass,glass,1.62]] as const) {
    const segment=new Mesh(geometry,material)
    segment.position.set(booth.x,y,booth.z)
    room.add(segment)
  }
  for(let i=0;i<8;i++) {
    const angle=i*Math.PI*.25
    fixtures.box(steel,booth.x+Math.sin(angle)*(booth.radius-.02),1.63,
      booth.z+Math.cos(angle)*(booth.radius-.02),.047,1.07,.049)
  }
  sign('고객안내부스','Customer information','#80c6a2',booth.x,booth.z-booth.radius-.031,1.04,1.94,.40,true)

  // Restrooms are outside the fare-paid area, beyond the western gate bank.
  block(wall,91.4,96.83,6.38,8.71,3.45)
  for(const [x,tint] of [[92.61,green],[95.64,red]] as const) {
    fixtures.box(steel,x,1.19,6.329,1.52,2.37,.095)
    fixtures.box(black,x,1.15,6.265,1.29,2.25,.042)
    fixtures.box(tint,x,1.61,6.235,.16,.22,.013)
  }
  sign('화장실  ·  남 / 여','Restrooms','#6eafb7',94.05,6.233,2.64,3.70,.42,true)

  return {
    blocked:(x:number,z:number)=>(x-booth.x)**2+(z-booth.z)**2<(booth.radius+.13)**2 ||
      blocked.some(([left,right,front,back])=>x>left&&x<right&&z>front&&z<back),
    passedGate:(x:number,fromZ:number,z:number)=>rows.some(row=>
      (fromZ<row.z)!==(z<row.z) && x>row.start && x<row.start+(row.total-1)*gatePitch),
    canUseStairs:(stairs:MetroStairs,x:number,z:number)=>rows.some(row=>{
      const side=Math.sign(row.z)
      return row.z*stairs.z>0 && stairs.x>row.left && stairs.x<row.right &&
        z*side>row.z*side+.66 && x>row.left && x<row.right
    }),
    dispose:()=>{
      for(const geometry of [boothBase,boothTop,boothGlass])geometry.dispose()
      for(const material of [steel,black,glass,green,red,amber])material.dispose()
      for(const board of signResources)board.dispose()
    },
  }
}
