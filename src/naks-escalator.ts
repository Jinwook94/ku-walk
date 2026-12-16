import { BoxGeometry, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshBasicMaterial, MeshStandardMaterial } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { naksAccessHeight, naksBeltEnd, type NaksAccess } from './naks-access-layout'
import type { NaksPoweredEntrance } from './station-canopy-specs'

export function naksEscalatorMaterials() {
  const steel=new MeshStandardMaterial({color:'#9a9d98',metalness:.36,roughness:.41})
  const rubber=new MeshStandardMaterial({color:'#272e2d',roughness:.63})
  const dark=new MeshStandardMaterial({color:'#4d5554',roughness:.67})
  const up=new MeshBasicMaterial({color:'#65d789'})
  const down=new MeshBasicMaterial({color:'#e44740'})
  return {steel,rubber,dark,up,down,dispose(){
    for(const material of [steel,rubber,dark,up,down]) material.dispose()
  }}
}

export function buildNaksEscalator(room:Group,fixtures:MetroFixtures,link:NaksAccess,powered:NaksPoweredEntrance,
  palette:ReturnType<typeof naksEscalatorMaterials>) {
  const {x,z,direction,upperHeight}=link
  const {beltStart:start,beltWidth,lane,beltSpeed}=powered
  const {steel,rubber,dark,up,down}=palette
  const end=naksBeltEnd(link), run=end-start
  const steps=Math.ceil(run/.32), tread=run/steps
  const geometry=new BoxGeometry(tread+.008,.207,beltWidth)
  const step=new MeshStandardMaterial({color:'#565d5b',metalness:.25,roughness:.61})
  const phase={value:0}
  step.onBeforeCompile=shader=>{
    shader.uniforms.escalatorTravel=phase
    shader.vertexShader='uniform float escalatorTravel; attribute float beltDirection; varying vec3 ribPoint; varying float ribTop;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        ribPoint=position;
        ribTop=normal.y;
        float initial=instanceMatrix[3].x;
        float offset=mod(initial+escalatorTravel*beltDirection,${run.toFixed(6)})-initial;
        transformed.x+=offset;
        transformed.y-=offset*${(upperHeight/run).toFixed(6)};
      `)
    shader.fragmentShader='varying vec3 ribPoint; varying float ribTop;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float size=abs(fract(ribPoint.z*127.0)-.5);
      float grain=mix(.87,.60+.36*smoothstep(.12,.31,size),1.0-smoothstep(.24,.85,fwidth(ribPoint.z*127.0)));
      float edge=max(step(${(tread*.5-.018).toFixed(5)},abs(ribPoint.x)),step(${(beltWidth*.5-.025).toFixed(5)},abs(ribPoint.z)));
      edge*=max(step(.65,ribTop),step(.088,ribPoint.y));
      diffuseColor.rgb=mix(diffuseColor.rgb*grain,vec3(.68,.43,.061),edge*.76);
    `)
  }
  step.customProgramCacheKey=()=>run.toFixed(4)+':'+upperHeight.toFixed(4)+':'+beltWidth
  const travelSigns=new Float32Array(steps*2)
  const belt=new InstancedMesh(geometry,step,steps*2)
  const matrix=new Matrix4()
  for(const [laneIndex,side] of [-1,1].entries()) {
    const lateral=side*lane
    for(let i=0;i<steps;i++) {
      const along=tread*(i+.5), id=laneIndex*steps+i
      belt.setMatrixAt(id,matrix.makeTranslation(along,upperHeight*(1-along/run)-.1035,direction*lateral))
      travelSigns[id]=side*direction
    }
  }
  geometry.setAttribute('beltDirection',new InstancedBufferAttribute(travelSigns,1))
  belt.computeBoundingSphere()
  belt.boundingSphere!.radius+=.7
  belt.rotation.y=direction>0 ? 0 : Math.PI
  // The instanced steps move in local X. Both lanes share geometry and material.
  belt.position.set(x+direction*start,0,z)
  room.add(belt)

  const at=(d:number)=>x+direction*d
  for(const lateral of [-lane,lane]) {
    const side=Math.sign(lateral)
    for (const [runAt,y] of [[start-.23,upperHeight],[end+.24,0]]) {
      fixtures.box(steel,at(runAt),y-.036,z+lateral,.52,.074,beltWidth+.02)
      for(let i=0;i<5;i++) fixtures.box(dark,at(runAt+(i-2)*.051),y+.003,z+lateral,.013,.007,beltWidth-.01)
    }
    fixtures.box(dark,at((start+end)*.5),upperHeight*.5-.30,z+lateral,
      Math.hypot(run,upperHeight),.40,beltWidth+.08,0,-Math.atan(upperHeight/(direction*run)))
    for(const [r,upper] of [[start-.38,true],[end+.31,false]] as const) {
      const edge=z+lateral+side*beltWidth*.5
      const y=upper ? upperHeight : 0
      fixtures.box(dark,at(r),y+.41,edge,.09,.12,.083)
      fixtures.box(side*direction === (upper ? 1 : -1) ? up : down,at(r-.047*direction),y+.416,edge,.014,.067,.061)
    }
  }
  const shoulder=lane+beltWidth*.5+.025
  for(const edge of [-shoulder,0,shoulder]) {
    for(const [a,b] of [[start-.43,start],[start,end],[end,end+.49]]) {
      const y=naksAccessHeight(link,a), y1=naksAccessHeight(link,b)
      const length=Math.hypot(b-a,y1-y)
      const angle=Math.atan((y1-y)/(direction*(b-a)))
      fixtures.box(steel,at((a+b)*.5),(y+y1)*.5+.41,z+edge,length,.77,.10,0,angle)
      fixtures.box(rubber,at((a+b)*.5),(y+y1)*.5+.83,z+edge,length+.024,.082,.124,0,angle)
    }
  }
  return {
    advance(dt:number) { phase.value=(phase.value+dt*beltSpeed)%tread },
    dispose() {
      belt.dispose()
      geometry.dispose()
      step.dispose()
    },
  }
}
