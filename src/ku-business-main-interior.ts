import {PaintedTexture} from './ku-artwork'
import { CanvasTexture, MeshBasicMaterial, MeshStandardMaterial, SRGBColorSpace } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { hallLevels, hallRise, hallStairs, hallTread, startupDesks, startupTables } from './ku-business-route'

type Surface=MeshStandardMaterial|MeshBasicMaterial
type Box=(m:Surface,u:number,v:number,y:number,w:number,h:number,d:number)=>void
type Sign=(text:string,u:number,v:number,y:number,w:number,h:number,yaw?:number)=>void

// KUBS news 814 (old directory), 2050 (renewed offices and coworking space).
// Dimensions, furniture placement and the switchbacks are reconstructed.
export function drawBusinessHall(fixtures:MetroFixtures,box:Box,material:(color:string,r?:number,m?:number)=>MeshStandardMaterial,
  sign:Sign,glass:Surface,light:Surface,resources:{dispose():void}[]) {
  const [ground,startup,third]=hallLevels
  const ink=material('#26272b'),steel=material('#a4a6aa',.24,.34),wood=material('#ad7950')
  const stone=material('#b4aea4',.42),white=material('#f1eee6'),concrete=material('#9d9c9b')
  const orange=material('#f56723'),red=material('#b12332')
  const {left,mid,right,front,back,end,steps}=hallStairs
  const height=third-ground+2.85
  for(const u of [left,right]) box(stone,u,(front+end)/2,ground+height/2,.12,height,end-front)
  box(white,mid,end,ground+height/2,right-left,height,.12)
  box(stone,mid,(front+end)/2,third+2.9,right-left,.12,end-front)
  for(const [u,y] of [[mid+.85,ground],[mid-.85,third]]) {
    box(stone,u,front+.08,y+1.42,1.7,2.84,.16)
    box(ink,u,front-.01,y+.08,1.7,.16,.025)
  }
  for(const base of [ground,startup]) {
    const half=base+hallRise
    box(stone,mid,(back+end)/2,half-.09,right-left,.18,end-back)
    box(light,mid,end-.08,half+2.25,1.24,.12,.08)
    for(const direction of [1,-1]){
      const center=mid-direction*.85
      const start=direction===1?front:back
      const y=direction===1?base:half
      for(let i=0;i<steps;i++){
        const v=start+direction*i*hallTread,h=y+(i+1)*hallRise/steps
        box(stone,center,v+direction*hallTread/2,h-.14,1.7,.28,hallTread+.006)
        box(ink,center,v+direction*.047,h+.002,1.61,.006,.035)
        for(const u of [center-.73,center+.73]){
          if(i%2===0 || i===steps-1) box(steel,u,v+direction*.08,h+.43,.034,.9,.034)
        }
      }
      for(const u of [center-.73,center+.73]){
        const angle=direction*Math.atan2(hallRise,back-front)
        for(const h of [.45,.9]) fixtures.box(h===.9?wood:steel,u,y+hallRise/2+h+.08,-(front+back)/2,
          Math.hypot(back-front,hallRise),h===.9?.071:.035,.062,Math.PI/2,angle)
      }
    }
  }
  for(const y of hallLevels) {
    box(light,mid,front-.38,y+2.79,2.5,.04,.23)
    sign(y===third?'구름다리  →':y===startup?'3F  중앙도서관 연결통로':'2F  스타트업 연구원',mid,front-.32,y+2.53,2.35,.31)
  }
  // Stone cladding, directory and recessed office panels.
  const granite=document.createElement('canvas')
  granite.width=512
  granite.height=256
  const ctx=granite.getContext('2d')!
  ctx.fillStyle='#c7bbac'
  ctx.fillRect(0,0,512,256)
  let seed=814
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<48000;i++) {
    ctx.fillStyle=random()<.5?'#4335294a':'#ffffff6a'
    ctx.fillRect(random()*512,random()*256,random()*2+.3,random()*2+.3)
  }
  const texture=new CanvasTexture(granite)
  texture.colorSpace=SRGBColorSpace
  const facing=new MeshStandardMaterial({map:texture,roughness:.42})
  resources.push(texture,facing)
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)
    box(facing,245.54+i*1.05,113.20,ground+.285+j*.57,1.044,.565,.05)
  box(steel,247.09,113.135,ground+1.52,2.04,1.22,.065)
  for(let i=0;i<=5;i++)box(steel,247.47,113.117,ground+1.9-i*.184,2.68,.019,.045)
  const directory=new PaintedTexture(1200,704,c=>{
    const silver=c.createLinearGradient(0,0,1200,704)
    silver.addColorStop(0,'#afa99f')
    silver.addColorStop(.6,'#e3ded5')
    silver.addColorStop(1,'#aaa69e')
    c.fillStyle=silver
    c.fillRect(0,0,1200,704)
    c.fillStyle='#786348'
    c.font='bold 48px sans-serif'
    c.fillText('INFORMATION',474,89)
    c.fillStyle='#821c28'
    c.beginPath()
    c.moveTo(25,142)
    c.lineTo(99,142)
    c.lineTo(97,213)
    c.lineTo(62,240)
    c.lineTo(27,213)
    c.fill()
    c.fillStyle='white'
    c.font='bold 37px serif'
    c.fillText('KU',32,195)
    const rooms=['Faculty Offices, Doctoral Offices, Fitness Center','Faculty Offices, Student Council',
      'International Office, Career Development Center','KUBS Startup Station','Administration Office, Dean’s Office']
    rooms.forEach((name,i)=>{
      const top=131+i*108
      c.fillStyle='#831b22'
      c.fillRect(126,top,1074,101)
      c.fillStyle='#fff9e9'
      c.font='bold 65px sans-serif'
      c.fillText((5-i)+'F',146,top+74)
      c.font='39px sans-serif'
      c.fillText(name,262,top+65,910)
    })
  })
  directory.colorSpace=SRGBColorSpace
  const print=new MeshBasicMaterial({map:directory,toneMapped:false})
  resources.push(directory,print)
  box(print,247.09,113.086,ground+1.52,2.02,1.2,.009)
  // Office doors face arriving visitors and the third-floor stair landing.
  for(const [u,name] of [[239.68,'경력개발센터'],[243.73,'국제실']] as const) {
    box(ink,u,107.45,third+1.15,1.28,2.3,.085)
    box(wood,u,107.51,third+1.12,1.16,2.24,.065)
    box(steel,u+.42,107.59,third+1.06,.19,.045,.074)
    sign(name,u,107.56,third+1.68,.86,.19,Math.PI)
  }
  sign('←  중앙도서관 연결통로',241.55,107.51,third+1.73,2.08,.29,Math.PI)
  for(const h of [.14,1.18])box(ink,241.83,107.4,third+h,7.3,h===.14?.28:.14,.08)
  sign('중앙도서관  →',244.1,113.22,third+2.21,1.45,.24)
  // Open central glass doorway and continuous suspended tracks.
  box(concrete,240.135,103.41,startup,10.68,.016,19.7)
  box(ink,240.135,103.41,startup+2.79,10.68,.08,19.7)
  for(let i=0;i<10;i++){
    const v=94.3+i*1.89
    box(steel,240.14,v,startup+2.72,10.64,.043,.048)
    for(const u of [236.5,239.52,243.12]){
      box(ink,u,v,startup+2.64,.15,.16,.15)
      box(light,u,v,startup+2.55,.136,.027,.136)
    }
  }
  for(const [a,b] of [[234.8,238.14],[240.9,245.47]]) {
    box(glass,(a+b)/2,103.68,startup+1.32,b-a,2.64,.04)
    for(const u of [a,(a+b)/2,b])box(ink,u,103.68,startup+1.34,.058,2.68,.08)
    for(const h of [.05,2.61])box(ink,(a+b)/2,103.68,startup+h,b-a,.068,.08)
    for(let i=0;i<4;i++)box(white,(a+b)/2,103.71,startup+1.04+i*.055,b-a,.021,.014)
  }
  sign('KUBS  Startup Station',236.56,103.74,startup+1.91,2.78,.38,Math.PI)
  for(const [u,v] of startupTables){
    box(steel,u,v,startup+.795,.44,.066,.14)
    for(const side of [-1,1])box(ink,u+side*.12,v,startup+.831,.074,.009,.074)
    box(white,u,v,startup+.746,2.74,.065,1.24)
    box(steel,u,v,startup+1.95,2.62,.45,.045)
    for(const side of [-1,1]){
      box(ink,u+side*1.09,v,startup+2.44,.018,.54,.018)
      for(const end of [-1,1])box(white,u+side*1.23,v+end*.51,startup+.36,.065,.72,.065)
      for(const x of [u-.88,u,u+.88]){
        box(orange,x,v+side*.93,startup+.46,.48,.067,.46)
        box(orange,x,v+side*1.15,startup+.68,.48,.42,.067)
        for(const a of [-.18,.18])for(const b of [-.18,.18])box(steel,x+a,v+side*.93+b,startup+.23,.027,.46,.027)
      }
    }
  }
  for(const [u,v] of startupDesks) {
    box(red,u,v,startup+.25,1.68,.5,1.45)
    box(red,u,v+.62,startup+.72,1.68,.74,.22)
    for(const side of [-1,1]) box(red,u+side*.75,v,startup+.63,.18,.42,1.42)
  }
  for(let i=0;i<8;i++){
    const u=235.5+i*1.32
    box(wood,u,93.65,startup+1.38,1.31,2.71,.11)
    box(white,u,93.73,startup+1.35,1.23,1.69,.055)
    box(steel,u,93.83,startup+.58,1.31,.065,.27)
  }
}
