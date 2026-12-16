import type { MeshStandardMaterial, Texture } from 'three'
import { campusYaw, campusWorld } from './ku-campus-layout'
import { Vector3 } from 'three'

// Work in metres across the instanced courses and the carved arch. Box UVs
// alone stretch the same grains from a narrow cap over an entire plinth.
export function gateFinish(surface:MeshStandardMaterial, granite:Texture, level:number) {
  const [x,z]=campusWorld(0,0)
  const east=new Vector3(Math.cos(campusYaw),0,-Math.sin(campusYaw))
  const front=new Vector3(-east.z,0,east.x)
  surface.onBeforeCompile=shader=>{
    shader.uniforms.gateBase={value:new Vector3(x,level,z)}
    shader.uniforms.gateEast={value:east}
    shader.uniforms.gateFront={value:front}
    shader.uniforms.gateMineral={value:granite}
    const frame=`
      uniform vec3 gateEast, gateFront;
      varying vec3 gatePoint;
    `
    shader.vertexShader=frame+'uniform vec3 gateBase;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec4 stonePoint=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        stonePoint=instanceMatrix*stonePoint;
      #endif
      vec3 deltaGate=(modelMatrix*stonePoint).xyz-gateBase;
      gatePoint=vec3(dot(deltaGate,gateEast),deltaGate.y,dot(deltaGate,gateFront));
    `)
    shader.fragmentShader=frame+'uniform sampler2D gateMineral;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 pGate=gatePoint;
      vec3 faceWorld=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
      vec3 faceGate=vec3(dot(faceWorld,gateEast),faceWorld.y,dot(faceWorld,gateFront));
      vec2 uvGate=abs(faceGate.z)>.6 ? pGate.xy : pGate.zy;
      if(abs(faceGate.y)>.7) uvGate=pGate.xz;
      float speck=texture2D(gateMineral,uvGate*1.21).r-.49;
      float chips=texture2D(gateMineral,uvGate*.239).r-.49;
      float grain=texture2D(gateMineral,uvGate*.064).r-.49;
      float setback=abs(pGate.z);
      float atBase=1.-smoothstep(.22,.8,pGate.y);
      // The panorama has a sunlit road facade and deeply shaded east return.
      // Keep relief and directional detail on top of the scene's changing light.
      float eastShade=smoothstep(.28,.84,faceGate.x);
      float backShade=smoothstep(.18,.83,-faceGate.z);
      #ifdef USE_MAP
        float pier=abs(abs(abs(pGate.x)-7.375)-2.175);
        float faceDist=max(pier/.80,setback/.946);
        float stoneEdge=1.-smoothstep(1.,1.08,faceDist);
        float band=min(abs(pGate.y-1.22),min(abs(pGate.y-2.79),abs(pGate.y-4.08)));
        float ledge=1.-smoothstep(.012,.14,band);
        float recess=(1.-smoothstep(.06,.24,abs(pier-.51)))*step(.82,setback);
        float underArch=(1.-smoothstep(.71,.95,setback))*step(.81,pier);
        float fleck=1.+speck*.97+chips*.98+grain*.49;
        float streak=texture2D(gateMineral,vec2(uvGate.x*.041,uvGate.y*.003)).r;
        float shade=1.-.40*stoneEdge*recess-.32*ledge*stoneEdge;
        shade*=1.-.39*underArch;
        shade*=mix(1.,.58+.63*streak,atBase);
        shade*=1.-.66*max(eastShade,backShade);
        outgoingLight*=max(.27,fleck)*shade*vec3(1.25,1.24,1.25);
      #else
        float darkSide=max(backShade,smoothstep(.16,.69,faceGate.x));
        outgoingLight*=(.80+.32*chips+.43*speck)*(1.-.65*darkSide);
      #endif
      #include <opaque_fragment>
    `)
  }
}
