import {MeshoptDecoder} from 'meshoptimizer/decoder'
import {digest} from './world-archive'
import {unpackModel,type PedestrianPack} from './pedestrian-codec'
import { sculptStudent,studentFinish,studentSilhouette } from './ku-student-portrait'
import { studentDyes,studentModels } from './ku-students'
import {
  BufferAttribute, BufferGeometry, Color, DataTexture, DataUtils, DoubleSide, HalfFloatType, InstancedBufferAttribute, InstancedMesh,
  MeshLambertMaterial, MeshStandardMaterial, LinearFilter, RepeatWrapping, RGBAFormat, SRGBColorSpace, TextureLoader, type Matrix4,type Texture,
} from 'three'

const modelNames = {
  students:studentModels,
  walkers:['commuter','visitor','walker','shopper'],
  display:['display-navy','display-gray'],
} as const
type Cast = keyof typeof modelNames
const base = import.meta.env.BASE_URL + 'pedestrians/'
const atlasSize = [8,4]
const dyes=studentDyes.map(color=>new Color(color))
interface AttentionRig {
  legs?:{start:number;points:number[][]}[]
  neck:number
  head:number[]
  eye:number[]
  eyeTile:number
  restFrames:number
  restCycle:number
}
export interface PedestrianAsset {
  attention?:AttentionRig
  hairTile?:number
  hairTint?:string
  apparel?:Int32Array
  faceTile?:number
  jacketTile?:number
  height:number
  frames: number
  cycle: number
  attributes: Record<string,BufferAttribute>
  near: BufferAttribute
  far: BufferAttribute
  animation: DataTexture
  atlas: Texture
  roughness?: Float32Array
}

type Asset=PedestrianAsset

// The shoe tracks and the ground solver use the same immutable clip.
// Decode once, without the temporary array made by TypedArray.from.
export function boneMatrices(asset:PedestrianAsset){
  const data=asset.animation.image.data as Uint16Array
  const matrices=new Float32Array(data.length)
  for(let i=0;i<data.length;i++)matrices[i]=DataUtils.fromHalfFloat(data[i])
  return matrices
}

interface Pack {
  attention?:AttentionRig
  hairTile?:number
  hairTint?:string
  traitCount?:number
  apparel?:number[]
  blinkCount?:number
  visibility?:boolean
  faceTile?:number
  jacketTile?:number
  height:number
  version:number
  verts:number
  joints:number
  frames:number
  cycle:number
  near:number
  far:number
  roughness?:number[]
}
export interface PedestrianLighting {
  sunMatrix: {value:Matrix4}
  sunDepth: {value:Texture}
  directShadows: {value:number}
}
// One shared immutable asset per outfit. Calls from a returning region and
// the original full-cast loader share in-flight work. A failed download
// must not invalidate textures already used by other walkers.
const library=new Map<string,Promise<Asset>>()
const packs:Record<string,PedestrianPack>|undefined=import.meta.env.PEDESTRIAN_PACKS
async function fetchModel(name:string){
  const pack=packs?.[name]
  if(pack && MeshoptDecoder.supported && globalThis.crypto?.subtle && typeof DecompressionStream!=='undefined'){
    try{
      const response=await fetch(import.meta.env.BASE_URL+'assets/'+pack.file,{signal:AbortSignal.timeout(15000)})
      if(!response.ok)throw Error('Pedestrian archive HTTP '+response.status)
      const data=await response.arrayBuffer()
      if((await digest(data))+'.bin'!==pack.file)throw Error('Model checksum mismatch')
      const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
      const [decoded]=await Promise.all([new Response(stream).arrayBuffer(),MeshoptDecoder.ready])
      return unpackModel(new Uint8Array(decoded),pack,MeshoptDecoder)
    }catch(error){console.warn('Loading the original pedestrian model',name,error)}
  }
  const response=await fetch(base+name+'.bin')
  if(!response.ok)throw Error('보행자 모델 HTTP '+response.status)
  return response.arrayBuffer()
}

export type AtlasLoader=(name:string)=>Promise<Texture|undefined>
async function loadModel(name:string,compressed?:AtlasLoader):Promise<Asset> {
  const image=Promise.resolve(compressed?.(name)).then(t=>t??new TextureLoader().loadAsync(base+name+'.webp'))
  try {
    const [data,atlas] = await Promise.all([fetchModel(name),image])
    return decodeModel(data,atlas)
  } catch (error) {
    // Release the texture even if the binary failed before the image finished.
    void image.then(atlas=>atlas.dispose(),()=>{})
    throw error
  }
}

function decodeModel(buffer:ArrayBuffer,atlas:Texture): Asset {
  const length = new DataView(buffer).getUint32(0,true)
  const pack:Pack = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,4,length)))
  if (pack.version!==1 || pack.verts<1 || pack.verts>65535 || pack.joints<1 || pack.frames<2) {
    throw new Error('보행자 모델 형식이 다릅니다.')
  }
  const aligned = (size: number) => Math.ceil(size/4)*4
  let offset=4+aligned(length)
  const take = <T extends Float32Array | Int8Array | Int16Array | Uint8Array | Uint16Array>(
    ArrayType: { new (buffer:ArrayBuffer,offset:number,count:number):T },count: number,size: number,normalized=false,
  )=>{
    const result=new ArrayType(buffer,offset,count)
    offset+=aligned(result.byteLength)
    return new BufferAttribute(result,size,normalized)
  }
  const attributes:Asset['attributes'] = {
    position:take(Int16Array,pack.verts*3,3,true),
    normal:take(Int8Array,pack.verts*3,3,true),
    uv:take(Float32Array,pack.verts*2,2),
    atlasTile:take(Uint8Array,pack.verts,1),
    joints:take(Uint8Array,pack.verts*4,4),
    jointWeight:take(Uint8Array,pack.verts*4,4,true),
  }
  const near=take(Uint16Array,pack.near,1)
  const far=take(Uint16Array,pack.far,1)
  const rows=pack.frames+(pack.attention ? pack.attention.restFrames+2 : 0)
  const animation = new DataTexture(new Uint16Array(buffer,offset,pack.joints*rows*12),
    pack.joints*3,rows,RGBAFormat,HalfFloatType)
  if(pack.blinkCount){
    const start=offset+pack.joints*rows*24
    const ids=new Uint16Array(buffer,start,pack.blinkCount*4)
    const delta=new Int16Array(buffer,start,ids.length)
    const blink=new Int16Array(pack.verts*4)
    const visibility=pack.visibility ? new Uint8Array(buffer,start+ids.byteLength,pack.verts) : undefined
    for(let i=0;i<pack.verts;i++)blink[4*i+3]=visibility?.[i] ?? 255
    for(let i=0;i<ids.length;i+=4){
      if(ids[i]>=pack.verts)throw new Error('눈꺼풀 정점 범위 오류 '+ids[i])
      blink.set(delta.subarray(i+1,i+4),ids[i]*4)
    }
    attributes.blinkOffset=new BufferAttribute(blink,4)
    if(pack.traitCount){
      const records=new Uint16Array(buffer,start+ids.byteLength+aligned(pack.verts),pack.traitCount*7)
      const axes=[new Uint16Array(pack.verts*3),new Uint16Array(pack.verts*3)]
      for(const [axis,data] of axes.entries()){
        data.fill(0x8080)
        for(let i=0;i<records.length;i+=7){
          const v=records[i],at=i+1+axis*3
          data.set(records.subarray(at,at+3),3*v)
        }
        attributes['faceAxis'+axis]=new BufferAttribute(data,3)
      }
    }
  }
  // Texel centres select individual matrix rows. Interpolate only along the
  // motion axis, wrapping the last pose into the first without an extra fetch.
  animation.minFilter=animation.magFilter=LinearFilter
  animation.wrapT=RepeatWrapping
  animation.needsUpdate=true
  atlas.colorSpace=SRGBColorSpace
  atlas.flipY=false
  atlas.anisotropy=pack.roughness ? 4 : 2
  let roughness:Float32Array|undefined
  if(pack.roughness) {
    roughness=new Float32Array(atlasSize[0]*atlasSize[1]).fill(.75)
    roughness.set(pack.roughness.slice(0,roughness.length))
  }
  const apparel=pack.apparel && new Int32Array(atlasSize[0]*atlasSize[1])
  if(apparel)apparel.set(pack.apparel!)
  return {apparel,attention:pack.attention,hairTile:pack.hairTile,hairTint:pack.hairTint,faceTile:pack.faceTile,jacketTile:pack.jacketTile,height:pack.height,frames:pack.frames,cycle:pack.cycle,attributes,near,far,animation,atlas,roughness}
}

export function loadPedestrianModel(name:string,compressed?:AtlasLoader) {
  let pending=library.get(name)
  if(!pending){
    pending=loadModel(name,compressed).catch(error=>{
      library.delete(name)
      throw error
    })
    library.set(name,pending)
  }
  return pending
}

export function loadPedestrianModels(cast:Cast='walkers',compressed?:AtlasLoader) {
  return Promise.all(modelNames[cast].map(name=>loadPedestrianModel(name,compressed)))
}

// The camera and the sun must sample exactly the same point in the walk cycle.
export const boneSampling=`
      vec4 boneRows(int row,ivec4 indices,vec4 weights) {
        vec2 size=vec2(textureSize(castAnimation,0));
        vec4 col=(vec4(indices)+float(row)+.5)/size.x;
        float t=(poseFrame.x+.5)/size.y;
        return textureLod(castAnimation,vec2(col.x,t),0.0)*weights.x
          + textureLod(castAnimation,vec2(col.y,t),0.0)*weights.y
          + textureLod(castAnimation,vec2(col.z,t),0.0)*weights.z
          + textureLod(castAnimation,vec2(col.w,t),0.0)*weights.w;
      }
`

function pedestrianMaterial(asset:Asset,lighting:PedestrianLighting) {
  const params={color:'#dbd9d7',map:asset.atlas,side:DoubleSide,alphaTest:.31}
  const material=asset.roughness ? new MeshStandardMaterial(params) : new MeshLambertMaterial(params)
  const animatedEyes=!!asset.attributes.blinkOffset
  const variants=!!asset.attributes.faceAxis0
  const gaze=asset.attention
  const varsity=asset.jacketTile!==undefined
  const fibers=!!asset.hairTint
  material.customProgramCacheKey=()=>(fibers?'fibers-':'')+(varsity?'student-varsity':gaze?'student-gaze':variants?'student-traits':asset.apparel?'student-outfit':animatedEyes?'pedestrian-eyes':'pedestrian-base')
  material.onBeforeCompile = shader => {
    if(asset.apparel){
      shader.uniforms.castLayers={value:asset.apparel}
      shader.uniforms.castDyes={value:dyes}
    }
    if(gaze){
      shader.uniforms.castHead={value:[...gaze.head,gaze.neck]}
      shader.uniforms.castEye={value:[...gaze.eye,gaze.eyeTile]}
    }
    if(fibers)shader.uniforms.castHairTint={value:new Color(asset.hairTint)}
    if(variants)shader.uniforms.castHairTile={value:asset.hairTile}
    shader.uniforms.castFaceTile={value:asset.faceTile ?? -1}
    shader.uniforms.castJacketTile={value:asset.jacketTile ?? -1}
    shader.uniforms.castAnimation={value:asset.animation}
    shader.uniforms.castSunMatrix=lighting.sunMatrix
    shader.uniforms.castSunDepth=lighting.sunDepth
    shader.uniforms.castSunEnabled=lighting.directShadows
    if(asset.roughness) shader.uniforms.castRoughness={value:asset.roughness}
    shader.vertexShader=`
      uniform highp sampler2D castAnimation;
      uniform mat4 castSunMatrix;
      attribute vec4 joints;
      attribute vec4 jointWeight;
      ${gaze ? `
        attribute vec4 poseFrame;
        uniform vec4 castHead,castEye;
        mat2 yawRotation(float radiansY){
          float c=cos(radiansY),s=sin(radiansY);
          return mat2(c,-s,s,c);
        }
      ` : 'attribute vec2 poseFrame;'}
      ${animatedEyes ? 'attribute vec4 blinkOffset;' : ''}
      ${asset.apparel ? `
        attribute vec4 outfit;
        uniform int castLayers[${atlasSize[0]*atlasSize[1]}];
        uniform vec3 castDyes[${dyes.length}];
        varying vec3 vDye;
      ` : ''}
      ${variants ? `
        uniform float castHairTile;
        attribute vec4 traits;
        attribute vec3 faceAxis0,faceAxis1;
        // Each component holds a signed displacement and a signed normal delta.
        vec3 offsetOf(vec3 a){return (floor(a/256.)-128.)/8000.;}
        vec3 normalOf(vec3 a){return (mod(a,256.)-128.)/96.;}
      ` : ''}
      attribute float atlasTile;
      uniform float castJacketTile;
      ${variants && gaze ? 'varying vec2 vFinish;' : ''}
      varying vec3 vCastTile;
      varying vec3 vCastShadow;
      varying float vVisibility;
      ${boneSampling}
      ${variants && gaze ? studentSilhouette : ''}
    `+shader.vertexShader
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        ivec4 indices=ivec4(joints)*3;
        vec4 weights=jointWeight/max(dot(jointWeight,vec4(1.0)),.001);
        vec4 rowX=boneRows(0,indices,weights);
        vec4 rowY=boneRows(1,indices,weights);
        vec4 rowZ=boneRows(2,indices,weights);
        ${variants ? 'objectNormal+=traits.x*normalOf(faceAxis0)+traits.y*normalOf(faceAxis1);' : ''}
        ${gaze ? `
          // Neck, skull, jaw and eye influences in the bind pose. Blend the
          // turn through the neck without dragging the collar or shoulders.
          vec4 relative=joints-vec4(castHead.w);
          vec4 influence=step(vec4(.5),relative)*(1.-step(vec4(5.5),relative));
          influence+=.32*(1.-step(vec4(.5),abs(relative)));
          float follow=dot(weights,influence);
          bool eyeball=atlasTile==castEye.w;
          mat2 turn=mat2(1.);
          mat2 glance=mat2(1.);
          if(eyeball){
            glance=yawRotation(poseFrame.w);
            objectNormal.xz=glance*objectNormal.xz;
          }
          if(follow>0.){
            turn=yawRotation(poseFrame.z*follow);
            objectNormal.xz=turn*objectNormal.xz;
          }
        ` : ''}
        objectNormal=vec3(dot(rowX.xyz,objectNormal),dot(rowY.xyz,objectNormal),dot(rowZ.xyz,objectNormal));
      `)
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        vec4 source=vec4(position*2.1,1.0);
        ${animatedEyes ? 'source.xyz+=blinkOffset.xyz*(poseFrame.y*.00001); vVisibility=blinkOffset.w/255.;' : 'vVisibility=1.;'}
        ${variants ? 'source.xyz+=traits.x*offsetOf(faceAxis0)+traits.y*offsetOf(faceAxis1);' : ''}
        ${gaze ? `
          if(eyeball){
            vec2 pivot=vec2(sign(source.x)*castEye.x,castEye.z);
            source.xz=pivot+glance*(source.xz-pivot);
          }
          ${variants ? sculptStudent : ''}
          if(follow>0.)source.xz=castHead.xz+turn*(source.xz-castHead.xz);
        ` : ''}
        transformed=vec3(dot(rowX,source),dot(rowY,source),dot(rowZ,source));
        ${variants && gaze ? 'transformed=fittedStudent(transformed,castHead.y);' : ''}
        ${asset.apparel ? `
          int layer=castLayers[int(atlasTile)];
          // Every triangle has one material. Collapse the entire bag, including
          // buckles and straps, when this student is travelling without one.
          if(layer>=4 && outfit.w<.5)transformed=vec3(0.);
          int dye=layer>0 && layer<=4 ? int(outfit[layer-1]) : 0;
          vDye=castDyes[dye];
          ${variants ? `
            if(atlasTile<.5)vDye*=exp2(vec3(.29,.43,.49)*traits.z);
            if(atlasTile==castHairTile){
              // Cool espresso, warm copper and ash-blond highlights.
              float light=smoothstep(.46,.98,traits.w);
              ${gaze ? `// Keep darker roots around the parting.
              float root=smoothstep(.045,.105,source.y-castEye.y)
                         *(1.-smoothstep(.005,.057,abs(source.x)));
              light*=1.-.32*root;` : ''}
              vec3 lift=mix(vec3(3.55,2.48,2.04),vec3(2.86,3.25,3.66),.5+.5*traits.x);
              vDye*=exp2(vec3(.92,.74,.71)*traits.w+lift*light);
            }
          ` : ''}
        ` : ''}
        vCastTile=vec3(mod(atlasTile,${atlasSize[0]}.0),floor(atlasTile/${atlasSize[0]}.0),float(atlasTile==castJacketTile));
        vec4 world=modelMatrix*instanceMatrix*vec4(transformed,1.0);
        vCastShadow=(castSunMatrix*world).xyz*.5+.5;
      `)
    shader.fragmentShader=`
      ${asset.apparel ? 'varying vec3 vDye;' : ''}
      ${fibers ? 'uniform float castHairTile; uniform vec3 castHairTint;' : ''}
      ${gaze ? 'uniform vec4 castEye;' : ''}
      uniform sampler2D castSunDepth;
      uniform float castSunEnabled;
      uniform float castFaceTile;
      ${asset.roughness ? `uniform float castRoughness[${atlasSize[0]*atlasSize[1]}];` : ''}
      ${variants && gaze ? 'varying vec2 vFinish;' : ''}
      varying vec3 vCastTile;
      varying vec3 vCastShadow;
      varying float vVisibility;
    `+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec2 grid=vec2(${atlasSize[0]}.0,${atlasSize[1]}.0);
        vec2 origin=mix(vCastTile.xy,vec2(2.0),vCastTile.z);
        vec2 span=mix(vec2(1.0),vec2(6.0,2.0),vCastTile.z)-.048;
        ${fibers ? `
          bool isHair=abs(dot(vCastTile.xy,vec2(1.,8.))-castHairTile)<.5;
          if(isHair)span=vec2(2.-.048);
        ` : ''}
        vec2 tileUV=(origin+.024+fract(vMapUv)*span)/grid;
        vec2 dx=dFdx(vMapUv)*span/grid,dy=dFdy(vMapUv)*span/grid;
        vec4 clothing=textureGrad(map,tileUV,dx,dy);
        ${fibers ? `
          vec2 strandFlow=(clothing.rb-.5)*2.;
          float strandLight=clothing.g;
          if(isHair)clothing.rgb=castHairTint*strandLight;
        ` : ''}
        ${gaze ? 'float portraitWeight=0.,skinHeight=0.,oil=0.;' : ''}
        if(castFaceTile>=0.0 && vCastTile.x<.5 && vCastTile.y<.5){
          // Same 512px crop of the 2048px MakeHuman UV layout as the offline bake.
          vec2 local=(vMapUv-vec2(1472.,800.)/2048.)*4.;
          float edge=max(abs(local.x-.5),abs(local.y-.5));
          if(edge<.5){
            vec2 faceOrigin=vec2(mod(castFaceTile,grid.x),floor(castFaceTile/grid.x));
            vec2 faceUV=(faceOrigin+.024+local*.952)/grid;
            vec4 faceColor=textureGrad(map,faceUV,dx*4.,dy*4.);
            float fade=smoothstep(.398,.5,edge);
            ${gaze ? `
              portraitWeight=1.-fade;
              skinHeight=(faceColor.a-.5)*portraitWeight;
              faceColor.a=1.;
              // The nose and lips retain a narrower highlight than the cheeks.
              vec2 nose=(local-vec2(.58,.5))/vec2(.105,.059);
              vec2 lips=(local-vec2(.764,.5))/vec2(.042,.068);
              oil=max(exp(-dot(nose,nose)),exp(-dot(lips,lips)));
              ${variants ? studentFinish : ''}
            ` : ''}
            clothing=mix(faceColor,clothing,fade);
          }
        }
        ${varsity ? `
          float clothHeight=clothing.a;
          if(vCastTile.z>.5)clothing.a=1.;
        ` : ''}
        diffuseColor*=clothing;
        ${asset.apparel ? 'diffuseColor.rgb*=vDye;' : ''}
      `)
      .replace('#include <roughnessmap_fragment>',asset.roughness ? `
        int tile=int(round(vCastTile.y))*${atlasSize[0]}+int(round(vCastTile.x));
        float roughnessFactor=castRoughness[tile];
        ${gaze ? `
          bool cornea=float(tile)==castEye.w;
          if(cornea)roughnessFactor=.155;
          roughnessFactor=mix(roughnessFactor,.49-.145*oil+.07*skinHeight,portraitWeight);
        ` : ''}
        ${varsity ? `
        float leather=0.,thread=0.;
        if(vCastTile.z>.5){
          // Trace the same curved armhole as varsityPrint in print coordinates.
          float u=vMapUv.x*1000.,v=vMapUv.y*1000.;
          float t=2.*v/(464.+sqrt(464.*464.-56.*v));
          float edge=v<450. ? 53.+86.*t-78.*t*t : 61.-23.*(v-450.)/450.;
          float seam=200.-abs(mod(u,400.)-200.)-edge;
          leather=max(step(800.,u),1.-smoothstep(-1.,1.,seam))*(1.-smoothstep(891.,895.,v));
          // Ivory appliqué on dark wool and the embroidered sleeve shield.
          float badge=step(816.,u)*step(u,866.)*step(194.,v)*step(v,392.)*
            (1.-smoothstep(.08,.13,clothing.r-clothing.b))*smoothstep(.54,.61,clothHeight);
          float feltPatch=step(631.,u)*step(u,706.)*step(v,430.);
          float embroidery=max(step(u,315.)*step(v,824.),feltPatch)*(1.-leather);
          thread=smoothstep(.16,.6,clothing.g)*max(embroidery,badge)*step(95.,v);
          roughnessFactor=mix(mix(.84,.405,leather),.51,thread);
          if(vMapUv.x>.593 && vMapUv.x<.607 && vMapUv.y<.89 && clothHeight>.72)roughnessFactor=.34;
        }` : ''}
      ` : '#include <roughnessmap_fragment>')
      .replace('#include <normal_fragment_maps>',gaze || varsity ? `
        #include <normal_fragment_maps>
        // Differentiate the packed height in view space, where lengths are
        // metres. Mip filtering and distance fade suppress distant sparkle.
        vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
        ${gaze ? `
          vec2 gradient=vec2(dFdx(skinHeight),dFdy(skinHeight));
          if(portraitWeight>0. && vViewPosition.z<8.){
            vec3 tx=cross(sy,normal),ty=cross(normal,sx);
            float area=dot(sx,tx)*faceDirection;
            float depth=.00046*(1.-smoothstep(3.,8.,vViewPosition.z));
            vec3 relief=(gradient.x*tx+gradient.y*ty)*depth;
            normal=normalize(normal-sign(area)*relief/max(abs(area),1.e-10));
          }
        ` : ''}
        ${varsity ? `if(vCastTile.z>.5 && vViewPosition.z<12.){
          vec2 slopes=vec2(textureGrad(map,tileUV+dx,dx,dy).a,
                           textureGrad(map,tileUV+dy,dx,dy).a)-clothHeight;
          vec3 tx=cross(sy,normal),ty=cross(normal,sx);
          float area=dot(sx,tx)*faceDirection;
          float scale=.012*(1.-smoothstep(4.,12.,vViewPosition.z));
          vec3 relief=(slopes.x*tx+slopes.y*ty)*scale;
          normal=normalize(normal-sign(area)*relief/max(abs(area),1.e-10));
        }` : ''}
      ` : '#include <normal_fragment_maps>')
      .replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=vVisibility;
        reflectedLight.directDiffuse*=mix(.45,1.,vVisibility);
        reflectedLight.directSpecular*=vVisibility;
        ${asset.roughness ? 'reflectedLight.directSpecular*=mix(1.0,.27,smoothstep(.15,.65,roughnessFactor));' : ''}
        ${varsity ? `
          if(vCastTile.z>.5){
            // Wool fibres catch light at grazing angles. Smooth sleeves
            // reflect the upper sky, including on the shaded side of a fold.
            vec3 viewDir=normalize(vViewPosition);
            float grazing=1.-clamp(dot(normal,viewDir),0.,1.);
            vec3 skyRay=inverseTransformDirection(reflect(-viewDir,normal),viewMatrix);
            float sky=smoothstep(-.18,.72,skyRay.y);
            vec3 wool=(.012+.082*sqrt(diffuseColor.rgb))*grazing*grazing;
            vec3 gloss=vec3(.016,.019,.023)*sky*(.36+2.4*grazing*grazing);
            reflectedLight.indirectSpecular+=mix(wool,gloss,leather)*vVisibility*(1.-thread);
          }
        ` : ''}
        ${fibers ? `
          #if NUM_DIR_LIGHTS > 0
            // Invert the screen UV Jacobian to turn the baked strand axis
            // into a tangent on the animated hair surface.
            vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
            vec2 u=dFdx(vMapUv),v=dFdy(vMapUv);
            float coherence=length(strandFlow);
            if(isHair && coherence>.08 && vViewPosition.z<12.){
              float angle=.5*atan(strandFlow.y,strandFlow.x);
              vec2 axis=vec2(cos(angle),sin(angle));
              vec3 tangent=px*(v.y*axis.x-v.x*axis.y)+py*(u.x*axis.y-u.y*axis.x);
              tangent-=normal*dot(tangent,normal);
              vec3 lightDir=directionalLights[0].direction;
              float slope=dot(tangent,normalize(lightDir+normalize(vViewPosition)))/max(length(tangent),1e-10);
              float sheen=exp(-32.*slope*slope)*smoothstep(.08,.65,coherence);
              sheen*=smoothstep(0.,.45,dot(normal,lightDir))*(1.-smoothstep(7.,12.,vViewPosition.z));
              reflectedLight.directSpecular+=directionalLights[0].color*(.004+.019*strandLight)*sheen*vVisibility;
            }
          #endif
        ` : ''}
        ${gaze ? `
          if(cornea){
            // Reflect the upper sky on the convex eye, even in open shade.
            vec3 sky=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            float cap=smoothstep(.28,.8,sky.y);
            reflectedLight.indirectSpecular+=vec3(.024,.032,.043)*cap*vVisibility;
          }
          #if NUM_DIR_LIGHTS > 0
            if(portraitWeight>0.){
              // Approximate the wider falloff of red light through skin near
              // the terminator while preserving the shadow map attenuation.
              float nl=dot(normal,directionalLights[0].direction);
              float wrap=max(0.,(nl+.25)*.8)-max(nl,0.);
              reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*
                vec3(.18,.068,.039)*wrap*portraitWeight*vVisibility;
            }
          #endif
        ` : ''}
        if (castSunEnabled>.5 && all(greaterThan(vCastShadow,vec3(.006))) &&
            all(lessThan(vCastShadow,vec3(.994)))) {
          float visible = step(vCastShadow.z-.00048,texture2D(castSunDepth,vCastShadow.xy).r);
          reflectedLight.directDiffuse*=mix(.21,1.0,visible);
          reflectedLight.directSpecular*=mix(.21,1.0,visible);
        }
      `)
  }
  return material
}

// Both student outfits use the same instanced attributes. Link the other
// fragment program with the first outfit, before its own atlas is requested.
// A zero-capacity mesh borrows the geometry and never enters a draw list.
export function otherStudentProgram(asset:Asset,lighting:PedestrianLighting,geometry:BufferGeometry){
  const jacketTile=asset.jacketTile===undefined?0:undefined
  const material=pedestrianMaterial({...asset,jacketTile},lighting)
  const mesh=new InstancedMesh(geometry,material,0)
  mesh.visible=false
  return {mesh,dispose(){
    mesh.removeFromParent()
    mesh.dispose()
    material.dispose()
  }}
}

export function castBatches(asset:Asset,capacity:number,lighting:PedestrianLighting) {
  const material=pedestrianMaterial(asset,lighting)
  const meshes=[asset.near,asset.far].map((index,lod)=>{
    const geometry=new BufferGeometry()
    for (const [name,values] of Object.entries(asset.attributes)) geometry.setAttribute(name,values)
    geometry.setIndex(index)
    const channels=asset.attention ? 4 : asset.attributes.blinkOffset ? 2 : 1
    const poses=new InstancedBufferAttribute(new Float32Array(capacity*channels),channels)
    geometry.setAttribute('poseFrame',poses)
    const outfit=asset.apparel ? new InstancedBufferAttribute(new Uint8Array(capacity*4),4) : undefined
    if(outfit)geometry.setAttribute('outfit',outfit)
    const traits=asset.attributes.faceAxis0 ? new InstancedBufferAttribute(new Float32Array(capacity*4),4) : undefined
    if(traits)geometry.setAttribute('traits',traits)
    const mesh=new InstancedMesh(geometry,material,capacity)
    mesh.name=lod ? 'Pedestrians · reduced' : 'Pedestrians · detailed'
    mesh.count=0
    mesh.frustumCulled=false
    return {mesh,poses,outfit,traits}
  })
  return {
    meshes,attention:asset.attention,frames:asset.frames,cycle:asset.cycle,
    dispose() {
      material.dispose()
      for (const {mesh} of meshes) {
        mesh.removeFromParent()
        mesh.geometry.dispose()
        mesh.dispose()
      }
    },
  }
}
