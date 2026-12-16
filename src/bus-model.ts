import {
  BufferGeometry, Color, DoubleSide, Float32BufferAttribute, MeshStandardMaterial, Uint16BufferAttribute, type Texture,
} from 'three'
import type { BusType } from './transit-routes'

type Vertex = [x:number,y:number,z:number]
type Span = [min:number,max:number]
interface Finish {
  color: Color
  livery?: number
  glass?: number
  lamp?: number
}

const paint: Finish = {color:new Color('#eeeae2'),livery:1}
const cream = {color:new Color('#c3c3ba')}
const red = {color:new Color('#a11523')}
const glass: Finish = {color:new Color('#35494e'),glass:1}
const windshield: Finish = {color:new Color('#2f4248'),glass:1}
const villageWindshield: Finish = {color:new Color('#1c2524'),glass:.62}
const chrome = {color:new Color('#8e9391')}
const trim = {color:new Color('#242b2d')}
const rubber = {color:new Color('#1b1e1f')}
const tireShoulder = {color:new Color('#2a2e2e')}
const hubcap = {color:new Color('#a3a9a6')}
const hubInset = {color:new Color('#686f6c')}
const step = {color:new Color('#78807b')}
const lowRail = {color:new Color('#d8a33b')}
const headlight: Finish = {color:new Color('#e2e8e6'),lamp:1}
const tailLight: Finish = {color:new Color('#9a171d'),lamp:2}
const led: Finish = {color:new Color('#171c1b'),lamp:3}
const reflector: Finish = {color:new Color('#e59b53'),lamp:4}

export const busDimensions = {
  city: {length:10.995,width:2.49,height:3.31,axle:5.40},
  coach: {length:12.03,width:2.495,height:3.50,axle:6.12},
  village: {length:8.995,width:2.49,height:3.21,axle:4.39},
}

class BodyMesh {
  private readonly positions:number[] = []
  private readonly normals:number[] = []
  private readonly colors:number[] = []
  private readonly details:number[] = []
  private readonly uvs:number[] = []
  private readonly indices:number[] = []

  face(a: Vertex,b: Vertex,c: Vertex,d: Vertex,finish: Finish,slide = 0) {
    const ax=b[0]-a[0], ay=b[1]-a[1], az=b[2]-a[2]
    const bx=c[0]-a[0], by=c[1]-a[1], bz=c[2]-a[2]
    const nx=ay*bz-az*by, ny=az*bx-ax*bz, nz=ax*by-ay*bx
    const length=Math.hypot(nx,ny,nz)
    if (length < 1e-7) return
    const i=this.positions.length/3
    this.positions.push(...a,...b,...c,...d)
    for (let j=0;j<4;j++) {
      this.normals.push(nx/length,ny/length,nz/length)
      this.colors.push(finish.color.r,finish.color.g,finish.color.b)
      this.details.push(finish.livery ?? 0,finish.glass ?? 0,finish.lamp ?? 0,slide)
    }
    this.uvs.push(0,0,1,0,1,1,0,1)
    this.indices.push(i,i+1,i+2,i,i+2,i+3)
  }

  box(w: number,h: number,l: number,x: number,y: number,z: number,finish: Finish) {
    const x0=x-w/2,x1=x+w/2,y1=y+h,z0=z-l/2,z1=z+l/2
    const a:Vertex=[x0,y,z1],b:Vertex=[x1,y,z1],c:Vertex=[x1,y1,z1],d:Vertex=[x0,y1,z1]
    const e:Vertex=[x0,y,z0],f:Vertex=[x1,y,z0],g:Vertex=[x1,y1,z0],k:Vertex=[x0,y1,z0]
    this.face(a,b,c,d,finish)
    this.face(f,e,k,g,finish)
    this.face(b,f,g,c,finish)
    this.face(e,a,d,k,finish)
    this.face(d,c,g,k,finish)
    this.face(e,f,b,a,finish)
  }

  finish() {
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new Float32BufferAttribute(this.positions,3))
    geometry.setAttribute('normal',new Float32BufferAttribute(this.normals,3))
    geometry.setAttribute('color',new Float32BufferAttribute(this.colors,3))
    geometry.setAttribute('busDetail',new Float32BufferAttribute(this.details,4))
    geometry.setAttribute('busUv',new Float32BufferAttribute(this.uvs,2))
    geometry.setIndex(new Uint16BufferAttribute(this.indices,1))
    geometry.computeBoundingSphere()
    return geometry
  }
}

function excluding(left: number,right: number,openings: Span[]) {
  const spans: Span[] = []
  let next=left
  for (const [from,to] of openings) {
    if (from>=right) break
    if (to<=next) continue
    if (from>next) spans.push([next,from])
    next=to
  }
  if (right>next) spans.push([next,right])
  return spans
}

function wheel(mesh: BodyMesh, side: number,x: number,z: number,r: number) {
  const y=r+.008
  const center = x*side
  const ring=(a:number,rad:number,offset:number):Vertex=>[
    center+offset*side,y+Math.sin(a)*rad,z+Math.cos(a)*rad,
  ]
  for (let i=0;i<20;i++) {
    const a=i*Math.PI/10,b=(i+1)*Math.PI/10
    const band=(r0:number,x0:number,r1:number,x1:number,finish:Finish) =>
      mesh.face(ring(b,r0,x0),ring(a,r0,x0),ring(a,r1,x1),ring(b,r1,x1),finish)
    band(r*.85,-.19,r,-.14,rubber)
    band(r,-.14,r,.14,rubber)
    band(r,.14,r*.83,.195,tireShoulder)
    band(r*.83,.195,r*.52,.198,rubber)
    band(r*.52,.198,r*.41,.212,hubcap)
    band(r*.41,.212,r*.14,.211,hubInset)
    band(r*.14,.211,0,.230,hubcap)
  }
}

export function buildBus(type: BusType) {
  const coach=type==='coach', village=type==='village'
  const {length,width,height,axle}=busDimensions[type]
  const z=length*.5, x=width*.5, deck=coach ? .79 : .38
  const sill=coach ? 1.78 : 1.39, top=height-.35
  const skirt=coach ? .58 : deck
  const nose=coach ? .33 : village ? .27 : .19
  const fenderZ=coach ? 3.01 : village ? 2.44 : 3.13
  const rearAxle=fenderZ-axle
  const shell=coach ? cream : paint
  const roof=coach ? red : paint
  const doors: Span[] = coach ? [[z-1.15,z-.32]] : [[-.79,.44],[z-1.34,z-.29]]
  const wheelCuts: Span[]=[[rearAxle-.57,rearAxle+.57],[fenderZ-.57,fenderZ+.57]]
  const model=new BodyMesh()
  const flank=(side:number,a:number,b:number,low:number,high:number,finish:Finish,offset=0,slide=0) => {
    if (b<=a) return
    const xx=(x+offset)*side
    const p:Vertex=[xx,low,a],q:Vertex=[xx,low,b],r:Vertex=[xx,high,b],s:Vertex=[xx,high,a]
    if(side<0) model.face(p,q,r,s,finish,slide)
    else model.face(q,p,s,r,finish,slide)
  }
  const nosePlate=(front:number,width:number,bottom:number,end:number,frontZ:number,finish:Finish,slope=0) => {
    const z0=front*frontZ,z1=front*(frontZ-slope)
    const a:Vertex=[-width,bottom,z0],b:Vertex=[width,bottom,z0],c:Vertex=[width,end,z1],d:Vertex=[-width,end,z1]
    if(front>0)model.face(a,b,c,d,finish)
    else model.face(b,a,d,c,finish)
  }
  for(const side of [-1,1]){
    const open=side<0 ? doors : []
    for (const [a,b] of excluding(-z+.18,z-nose,[...wheelCuts,...open].sort((a,b)=>a[0]-b[0]))) {
      flank(side,a,b,skirt,1.02,shell)
    }
    for (const [a,b] of excluding(-z+.18,z-nose,open)) {
      flank(side,a,b,1.02,sill,shell)
      if(coach)flank(side,a,b,1.56,sill,red,.004)
      if(village)flank(side,a,b,1.014,1.088,cream,.008)
      flank(side,a,b,sill-.084,sill+.075,trim,.015)
      flank(side,a,b,sill+.075,top-.09,glass,-.018)
      flank(side,a,b,top-.09,top+.08,roof)
      const count=Math.max(1,Math.round((b-a)/1.23))
      for(let i=0;i<=count;i++){
        const mullion=limitToSpan(a+(b-a)*i/count,a,b)
        flank(side,Math.max(a,mullion-.033),Math.min(b,mullion+.033),sill+.074,top-.083,trim,.012)
      }
    }
    for (const at of [rearAxle,fenderZ]) {
      wheel(model,side,x-.225,at,coach ? .517 : .491)
      flank(side,at-.58,at-.48,deck,1.07,trim,.018)
      flank(side,at+.48,at+.58,deck,1.07,trim,.018)
      flank(side,at-.49,at+.49,1.001,1.084,trim,.020)
    }
    for (const [a,b] of open) {
      flank(side,a,b,deck,top-.04,trim,-.28)
      for(let j=0;j<(coach ? 3 : 1);j++){
        model.box(.26,.09,b-a,-x+.13+j*.17,(coach ? .35 : deck)+j*.20,(a+b)/2,step)
      }
      const mid=(a+b)/2
      for(const [u,v,slide] of [[a+.014,mid-.024,-1],[mid+.024,b-.014,1]]){
        flank(side,u,v,deck,deck+.38,shell,.022,slide)
        flank(side,u,v,deck+.38,top-.11,glass,.026,slide)
        flank(side,u,u+.044,deck,top-.085,trim,.033,slide)
        flank(side,v-.047,v,deck,top-.085,trim,.033,slide)
        flank(side,u,v,deck+.34,deck+.41,trim,.038,slide)
        flank(side,u,v,top-.14,top-.09,trim,.032,slide)
      }
      model.box(.041,.95,.04,-x+.19,deck+.20,a+.087,lowRail)
    }
    const edge=x*side
    const rr=.19
    model.face([edge,top,-z+.18],[edge,top,z-nose],[edge-side*rr,height-.09,z-.37],
      [edge-side*rr,height-.09,-z+.34],roof)
    model.box(.105,.076,.37,side*(x+.07),sill+.58,z-.61,trim)
    model.box(.25,.36,.18,side*(x+.18),sill+.44,z-.46,trim)
  }
  model.box(2*(x-.19),.09,length-.65,0,height-.09,-.015,roof)
  model.box(coach ? 1.44 : 1.72,.135,coach ? 2.25 : 2.57,0,height-.19,-2.7,trim)
  const frontZ = (u:number,y:number) => z-.14*Math.abs(u)**4-.19*Math.max(0,y-sill)/(height-sill)
  const facePoint = (u:number,y:number,inset=0): Vertex => [u*(x-.095),y,frontZ(u,y)+inset]
  const level = (height:number) => () => height
  const panel = (bottom:(x:number)=>number,topEdge:(x:number)=>number,finish:Finish,inset=0) => {
    for (let i=0;i<8;i++) {
      const a=i/4-1,b=(i+1)/4-1
      model.face(facePoint(a,bottom(a),inset),facePoint(b,bottom(b),inset),
        facePoint(b,topEdge(b),inset),facePoint(a,topEdge(a),inset),finish)
    }
  }
  const bumper = deck-.18
  const lowerTrim = bumper+.12
  const redLine = (u:number) => sill-.34+.31*Math.abs(u)**3
  const villageBumper = (u:number) => .43+.19*Math.abs(u)**2
  panel(level(bumper),level(sill+.035),coach ? cream : paint)
  if (village) panel(level(bumper),villageBumper,trim,.016)
  if (coach) panel(redLine,level(sill+.068),red,.018)
  panel(level(sill+.067),level(top-.012),trim)
  panel(level(top-.012),level(top+.15),roof)
  panel(level(lowerTrim),level(lowerTrim+.062),trim,.015)
  for (const side of [-1,1]) {
    const glassCuts = [.023,.25,.50,.75,.934]
    for (let i=1;i<glassCuts.length;i++) {
      const a=side*glassCuts[i-1],b=side*glassCuts[i]
      model.face(facePoint(a,sill+.12,.018),facePoint(b,sill+.12,.018),
        facePoint(b,top-.074,.018),facePoint(a,top-.074,.018),village ? villageWindshield : windshield)
    }
  }
  nosePlate(-1,x-.16,deck,1.50,z-.022,shell)
  nosePlate(-1,x-.16,1.51,top-.028,z-.024,windshield,.091)
  nosePlate(-1,x-.17,top-.02,height-.09,z-.127,roof,.089)
  for (const side of [-1,1]) {
    const bridgeFace = (a:number,b:number,finish:Finish) => {
      model.face(facePoint(side,a),[x*side,a,z-nose],[x*side,b,z-nose],facePoint(side,b),finish)
    }
    bridgeFace(bumper,coach ? redLine(1) : sill+.067,shell)
    if (coach) bridgeFace(redLine(1),sill+.067,red)
    bridgeFace(sill+.067,top-.012,windshield)
    bridgeFace(top-.012,top+.14,roof)
    model.face(facePoint(side,top+.15),[x*side,top,z-nose],
      [(x-.19)*side,height-.09,z-.37],[(x-.19)*side,height-.09,z-.30],roof)
    const inner=(x-.16)*side, outer=x*side
    model.face([inner,deck,-z+.022],[outer,deck,-z+.18],[outer,1.51,-z+.18],[inner,1.51,-z+.022],shell)
    model.face([inner,1.51,-z+.022],[outer,1.51,-z+.18],[outer,top,-z+.18],[inner,top,-z+.116],windshield)
    const lampU=side*(coach ? .87 : .75), lampX=lampU*(x-.095)
    const lampY=bumper+.125
    if (village) {
      // The combination light follows the crease along the front bumper.
      const housing = (a:number,b:number,y0:number,y1:number,h0:number,h1:number,finish:Finish,d:number) =>
        model.face(facePoint(a*side,y0,d),facePoint(b*side,y1,d),facePoint(b*side,y1+h1,d),facePoint(a*side,y0+h0,d),finish)
      housing(.54,.98,.445,.584,.083,.184,trim,.024)
      housing(.56,.969,.459,.601,.065,.156,chrome,.031)
      housing(.59,.868,.473,.563,.033,.102,headlight,.038)
      housing(.893,.953,.602,.631,.085,.102,reflector,.039)
      model.box(.23,.073,.033,side*.54,.298,frontZ(side*.48,.34)+.032,trim)
    } else {
      model.box(coach ? .147 : .31,coach ? .42 : .20,.045,lampX,lampY,frontZ(lampU,lampY)+.026,trim)
      model.box(coach ? .068 : .22,.14,.047,lampX,lampY+.07,frontZ(lampU,lampY)+.053,headlight)
      model.box(.095,.064,.043,lampX,lampY+(coach ? .30 : .22),frontZ(lampU,lampY)+.047,reflector)
    }
    model.box(.17,.34,.055,side*(x-.26),.68,-z+.024,tailLight)
    model.box(.138,.063,.052,side*(x-.27),1.032,-z+.027,reflector)
    // Black metal wiper arms follow the curvature of the lower windshield.
    const root = side*.09, tip = side*.58, y0=sill+.53,y1=sill+.117
    model.face(facePoint(root-.015,y0,.038),facePoint(root+.014,y0,.038),
      facePoint(tip+.034,y1,.035),facePoint(tip+.001,y1,.035),trim)
    model.face(facePoint(root-.018,y0,.043),facePoint(root+.008,y0,.043),
      facePoint(side*.40+.017,sill+.32,.045),facePoint(side*.40-.013,sill+.32,.045),trim)
  }
  model.box(width-2*.16,.112,.083,0,deck-.053,-z+.049,trim)
  model.box(.41,.084,.035,0,bumper+.022,z+.020,lowRail)
  model.box(.41,.112,.031,0,.65,-z+.019,lowRail)
  const displayY=coach ? 2.69 : village ? 2.60 : 2.61
  // Route signs share the same atlas and instance transform as the shell.
  nosePlate(1,village ? 1.01 : .89,displayY,displayY+(village ? .28 : .25),frontZ(0,displayY)+.03,led,.031)
  nosePlate(-1,.48,2.38,2.65,z-.052,led,.019)
  const signZ=z-1.75
  flank(-1,signZ-.60,signZ+.59,sill+.50,sill+.738,led,.024)
  flank(1,-signZ-.60,-signZ+.59,sill+.50,sill+.738,led,.024)
  return model.finish()
}

function limitToSpan(x: number,a: number,b: number) {
  return Math.max(a,Math.min(x,b))
}

export function busMaterial(signs: Texture,count: number) {
  const material=new MeshStandardMaterial({side:DoubleSide,vertexColors:true,roughness:.58,metalness:.12})
  material.onBeforeCompile=shader=>{
    shader.uniforms.busSigns={value:signs}
    shader.uniforms.busSignCount={value:count}
    shader.vertexShader = `
      attribute vec4 busDetail;
      attribute vec4 serviceState;
      attribute vec2 busUv;
      varying vec4 appearance;
      varying vec4 service;
      varying vec2 signUv;
    `+shader.vertexShader
      .replace('#include <color_vertex>', `
        #ifdef USE_COLOR
          vColor = vec4(color,1.0);
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb *= mix(vec3(1.0),instanceColor,busDetail.x);
        #endif
        appearance = busDetail;
        service = serviceState;
        signUv = busUv;
      `)
      .replace('#include <begin_vertex>', `
        #include <begin_vertex>
        transformed.z += busDetail.w * serviceState.x * .43;
        transformed.x -= abs(busDetail.w) * serviceState.x * .045;
      `)
    shader.fragmentShader = `
      uniform sampler2D busSigns;
      uniform float busSignCount;
      varying vec4 appearance;
      varying vec4 service;
      varying vec2 signUv;
    `+shader.fragmentShader
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor,.20,appearance.y);
      `)
      .replace('#include <metalnessmap_fragment>',`
        #include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor,.22,appearance.y);
      `)
      .replace('#include <emissivemap_fragment>',`
        #include <emissivemap_fragment>
        if (appearance.z > .5 && appearance.z < 1.5) {
          totalEmissiveRadiance += vec3(.53,.68,.86)*(.28+service.w*.76);
        } else if (appearance.z > 1.5 && appearance.z < 2.5) {
          totalEmissiveRadiance += vec3(.63,.012,.008)*(.14+service.y*.69+service.w*.22);
        } else if (appearance.z > 2.5 && appearance.z < 3.5) {
          vec2 uv = vec2((service.z+mix(.004,.996,signUv.x))/busSignCount,mix(.009,.991,signUv.y));
          vec3 pixels = texture2D(busSigns,uv).rgb;
          totalEmissiveRadiance += pixels*(.70+service.w*.48);
        } else if (appearance.z > 3.5) {
          totalEmissiveRadiance += vec3(.30,.12,.018)*service.w;
        }
      `)
  }
  return material
}
