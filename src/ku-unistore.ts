import {PaintedTexture} from './ku-artwork'
import {
  Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace,
  type Group,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { campusB1, uniEntrance, uniFurniture } from './ku-campus-layout'

export function addUniStore(group: Group, fixtures: MetroFixtures, center: number, width: number) {
  const resources: {dispose(): void}[] = []
  const std = (color: string, roughness = .69, metalness = 0) => {
    const material = new MeshStandardMaterial({color,roughness,metalness})
    resources.push(material)
    return material
  }
  const aluminum = std('#747d7a', .33, .49)
  const base = std('#414744')
  const mahogany = std('#391c20', .4)
  const oak = std('#9a6840')
  const pale = std('#e4dfd0', .45)
  const dark = std('#242323')
  const papers = ['#d8cab1','#e2e6dc','#8f394e','#353639','#567472','#bcc9a2','#cf9e65'].map(color => std(color))
  const glass = new MeshStandardMaterial({
    color:'#c2dedb', transparent:true, opacity:.17, roughness:.19, metalness:.13, depthWrite:false,
  })
  resources.push(glass)
  const light = new MeshBasicMaterial({color:'#fff6e5'})
  resources.push(light)
  const {front,halfWidth} = uniEntrance
  const box = (m: MeshStandardMaterial | MeshBasicMaterial,u: number,v: number,h: number,w: number,t: number,d: number) =>
    fixtures.box(m,center+u,campusB1+h,-v,w,t,d)

  function sign(u: number,v: number,y: number,w: number,h: number,paint: (ctx: CanvasRenderingContext2D) => void) {
    const texture=new PaintedTexture(1024,256,paint)
    texture.colorSpace = SRGBColorSpace
    const material = new MeshBasicMaterial({map:texture,transparent:true,alphaTest:.32,toneMapped:false})
    resources.push(texture,material)
    const mesh = new Mesh(new PlaneGeometry(w,h),material)
    mesh.rotation.y = Math.PI
    mesh.position.set(center+u,campusB1+y,-v)
    group.add(mesh)
  }
  function lettering(ctx: CanvasRenderingContext2D, text: string, fill: string, font: string, limit: number) {
    ctx.fillStyle = fill
    ctx.font = font
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillText(text,512,133,limit)
  }

  // Aluminum curtain-wall bays, with the paired leaves held open.
  for (const side of [-1,1]) {
    const bay = (width/2-halfWidth)/3
    for (let index=0;index<3;index++) {
      const u=side*(halfWidth+bay*(index+.5))
      box(base,u,front,.29,bay,.58,.12)
      box(glass,u,front,1.44,bay-.055,1.72,.025)
      box(glass,u,front,2.67,bay-.055,.66,.025)
      box(aluminum,u+side*bay/2,front,1.59,.066,3.18,.088)
    }
    box(aluminum,side*halfWidth,front,1.32,.079,2.64,.10)
    box(glass,side*halfWidth,front-.51,1.12,.025,2.16,1.0)
    for (const y of [.04,2.22]) box(aluminum,side*halfWidth,front-.51,y,.069,.067,1.03)
    box(aluminum,side*halfWidth,front-1.025,1.13,.069,2.2,.069)
    box(aluminum,side*(halfWidth-.045),front-.83,1.04,.082,.35,.06)
  }
  for (const y of [.57,2.31,3.01]) box(aluminum,0,front,y,width,.065,.087)
  box(base,0,front,2.36,halfWidth*2,.095,.12)
  box(glass,0,front,2.67,halfWidth*2,.57,.025)

  box(mahogany,3.48,front+.09,2.65,2.53,.30,.21)
  box(mahogany,-2.85,front+.09,2.65,1.26,.27,.21)
  sign(3.48,front+.21,2.65,2.50,.30,ctx=>lettering(ctx,'KOREA UNIVERSITY','#fff6ee','600 126px sans-serif',980))
  sign(-2.85,front+.21,2.65,1.24,.27,ctx=>lettering(ctx,'Books &','#fff6ee','600 126px sans-serif',920))
  sign(.10,front+.24,2.65,4.18,.66,ctx=>{
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.font='900 224px sans-serif'
    ctx.strokeStyle='#123b63'
    ctx.lineWidth=26
    ctx.strokeText('UNI STORE',512,134,974)
    ctx.strokeStyle='#67b2e4'
    ctx.lineWidth=10
    ctx.strokeText('UNI STORE',512,134,974)
    lettering(ctx,'UNI STORE','#ccf017','900 224px sans-serif',974)
  })

  for (const {kind,u,v,w,d} of uniFurniture) {
    if (kind==='counter') {
      box(oak,u,v,.49,w,.98,d)
      box(pale,u,v,1.01,w+.09,.08,d+.09)
      box(dark,u-.44,v+.10,1.19,.28,.25,.25)
      continue
    }
    if (kind==='board') {
      box(mahogany,u,v,.98,w,1.88,.065)
      box(base,u,v,.055,w,.11,d)
      sign(u,v+.04,1.21,w*.87,.34,ctx=>lettering(ctx,'고려대학교','#fff1d9','700 136px sans-serif',958))
      continue
    }
    if (kind==='rack') {
      for (const y of [.13,.64,1.11,1.58]) box(aluminum,u,v,y,w,.035,d)
      box(aluminum,u,v,.9,.052,1.65,.052)
      for (let i=0;i<3;i++) for(const y of [.4,.87,1.34]) {
        box(papers[(i+Math.floor(y*10))%papers.length],u+(i-1)*.24,v+.19,y,.174,.304,.04)
      }
      continue
    }
    const shelfCount = kind==='wall' ? 5 : 3
    const along = d>w
    for (let row=0;row<shelfCount;row++) {
      const level=.18+row*.40
      box(oak,u,v,level,w,.055,d)
      for(let i=0;i<Math.floor(Math.max(w,d)/.14);i++) {
        const offset=-Math.max(w,d)/2+.083+i*.14
        const variedHeight=.13+(i*19+row*13)%12*.015
        box(papers[(i*3+row*2)%papers.length],u+(along ? 0 : offset),v+(along ? offset : 0),
          level+.035+variedHeight/2,along ? w*.49 : .085,variedHeight,along ? .085 : d*.5)
      }
    }
    box(oak,u,v,.077,w,.154,d)
  }
  for (const u of [-3.8,0,3.8]) for(const v of [52.6,55.7]) {
    box(pale,u,v,3.27,1.38,.10,.46)
    box(light,u,v,3.21,1.27,.025,.37)
  }
  return resources
}
