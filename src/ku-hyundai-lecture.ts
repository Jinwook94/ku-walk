import { CanvasTexture, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, BufferGeometry, Float32BufferAttribute, Mesh, type Group, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { lecture, lectureRows, tierStarts, lectureFrontSteps, lectureBackSteps } from './ku-hyundai-lecture-layout'

export function addLectureRoom(group:Group,f:MetroFixtures,base:number,m:{
  white:Material,light:Material,metal:Material,steel:Material,wood:Material,
  paint:(color:string,metalness?:number,roughness?:number)=>Material,
}) {
  const {u,v,front,back,half,rise}=lecture
  const {white,light,metal,steel,wood,paint}=m
  const felt=paint('#34373c',0,.99),laminate=paint('#525457',.03,.56),edge=paint('#202631')
  const seats=paint('#161921',.04,.7),board=paint('#153c35',.04,.69),oak=paint('#916849',0,.78)
  const box=(mat:Material,x:number,z:number,y:number,w:number,d:number,h:number)=>
    f.box(mat,x,base+y,-z,w,h,d)
  const left=u-half,right=u+half
  const wall=(a:number,b:number,z:number)=>box(white,(a+b)/2,z,1.89,b-a,.16,3.78)
  wall(left,right,front)
  wall(left,u-1.13,back)
  wall(u+1.13,right,back)
  box(white,u,back,3.12,2.26,.16,1.32)
  box(white,right,(back+front)/2,1.89,.16,back-front,3.78)
  box(white,left,front+.32,1.89,.16,.64,3.78)
  box(white,left,(89.06+back)/2,1.89,.16,back-89.06,3.78)
  box(white,left,87.96,3.12,.16,2.2,1.32)
  // An illustrative projected exercise, not a reproduction of an actual class.
  const slide=document.createElement('canvas')
  slide.width=1024
  slide.height=512
  const c=slide.getContext('2d')!
  c.fillStyle='#dde2df'
  c.fillRect(0,0,1024,512)
  c.fillStyle='#475c72'
  c.fillRect(0,0,1024,94)
  c.fillStyle='#fff'
  c.font='bold 39px Arial'
  c.fillText('손익분기점 분석',52,62)
  c.font='bold 27px Arial'
  c.fillText('KUBS',882,60)
  c.fillStyle='#526677'
  c.font='bold 26px Arial'
  c.fillText('매출과 비용',60,157)
  c.fillText('손익분기 판매량',646,157)
  c.font='25px Arial'
  c.fillText('고정비 ÷ 단위당 공헌이익',646,239)
  c.fillText('매출액 = 총비용',646,297)
  c.fillText('영업이익 = 0',646,351)
  c.fillText('판매량',506,462)
  c.lineWidth=3
  for(let j=0;j<5;j++){
    c.fillStyle='#a6b6bd'
    c.fillRect(66,194+j*58,519,2)
  }
  for(const [color,y1,y2,label] of [['#8a4554',426,194,'매출액'],['#426381',310,248,'총비용']] as const){
    c.strokeStyle=c.fillStyle=color
    c.lineWidth=6
    c.beginPath()
    c.moveTo(66,y1)
    c.lineTo(472,y2)
    c.stroke()
    c.fillText(label,487,y2+7)
  }
  const map=new CanvasTexture(slide)
  map.colorSpace=SRGBColorSpace
  const projection=new MeshBasicMaterial({map})
  const screen=new PlaneGeometry(4.78,2.39)
  const screens:Mesh[]=[]
  for(const side of [-1,1]){
    box(wood,u+side*1.12,back,1.23,.096,.24,2.46)
    box(wood,left,87.96+side*1.07,1.23,.24,.096,2.46)
    // Open double leaves against the sides of the rear aisle.
    box(oak,u+side*1.12,back-.535,1.22,.066,1.07,2.44)
    const leaf=u+side*1.12
    for(const z of [back-.045,back-1.035])box(wood,leaf,z,1.22,.085,.058,2.44)
    for(const h of [.104,2.37])box(wood,leaf,back-.535,h,.085,1.07,.099)
    for(const h of [.82,1.32])box(metal,leaf-side*.084,back-.92,h,.117,.04,.044)
    box(metal,leaf-side*.148,back-.92,1.07,.048,.048,.555)
    for(let j=0;j<5;j++)box(oak,u+side*(half-.104),90.42+j*2.19,1.91,.047,.65,3.74)
  }
  box(steel,u,front+.107,1.81,15.55,.097,2.6)
  box(board,u,front+.162,1.87,5.3,.066,2.42)
  box(metal,u,front+.253,1.87,5.3,.17,.053)
  box(oak,u,front+.24,.555,15.65,.32,.075)
  for(const x of [u-5.18,u+5.18]){
    box(white,x,front+.18,1.87,4.83,.03,2.4)
    const projected=new Mesh(screen,projection)
    projected.rotation.y=Math.PI
    projected.position.set(x,base+1.87,-front-.20)
    group.add(projected)
    screens.push(projected)
    box(metal,x,front+.18,3.11,4.99,.17,.11)
    box(edge,x,front+.18,.65,4.91,.085,.056)
    box(white,x,90.31,3.36,.56,.45,.21)
    box(steel,x,90.31,3.56,.076,.08,.33)
    box(board,x+.14,90.07,3.36,.13,.04,.116)
  }
  box(edge,287.44,88.53,.56,1.45,.83,1.1)
  box(laminate,287.44,88.53,1.12,1.56,.96,.084)
  box(steel,287.44,88.53,1.32,.1,.076,.39)
  box(seats,287.44,88.53,1.5,.66,.092,.41)
  for(let j=-3;j<=3;j++){
    const x=u+j*2.76
    box(white,x,93.56,3.659,1.73,14.37,.196)
    for(const side of [-1,1])box(light,x+side*.923,93.56,3.65,.088,14.14,.047)
    for(let k=0;k<9;k++)box(light,x,87.25+k*1.57,3.545,.14,.14,.037)
  }

  // Continuous arc surfaces share the same radii and riser positions as the walk test.
  type Point=[number,number,number]
  const batches=new Map<Material,number[]>()
  function quad(mat:Material,a:Point,b:Point,c:Point,d:Point){
    const data=batches.get(mat)??[]
    for(const [x,z,h] of [a,b,c,a,c,d])data.push(x,base+h,-z)
    batches.set(mat,data)
  }
  const polar=(r:number,t:number,h:number):Point=>[u+Math.sin(t)*r,v+Math.cos(t)*r,h]
  box(felt,u,(front+back)/2,.012,2*half,back-front,.012)
  // Fill the area outside each semicircle with narrow strips. The front
  // and rear limits step down to floor height at both entrances.
  for(const [i,r] of tierStarts.entries()){
    const h=.018+rise*(i+1),near=lectureFrontSteps[i],far=lectureBackSteps[i]
    const width=Math.sqrt(r*r-(near-v)**2)
    for(const side of [-1,1]){
      const x=u+side*(half+width)*.5
      box(felt,x,(far+near)/2,h-rise/2,half-width,far-near,rise)
      box(edge,x,near,h-.026,half-width,.018,.045)
    }
    box(edge,u,far,h-.026,half*2,.018,.045)
    const limit=Math.acos((near-v)/r)
    for(let k=0;k<80;k++){
      const a=limit*(1-k/40),b=limit*(1-(k+1)/40)
      const A=polar(r,a,h),B=polar(r,b,h)
      quad(felt,A,B,[B[0],far,h],[A[0],far,h])
      quad(edge,polar(r,a,h-rise),polar(r,b,h-rise),B,A)
    }
  }
  for(const row of lectureRows)for(const side of [-1,1]){
    const {r,h,start,end,seats:count}=row
    const step=(end-start)/count
    const along=(mat:Material,t:number,d:number,y:number,w:number,depth:number,height:number)=>
      f.box(mat,u+d*Math.sin(t),base+h+y,-v-d*Math.cos(t),w,height,depth,-t)
    for(let k=0;k<count;k++){
      const t=side*(start+(k+.5)*step)
      along(seats,t,r+.616,.49,.51,.498,.113)
      along(seats,t,r+.824,.792,.515,.098,.605)
      for(const a of [-.228,.228]){
        const angle=t+a/(r+.618)
        along(edge,angle,r+.627,.626,.037,.031,.271)
        along(seats,angle,r+.646,.765,.053,.332,.042)
      }
      along(steel,t,r+.62,.237,.086,.086,.465)
      along(edge,t,r+.62,.043,.41,.4,.056)
      along(metal,t,r-.124,.812,.186,.094,.013)
      along(steel,t,r-.124,.821,.129,.059,.009)
      for(const d of [-.036,.036])along(seats,t+d/(r-.124),r-.124,.828,.032,.033,.006)
    }
    for(let j=0;j<count*4;j++){
      const a=(side>0?start:-end)+step*j/4,b=a+step/4
      const p=(t:number,offset:number,y:number)=>polar(r+offset,t,h+y)
      quad(laminate,p(a,-.298,.804),p(b,-.298,.804),p(b,.298,.804),p(a,.298,.804))
      quad(edge,p(a,-.298,.804),p(b,-.298,.804),p(b,-.298,.144),p(a,-.298,.144))
      quad(edge,p(a,.298,.74),p(b,.298,.74),p(b,.298,.804),p(a,.298,.804))
      if(j%4===0)along(steel,a,r,.425,.049,.496,.754)
    }
  }
  const meshes:Mesh[]=[]
  for(const [material,positions] of batches){
    const g=new BufferGeometry()
    g.setAttribute('position',new Float32BufferAttribute(positions,3))
    g.computeVertexNormals()
    const mesh=new Mesh(g,material)
    meshes.push(mesh)
    group.add(mesh)
  }
  return {dispose(){
    for(const mesh of meshes){mesh.removeFromParent();mesh.geometry.dispose()}
    for(const item of screens)item.removeFromParent()
    screen.dispose()
    projection.dispose()
    map.dispose()
  }}
}
