import {PaintedTexture} from './ku-artwork'
import { Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { lowerPassage as p, passageY } from './ku-business-basement'
import { businessEntry } from './ku-business-court-layout'
import { businessY, hallStairs, type RouteRect } from './ku-business-route'

export function addBusinessReception(group:Group,f:MetroFixtures){
  const resources:{dispose():void}[]=[]
  function finish(color:string,roughness=.54,metalness=0){
    const m=new MeshStandardMaterial({color,roughness,metalness})
    resources.push(m)
    return m
  }
  const stone=finish('#948f89',.32),cream=finish('#bbb6ae'),border=finish('#555352')
  const frame=finish('#242529',.26,.24),steel=finish('#8a8f91',.31,.43)
  const walnut=finish('#694630'),oak=finish('#a08160'),glass=finish('#808786',.2,.4)
  const soft=new MeshBasicMaterial({color:'#fff9ed',toneMapped:false})
  const green=new MeshBasicMaterial({color:'#23715b'})
  resources.push(soft,green)
  function box(m:Material,u:number,v:number,y:number,w:number,d:number,h:number,yaw=0,roll=0){
    f.box(m,u,y,-v,w,h,d,yaw,roll)
  }
  function panel(u:number,v:number,y:number,w:number,h:number,angle:number,
    paint:(ctx:CanvasRenderingContext2D,width:number,height:number)=>void){
    const tex=new PaintedTexture(1536,Math.round(1536*h/w),(ctx,c)=>{
      paint(ctx,c.width,c.height)
    })
    tex.colorSpace=SRGBColorSpace
    const mesh=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:tex}))
    mesh.position.set(u,y,-v)
    mesh.rotation.y=angle
    group.add(mesh)
    resources.push(tex,mesh.geometry,mesh.material)
  }
  function sign(u:number,v:number,y:number,angle:number,text:string,width=2.28){
    panel(u,v,y,width,.348,angle,(ctx,w,h)=>{
      ctx.fillStyle='#53232a'
      ctx.fillRect(0,0,w,h)
      ctx.fillStyle='#fff7ed'
      ctx.font='600 '+Math.floor(h*.54)+'px sans-serif'
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      ctx.fillText(text,w/2,h/2,w*.94)
    })
  }
  function wall(u:number,v:number,y:number,w:number,d:number){
    box(cream,u,v,y+1.46,w,d,2.92)
    box(border,u,v,y+.079,w+.034,d+.034,.158)
    box(frame,u,v,y+2.78,w+.032,d+.032,.065)
  }
  function deck([a,b,c,d]:RouteRect,y:number){
    const u=(a+c)/2,v=(b+d)/2
    box(stone,u,v,y-.092,c-a,d-b,.184)
    box(cream,u,v,y+2.99,c-a,d-b,.14)
    for(let i=a+.88;i<c;i+=.88)box(border,i,v,y+.002,.006,d-b,.004)
    for(let i=b+.88;i<d;i+=.88)box(border,u,i,y+.002,c-a,.006,.004)
    for(let x=a+1.59;x<c;x+=3.18)for(let z=b+1.59;z<d;z+=3.18){
      box(frame,x,z,y+2.908,.48,1.08,.026)
      box(soft,x,z,y+2.886,.431,1.03,.022)
    }
  }
  const [a,b]=p.first,[c,d]=p.second,[e,g]=p.last
  const main=businessEntry.floor
  deck([190,p.front,a,p.back],businessY.transfer)
  deck([b,p.front,p.right,p.back],p.shelf)
  deck([p.left,p.back,p.right,c],p.shelf)
  deck(p.landing,p.basement)
  deck(p.lobby,main)
  for(const v of [p.front,p.back]){
    wall((190+a)/2,v,businessY.transfer,a-190,.125)
    const end=v===p.front?p.right:p.left
    wall((b+end)/2,v,p.shelf,end-b,.125)
  }
  for(const u of [p.left,p.right]){
    const start=u===p.left?p.back:p.front
    wall(u,(start+c)/2,p.shelf,.125,c-start)
  }
  function portal(u:number,v:number,y:number,across:boolean){
    for(const side of [-1,1]){
      const off=side*1.421
      box(steel,u+(across?0:off),v+(across?off:0),y+1.24,.14,.35,2.48,across?0:Math.PI/2)
    }
    box(frame,u,v,y+2.698,.14,3.18,.46,across?0:Math.PI/2)
    box(green,u,v,y+2.715,.152,.71,.21,across?0:Math.PI/2)
    box(soft,u,v,y+2.715,.156,.14,.145,across?0:Math.PI/2)
  }
  portal(190,p.axis,businessY.transfer,true)
  portal(p.turn,78.8,p.shelf,false)
  sign(189.88,p.axis,businessY.transfer+2.65,-Math.PI/2,'경영본관  →')
  sign(190.12,p.axis,businessY.transfer+2.65,Math.PI/2,'백주년기념삼성관  ·  중앙광장',2.84)
  sign(244.51,p.axis,p.shelf+1.61,-Math.PI/2,'←  경영본관')
  sign(p.turn,63.1,p.shelf+1.61,Math.PI,'중앙광장  →')
  sign(p.turn,78.68,p.shelf+2.685,0,'경영본관')
  sign(p.turn,78.92,p.shelf+2.685,Math.PI,'LG-POSCO경영관')
  for(const [start,end,axis,alongU] of [[a,b,p.axis,true],[c,d,p.turn,false],[e,g,p.turn,false]] as const){
    const tread=(end-start)/21,angle=alongU?0:Math.PI/2
    const height=(t:number)=>alongU?passageY(t,axis):passageY(axis,t)
    function piece(m:Material,t:number,offset:number,y:number,len:number,width:number,h:number,roll=0){
      box(m,alongU?t:axis+offset,alongU?axis+offset:t,y,len,width,h,angle,roll)
    }
    for(let i=0;i<21;i++){
      const t=start+(i+.5)*tread,y=height(t)
      piece(stone,t,0,y-.13,tread+.002,3.2,.26)
      piece(border,t-.139,0,y,.048,3.17,.012)
      for(const side of [-1,1])piece(cream,t,side*1.6,y+1.43,tread+.002,.125,3.16)
      if(i%6===1)piece(soft,t,0,y+2.89,.17,1.62,.044)
    }
    const rise=height(end)-height(start)
    piece(cream,(start+end)/2,0,height(start)+rise/2+3,Math.hypot(end-start,rise)+.04,3.2,.18,Math.atan2(rise,end-start))
    for(const side of [-1,1]){
      piece(steel,(start+end)/2,side*1.45,height(start)+rise/2+.93,
        Math.hypot(end-start,rise),.056,.056,Math.atan2(rise,end-start))
      for(let i=0;i<5;i++){
        const t=start+.52+i*1.62
        piece(steel,t,side*1.5,height(t)+.9,.054,.155,.075)
      }
    }
  }
  for(const v of [d,e])for(const u of [240.2,245.8])wall(u,v,p.basement,2.4,.13)
  for(const u of [239,247])wall(u,(d+e)/2,p.basement,.13,e-d)
  for(let i=0;i<3;i++){
    const v=90.6+i*2.56
    box(walnut,239.36,v,p.basement+.418,.54,2.38,.104)
    box(oak,239.15,v,p.basement+.674,.084,2.38,.51)
    for(const s of [-1,1])box(frame,239.36,v+s*.93,p.basement+.186,.43,.06,.372)
  }
  sign(246.91,93.15,p.basement+1.54,-Math.PI/2,'경영본관   B1',2.58)
  sign(243,97.54,p.basement+2.59,0,'1층   경영대학 행정실')
  sign(243,88.76,p.basement+2.59,Math.PI,'중앙광장   ·   백주년기념삼성관',2.94)
  wall(238.05,g,main,6.7,.13)
  wall(249.1,g,main,9,.13)
  for(const [start,end] of [[p.lobby[0],hallStairs.left],[hallStairs.right,p.lobby[2]]]){
    wall((start+end)/2,hallStairs.front,main,end-start,.13)
  }
  wall(253.6,109.35,main,.13,7.94)
  for(const v of [106.55,111.775])wall(234.75,v,main,.13,v<108?2.34:3.09)
  sign(250.45,113.21,main+1.66,0,'←  정문      경영대학 행정실  →',3.58)
  sign(243,105.52,main+2.61,Math.PI,'중앙광장   ·   LG-POSCO경영관',2.92)
  // Administration glazing and counter. KUBS lists the office at 103.
  for(const u of [247.7,249.61,251.52]){
    box(frame,u,105.51,main+1.49,1.88,.12,2.72)
    box(glass,u,105.59,main+1.46,1.76,.08,2.53)
    for(let k=0;k<9;k++)box(cream,u-.72+k*.18,105.65,main+1.38+.087*(k%3),.102,.026,.094)
  }
  box(walnut,249.64,105.94,main+.476,3.71,.63,.952)
  box(stone,249.64,105.94,main+.972,3.84,.71,.065)
  sign(249.64,105.69,main+2.5,Math.PI,'103   경영대학 행정실',2.77)
  sign(253.51,109.26,main+1.65,-Math.PI/2,'고려대학교 경영대학')
  // 2015 KUBS Wall of Honor photograph. Do not manufacture donor identities.
  const marble=finish('#392620',.21)
  box(marble,238.13,113.12,main+1.43,6.37,.27,2.86)
  box(stone,238.94,112.946,main+1.38,4.51,.102,2.35)
  box(frame,238.94,112.877,main+1.38,4.24,.06,2.096)
  box(soft,238.94,112.88,main+2.595,4.63,.05,.063)
  panel(238.13,112.967,main+1.43,6.37,2.86,0,(ctx,w,h)=>{
    const glow=ctx.createLinearGradient(0,0,0,h)
    glow.addColorStop(0,'#695846')
    glow.addColorStop(.2,'#392a22')
    glow.addColorStop(.84,'#261c17')
    glow.addColorStop(1,'#443327')
    ctx.fillStyle=glow
    ctx.fillRect(0,0,w,h)
    let seed=1862
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    for(let i=0;i<2000;i++){
      let x=random()*w,z=random()*h
      ctx.beginPath()
      ctx.moveTo(x,z)
      for(let j=0;j<21;j++){
        x+=random()*10-4
        z+=random()*12-5
        ctx.lineTo(x,z)
      }
      ctx.strokeStyle=i%5===0?'rgba(231,202,147,.23)':'rgba(128,100,74,.22)'
      ctx.stroke()
    }
    ctx.fillStyle='#d4b67a'
    ctx.font='bold 41px Georgia, serif'
    ctx.textAlign='center'
    ctx.fillText('KUBS',209,157)
    ctx.fillText('Wall of Honor',209,209,335)
    ctx.font='600 14px sans-serif'
    ctx.fillStyle='#ebe3d6'
    ctx.fillText('고려대학교 경영대학',209,h-138)
    ctx.fillText('Korea University Business School',209,h-108)
  })
  panel(238.94,112.836,main+1.38,4.18,2.01,0,(ctx,w,h)=>{
    const glassLight=ctx.createLinearGradient(0,0,w,h)
    glassLight.addColorStop(0,'#24221e')
    glassLight.addColorStop(.63,'#393b30')
    glassLight.addColorStop(.82,'#686551')
    glassLight.addColorStop(1,'#2c2e25')
    ctx.fillStyle=glassLight
    ctx.fillRect(0,0,w,h)
    ctx.strokeStyle='#bfa770'
    ctx.fillStyle='#dac692'
    for(let i=0;i<32;i++)for(let j=0;j<14;j++){
      const x=i*w/32,z=58+j*48
      ctx.strokeRect(x,z,48,48)
      if(i*14+j<421)ctx.fillRect(x+11,z+23,26,2)
    }
  })
  for(let i=0;i<4;i++){
    box(frame,237.38+i*1.04,112.82,main+2.298,1.024,.035,.14)
    box(soft,237.38+i*1.04,112.795,main+2.298,.61,.018,.024)
  }
  for(let i=0;i<7;i++)box(soft,235.52+i*.875,112.5,main+2.88,.14,.14,.041)
  return {dispose(){for(const item of resources)item.dispose()}}
}
