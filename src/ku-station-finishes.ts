import { leafMaterial } from './mesh-transfer'
import { northFrame,gateFloor } from './ku-gate-row-layout'
import type {Geography} from './geo'
import { MeshStandardMaterial, PlaneGeometry, Vector4 } from 'three'
import type { RowKit } from './ku-anam138'

// The scene supplies its HDR environment and the day / dusk / night intensity.
// The upper floors have a darker backing than the street-level clear glass.
export function stationFinishes({resources}:RowKit,geo:Geography) {
  const trees:Vector4[]=[]
  const {ax,az,x:ox,z:oz}=northFrame
  for(const [kind,x,z] of geo.data.points){
    if(kind!==4)continue
    const u=ax*(x-ox)+az*(z-oz),out=ax*(z-oz)-az*(x-ox)
    if(u< -179||u>10||out<3||out>9)continue
    // Same root, height and side-view sprite as plantTrees in meshes.ts.
    const seed=Math.sin((x+31)*14.123+z*81.015)*4137.17
    trees.push(new Vector4(u,geo.meshHeight(x,z)-gateFloor,out,5.7+4.5*(seed-Math.floor(seed))))
  }
  const pane=(opacity:number,roughness:number,metalness:number)=>new MeshStandardMaterial({
    color:0x364853,metalness,roughness,opacity,transparent:opacity<1,depthWrite:opacity===1,
  })
  const glass=pane(.46,.135,.58),upper=pane(.69,.115,.71),opaque=pane(1,.185,.69)
  for(const material of [glass,upper,opaque]){
    material.customProgramCacheKey=()=>`kuStationPane-${trees.length}`
    if(!trees.length)continue
    material.onBeforeCompile=shader=>{
      shader.uniforms.shopTrees={value:trees}
      shader.uniforms.crowns={get value(){return leafMaterial.map}}
      shader.vertexShader='varying vec3 rowPoint; varying vec3 reflectedRay;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vec4 localPane=instanceMatrix*vec4(transformed,1.);
        rowPoint=localPane.xyz;
        mat3 basis=mat3(modelMatrix);
        vec3 eyeRay=((modelMatrix*localPane).xyz-cameraPosition)*basis;
        reflectedRay=reflect(eyeRay,normalize(mat3(instanceMatrix)*normal));
      `)
      shader.fragmentShader=`
        uniform vec4 shopTrees[${trees.length}];
        uniform sampler2D crowns;
        varying vec3 rowPoint;
        varying vec3 reflectedRay;
      `+shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directSpecular *= .009;
        if(reflectedRay.z>.08){
          vec2 slope=reflectedRay.xy/reflectedRay.z;
          vec4 crown=vec4(0.);
          for(int i=0;i<${trees.length};i++){
            vec4 t=shopTrees[i];
            vec2 samplePos=(rowPoint.xy+slope*(t.z-rowPoint.z)-t.xy)/t.w;
            vec2 coords=samplePos/1.168+vec2(.47,.084/1.168);
            if(all(greaterThan(coords,vec2(.0))) && all(lessThan(coords,vec2(1.)))){
              vec4 c=texture2D(crowns,coords*vec2(.25,1.));
              if(c.a>crown.a)crown=c;
            }
          }
          float coverage=crown.a*.77;
          reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,crown.rgb*(.1+length(reflectedLight.indirectDiffuse)),coverage);
          reflectedLight.directSpecular*=1.-coverage;
          diffuseColor.a=mix(diffuseColor.a,1.,coverage*.58);
        }
      `)
    }
  }
  const floor=new MeshStandardMaterial({color:0x777471,roughness:.67})
  // The instance columns encode each shop's actual dimensions. Use metres
  // for grout and edge darkening so small rooms don't get smaller tiles.
  floor.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec4 roomCoord;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
      roomCoord=vec4((position.xz+0.5)*size,size);
    `)
    shader.fragmentShader='varying vec4 roomCoord;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 tiles=roomCoord.xy/.6;
      vec2 edge=abs(fract(tiles+.5)-.5);
      float seam=min(edge.x,edge.y);
      float aa=max(fwidth(tiles.x),fwidth(tiles.y));
      float joint=1.-smoothstep(.002,.006+aa,seam);
      float speckle=fract(sin(dot(floor(tiles),vec2(39.3,72.6)))*1324.49);
      float border=min(min(roomCoord.x,roomCoord.z-roomCoord.x),roomCoord.y);
      float shade=mix(.49,1.,smoothstep(0.,.56,border));
      diffuseColor.rgb *= shade*(.93+speckle*.12)*(1.-.48*joint*(1.-smoothstep(.01,.1,aa)));
    `)
  }
  resources.push(glass,upper,opaque,floor)
  return {glass,upper,opaque,floor}
}

// A 27.6 m repeat fits 92 modules of tactile paving. Every strip shares
// the same texture origin, even across the alley openings.
export const stationRepeat=27.6
export function stationSlab(l:number,r:number){
  const slab=new PlaneGeometry(r-l,Math.hypot(5.6,.1568))
  const uv=slab.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setX(i,(-r+uv.getX(i)*(r-l))/stationRepeat)
  return slab
}
