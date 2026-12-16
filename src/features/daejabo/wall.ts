import {eastFence,eastNotices,noticeWidth} from '../../ku-sci-f-layout'
import {CanvasTexture,Mesh,MeshStandardMaterial,PlaneGeometry,SRGBColorSpace,type Group} from 'three'
import type {Geography} from '../../geo'
import {gatePanel,gatePanels} from '../../ku-political-gate-layout'
import crestUrl from '../../assets/ku-campus-crest.png'
import {posts} from './posts'

type Brush=CanvasRenderingContext2D
const crimson='#902435'
function lines(text:string,cols:number){
  return text.split('\n').flatMap(line=>{
    const rows:string[]=[]
    let row='',n=0
    for(const ch of line){
      n+=ch.charCodeAt(0)<128?.52:1
      if(n>cols){rows.push(row);row='';n=1}
      row+=ch
    }
    rows.push(row)
    return rows
  })
}

// Draw from the reader's copy so a changed title or signature also changes on the wall.
function paper(c:Brush,index:number,x:number,y:number,w:number,h:number,scan?:HTMLImageElement){
  const {title,body,byline}=posts[index]
  const serif=index%3===0?'serif':'sans-serif'
  c.save()
  c.translate(x+w/2,y+h/2)
  c.rotate(.016*Math.sin(index*31+2))
  c.translate(-w/2,-h/2)
  c.shadowColor='#2616068c';c.shadowBlur=7;c.shadowOffsetY=4
  c.fillStyle=['#fffefb','#f5f6fb','#f9f8ef'][index%3]
  c.fillRect(0,0,w,h)
  c.shadowColor='transparent'
  if(scan?.naturalWidth){
    c.drawImage(scan,0,0,w,h)
  }else{
    c.fillStyle=index===1||index===5?crimson:'#19181e'
    c.textAlign='center'
    const headings=title.length<=17?[title]:lines(title,14)
    c.font='bold '+(headings.length>1?24:29)+'px '+serif
    headings.forEach((line,k)=>c.fillText(line,w/2,43+k*29,w-32))
    const top=54+headings.length*29
    c.fillStyle='#292932'
    c.textAlign='left'
    let size=20,rows=lines(body||byline,Math.floor((w-40)/size))
    while(size>5 && rows.length*size*1.46>h-top-25){
      size-=.5
      rows=lines(body||byline,Math.floor((w-40)/size))
    }
    const leading=Math.min((h-top-20)/rows.length,size*1.75)
    rows.forEach((row,k)=>{
      const last=k===rows.length-1
      c.textAlign=last?'right':'left'
      c.font=(last||/^\d\./.test(row)?'bold ':'')+size+'px '+serif
      c.fillText(row,last?w-20:20,top+k*leading,w-40)
    })
  }
  c.beginPath();c.rect(0,0,w,h);c.clip()
  for(let i=0;i<11;i++){
    const v=(i+1)*h/12
    const g=c.createLinearGradient(0,-9,0,7)
    g.addColorStop(0,'#64595100');g.addColorStop(.46,'#5348442b')
    g.addColorStop(.57,'#ffffff60');g.addColorStop(1,'#ffffff00')
    c.fillStyle=g
    c.save();c.translate(w/2,v);c.rotate(Math.sin(i*7+index)*(i%3===1?.9:.12))
    c.fillRect(-w,-v-100,w*2,h*2);c.restore()
  }
  c.restore()
  for(const a of [x+8,x+w-52]){
    c.fillStyle='#dcce9db8';c.fillRect(a,y-6,55,19)
    c.fillStyle='#ffffff88';c.fillRect(a,y-5,45,2)
  }
}

function directory(c:Brush,geo:Geography,w:number){
  c.fillStyle='#dee5be';c.fillRect(15,15,w-30,570)
  c.fillStyle='#faf7ed';c.fillRect(15,15,268,570)
  c.fillStyle=crimson;c.font='bold 22px sans-serif'
  c.fillText('고려대학교 캠퍼스 안내',35,62)
  const buildings=geo.data.buildings.filter(b=>b[5][0] && Math.abs(b[5][0][0]+210)<365 && Math.abs(b[5][0][1]-150)<300)
  c.save();c.beginPath();c.rect(283,15,w-298,570);c.clip()
  c.translate((w+270)/2,300);c.scale(.94,.94);c.translate(210,-150)
  c.fillStyle='#97404a';c.strokeStyle='#fff';c.lineWidth=2
  for(const b of buildings){
    const ring=b[5][0]
    c.beginPath()
    for(let i=0;i<ring.length;i+=2)c.lineTo(ring[i],ring[i+1])
    c.closePath();c.fill();c.stroke()
  }
  c.restore()
  c.fillStyle='#463838';c.font='14px sans-serif'
  buildings.filter(b=>b[4]&&b[0]>10).slice(0,21).forEach((b,i)=>c.fillText((i+1)+'   '+b[4],35,100+i*22,224))
}

function paint(c:Brush,i:number,geo:Geography,scans:HTMLImageElement[]=[]){
  const w=c.canvas.width
  c.fillStyle=crimson;c.fillRect(0,0,w,600)
  if(i===1)return directory(c,geo,w)
  c.fillStyle='#e3ddd1';c.fillRect(0,86,w,514)
  c.fillStyle='#cbd7ca';c.fillRect(18,103,w-36,477)
  c.textAlign='center';c.fillStyle='#fff8ed';c.font='bold 38px serif'
  c.fillText('고려대학교',w/2,48)
  c.font='15px serif';c.fillText('KOREA UNIVERSITY',w/2,69)
  c.font='italic 24px serif';c.fillText('Korea University',w-135,54)
  for(let j=0;j<560;j++){
    c.fillStyle=j%4?'#dac8b74c':'#faf1dd9c'
    c.fillRect((j*631)%w,84*Math.abs(Math.sin(j*41)),2+j%13,1+j%5)
  }
  const start=i===0?0:5,count=i===0?5:4,slot=(w-74)/count
  for(let j=0;j<count;j++)paper(c,j+start,35+j*slot,99+(j*17)%23,slot-5,473-j%3*8,scans[j+start])
}

export function addNoticeFaces(geo:Geography,world:Group){
  const faces:Mesh<PlaneGeometry,MeshStandardMaterial>[]=[]
  for(let i=0;i<gatePanels.length-1;i++){
    const {x,z,bx,bz,nx,nz,base,span}=gatePanel(i,(a,b)=>geo.meshHeight(a,b))
    const canvas=document.createElement('canvas')
    canvas.width=i===1?1024:2048
    canvas.height=600
    paint(canvas.getContext('2d')!,i,geo)
    const map=new CanvasTexture(canvas)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=4
    const mesh=new Mesh(new PlaneGeometry(span-.06,1.43),new MeshStandardMaterial({map,roughness:.91}))
    mesh.position.set((x+bx)/2+nx*.082,base+1.495,(z+bz)/2+nz*.082)
    mesh.rotation.y=Math.atan2(nx,nz)
    mesh.name='정경대 후문 게시판 '+i
    world.add(mesh)
    faces.push(mesh)
  }
  // Reuse the two sets of printed sheets, cropping off the political gate header.
  for(const [i,start] of eastNotices.entries()){
    const edge=eastFence[0],count=i===0?5:4
    const center=edge.at(start+noticeWidth/2,-.37)
    const base=geo.meshHeight(...center)
    for(let j=0;j<count;j++){
      const u=start+.23+(j+.5)*(noticeWidth-.46)/count
      const [x,z]=edge.at(u,-.4),[a,b]=edge.at(u,0)
      const geometry=new PlaneGeometry(i===0?1.12:1.26,1.23)
      const uv=geometry.attributes.uv,slot=(2048-74)/count
      for(let v=0;v<uv.count;v++){
        uv.setXY(v,(35+(j+uv.getX(v))*slot-2)/2048,.032+uv.getY(v)*.816)
      }
      const mesh=new Mesh(geometry,faces[i*2].material)
      mesh.position.set(x,base+1.4+.036*Math.sin(j*12.9+i),z)
      mesh.rotation.y=Math.atan2(x-a,z-b)
      mesh.name='자연계 동문 대자보 '+(i*5+j+1)
      world.add(mesh)
      faces.push(mesh)
    }
  }
  // Both campuses share the same nine slots. Upload each atlas once after loading.
  const crest=new Image()
  crest.src=crestUrl
  const scans=posts.slice(0,9).map(({pages})=>{
    const image=new Image()
    if(pages.length)image.src=pages[0]
    return image
  })
  let disposed=false
  Promise.allSettled([crest,...scans].map(image=>image.decode())).then(()=>{
    if(disposed)return
    for(const i of [0,2]){
      const map=faces[i].material.map!
      const c=(map.image as HTMLCanvasElement).getContext('2d')!
      paint(c,i,geo,scans)
      if(crest.naturalWidth)c.drawImage(crest,863,12,48,62)
      map.needsUpdate=true
    }
  })
  return {dispose(){
    disposed=true
    for(const [i,face] of faces.entries()){
      face.removeFromParent()
      face.geometry.dispose()
      if(i>=gatePanels.length-1)continue
      face.material.map?.dispose()
      face.material.dispose()
    }
  }}
}
