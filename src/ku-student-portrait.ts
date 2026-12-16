// Procedural styling for the fictional campus cast. Work relative to the
// bind-pose eyes so the same curves fit every rig and both mesh LODs.
export const sculptStudent = /* glsl */ `
  vFinish=vec2(.5+.5*traits.y,.5+.5*traits.w);
  if(follow>0.){
    float height=source.y-castEye.y;
    float front=smoothstep(-.065,-.022,source.z-castEye.z);
    float jaw=smoothstep(.016,.084,-height)*(1.-smoothstep(.095,.139,-height));
    float taper=jaw*front*(1.-smoothstep(.06,.09,abs(source.x)))*(.088-.057*traits.x);
    source.x*=1.-taper;
    source.y+=taper*.046;
    // Apply the same outer-corner lift to lids, lashes and eyeballs, after
    // closing the lid but before the head turns. Leave the bridge fixed.
    float side=abs(source.x)-castEye.x;
    float socket=(1.-smoothstep(.009,.029,abs(height)))
                 *(1.-smoothstep(.011,.027,abs(side)))*front;
    source.y+=socket*(height*.085+side*(.045+.09*traits.x));
    // Restrict the nose and smile changes to the front of the face. Use
    // the same displacement for both lips so the closed seam stays closed.
    float bridge=(1.-smoothstep(.004,.019,abs(source.x)))
                 *(1.-smoothstep(.009,.026,abs(height+.027)))*front;
    source.z+=bridge*(.0016+.0024*traits.y);
    float mouth=(1.-smoothstep(.005,.018,abs(height+.057)))
                *(1.-smoothstep(.022,.036,abs(source.x)))*front;
    source.y+=mouth*smoothstep(.007,.024,abs(source.x))*(.0013+.0015*traits.x);
    float crown=smoothstep(.024,.114,height);
    if(atlasTile==castHairTile){
      source.y+=crown*(.006+.005*traits.w);
      source.x+=crown*(.009*traits.y+traits.x*.006);
    }
  }
`

// The atlas uses a sideways face UV. Symmetric colour masks stay on the
// skin as the face moves. The alpha channel still carries microrelief.
export const studentFinish = /* glsl */ `
  vec2 cheek=(vec2(local.x,abs(local.y-.5))-vec2(.60,.19))/vec2(.082,.105);
  float flush=exp(-dot(cheek,cheek));
  float tint=exp(-dot(lips,lips)*1.45);
  vec3 lipTone=mix(vec3(1.07,.78,.81),vec3(1.10,.65,.77),vFinish.x);
  vec3 cheekTone=mix(vec3(1.04,.95,.97),vec3(1.09,.86,.92),vFinish.y);
  faceColor.rgb*=mix(vec3(1.),lipTone,tint)*mix(vec3(1.),cheekTone,flush);
`

// Apply one continuous profile to the posed clothes, limbs and their shadow.
// Normalise to neck height and fade out well above the feet and below the
// collar so the stride, sole contacts, head and glasses retain their anchors.
export const studentSilhouette = /* glsl */ `
  vec3 fittedStudent(vec3 p,float neck){
    float h=p.y/neck;
    float torso=smoothstep(.14,.62,h)*(1.-smoothstep(.78,.96,h));
    float waist=1.-smoothstep(.025,.14,abs(h-.66));
    float frame=clamp((length(instanceMatrix[0].xyz)/length(instanceMatrix[1].xyz)-.915)/.15,0.,1.);
    float fit=torso*(.051+.047*waist)*(1.17-.36*frame);
    return vec3(p.x*(1.-fit),p.y,p.z*(1.-fit*.8));
  }
`
