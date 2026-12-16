import { CanvasTexture, MeshStandardMaterial, SRGBColorSpace, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { kccHeight, kccStair, kccTables, loungeDirections, mentorTables } from './ku-hyundai-b1-layout'

export function addHyundaiB1(f:MetroFixtures,base:number,top:number,m:{
  metal:Material,white:Material,glass:Material,steel:Material,light:Material,
  paint:(color:string,metalness?:number,roughness?:number,opacity?:number)=>Material,
}) {
  const {metal,white,glass,steel,light,paint}=m
  const box=(mat:Material,u:number,v:number,y:number,w:number,d:number,h:number)=>
    f.box(mat,u,base+y,-v,w,h,d)
  const black=paint('#100e10',.07,.64),leather=paint('#211718',.07,.63)
  const walnut=paint('#291617',0,.54),ash=paint('#946940',.04,.61)
  const moss=paint('#898221',0,.72),yellow=paint('#b68115',0,.65),shade=paint('#190f12',0,.96,.4)
  const panel=paint('#ae8d0a',0,.37),red=paint('#701b23')
  const height=top-base
  const tables=addReadingTables(f,base,kccTables,[125.88,9.64,13.64],{metal,steel,leather,walnut,shade,black})
  // A recessed noticeboard and a lit bulkhead face the central aisle.
  box(white,287.85,125.25,1.81,.236,10.2,3.62)
  box(steel,287.698,124,1.59,.085,2.95,1.27)
  box(red,287.644,124,1.58,.034,2.81,1.14)
  for(let i=0;i<5;i++){
    const z=122.91+i*.53
    box(i===1?yellow:white,287.61,z,1.58,.018,.425,.68)
    for(let j=0;j<6;j++)box(steel,287.595,z,1.79-j*.065,.013,.3,j===0?.05:.012)
  }
  for(const v of [119,122.4,125.8,129.2]){
    box(white,280,v,3.49,15.4,.67,.36)
    box(light,280,v,3.29,14.86,.148,.048)
    for(const u of [274,277,280,283,286])box(metal,u,v,3.265,.02,.156,.01)
  }
  // Four small loose seating groups in alternating shades around pale timber tops.
  for(const [index,{u,v}] of mentorTables.entries()){
    box(shade,u,v,.011,1.68,1.68,.009)
    box(metal,u,v,.037,.84,.84,.052)
    box(ash,u,v,.34,.43,.43,.63)
    box(ash,u,v,.683,1.47,1.47,.085)
    for(let j=0;j<9;j++)box(walnut,u-.6+j*.15,v,.726,.004,1.46,.002)
    for(const [i,[a,b]] of loungeDirections.entries()){
      const color=(index+i)%2?yellow:moss
      const x=u+a*1.27,z=v+b*1.27
      box(shade,x,z,.015,1.04,1.04,.009)
      box(steel,x,z,.068,.72,.72,.113)
      box(color,x,z,.26,.895,.895,.319)
      box(color,x-a*.064,z-b*.064,.429,a?.699:.636,a?.636:.699,.142)
      box(color,x+a*.371,z+b*.371,.553,a?.151:.89,a?.89:.151,.565)
      for(const side of [-.374,.374])
        box(color,x+side*b,z+side*a,.495,a?.888:.151,a?.151:.888,.348)
      box(color,x+a*.217,z+b*.217,.641,a?.166:.61,a?.61:.166,.328)
    }
  }
  box(white,275,93.7,1.835,.15,10.36,3.67)
  box(panel,275.092,93.7,1.77,.046,9.17,1.88)
  for(let j=0;j<6;j++)box(ash,275.12,89.88+j*1.53,1.77,.015,.015,1.88)
  box(white,286.93,93.84,1.84,.91,.89,3.68)
  box(white,286.91,93.84,.947,1.128,10.12,.098)
  for(const v of [88.92,98.76])box(white,286.92,v,.46,1.08,.13,.92)
  for(const v of [89.63,90.89,92.15,95.53,96.79,98.05]){
    box(ash,285.83,v,.643,.488,.51,.066)
    box(black,285.61,v,.865,.066,.49,.441)
    for(const du of [-.19,.19])for(const dv of [-.19,.19])box(steel,285.83+du,v+dv,.32,.032,.032,.64)
  }

  // Two flights with a shared level turn, open at opposite ends on B1 and 1F.
  const {foot,turn,back,right,corner,exit}=kccStair
  const mid=(corner+right)/2,landing=(turn+back)/2
  box(white,mid,landing,height/4,right-corner,back-turn,height/2)
  for(let j=0;j<12;j++){
    const dv=(turn-foot)/12,du=(corner-exit)/12
    const u=corner-(j+.5)*du,v=foot+(j+.5)*dv
    const low=kccHeight(mid,v,0,height),high=kccHeight(u,landing,0,height)
    box(white,mid,v,low/2,right-corner,dv+.003,low)
    box(white,u,landing,high/2,du+.003,back-turn,high)
    box(metal,mid,v-dv/2+.031,low+.004,right-corner,.033,.009)
    box(metal,u+du/2-.031,landing,high+.004,.033,back-turn,.009)
    for(const x of [corner,right])box(glass,x,v,low+.51,.038,dv,1.02)
    for(const z of [turn,back])box(glass,u,z,high+.51,du,.038,1.02)
  }
  for(const x of [corner,right])
    f.box(steel,x,base+height/4+1.02,-(turn+foot)/2,Math.hypot(turn-foot,height/2),.046,.049,Math.PI/2,Math.atan2(height/2,turn-foot))
  for(const z of [turn,back])
    f.box(steel,(corner+exit)/2,base+height*.75+1.02,-z,Math.hypot(corner-exit,height/2),.046,.049,0,-Math.atan2(height/2,corner-exit))
  const guard=(x:number,z:number,w:number,d:number,h:number)=>{
    box(glass,x,z,h+.52,w,d,1.04)
    box(steel,x,z,h+1.05,w+.023,d+.023,.046)
  }
  guard(mid,back,right-corner,.052,height/2)
  guard(right,landing,.052,back-turn,height/2)
  guard(mid,foot,right-corner,.05,height)
  guard(corner,(turn+foot)/2,.05,turn-foot,height)
  guard(right,(back+foot)/2,.05,back-foot,height)
  guard((right+exit)/2,back,right-exit,.05,height)
  guard((corner+exit)/2,turn,corner-exit,.05,height)
  return tables
}

export function addReadingTables(f:MetroFixtures,base:number,tables:{u:number,v:number,angle?:number}[],
  rugSize:[number,number,number],m:{
    metal:Material,steel:Material,leather:Material,walnut:Material,shade:Material,black:Material,
  }) {
  const {metal,steel,leather,walnut,shade,black}=m
  const [center,width,depth]=rugSize
  const pattern=document.createElement('canvas')
  pattern.width=pattern.height=512
  const ctx=pattern.getContext('2d')!
  ctx.fillStyle='#78282d'
  ctx.fillRect(0,0,512,512)
  for(let row=0;row<40;row++)for(let col=0;col<32;col++){
    ctx.beginPath()
    ctx.ellipse((col+(row%2)*.5)*16,row*12.8,7.8,7.2,0,0,2*Math.PI)
    ctx.fillStyle=['#662026','#792026','#702128','#6b1d24'][(row*13+col*31+row*col)%4]
    ctx.fill()
  }
  // Soft contact shadows baked into the carpet to avoid transparent floor overlap.
  for(const {u,v,angle=0} of tables){
    for(const [a,b] of loungeDirections){
      const c=Math.cos(angle),s=Math.sin(angle)
      const x=(u+a*1.085*c-b*1.025*s-280)/width*512+256
      const z=256-(v+b*1.025*c+a*1.085*s-center)/depth*512
      const shadow=ctx.createRadialGradient(x,z,4,x,z,36)
      shadow.addColorStop(0,'#0e0505ac')
      shadow.addColorStop(1,'#0e050500')
      ctx.fillStyle=shadow
      ctx.fillRect(x-36,z-36,72,72)
    }
  }
  const map=new CanvasTexture(pattern)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  const rug=new MeshStandardMaterial({map,color:0xa27778,roughness:.96})
  f.box(rug,280,base+.013,-center,width,.018,depth)
  // Chrome sled bases and the high dark timber backs on the KCC lounge chairs.
  for(const {u,v,angle=0} of tables){
    const c=Math.cos(angle),s=Math.sin(angle)
    const box=(mat:Material,x:number,z:number,y:number,w:number,d:number,h:number)=>
      f.box(mat,u+(x-u)*c-(z-v)*s,base+y,-v-(x-u)*s-(z-v)*c,w,h,d,angle)
    box(shade,u,v,.026,1.57,1.48,.006)
    box(steel,u,v,.05,.69,.61,.052)
    box(steel,u,v,.36,.12,.12,.64)
    box(walnut,u,v,.693,1.35,1.22,.071)
    box(leather,u,v,.739,1.34,1.21,.022)
    for(const [a,b] of loungeDirections){
      const x=u+a*1.085,z=v+b*1.025
      const part=(mat:Material,d:number,y:number,w:number,l:number,h:number,side=0)=>
        box(mat,x+a*d+b*side,z+b*d-a*side,y,a?l:w,a?w:l,h)
      part(shade,0,.032,.86,.87,.007)
      for(const side of [-.327,.327]){
        part(metal,0,.056,.032,.7,.031,side)
        for(const edge of [-.33,.33])part(metal,edge,.23,.031,.032,.36,side)
        part(walnut,0,.522,.061,.72,.343,side)
      }
      part(walnut,.329,.532,.71,.056,.364)
      part(black,0,.401,.65,.63,.13)
      part(black,.245,.658,.625,.126,.474)
      part(leather,.239,.892,.617,.119,.019)
    }
  }
  return {dispose(){rug.dispose();map.dispose()}}
}
