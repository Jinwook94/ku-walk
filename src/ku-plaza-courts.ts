import {PaintedTexture} from './ku-artwork'
import { PlaneGeometry, SRGBColorSpace, CylinderGeometry, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, type Material } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, campusCeiling, campusPatioHeight, courtGlass, courtRecycling, courtTables, type CampusStair } from './ku-campus-layout'

export function addPlazaCourts(campus:Group,fixtures:MetroFixtures,stone:Material[],cap:Material,
  height:(u:number,v:number)=>number,stairs:CampusStair[]) {
  const resources:{dispose():void}[]=[]
  const paint=(color:string,metalness=0,roughness=.64)=>{
    const m=new MeshStandardMaterial({color,metalness,roughness})
    resources.push(m)
    return m
  }
  const frame=paint('#243432',.42,.31),steel=paint('#878a86',.56,.32),table=paint('#603a2c')
  const seat=paint('#bcbeb4'),canvas=paint('#f4eed6')
  const dark=paint('#292924'),red=paint('#813233')
  const glass=new MeshStandardMaterial({color:'#16362e',metalness:.29,roughness:.21,transparent:true,opacity:.64,depthWrite:false})
  const glow=new MeshBasicMaterial({color:'#ffe8b9'})
  canvas.side=DoubleSide
  resources.push(glass,glow)
  const box=(m:Material,u:number,v:number,y:number,w:number,d:number,h:number,yaw=0,roll=0)=>
    fixtures.box(m,u,y,-v,w,h,d,yaw,roll)
  const roundParts=new Map<Material,CylinderGeometry[]>()
  function round(m:Material,u:number,v:number,y:number,r:number,h:number,top=r,sides=24,open=false) {
    const geom=new CylinderGeometry(top,r,h,sides,1,open)
    geom.translate(u,y,-v)
    if(!roundParts.has(m))roundParts.set(m,[])
    roundParts.get(m)!.push(geom)
  }
  for(const stair of stairs) {
    const west=stair.side==='west',sign=west?-1:1
    const [l,f,r,b]=stair.patio
    const y=campusPatioHeight(height(stair.center,stair.start))
    // The ochre seating strip is flush with the pink paving, including the
    // narrow drain between the two surfaces.
    const split=sign*60.99
    // Bake the paving joints and contact shading into a single surface per court.
    const map=new PaintedTexture(1536,864,(ctx,sheet)=>{
      ctx.scale(sheet.width/(r-l),sheet.height/(b-f))
      ctx.translate(-l,-f)
      ctx.fillStyle='#473b30'
      ctx.fillRect(l,f,r-l,b-f)
      for(const [a,z,ochre] of [[l,split,west],[split,r,!west]] as const){
        const nx=Math.ceil((z-a)/.66),nz=21,w=(z-a)/nx,d=(b-f)/nz
        const colors=ochre?['#967538','#8d6e39','#977841','#917135']:['#846c5f','#82685d','#7d6358','#83685e']
        for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
          ctx.fillStyle=colors[(i*11+j*3+i*j*7)%colors.length]
          ctx.fillRect(a+i*w,f+j*d,w-.012,d-.012)
        }
      }
      const shade=(u:number,v:number,radius:number,alpha:number)=>{
        const gradient=ctx.createRadialGradient(u,v,0,u,v,radius)
        gradient.addColorStop(0,'rgba(24,20,13,'+alpha+')')
        gradient.addColorStop(.55,'rgba(24,20,13,'+alpha*.69+')')
        gradient.addColorStop(1,'rgba(24,20,13,0)')
        ctx.fillStyle=gradient
        ctx.fillRect(u-radius,v-radius,2*radius,2*radius)
      }
      for(const {u,v} of courtTables) {
        if((u<0)!==west)continue
        if(west)shade(u,v,1.9,.41)
        shade(u,v,.96,.53)
        for(let j=0;j<4;j++){
          const a=j*Math.PI/2+v*.23
          shade(u+Math.cos(a)*.91,v+Math.sin(a)*.91,.46,.33)
        }
      }
    })
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    const surface=paint('#ffffff')
    surface.map=map
    const paving=new Mesh(new PlaneGeometry(r-l,b-f),surface)
    paving.rotation.x=-Math.PI/2
    paving.position.set((l+r)/2,y,-(f+b)/2)
    // Canvas starts at the stair edge nearest the gate.
    map.repeat.y=-1
    map.offset.y=1
    campus.add(paving)
    resources.push(map,paving.geometry)
    box(steel,split,(f+b)/2,y-.004,.135,b-f,.019)
    for(let v=f+.042;v<b;v+=.076)box(dark,split,v,y+.007,.102,.024,.006)
    for(const p of courtTables) {
      if((p.u<0)!==west)continue
      const {u,v}=p
      round(table,u,v,y+.732,.625,.059)
      round(frame,u,v,y+.687,.565,.045)
      for(let j=0;j<4;j++) {
        const a=j*Math.PI/2+v*.23
        box(frame,u,v,y+.36,1.09,.056,.056,a,.67)
        const x=u+Math.cos(a)*.91,z=v+Math.sin(a)*.91
        round(seat,x,z,y+.431,.217,.066,.237,16)
        for(const s of [-1,1]){
          const sx=Math.sin(a)*s*.176,sz=-Math.cos(a)*s*.176
          for(const d of [-1,1])box(steel,x+sx+d*.137*Math.cos(a),z+sz+d*.137*Math.sin(a),y+.21,.027,.029,.424,a)
          box(seat,x+sx+.12*Math.cos(a),z+sz+.12*Math.sin(a),y+.59,.039,.042,.31,a)
          box(seat,x+sx,z+sz,y+.73,.29,.042,.053,a)
        }
        for(let k=-3;k<=3;k++) {
          const t=a+k*.365
          box(seat,x+Math.cos(t)*.216,z+Math.sin(t)*.216,y+.763,.04,.086,.227,t)
        }
      }
      if(west){
        round(steel,u,v,y+1.48,.028,2.96)
        round(canvas,u,v,y+2.52,1.58,.46,.33,8,true)
        round(canvas,u,v,y+2.84,.44,.18,.035,8,true)
        round(steel,u,v,y+2.96,.042,.084)
        for(let j=0;j<8;j++){
          const a=j*Math.PI/4
          box(steel,u+.786*Math.cos(a),v+.786*Math.sin(a),y+2.53,1.634,.023,.024,a,-.327)
        }
      }
    }
    if(!west) {
      const {u,v,w,d}=courtRecycling
      box(steel,u,v,y+2.49,w,d,.13)
      box(frame,u,v-.65,y+1.22,w,.18,2.44)
      for(const s of [-1,1])box(frame,u+s*(w/2-.06),v,y+1.22,.12,d,2.44)
      for(let i=-1;i<=1;i++){
        const x=u+i*.95
        box(steel,x,v+.28,y+.52,.93,.86,1.04)
        box(red,x,v+.72,y+.47,.89,.038,.86)
        box(dark,x,v+.735,y+.91,.72,.06,.17)
        box(cap,x,v+.74,y+.68,.31,.024,.11)
      }
    }
    const g=courtGlass
    const [,front,,back]=stair.court
    const left=Math.abs(west?stair.court[2]:stair.court[0])
    const right=Math.abs(west?stair.court[0]:stair.court[2])
    const lintel=campusB1+campusCeiling-.11
    const crest=Math.max(height(sign*left,back),height(sign*right,back))+.57
    const courses=Math.ceil((crest-lintel)/.285),rise=(crest-lintel)/courses
    for(let i=0;i<courses;i++){
      for(let a=left-.52*(i%2);a<right;a+=1.04){
        const lo=Math.max(a,left),hi=Math.min(right,a+1.04)
        if(hi-lo>.04)box(stone[(i+Math.floor(a))%stone.length],sign*(lo+hi)/2,back-.05,lintel+rise*(i+.5),hi-lo-.009,.53,rise-.012)
      }
    }
    box(cap,sign*(left+right)/2,back-.05,crest+.075,right-left+.18,.72,.15)
    for(let i=0;i<4;i++){
      const u=sign*(42.08+3.92*i)
      box(frame,u,back-.4,crest-.59,.96,.22,.69)
      box(glow,u,back-.526,crest-.59,.77,.038,.53)
      for(let k=-1;k<=1;k++)box(frame,u+k*.24,back-.555,crest-.59,.024,.024,.54)
    }
    for(const x of g.piers) {
      for(let j=0;j<12;j++)box(stone[j%stone.length],sign*x,back-.17,campusB1+(j+.5)*.274,.64,.6,.266)
    }
    // Dark transoms and paired open glazed doors in the public half of the wall.
    const pane=(a:number,b:number,lo:number,hi:number)=>{
      const n=Math.ceil((b-a)/1.24)
      box(glass,sign*(a+b)/2,g.v,(lo+hi)/2,b-a,.046,hi-lo)
      for(let j=0;j<=n;j++)box(frame,sign*(a+j*(b-a)/n),g.v,(lo+hi)/2,.059,.115,hi-lo)
      for(const h of [lo,hi])box(frame,sign*(a+b)/2,g.v,h,b-a,.115,.056)
    }
    const head=campusB1+2.48
    let edge=g.inner
    for(const door of g.doors){
      pane(edge,door-g.half,campusB1,head)
      edge=door+g.half
      for(const s of [-1,1]){
        const u=sign*(door+s*g.half)
        box(glass,u,g.v+g.leaf/2,campusB1+1.23,.036,g.leaf,2.43)
        for(const h of [.06,2.41])box(frame,u,g.v+g.leaf/2,campusB1+h,.085,1.062,.087)
        box(frame,u,g.v+g.leaf,campusB1+1.23,.06,.065,2.43)
        box(steel,u-sign*s*.075,g.v+.88,campusB1+1.11,.036,.037,.59)
      }
    }
    pane(edge,g.outer,campusB1,head)
    pane(g.inner,g.outer,head,lintel)
    // The inner return is a dark gridded window over the stone retaining wall.
    const span=back-front
    box(frame,sign*(left+.16),(front+back)/2,campusB1+1.63,.06,span,3.26)
    for(let j=0;j<=5;j++)box(steel,sign*(left+.21),front+j*span/5,campusB1+1.63,.052,.044,3.26)
    for(let j=0;j<=4;j++)box(steel,sign*(left+.21),(front+back)/2,campusB1+.8*j+.05,.052,span,.044)
  }
  for(const [mat,parts] of roundParts) {
    const geometry=mergeGeometries(parts)
    for(const part of parts)part.dispose()
    if(geometry){
      campus.add(new Mesh(geometry,mat))
      resources.push(geometry)
    }
  }
  return {dispose(){for(const resource of resources)resource.dispose()}}
}
