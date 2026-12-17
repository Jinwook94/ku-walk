uniform vec3 sunDirection;
uniform vec3 fogColor;
uniform vec3 sunlight;
uniform vec3 zenith;
uniform sampler2D grassTexture;
uniform sampler2D brickTexture;
uniform sampler2D asphaltSurface;
uniform vec3 detailReady;
uniform vec4 streetLights[12];
uniform vec4 vehicleLight;
uniform vec2 headlights;
uniform float reflectionCapture;
uniform samplerCube streetReflection;
uniform float streetReflectionReady;
uniform float day;
uniform float kuPlaza;
uniform float clockSeconds;
uniform sampler2D trafficSignalStates;
uniform float clockMinute;
uniform sampler2D aerialTexture;
uniform vec4 aerialExtent;
uniform float aerialReady;
uniform sampler2D contactTexture;
uniform float contactReady;
uniform sampler2D storefrontAtlas;
uniform sampler2D trafficSignAtlas;
uniform float trafficSignRows;
uniform float storefrontRows;
uniform sampler2D asphaltTexture;
uniform sampler2D sidewalkTexture;
uniform vec2 materialReady;
uniform sampler2D sunDepth;
uniform sampler2D studentDepth;
uniform mat4 studentMatrix;
uniform float studentShadows;
uniform mat4 sunMatrix;
uniform float directShadows;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vPigment;
varying vec2 vMeters;
varying vec2 vDetail;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float wallNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 local = fract(p);
  local = local*local*(3.0-2.0*local);
  return mix(mix(hash(cell),hash(cell+vec2(1.0,0.0)),local.x),
    mix(hash(cell+vec2(0.0,1.0)),hash(cell+vec2(1.0,1.0)),local.x),local.y);
}

// Filter depth comparisons, not raw depths, to keep the silhouette soft
// across curbs and stair risers. Coordinates are calculated on the receiver.
float studentVisibility(float range) {
  if (studentShadows < .5 || range >= 18.) return 1.;
  vec3 q=(studentMatrix*vec4(vPosition,1.)).xyz*.5+.5;
  float boundary=max(abs(q.x-.5),abs(q.y-.5));
  if(boundary>.495 || q.z<=0. || q.z>=1.)return 1.;
  vec2 resolution=vec2(textureSize(studentDepth,0));
  vec2 p=q.xy*resolution-.5;
  vec2 uv=(floor(p)+.5)/resolution;
  vec2 texel=1./resolution;
  vec4 depths=vec4(texture2D(studentDepth,uv).r,
                   texture2D(studentDepth,uv+vec2(texel.x,0.)).r,
                   texture2D(studentDepth,uv+vec2(0.,texel.y)).r,
                   texture2D(studentDepth,uv+texel).r);
  vec4 blocked=step(depths,vec4(q.z-.00018));
  vec2 w=fract(p);
  float coverage=mix(mix(blocked.x,blocked.y,w.x),mix(blocked.z,blocked.w,w.x),w.y);
  float fade=max(smoothstep(13.,18.,range),smoothstep(.425,.495,boundary));
  return 1.-.91*coverage*(1.-fade);
}

// Same frame as campusLocal. Use metre distances so the pole penumbra
// stays continuous across the fine paving and the adjacent asphalt.
vec2 gateGrid(vec2 p) {
  vec2 d=p-vec2(-124.1,164.1);
  return vec2(dot(d,vec2(66.,-75.)),dot(d,vec2(-75.,-66.)))/length(vec2(66.,75.));
}

// Project the four stepped stone piers and fabric rim onto the entrance paving.
// Dimensions follow ku-main-gate and ku-gate-inner in campus metres.
float gatePierCover(vec2 p, vec2 invRun, float u, float height) {
  vec2 offset=p-vec2(u,0.);
  vec2 a=(offset-vec2(.81,.95))*invRun;
  vec2 b=(offset+vec2(.81,.95))*invRun;
  vec2 enter=min(a,b), leave=max(a,b);
  float span=min(height,min(leave.x,leave.y))-max(0.,max(enter.x,enter.y));
  return smoothstep(-.07,.07,span);
}

float gateCover(vec2 p, vec2 run) {
  vec2 invRun=mix(vec2(-1.),vec2(1.),step(vec2(0.),run))/max(abs(run),vec2(.0001));
  float cover=max(gatePierCover(p,invRun,-5.2,7.32),gatePierCover(p,invRun,5.2,7.32));
  cover=max(cover,max(gatePierCover(p,invRun,-9.55,5.56),gatePierCover(p,invRun,9.55,5.56)));
  vec2 rim=p-vec2(12.54,.52)-run*2.24;
  float radius=1.34+.04*cos(10.*(atan(rim.y,rim.x+.00001)-.849));
  return max(cover,1.-smoothstep(radius-.045,radius+.045,length(rim)));
}

float gateLampShade(vec2 p, vec2 run) {
  vec2 a = vec2(-10.65,-8.90), b = vec2(10.80,-9.13);
  vec2 d = p-(p.x<0. ? a : b);
  float h=clamp(dot(d,run)/max(.001,dot(run,run)),0.,4.76);
  float r=length(d-run*h)-mix(.097,.048,smoothstep(.35,.97,h));
  vec2 finial=d-run*4.65;
  float caps=length(vec2(abs(finial.x)-.50,finial.y))-.19;
  float arm=length(vec2(max(0.,abs(finial.x)-.54),finial.y))-.034;
  float penumbra=.014+.012*h;
  return smoothstep(-penumbra,penumbra,min(r,min(caps,arm)));
}

float sunVisibility(vec3 normal, float range) {
  if (directShadows < .5 || range > 255.0) return 1.0;
  vec3 coordinate = (sunMatrix * vec4(vPosition + normal * .16, 1.0)).xyz * .5 + .5;
  if (any(lessThan(coordinate, vec3(.003))) || any(greaterThan(coordinate, vec3(.997)))) return 1.0;
  vec2 uv = coordinate.xy;
  float d = coordinate.z - .00039;
  const vec2 texel = vec2(1.0 / 1536.0);
  float visible = step(d, texture2D(sunDepth, uv + texel * vec2(-.62,-.35)).r);
  visible += step(d, texture2D(sunDepth, uv + texel * vec2(.63,-.31)).r);
  visible += step(d, texture2D(sunDepth, uv + texel * vec2(-.35,.68)).r);
  visible += step(d, texture2D(sunDepth, uv + texel * vec2(.37,.75)).r);
  float fade = smoothstep(190.0,255.0,range);
  fade = max(fade,smoothstep(.89,.995,max(abs(uv.x*2.0-1.0),abs(uv.y*2.0-1.0))));
  return mix(.23+.77*visible*.25,1.0,fade);
}

vec3 skyReflection(vec3 ray) {
  float h = smoothstep(-.11,.75,ray.y);
  float aroundSun = max(dot(ray,sunDirection),0.0);
  vec3 sky = mix(fogColor*.74,zenith*1.36,h);
  return sky+sunlight*pow(aroundSun,15.0)*(.20+.28*day);
}

float asphaltHighlight(vec3 normal, vec3 view, float facing, float roughness) {
  vec3 halfway = normalize(sunDirection+view);
  float halfFacing = max(dot(normal,halfway),0.0);
  float viewFacing = max(dot(normal,view),.05);
  float alphaSquared = pow(roughness,4.0);
  float distribution = 1.0+(alphaSquared-1.0)*halfFacing*halfFacing;
  float distributionGGX = alphaSquared/(3.14159*distribution*distribution);
  float k = (roughness+1.0)*(roughness+1.0)*.125;
  float visibility = 1.0/max(.002,4.0*(facing*(1.0-k)+k)*(viewFacing*(1.0-k)+k));
  float fresnel = .04+.96*pow(1.0-max(dot(halfway,view),0.0),5.0);
  return distributionGGX*visibility*fresnel*facing;
}

vec3 streetIllumination(vec3 normal, float kind) {
  if (day > .25 || reflectionCapture > .5) return vec3(0.0);
  vec3 result = vec3(0.0);
  for (int i = 0; i < 12; i++) {
    if (streetLights[i].w < .5) break;
    vec3 incoming = streetLights[i].xyz-vPosition;
    float distanceSq = dot(incoming,incoming);
    if (distanceSq < 190.0 && incoming.y > .02) {
      float fall = 1.0-smoothstep(57.0,190.0,distanceSq);
      float facing = max(dot(normal,incoming),.0)*inversesqrt(max(.2,distanceSq));
      result += vec3(1.0,.78,.51) * fall * facing * (80.0/(42.0+distanceSq));
    }
  }
  if (headlights.x > .5 && (kind < 10.5 || (kind > 46.5 && kind < 48.5) || (kind > 78.5 && kind < 80.5) || (kind > 81.5 && kind < 83.5)) && normal.y > .72) {
    vec2 fromVehicle = vPosition.xz-vehicleLight.xy;
    vec2 forward = vehicleLight.zw;
    float along = dot(fromVehicle,forward);
    float lateral = abs(dot(fromVehicle,vec2(forward.y,-forward.x)));
    if (along > 2.0 && along < 43.0) {
      float cone = 1.0-smoothstep(.55+along*.11,1.6+along*.21,lateral);
      float range = smoothstep(2.0,5.0,along)*(1.0-smoothstep(14.0,43.0,along));
      result += vec3(.69,.81,1.0)*cone*range*.78;
    } else if (along < -2.0 && along > -6.5) {
      float glow = (1.0-smoothstep(1.8,4.5,lateral))*(1.0-smoothstep(2.4,6.5,-along));
      result += vec3(.45,.007,.004)*glow*(.22+.78*headlights.y);
    }
  }
  return result;
}

float clockBar(vec2 p, vec2 a, vec2 b, float aa) {
  vec2 line = b-a;
  return 1.0-smoothstep(.055,.055+aa,length(p-a-line*clamp(dot(p-a,line)/dot(line,line),0.0,1.0)));
}

float clockDigit(vec2 p, int digit, float aa) {
  const int masks[10] = int[10](63,6,91,79,102,109,125,7,127,111);
  const vec2 a[7] = vec2[7](vec2(.25,.92),vec2(.78,.85),vec2(.78,.43),
    vec2(.25,.08),vec2(.21,.16),vec2(.21,.55),vec2(.27,.5));
  const vec2 b[7] = vec2[7](vec2(.74,.92),vec2(.78,.55),vec2(.78,.16),
    vec2(.74,.08),vec2(.21,.43),vec2(.21,.85),vec2(.71,.5));
  float ink = 0.0;
  int mask = masks[digit];
  for (int i=0;i<7;i++) {
    if ((mask & (1 << i)) != 0) ink = max(ink,clockBar(p,a[i],b[i],aa));
  }
  return ink;
}

// Both passes use these exact window finishes. The transparent pass
// doesn't have to compile the opaque pavement and building materials.
void shadeGlass(float kind,float style,vec3 normal,vec3 viewDirection,float range,
                inout vec3 color,inout vec3 emission,inout float surfaceAlpha) {
  if (kind > 37.5) {
    float grazing = pow(1.0-clamp(abs(dot(normal,viewDirection)),0.0,1.0),2.2);
    surfaceAlpha = mix(.19,.58,grazing);
    surfaceAlpha = mix(surfaceAlpha,.86,clamp(style,0.0,1.0));
    vec3 reflected = skyReflection(reflect(-viewDirection,normal));
    if (streetReflectionReady>.5 && reflectionCapture<.5 && range<78.0) {
      reflected = mix(reflected,textureLod(streetReflection,reflect(-viewDirection,normal),1.35).rgb,
        .47*(1.0-smoothstep(36.0,78.0,range)));
    }
    color *= .45;
    emission = reflected*(.28+.53*grazing);
    float glint = pow(max(0.0,dot(normal,normalize(viewDirection+sunDirection))),46.0);
    emission += sunlight*glint*.31*day;
  } else if (kind > 21.5) {
    vec3 ray = reflect(-viewDirection,normal);
    float angle = 1.0-clamp(abs(dot(normal,viewDirection)),0.0,1.0);
    float grazing = angle*angle;
    bool reflectiveCurtain = style > 2.75;
    vec3 reflection = skyReflection(ray);
    if (streetReflectionReady > .5 && reflectionCapture < .5 && range < 152.0) {
      reflection = mix(reflection,textureLod(streetReflection,ray,1.85).rgb,
        (reflectiveCurtain ? .56 : .75)*(1.0-smoothstep(56.0,152.0,range)));
    }
    float curtains = smoothstep(.28,.68,hash(floor(vec2(vMeters.x/.87,vMeters.y/3.0))+floor(vPosition.xz*.012)));
    float sill = smoothstep(.012,.11,abs(fract(vMeters.y/2.8)-.12));
    bool curtainWall = style > 1.5;
    color *= curtainWall ? .73 : mix(.37,.78,curtains)*sill;
    float reflectance = reflectiveCurtain ? .33 : curtainWall ? .17 : .115;
    emission = reflection*(reflectance+grazing*.29)*(day*.95+.16);
    if (reflectiveCurtain) emission *= vec3(.66,.96,.87);
    if (style > 4.1 && style < 4.3) {
      float row=floor(vMeters.y/.133);
      vec2 field=vec2(vMeters.x/.149+mod(row,2.0)*.5,vMeters.y/.133);
      float footprint=max(fwidth(field.x),fwidth(field.y));
      float dotMask=1.0-smoothstep(.28,.31+min(footprint,.18),length(fract(field)-.5));
      float resolvable=1.0-smoothstep(.16,.89,footprint);
      float foil=mix(.27,dotMask,resolvable);
      color=mix(color,vec3(.19,.29,.335),foil*.52);
      emission*=1.0-foil*.58;
    }
    if (style > 4.1 && style < 4.3) {
      float row=floor(vMeters.y/.133);
      vec2 dots=vec2(vMeters.x/.149+mod(row,2.0)*.5,vMeters.y/.133);
      vec2 dotPixel=fwidth(vMeters/vec2(.149,.133));
      float footprint=max(dotPixel.x,dotPixel.y);
      float dotMask=1.0-smoothstep(.28,.31+min(footprint,.18),length(fract(dots)-.5));
      float foil=mix(.27,dotMask,1.0-smoothstep(.16,.89,footprint));
      color=mix(color,vec3(.19,.29,.335),foil*.52);
      emission*=1.0-foil*.58;
    }
    if (style > 4.1 && style < 4.6) {
      vec2 panel=vMeters/(style<4.3?vec2(1.23,1.47):vec2(1.4,1.86));
      vec2 pixel=fwidth(panel);
      vec2 seam=1.0-smoothstep(vec2(.005),vec2(.011)+min(pixel,vec2(.20)),abs(fract(panel-.5)-.5));
      float line=max(seam.x*(1.0-smoothstep(.026,.19,pixel.x)),seam.y*(1.0-smoothstep(.026,.19,pixel.y)));
      color*=1.0-line*(style<4.3?.24:.56);
      emission*=1.0-line*(style<4.3?.25:.55);
    }
    float interior = (1.0-smoothstep(.14,.57,day))*(curtainWall ? .16 : style);
    emission += vec3(.47,.28,.16)*interior*curtains*.34;
  } else {
    vec2 pixel = mod(floor(gl_FragCoord.xy),2.0);
    if (pixel.x+pixel.y < 1.0) discard;
    float reflected = pow(1.0-abs(dot(normal,normalize(cameraPosition-vPosition))),2.5);
    color = mix(color*.78,fogColor,.12+reflected*.53);
  }
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 toCamera = cameraPosition - vPosition;
  float range = length(toCamera);
  vec3 viewDirection = toCamera/max(.001,range);
  float light = max(0.0, dot(normal, sunDirection));
  float textureFade = 1.0 - smoothstep(100.0, 530.0, range);
  vec3 color = vPigment;
  vec3 emission = vec3(0.0);
  float surfaceAlpha = 1.0;
  float kind = vDetail.x;
  float style = vDetail.y;
#ifndef GLASS_ONLY
  if (kind > 39.5 && kind < 40.5) {
    if (trafficSignRows < .5) discard;
    vec2 tile = vec2(mod(style,8.0),trafficSignRows-1.0-floor(style/8.0));
    vec2 inset = vec2(4.5/256.0,4.5/128.0);
    vec2 uv = (tile+mix(inset,1.0-inset,clamp(vMeters,0.0,1.0)))/vec2(8.0,trafficSignRows);
    vec4 artwork = texture2D(trafficSignAtlas,uv);
    if (artwork.a < .48) discard;
    color = gl_FrontFacing ? artwork.rgb : color*.65;
    if (gl_FrontFacing) emission = color*(.12+.06*(1.0-day));
  } else if (kind > 40.5 && kind < 41.5) {
    int channel = int(mod(style,8.0));
    ivec4 lamps = ivec4(round(texelFetch(trafficSignalStates,ivec2(int(style)/8,0),0)*255.0));
    if (channel==6) {
      color *= .20;
      if (lamps.b>0) {
        vec2 p=(vMeters-vec2(.055,.08))/vec2(.89,.84);
        bool two=lamps.b>=10;
        bool tens=two&&p.x<.5;
        float x=two ? p.x*2.0-(tens ? 0.0 : 1.0) : p.x*2.0-.5;
        float glyph=clockDigit(vec2(x,p.y),tens ? lamps.b/10 : lamps.b%10,
          clamp(length(fwidth(p)),.014,.18));
        vec3 ink=lamps.a==1 ? vec3(1.0,.043,.005) : vec3(.03,1.0,.29);
        emission=ink*glyph*(1.25+(1.0-day)*.50);
      }
    } else {
      bool lensOn = channel>=4 ? (lamps.g & (1<<(channel-4)))!=0 : (lamps.r & (1<<channel))!=0;
      color *= lensOn ? .84 : .085;
      if (lensOn) emission = vPigment*(.58+(1.0-day)*.28);
    }
  }
#endif
#ifdef CAPTURE_PASS
  {
    if ((kind > 2.5 && kind < 3.5) || (kind > 37.5 && kind < 38.5)) discard;
    float night = 1.0-smoothstep(.12,.39,day);
    float pane = step(.20,fract(vMeters.x))*step(.20,fract(vMeters.y))*step(fract(vMeters.y),.81);
    float litWindow = pane*step(.79,hash(floor(vMeters)+floor(vPosition.xz*.013)));
    float wall = float(kind > .5 && kind < 1.5);
    float detailedWindow = float(kind > 21.5 && kind < 22.5);
    color *= 1.0-wall*(.38+.29*pane);
    vec3 glow = vec3(.55,.30,.11)*max(litWindow*wall,detailedWindow*style*.15)*night;
    gl_FragColor = vec4(color*(.22+day*.42+day*light*.45)+glow+emission,1.0);
    return;
  }
#else
#ifdef GLASS_ONLY
  shadeGlass(kind,style,normal,viewDirection,range,color,emission,surfaceAlpha);
  const bool ground=false,gateRoad=false,gateBrick=false,asphalt=false;
  float roughness=.82;
  float groundBounce=.19+day*.47;
  vec3 result;
  {
#else
  bool gateBrick = kind > 83.5 && kind < 84.5;
  bool plazaBrick = (kind > 78.5 && kind < 80.5) || gateBrick;
  bool gateRoad = kind > 81.5 && kind < 83.5;
  bool surveyedAsphalt = (kind > 46.5 && kind < 47.5) || (gateRoad && kind < 82.5);
  bool roadPaint = (kind > 47.5 && kind < 48.5) || (gateRoad && kind > 82.5);
  bool asphalt = surveyedAsphalt || (kind > 3.5 && kind < 4.5);
  float roughness = .82;
  if (asphalt && detailReady.z > .5 && range < 72.0) {
    vec3 packed = texture2D(asphaltSurface,vPosition.xz/3.2).rgb;
    vec2 relief = packed.rg*2.0-1.0;
    float detail = 1.0-smoothstep(18.0,72.0,range);
    roughness = mix(roughness,clamp(packed.b,.54,.97),detail);
    normal = normalize(normal + vec3(relief.x,0.0,relief.y)*detail*(gateRoad ? .31 : surveyedAsphalt ? .19 : .54));
    light = max(0.0,dot(normal,sunDirection));
  }
  if (kind > .5 && kind < 1.5) {
    vec2 cell = floor(vMeters);
    vec2 windowGrid = fract(vMeters);
    if (detailReady.y > .5 && range < 100.0) {
      float across = dot(vPosition.xz,vec2(normal.z,-normal.x));
      float relief = dot(texture2D(brickTexture,vec2(across,vPosition.y)/3.0).rgb,vec3(.23,.64,.13));
      float facadeGrain = 1.0+clamp((relief-.29)*1.26,-.26,.28);
      float strength = (style < .5 || (style > 1.5 && style < 2.5)) ? .77 : .21;
      color *= mix(1.0,facadeGrain,strength*(1.0-smoothstep(30.0,100.0,range)));
    }
    float lightOn = step(.76, hash(cell + floor(vPosition.xz * .021)));
    float glassType = step(.5, style) * (1.0 - step(1.5, style)) + step(3.5, style);
    float inset = mix(.17, .065, glassType);
    float edge = max(fwidth(vMeters.x), fwidth(vMeters.y));
    float column = smoothstep(inset - edge, inset + edge, windowGrid.x) *
      (1.0 - smoothstep(1.0 - inset - edge, 1.0 - inset + edge, windowGrid.x));
    float story = smoothstep(.14 - edge, .14 + edge, windowGrid.y) *
      (1.0 - smoothstep(.82 - edge, .82 + edge, windowGrid.y));
    float glazing = textureFade * column * story;
    float sill = smoothstep(.04,.17,windowGrid.y);
    float frame = abs(windowGrid.x-.51);
    float mullion = 1.0-smoothstep(.016,.04+edge,frame);
    glazing *= 1.0-mullion*.19*textureFade;
    color *= mix(.84,1.0,sill);
    vec3 ray = reflect(-viewDirection,normal);
    vec3 reflection = skyReflection(ray);
    if (streetReflectionReady > .5 && reflectionCapture < .5 && range < 152.0) {
      float roughness = mix(3.8,1.6,glassType);
      vec3 street = textureLod(streetReflection,ray,roughness).rgb;
      float locality = (1.0-smoothstep(65.0,152.0,range))*(.69+.21*glassType);
      reflection = mix(reflection,street,locality);
    }
    float softSky = .25 + .57 * (1.0 - abs(normal.z));
    vec3 glass = mix(vec3(.025,.042,.063), vec3(.18,.26,.31), softSky);
    glass *= .77 + .33 * hash(cell + 3.5);
    glass *= mix(.84, 1.17, glassType);
    float angle = 1.0-abs(dot(normal,viewDirection));
    glass = mix(glass,reflection,mix(.15,.42,glassType)*(angle*.76+.24));
    if (style > 5.5 && style < 6.5) glass = mix(glass, vec3(.46,.32,.14), .55);
    if (style > 3.5 && style < 4.5) {
      float reflectiveAngle = pow(1.0 - abs(dot(normal,normalize(toCamera))), 2.6);
      glass = mix(vec3(.022,.038,.042),vec3(.15,.25,.30),.22 + reflectiveAngle*.63);
      glass = mix(glass,reflection,.22+reflectiveAngle*.26);
      float panel = smoothstep(.43,.49,windowGrid.x) * (1.0-smoothstep(.97,1.0,windowGrid.x));
      glass *= 1.0-.27*panel;
      color *= .51;
      glazing = textureFade*column*mix(.83,1.0,story);
    } else if (style > 7.5 && style < 8.5) {
      glass = mix(vec3(.055,.091,.079),vec3(.26,.33,.28),softSky);
      glazing = textureFade*column*story;
      color = mix(color,vec3(.08,.12,.11),step(.15,windowGrid.y)*.55);
    } else if (style > 8.5 && style < 9.5) {
      float pier = smoothstep(.58,.72,abs(fract(vMeters.x*.28)*2.0-1.0));
      glass = mix(vec3(.028,.079,.139),vec3(.20,.37,.51),softSky);
      glass *= 1.0-.32*(1.0-story);
      glazing = (1.0-pier)*smoothstep(.6,1.04,vMeters.y)*textureFade*(.73+.27*column);
      color = mix(color,vec3(.055,.072,.076),1.0-smoothstep(.96,1.1,vMeters.y));
    } else if (style > 9.5 && style < 10.5) {
      float storefront = 1.0-smoothstep(1.24,1.50,vMeters.y);
      float towerPier = smoothstep(.21,.28,abs(fract(vMeters.x*.52)*2.0-1.0));
      float terrace = smoothstep(.37,.56,fract(vMeters.y*.33));
      glass = mix(vec3(.032,.055,.063),reflection,.38);
      glazing = textureFade*max(storefront*.91,(1.0-towerPier)*terrace*story);
      color *= .94-.19*terrace*(1.0-column);
    } else if (style > 10.5 && style < 11.5) {
      float fin = smoothstep(.66,.87,abs(fract(vMeters.x*.72)*2.0-1.0));
      float podium = 1.0-smoothstep(5.5,6.2,vMeters.y);
      glass = mix(vec3(.024,.078,.102),reflection,.43) * (.91+softSky*.27);
      glazing = textureFade*(1.0-fin)*mix(story,.64+.36*story,podium);
      color = mix(color,vec3(.17,.19,.19),fin*.54);
    } else if (style > 12.5) {
      glass = mix(vec3(.035,.067,.064),reflection,.43);
      glazing = column*softSky*textureFade;
      color *= mix(.65,.95,story);
    } else if (style > 11.5) {
      glass = mix(vec3(.025,.045,.061),reflection,.38);
      glass *= .92+.08*sin(floor(vMeters.y)*2.11+floor(vMeters.x)*.24);
      glazing = (.60+.4*story)*column*textureFade;
      color *= mix(.52,.72,story);
    }
    if (style > 4.5 && style < 5.5) {
      float v = fract(vMeters.x / 5.0);
      float bracing = (1.0 - smoothstep(.046 - edge * .2, .046 + edge * .2, min(v,1.0-v))) * textureFade;
      color = mix(color, vec3(.38,.024,.013), bracing);
      glazing *= 1.0 - bracing;
    }
    color *= .88 + .12 * smoothstep(.01, .055, windowGrid.y);
    color = mix(color, glass, glazing * .93);
    emission = vec3(1.0,.63,.28) * (1.0 - smoothstep(.1,.50,day)) * glazing * lightOn * .72;
    if (glassType < .5 && vMeters.y < 1.0 && range < 155.0) {
      float groundWindow = glazing * smoothstep(.30,.68,vMeters.y);
      color = mix(color,vec3(.046,.057,.065)+reflection*.20,groundWindow*.81);
    }
  } else if (kind > 1.5 && kind < 2.5 && style > .5 && range < 165.0) {
    float detail = 1.0-smoothstep(65.0,165.0,range);
    vec2 uv = vMeters;
    if (style < 1.5) {
      float patches = sin(uv.x*1.42+sin(uv.y*.71))*sin(uv.y*1.14);
      float grain = hash(floor(uv*8.0));
      color *= 1.0+detail*(patches*.095+(grain-.5)*.12);
    } else {
      vec2 repeats = uv/vec2(style>2.5 ? .53 : .312,style>2.5 ? 4.1 : .34);
      vec2 seams = min(fract(repeats),1.0-fract(repeats));
      vec2 pixel = max(fwidth(repeats),vec2(.01));
      float join = 1.0-smoothstep(.026,.067+pixel.x,seams.x);
      float lip = 1.0-smoothstep(.022,.086+pixel.y,seams.y);
      float flow = .11*sin(repeats.x*6.2832)-join*.19;
      if (style < 2.5 || style > 3.5) flow -= lip*.13;
      color *= 1.0+flow*detail*(1.0-smoothstep(.18,.65,max(pixel.x,pixel.y)));
    }
  } else if (kind > 2.5 && kind < 3.5) {
    float a = sin(vPosition.x*.41+vPosition.z*.24+clockSeconds*.9);
    float b = cos(vPosition.z*.73-vPosition.x*.29+clockSeconds*.69);
    float c = sin(vPosition.x*1.27+vPosition.z*.87-clockSeconds*1.27);
    float rippleFade = 1.0-smoothstep(75.0,310.0,range);
    float crossRipple = 0.0;
    if (style>.5) {
      vec2 flow = vPosition.xz;
      float wave = sin(dot(flow,vec2(.71,4.8))-clockSeconds*2.6+sin(flow.x*1.8)*.65);
      crossRipple = wave*(1.0-smoothstep(22.0,110.0,range));
    }
    normal = normalize(vec3((a*.023+c*.011)*rippleFade,1.0,(b*.019-c*.008)*rippleFade+crossRipple*.031));
    light = max(0.0,dot(normal,sunDirection));
    float fresnel = pow(1.0-max(0.0,dot(viewDirection,normal)),3.5);
    vec3 ray = reflect(-viewDirection,normal);
    vec3 reflection = skyReflection(ray);
    if (style>.5 && streetReflectionReady>.5 && reflectionCapture<.5) {
      float reflectedScene = .72*(1.0-smoothstep(22.0,90.0,range));
      reflection = mix(reflection,textureLod(streetReflection,ray,1.0).rgb,reflectedScene);
    }

    color *= .72+.055*(a+b+c)*rippleFade+crossRipple*.057;
    emission = reflection * (style>.5 ? .043+fresnel*.32 : .17+fresnel*.71);
    float glint = pow(max(0.0,dot(normalize(sunDirection+viewDirection),normal)),58.0);
    emission += sunlight*glint*(.24+day*.73)*(style>.5 ? .25 : 1.0);
  } else if (kind < .5 || (kind > 3.5 && kind < 4.5)) {
    float grit = hash(floor(vPosition.xz * mix(.9, 12.0, step(3.5, kind))));
    color *= 1.0 + (grit - .5) * .135 * textureFade;
  } else if (roadPaint || (kind > 4.5 && kind < 5.5)) {
    emission = color * .07;
  }
  if (kind > 45.5 && kind < 46.5) {
    // Diagonal grain on alternating panels of the cafeteria wall.
    float bay=floor(vMeters.x/.54);
    float direction=mod(bay,2.0)*2.0-1.0;
    float slope=style>2.65 && style<2.75 ? vMeters.x*2.4 : vMeters.y+direction*(fract(vMeters.x/.54)-.5)*.54;
    float strip=slope/.086;
    float edge=min(fract(strip),1.0-fract(strip));
    float fade=1.0-smoothstep(.18,.73,fwidth(strip));
    float joint=1.0-smoothstep(.014,.056+min(fwidth(strip),.28),edge);
    float tone=hash(vec2(bay,floor(strip)));
    color*=.90+fade*(.20*tone-.16*joint+.029*sin(slope*204.0+tone*10.0));
  } else if (kind > 44.5 && kind < 45.5) {
    if (style > 2.35 && style < 2.45) {
      // The food-court counter is clad in narrow, vertically stretched hex tiles.
      vec2 period=vec2(1.0,1.73205);
      vec2 uv=vMeters/vec2(.14,.19);
      vec2 a=mod(uv,period)-.5*period;
      vec2 b=mod(uv-.5*period,period)-.5*period;
      vec2 cell=abs(dot(a,a)<dot(b,b)?a:b);
      float edge=.5-max(cell.x,dot(cell,vec2(.5,.866025)));
      float joints=1.0-smoothstep(.013,.025+min(fwidth(edge),.16),edge);
      float light=smoothstep(.05,.76,vMeters.y);
      color*=1.0-.18*joints;
      emission+=color*(.15+.09*light)*vec3(1.0,.85,.64);
    } else {
      // The Student Union lobby uses square beige porcelain tiles with narrow, dark joints.
      vec2 tiles=vMeters/.62;
      vec2 edge=min(fract(tiles),1.0-fract(tiles));
      vec2 aa=min(fwidth(tiles),vec2(.52));
      float joint=1.0-smoothstep(.007,.021+max(aa.x,aa.y),min(edge.x,edge.y));
      float glaze=hash(floor(tiles));
      float mottling=hash(floor(vMeters*8.5))*.042+hash(floor(vMeters*27.0))*.018;
      color *= .86 + glaze*.11 + mottling - joint*.22;
      emission += color*vec3(.17,.16,.135);
    }
  } else if (kind > 49.5 && kind < 50.5) {
    // Fine pink aggregate on the Korea University entrance island.
    vec2 chips = vPosition.xz*85.0;
    vec2 grain = vPosition.xz*24.0;
    float fine = 1.0-smoothstep(.22,1.0,length(fwidth(chips)));
    float coarse = 1.0-smoothstep(.22,1.0,length(fwidth(grain)));
    color *= 1.0+(hash(floor(chips))-.5)*.63*fine
      +(hash(floor(grain))-.5)*.16*coarse;
    if(distance(vPosition.xz,vec2(-124.1,164.1))<24.) {
      float patchiness=wallNoise(vPosition.xz*1.37)*.33+wallNoise(vPosition.xz*7.41)*.67;
      color *= .92+(patchiness-.5)*.29+(hash(floor(grain))-.5)*.13*coarse;
    }
  }
  if (kind > 50.5 && kind < 51.5) {
    vec2 horizontal = vPosition.xz;
    float axis = abs(normal.y) > .75 ? dot(horizontal,vec2(.944,.33)) :
      dot(horizontal,normalize(normal.zx*vec2(1.0,-1.0)));
    float along = abs(normal.y) > .75 ? dot(horizontal,vec2(-.33,.944)) : vPosition.y;
    vec2 board = vec2(axis/.31,along/3.05);
    float seam = min(fract(board.x),1.0-fract(board.x));
    float line = 1.0-smoothstep(.018,.06+min(.18,fwidth(board.x)),seam);
    float form = hash(vec2(floor(board.x),floor(board.y)));
    vec2 grain = vec2(axis,along)*37.0;
    float detail = 1.0-smoothstep(.28,1.5,length(fwidth(grain)));
    float damp = hash(vec2(floor(axis*5.7),17.0))*.13;
    color *= 1.0+(form-.5)*.17-line*.11-damp+(hash(floor(grain))-.5)*.13*detail;
  }
  if (kind > 51.5 && kind < 52.5) {
    float strip = dot(vPosition.xz,vec2(-.33,.944))/.087;
    float edge = min(fract(strip),1.0-fract(strip));
    float aa = fwidth(strip);
    float groove = (1.0-smoothstep(.11,.36+min(.22,aa),edge))*(1.0-smoothstep(.22,.84,aa));
    float stain = hash(vec2(floor(strip*.2),9.0));
    color *= 1.0-.31*groove-.077*stain;
  }
  if (kind > 52.5 && kind < 53.5) {
    vec2 bed = vPosition.xz*vec2(4.5,5.2);
    bed.x += .37*floor(bed.y)+.19*sin(bed.y*2.7);
    vec2 cell = floor(bed);
    float tone = hash(cell);
    float rockSize = .13+.28*hash(cell+11.3);
    vec2 pebble = fract(bed)-vec2(.29+.38*tone,.33+.34*hash(cell-18.7));
    float shape = (1.0-smoothstep(.72*rockSize,rockSize,length(pebble)))*step(.24,tone);
    float coarseFade = 1.0-smoothstep(.24,.72,length(fwidth(bed)));
    float dirt = sin(vPosition.x*1.2+sin(vPosition.z*.91))*.07;
    float grit = hash(floor(vPosition.xz*24.0));
    color *= .94+dirt+coarseFade*((tone-.5)*.12+shape*.24)+(grit-.5)*.08;
  }
  if (kind > 53.5 && kind < 54.5) {
    vec2 aggregate = vPosition.xz*44.0;
    float detail = 1.0-smoothstep(.18,1.0,length(fwidth(aggregate)));
    float grain = hash(floor(aggregate));
    float tone = sin(vPosition.x*.41+sin(vPosition.z*.3))*.045;
    color *= 1.0+tone+detail*(grain-.5)*.31;
  }
  if (surveyedAsphalt || roadPaint) {
    vec2 grain = vPosition.xz*90.0;
    float grainFade = 1.0-smoothstep(.24,1.0,length(fwidth(grain)));
    float chip = hash(floor(grain));
    if (roadPaint) {
      vec2 coating = vPosition.xz*37.0;
      float wearFade = 1.0-smoothstep(.24,1.0,length(fwidth(coating)));
      float missing = step(.86,hash(floor(coating)));
      color *= 1.0+(chip-.5)*.18*grainFade-missing*.45*wearFade;
    } else {
      if (abs(style-13.31)<.01) {
        vec2 p=vPosition.xz;
        float canopy=wallNoise(p*.47)+.48*wallNoise(p*2.6)+.22*wallNoise(p*10.);
        color *= mix(.56,1.22,smoothstep(.87,1.15,canopy));
      }
      vec2 patchGrid = vPosition.xz*.33;
      vec2 cell = floor(patchGrid), blend = smoothstep(0.0,1.0,fract(patchGrid));
      float patchTone = mix(mix(hash(cell),hash(cell+vec2(1,0)),blend.x),
                            mix(hash(cell+vec2(0,1)),hash(cell+vec2(1,1)),blend.x),blend.y);
      color *= 1.0+(chip-.5)*.29*grainFade+(patchTone-.5)*.14;
    }
  }
  if (kuPlaza>.5 && (surveyedAsphalt || roadPaint) && range<54.) {
    vec2 m=gateGrid(vPosition.xz);
    float offset=m.x-169.26-.058*(m.y-131.4);
    bool fork=abs(offset)<3.67 && m.y>102. && m.y<155.;
    if (fork || (m.x>23. && m.x<166. && abs(m.y-132.1)<3.39)) {
      // The roller seams and worn paint follow the two road axes, independent of the mesh grid.
      float lateral=fork?offset:m.y-132.1;
      float wheel=1.-smoothstep(.11,.48,abs(abs(abs(lateral)-1.68)-.81));
      float fine=wallNoise(m*27.3);
      float exposed=wallNoise(m*6.2)*.51+fine*.49;
      float fade=1.-smoothstep(13.,49.,range);
      vec2 seams=m*vec2(.8,1.18)+.36*vec2(wallNoise(m*2.4),wallNoise(m*2.7));
      float line=abs(fract(seams.x+.43*seams.y)-.5);
      float crack=(1.-smoothstep(.002,.007+min(.05,fwidth(seams.x))*.64,line))
                  *smoothstep(.44,.73,wallNoise(m*1.7));
      if (roadPaint) {
        float wear=smoothstep(.58,.84,exposed+wheel*.086+crack*.34);
        color=mix(color,vec3(.21,.191,.174),fade*wear*.88);
        emission=color*.04;
      } else {
        color*=1.+fade*((exposed-.5)*.32-.083*wheel-.33*crack);
      }
    }
  }
  if (abs(kind-47.21)<.012) {
    // Shallow cuts run parallel to the fall line of the 고대 hill.
    float lateral=vPosition.z+.014*(vPosition.x+547.1)-495.36;
    float cycle=lateral/.045;
    float aa=fwidth(cycle);
    float fade=1.-smoothstep(.26,.92,aa);
    float inset=1.-smoothstep(.034,.096+aa*.42,abs(fract(cycle)-.5));
    float shine=1.-smoothstep(.012,.061+aa*.36,abs(fract(cycle)-.398));
    float tire=1.-smoothstep(.14,.49,abs(abs(lateral)-.804));
    color*=(1.+fade*(.32*shine-.47*inset))*(1.-.087*tire);
    roughness=clamp(roughness+.08*inset-.11*tire,.41,1.);
  }
  if (gateRoad) {
    // The grey apron and faded red table share a coarse aggregate. The worn
    // thermoplastic exposes the layer beneath, especially in the wheel paths.
    vec2 p = vPosition.xz;
    vec2 grid = gateGrid(p);
    float nearFade = 1.0-smoothstep(14.,48.,range);
    float tracks = abs(abs(grid.x)-14.7);
    float tire = 1.-smoothstep(.12,.52,abs(tracks-.86));
    float mottling = wallNoise(p*3.1);
    float breakup = wallNoise(p*19.3);
    float speckle = mix(.5,hash(floor(p*105.)),1.-smoothstep(.42,1.6,length(fwidth(p*105.))));
    float grit = (speckle-.5)*.27+(breakup-.5)*.20;
    float abrasion = smoothstep(.46,.83,.29*mottling+.55*breakup+.16*speckle+.085*tire);
    bool table = abs(grid.x)>11.1 && abs(grid.x)<21.55 && grid.y>-9.29 && grid.y< -2.9;
    vec2 innerDelta=grid-vec2(26.74,13.81);
    vec2 along=normalize(vec2(5.84,7.14));
    float s=dot(innerDelta,along), t=dot(innerDelta,vec2(along.y,-along.x));
    table=table || (abs(s)<1.69 && abs(t)<4.19);
    bool lettering=s> -9. && s< -6.4 && abs(t)<3.82 && abs(t)>.39;
    vec3 base = vec3(.24,.226,.219);
    if (roadPaint) {
      vec3 under = table ? vec3(.315,.175,.164) : base;
      color = mix(color*(lettering ? 1.08 : .91),under,nearFade*abrasion*(lettering ? .46 : .89));
      emission = color*.036;
    } else {
      if (table) color=mix(color,base,.26*abrasion*nearFade);
      color *= .776-.074*tire;
    }
    color *= 1.+nearFade*(grit+.11*(mottling-.5));
  }
  if (kind > 48.5 && kind < 49.5 && abs(style-12.)<.01) {
    // Narrow granite courses between the business lawn and the POSCO arcade.
    vec2 grid=vMeters*vec2(2.,20.);
    vec2 f=fract(grid), edge=min(f,1.-f);
    vec2 aa=min(fwidth(grid),vec2(.48));
    vec2 seam=1.-smoothstep(vec2(.005,.012),vec2(.017,.029)+aa*.68,edge);
    float joint=max(seam.x,seam.y)*(1.-smoothstep(.22,.52,max(aa.x,aa.y)));
    float stalk=wallNoise(vMeters*vec2(.68,5.2));
    float shadow=smoothstep(.34,.72,stalk+.16*sin(vMeters.x*.5))*(1.-smoothstep(.54,1.,vMeters.y));
    float grain=hash(floor(grid*49.))-.5;
    color*=vec3(.90,.934,1.)*(.98-.32*shadow+.14*(hash(floor(grid))-.5)-.5*joint+.14*grain);
  }
  if (kind > 48.5 && kind < 49.5 && abs(style-11.)<.01) {
    // KU Exit 1. Narrow edging stones flank the larger flamed granite slabs.
    vec2 m=vMeters;
    float lane=smoothstep(3.17,3.36,m.y);
    float edge=abs(m.x);
    float side=step(2.16,edge)*step(edge,2.54)*lane;
    vec2 tile=vec2(m.x/.36,(m.y-3.3)/.64);
    if(side>.5) tile=vec2(sign(m.x)*(6.+(edge-2.16)/.19),2.*tile.y);
    vec2 cell=floor(tile);
    vec2 f=fract(tile), dist=min(f,1.-f);
    vec2 px=min(fwidth(tile),vec2(.55));
    vec2 seam=1.-smoothstep(vec2(.004,.003),vec2(.012,.008)+px*.67,dist);
    float detail=1.-smoothstep(.25,.69,max(px.x,px.y));
    float coarse=wallNoise(m*4.7)-.5;
    float chips=hash(floor(m*148.))-.5;
    float stone=hash(cell)-.5;
    float joint=max(seam.x,seam.y);
    color*=1.+.18*stone+.085*coarse-.09*side+detail*(.16*chips-.48*joint);
    color+=vec3(.028,.015,.002)*stone;
    float wall=1.-smoothstep(1.86,2.41,edge);
    float posts=length(vec2(m.x-.68,mod(m.y-3.68+.72415,1.4483)-.72415));
    color*=mix(1.,.72+.28*wall,lane);
    color*=1.-.38*lane*(1.-smoothstep(.035,.185,posts))*(1.-smoothstep(28.4,28.6,m.y));
    // Shade beneath the staggered rows, thinning towards the open crest.
    // Direct lighting still follows the sun depth map when it is available.
    if(day>.05 && range<46.) {
      float cover=0.;
      vec2 stand=vec2(m.x*.79,m.y);
      vec2 right=stand-vec2(2.7,5.55);
      vec2 left=stand-vec2(-2.9,6.8);
      right.y-=m.y<7.63 ? 0. : m.y<14.12 ? 4.15 : m.y<22.28 ? 13. : 20.45;
      left.y-=m.y<10.45 ? 0. : m.y<18.89 ? 7.3 : 16.88;
      float radius=min(length(left),length(right));
      float gaps=wallNoise(m*1.14)+.54*wallNoise(m*4.7)+.31*wallNoise(m*17.);
      cover=1.-smoothstep(2.25,3.85,radius+1.55*(gaps-.93));
      float strength=directShadows<.5 ? 1. : .68;
      color*=mix(vec3(1.05,1.03,1.),vec3(.52,.61,.72),strength*cover*day*(1.-smoothstep(30.,46.,range)));
    }
  } else if (kind > 48.5 && kind < 49.5) {
    bool blockLane=kind>49.03 && kind<49.21;
    bool anamWalk=abs(kind-49.25)<.01;
    vec2 tile = mat2(.63,.777,-.777,.63)*vPosition.xz / (anamWalk ? vec2(.275) : vec2(.59,.47));
    if(blockLane){
      vec2 axis=kind<49.09 ? vec2(.40364,-.91492) : (kind<49.15 ? vec2(.81493,.57956) : vec2(-.99935,.03618));
      vec2 p=vPosition.xz-vec2(-506.7,677.8);
      tile=vec2(dot(p,axis),dot(p,vec2(axis.y,-axis.x)))/.189;
    }
    vec2 margins = min(fract(tile),1.0-fract(tile));
    vec2 pixel = fwidth(tile);
    float joint = 1.0-min(smoothstep(.017,.035+pixel.x,margins.x),smoothstep(.017,.035+pixel.y,margins.y));
    if(blockLane){
      float wear=wallNoise(vPosition.xz*1.3);
      float chips=hash(floor(vPosition.xz*137.0));
      color*=.98+.14*(wear-.5)+(.13*(chips-.5)-.17*joint)*(1.-smoothstep(.15,.7,max(pixel.x,pixel.y)));
    }
    float detail = 1.0-smoothstep(.18,.65,max(pixel.x,pixel.y));
    float grain = hash(floor(vPosition.xz*32.0))-.5;
    color *= 1.0+detail*(.16*(hash(floor(tile))-.5)-joint*.20+.045*grain);
    if(anamWalk){
      // Isolated dark granite inserts in the pale square paving by the wall.
      float inset=step(.914,hash(floor(tile)+83.4));
      float dust=wallNoise(vPosition.xz*1.8);
      color*=1.07+.12*(dust-.5)-.49*inset*detail+.09*grain*detail;
    }
  }
  if (kind > 80.5 && kind < 81.5) {
    // Project leaf clusters across the sides and tops of the clipped crowns.
    vec2 p = vec2(vPosition.x + vPosition.z*.57, vPosition.y + vPosition.z*.61);
    vec2 clusters = p * 18.0;
    vec2 needles = p * 72.0;
    float cluster = hash(floor(clusters));
    float fleck = hash(floor(needles));
    float clusterFade = 1.0-smoothstep(.26,.85,length(fwidth(clusters)));
    float needleFade = 1.0-smoothstep(.22,.80,length(fwidth(needles)));
    if (abs(style-1.23)<.01) {
      // The sheared hedges have lighter new growth on top and woody, recessed sides.
      float top = smoothstep(.07,.86,normal.y);
      float flecks = (cluster-.5)*clusterFade+(fleck-.5)*needleFade;
      color *= (.24+.60*top)*(1.+flecks*.72);
      light *= .56+.44*top;
    } else if (abs(style-1.41)<.01) {
      // Break up the edges of the summer plane crowns. Combine two independent
      // projections so that individual sprays also read from underneath.
      vec2 q=vec2(vPosition.z-.82*vPosition.y,vPosition.x+.38*vPosition.y);
      q=mat2(.879,.477,-.477,.879)*q;
      vec2 sprig=mat2(.625,-.781,.781,.625)*p;
      float tuft=.44*wallNoise(q*2.53)+.56*wallNoise(sprig*4.7);
      float blades=wallNoise(q*14.+vec2(1.7*tuft,2.4*tuft));
      float gaps=.5*tuft+.32*blades+.18*hash(floor(sprig*21.+blades));
      float rim=1.-smoothstep(.08,.84,abs(dot(viewDirection,normal)));
      if(gaps<.35+.18*rim) discard;
      float tips=smoothstep(.49,.75,gaps);
      color*=.47+.61*tuft+.37*blades+.43*tips;
      color+=vec3(.033,.042,.005)*tips;
      light=.23+.58*light;
    } else if(style>1.5) {
      // Fixed pine sprays. Offset alternating needle rows along a tapering
      // shoot. Blend to a continuous silhouette below pixel resolution.
      vec2 uv = vMeters;
      float x = abs(uv.x-.5)*2.;
      float along = uv.y-.31*x;
      float row = along*18. + step(.5,uv.x)*.47;
      float rid = floor(row);
      float aa = smoothstep(.24,1.22,fwidth(row));
      float tooth = hash(vec2(rid,step(.5,uv.x)));
      float radius = (.36+.64*tooth)*(1.-smoothstep(.35,1.,uv.y))+.06;
      float filament = smoothstep(.31,.51,abs(fract(row)-.5));
      if(along<0. || x>mix(radius,.73*(1.-smoothstep(.35,1.,uv.y)),aa*.60)*(1.-.78*filament*(1.-aa))) discard;
      color *= (.62+.78*uv.y+.34*x) * (1.+(.78*tooth-.39-.49*filament)*(1.-aa));
      light = light*.55+.29;
    } else if(style>.5) {
      // Irregular gaps at the silhouette of the broadleaf canopy. The two
      // projections stay anchored to branches as the camera turns downhill.
      vec2 q = vec2(vPosition.z-.64*vPosition.x, vPosition.y-.43*vPosition.x);
      float bough = wallNoise(p*3.7);
      float spray = wallNoise(q*9.6);
      float detail = 1.-smoothstep(.45,1.45,length(fwidth(q*9.6)));
      float blade = mix(.5,cluster,clusterFade);
      float cover = .42*bough+.36*spray+.22*blade;
      float rim = 1.-smoothstep(.04,.63,abs(dot(normal,viewDirection)));
      if (cover < (.24+.23*rim)*(.65+.35*detail)) discard;
      color *= (.47+1.13*bough)*(.55+.85*spray+.3*blade);
      color += vec3(.052,.063,.009)*smoothstep(.57,.81,cover);
      if (style>1.24 && style<1.26) {
        // Wisteria leaflets overlap in staggered rows on the hanging sprays.
        vec2 leaf=vec2(p.x+.32*q.y,p.y-.19*q.x)*vec2(13.,21.);
        leaf.x+=.5*mod(floor(leaf.y),2.);
        vec2 uv=fract(leaf)-.5;
        float taper=length(uv*vec2(.90,1.13))+.27*abs(uv.x);
        float leafFade=1.-smoothstep(.28,1.15,length(fwidth(leaf)));
        float leaflet=1.-smoothstep(.39,.56,taper);
        color*=.79+.45*(hash(floor(leaf))-.5)*leafFade+.32*leaflet*leafFade;
        color*=vec3(1.08,.92,.86);
        if(cover+.12*leaflet<.39+.15*rim && leafFade>.2) discard;
      }
    }
    if(abs(style-1.13)<.01){
      // Five-lobed azalea clusters with the dark foliage visible between flowers.
      vec2 cell=vec2(vPosition.x*.64-vPosition.z*.76,vPosition.y+.51*vPosition.z+.63*vPosition.x)*13.;
      cell.x+=.5*mod(floor(cell.y),2.);
      vec2 id=floor(cell);
      vec2 uv=fract(cell)-.5+.19*(vec2(hash(id),hash(id+7.))-.5);
      float a=atan(uv.y,uv.x)+hash(id)*6.28;
      float r=length(uv);
      float petal=(1.-smoothstep(.31,.47,r+.067*cos(5.*a)))*step(.19,hash(id+3.));
      vec3 leaf=vec3(.038,.073,.012)*(.68+.56*cluster);
      vec3 flower=color*(.68+.79*hash(id+.7)) + vec3(.42,.16,.04)*(1.-smoothstep(.02,.12,r));
      color=mix(leaf,flower,mix(.44,petal,1.-smoothstep(.35,1.27,length(fwidth(cell)))));
    }
    if(abs(style-1.41)>.01) color *= .96 + (.49*cluster-.245)*clusterFade + (.47*fleck-.235)*needleFade;
  }
  bool crossingPavers = kind > 56.5 && kind < 59.5;
  bool campusBlocks = kind > 59.5 && kind < 60.5;
  if (crossingPavers || campusBlocks) {
    vec2 p = vPosition.xz + vec2(177.35,102.95);
    vec2 grid = vec2(dot(p,vec2(.762,.648)),dot(p,vec2(.648,-.762)));
    bool tactileTile = kind > 57.5 && !campusBlocks;
    vec2 tile = grid/(campusBlocks ? vec2(.224,.169) : vec2(tactileTile ? .30 : .205));
    if (campusBlocks) tile.x += .5*mod(floor(tile.y),2.0);
    vec2 cell = floor(tile), inside = fract(tile);
    vec2 ratio = fwidth(tile);
    vec2 margin = min(inside,1.0-inside);
    float seam = 1.0-min(smoothstep(.014,.037+ratio.x,margin.x),smoothstep(.014,.037+ratio.y,margin.y));
    float rel = 1.0-smoothstep(.25,.91,max(ratio.x,ratio.y));
    float tileTone = hash(cell);
    float turn = mod(cell.x+cell.y,2.0);
    float channel = mix(tile.x,tile.y,tactileTile ? 1.0 : turn)*(tactileTile ? 4.0 : 9.0);
    float grooves = smoothstep(.31,.62,abs(fract(channel)-.5)*2.0);
    float ribs = grooves*(1.0-smoothstep(.22,.90,fwidth(channel)));
    if (kind > 58.5 && tactileTile) {
      vec2 dots = tile*4.0;
      ribs = (1.0-smoothstep(.16,.34,length(fract(dots)-.5)))*
        (1.0-smoothstep(.26,.84,max(fwidth(dots.x),fwidth(dots.y))));
    }
    float weather = hash(floor(grid*43.0))-.5;
    float scuff = hash(floor(grid*vec2(10.0,33.0)));
    float worn = smoothstep(.77,.96,scuff)*(1.0-smoothstep(.26,.72,max(ratio.x,ratio.y)));
    color *= 1.0+rel*((tileTone-.5)*.106-seam*.21)+(campusBlocks ? 0.0 : .11*ribs-.15*worn)+.055*weather;
  }
  if (kind > 60.5 && kind < 61.5) {
    vec2 p = vec2(dot(vPosition.xz+vec2(177.35,102.95),vec2(.762,.648)),vPosition.y);
    vec2 panel = p / vec2(1.26,1.31);
    vec2 edge = min(fract(panel),1.0-fract(panel));
    vec2 aa = min(fwidth(panel),vec2(.40));
    float seam=1.0-min(smoothstep(.006,.026+aa.x,edge.x),smoothstep(.006,.024+aa.y,edge.y));
    float drain = hash(floor(p*vec2(29.0,.68)));
    float stain = .11*smoothstep(.72,.94,drain)*(1.0-smoothstep(.29,1.06,fwidth(p.x*29.0)));
    float finish = hash(floor(p*61.0))-.5;
    color *= .98+(hash(floor(panel))-.5)*.055-.071*seam-stain+finish*.054;
  }
  if (kind > 61.5 && kind < 62.5) {
    vec2 tangent = vec2(normal.z,-normal.x);
    vec2 p = vec2(dot(tangent,vPosition.xz+vec2(238.0,218.0)),vPosition.y-32.58);
    vec2 panel = p / vec2(1.13,1.49);
    vec2 edge = min(fract(panel),1.0-fract(panel));
    vec2 aa = min(fwidth(panel),vec2(.44));
    float seam=1.0-min(smoothstep(.004,.018+aa.x,edge.x),smoothstep(.004,.014+aa.y,edge.y));
    float grain = hash(floor(p*58.0))-.5;
    color *= .99+(hash(floor(panel))-.5)*.052-seam*.27+grain*.035;
  }
  if (kind > 62.5 && kind < 64.5) {
    vec2 p = vec2(vPosition.x+207.0,vPosition.y);
    float fine = wallNoise(p*vec2(63.0,59.0));
    float coarse = wallNoise(p*vec2(11.0,15.0));
    color *= .86+fine*.16+coarse*.17;
    if (kind < 63.5 && style < 1.5) {
      float panel = p.x/1.34;
      float panelSeam = 1.0-smoothstep(.009,.022+min(fwidth(panel),.09),abs(fract(panel)-.5));
      color *= .93+hash(vec2(floor(panel+.5),2.0))*.14-panelSeam*.24;
      if (style < .5) {
        // Molded faux-stone panels have rounded, slightly raised faces within each blue bay.
        vec2 pattern = p/vec2(.35,.28);
        pattern += vec2(wallNoise(pattern*1.4),wallNoise(pattern*1.51+8.2))*.13;
        vec2 field = floor(pattern);
        vec2 local = fract(pattern);
        float nearest = 4.0;
        float second = 4.0;
        float stone = .5;
        for(int j=-1;j<=1;j++) {
          for(int i=-1;i<=1;i++) {
            vec2 offset = vec2(float(i),float(j));
            vec2 candidate = field+offset;
            float shade = hash(candidate);
            vec2 center = offset+.5+(vec2(shade,hash(candidate+13.7))-.5)*.79;
            vec2 delta = abs(center-local);
            float d = max(delta.x,delta.y)+min(delta.x,delta.y)*.18;
            if(d<nearest) {
              second=nearest;
              nearest=d;
              stone=shade;
            } else if(d<second) second=d;
          }
        }
        float edge=second-nearest;
        float aa=min(.14,max(fwidth(pattern.x),fwidth(pattern.y)));
        float joint=1.0-smoothstep(.025,.051+aa,edge);
        float chamfer=smoothstep(.035,.059+aa,edge)*(1.0-smoothstep(.071,.130+aa,edge));
        color*=.98+(stone-.5)*.23-joint*.20+chamfer*.17;
      } else {
        color *= 1.0-wallNoise(vec2(p.x*26.0,p.y*.68))*.15;
      }
    }
    if (kind > 63.5) {
      bool courses=style>.5;
      vec2 block=p/vec2(.66,.38);
      block+=vec2(wallNoise(p*2.3),wallNoise(p*1.6))*(courses?.13:.32);
      block.x+=.5*mod(floor(block.y),2.0);
      vec2 m=min(fract(block),1.0-fract(block));
      float seam=1.0-smoothstep(.013,.038+min(.28,length(fwidth(block))),min(m.x,m.y));
      float rubble=wallNoise(p*5.1+vec2(coarse*.5,fine*.08));
      float weathering=wallNoise(vec2(p.x*7.0,p.y*.52))-.5;
      color *= .71+.32*rubble+.33*wallNoise(p*1.17)-seam*(courses?.33:.10)+.20*weathering;
      float climb=wallNoise(vec2(p.x*1.21,p.y*.37));
      float ripples=wallNoise(p * vec2(3.8,2.5));
      float relativeHeight=vMeters.y;
      float coverage=climb*.59+ripples*.29+relativeHeight*(courses?.34:.49);
      coverage+=exp(-abs(vPosition.x+198.9)*1.7)*.28;
      float growth=smoothstep(courses?.67:.54,courses?.79:.68,coverage);
      float leaf=wallNoise(p*vec2(25.0,37.0));
      float twigs=(1.0-smoothstep(.048,.125,abs(fract(p.x*2.9+.41*sin(p.y*2.7+p.x))-.5)));
      color=mix(color,color*vec3(.69,.71,.50),twigs*.43*climb);
      vec3 ivy=mix(vec3(.028,.057,.010),vec3(.143,.246,.031),leaf*.70+coarse*.23);
      color=mix(color,ivy,growth*smoothstep(.153,.40,leaf));
    }
  }
  if (kind > 64.5 && kind < 65.5) {
    // Large gray stone panels have a fine recessed joint and a lightly flecked face.
    vec2 wall = vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    bool splitFace=style>.5;
    vec2 grid = wall/(splitFace?vec2(.78,.36):vec2(1.19,.56));
    if (splitFace) {
      grid.x+=mod(floor(grid.y),2.0)*.5;
      grid+=vec2(wallNoise(wall*11.0),wallNoise(wall*9.0))*.068;
    }
    vec2 edge=min(fract(grid),1.0-fract(grid));
    vec2 aa=min(fwidth(grid),vec2(.25));
    float seam=1.0-min(smoothstep(.006,.019+aa.x,edge.x),smoothstep(.010,.028+aa.y,edge.y));
    float finish=wallNoise(wall*55.0);
    float mottling=wallNoise(wall*9.1);
    color *= .92+(hash(floor(grid))-.5)*.072-seam*.19+finish*.102+mottling*.044;
    if (splitFace) {
      float split=wallNoise(wall*vec2(12.0,19.0)+mottling*.82);
      float chips=wallNoise(wall*vec2(34.0,72.0));
      float rim=smoothstep(.042,.125,edge.y)*(1.0-smoothstep(.16,.32,edge.y));
      color *= .80+.27*mottling+.25*split+.11*chips+.19*rim;
    }
  }
  if (kind > 65.5 && kind < 66.5) {
    vec2 p = normal.y>.5 ? vPosition.xz : vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 grid=p/(normal.y>.5 ? vec2(.41,.41) : vec2(.50,.218));
    grid.x += mod(floor(grid.y),2.0)*.49;
    vec2 edge=min(fract(grid),1.0-fract(grid));
    vec2 aa=min(fwidth(grid),vec2(.29));
    float mortar=1.0-min(smoothstep(.018,.048+aa.x,edge.x),smoothstep(.019,.051+aa.y,edge.y));
    float finish=wallNoise(p*48.0);
    float mass=wallNoise(p*16.0);
    color *= .88+(hash(floor(grid))-.5)*.16-mortar*.14+finish*.139+mass*.091;
  }
  if (kind > 66.5 && kind < 67.5) {
    // The renovated education hall has a fine-grained, unjointed plaster finish.
    vec2 wall=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    float grain=wallNoise(wall*64.0);
    float weathering=wallNoise(wall*2.3);
    color *= .945+.057*grain+.046*weathering;
  }
  if (kind > 67.5 && kind < 68.5) {
    // Uneven courses of the College of Education's narrow, split granite blocks.
    vec2 wall=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 grid=wall/vec2(.47,.231);
    float row=floor(grid.y);
    grid.x+=mod(row,2.0)*.46+(hash(vec2(row,11.0))-.5)*.27;
    grid+=vec2(wallNoise(wall*16.5)-.5,wallNoise(wall*13.5)-.5)*.126;
    vec2 edge=min(fract(grid),1.0-fract(grid));
    vec2 aa=min(fwidth(grid),vec2(.26));
    float mortar=1.0-min(smoothstep(.019,.048+aa.x,edge.x),smoothstep(.028,.068+aa.y,edge.y));
    float block=hash(floor(grid));
    float chips=wallNoise(wall*vec2(23.0,41.0));
    float relief=wallNoise(wall*vec2(9.0,17.0)+chips*.59);
    float lip=smoothstep(.051,.15,edge.y)*(1.0-smoothstep(.20,.34,edge.y));
    color *= .69+.14*block+.16*chips+.30*relief+.08*lip-.27*mortar;
  }
  if (kind > 68.5 && kind < 69.5) {
    // Stone-effect porcelain, with square floor tiles and broad wall panels.
    vec2 grid=vMeters/(abs(normal.y)>.73 ? vec2(.59,.59) : vec2(.60,1.19));
    vec2 edge=min(fract(grid),1.0-fract(grid));
    vec2 aa=min(fwidth(grid),vec2(.23));
    float grout=1.0-min(smoothstep(.006,.020+aa.x,edge.x),smoothstep(.005,.016+aa.y,edge.y));
    float mottling=wallNoise(vMeters*vec2(10.5,22.1));
    float streak=wallNoise(vMeters*vec2(5.0,1.4)+mottling*.35);
    float slab=hash(floor(grid));
    color *= .89 + .076*slab + mix(.093,.043,style)*mottling + .066*streak - .095*grout;
  }
  if ((kind > 69.5 && kind < 70.5) || (kind > 71.5 && kind < 72.5)) {
    float apron = kind > 71.5 ? 1.0 : style;
    vec2 p = vec2(dot(vPosition.xz,vec2(.654,-.756)),dot(vPosition.xz,vec2(.756,.654)));
    vec2 cellSize = apron < .5 ? vec2(.105,.102) : vec2(.36,.235);
    vec2 grid = p/cellSize;
    grid.x += .5*mod(floor(grid.y),2.0);
    vec2 margin = min(fract(grid),1.0-fract(grid));
    vec2 pixel = min(fwidth(grid),vec2(.40));
    float joint = 1.0-min(smoothstep(.014,.046+pixel.x,margin.x),smoothstep(.016,.046+pixel.y,margin.y));
    float tone = hash(floor(grid));
    float variation = apron < .5 ? (tone-.5)*.31 : mix(mix(.66,1.0,step(.11,tone)),1.3,step(.93,tone))-1.0;
    float grain = wallNoise(p*56.0)-.5;
    color *= 1.0+variation-joint*mix(.28,.13,apron)+grain*.12;
  }
  if (kind > 70.5 && kind < 71.5) {
    vec2 p = vPosition.xz+vec2(vPosition.y*1.27,vPosition.y*.86);
    float canopy = wallNoise(p*3.4);
    float leaf = wallNoise(p*37.0);
    float detail = 1.0-smoothstep(.19,1.25,max(fwidth(p.x),fwidth(p.y))*30.0);
    float clusters = wallNoise(p*15.0+leaf*.18);
    float tips = smoothstep(.51,.83,leaf);
    color *= .60+.24*canopy+.17*clusters+(.39*tips-.22*(1.0-leaf))*detail;
  }
  if (kind > 72.5 && kind < 73.5) {
    vec2 rock = vec2(vPosition.z+vPosition.x*.53,vPosition.y);
    float coarse = wallNoise(rock*1.63);
    float grain = wallNoise(rock*38.0);
    float mineral = wallNoise(rock*8.4+coarse*.98);
    float relief = wallNoise(rock*16.4+mineral*.56);
    float fault = fract(rock.y*1.53+rock.x*.31+coarse*.28+relief*.044);
    float fissure = (1.0-smoothstep(.008,.030,abs(fault-.5)))*(.28+.62*mineral);
    float fracture = wallNoise(rock*vec2(4.6,6.7)+coarse*.36);
    float flakes = smoothstep(.53,.87,fracture);
    float layer = rock.y-52.44+vPosition.z*.114;
    float seam = 1.0-smoothstep(.025,.135,abs(layer+coarse*.22+mineral*.059));
    vec2 vines = rock*vec2(2.9,.74);
    float stems = wallNoise(vines+vec2(coarse*2.1,0.0));
    float foliage = smoothstep(.58,.78,stems)*smoothstep(.55,.70,wallNoise(rock*3.9+.6));
    color *= .60+.25*coarse+.23*mineral+.20*relief+.18*grain+.13*flakes-.33*fissure;
    color *= 1.0-style*.67*seam;
    color = mix(color,vec3(.046,.074,.023)*(.57+.62*grain),foliage*style*.70);
  }
  if (kind > 73.5 && kind < 74.5) {
    vec2 tile = (vPosition.xz+vec2(vPosition.z*.17,0.0))/.45;
    vec2 edge = min(fract(tile),1.0-fract(tile));
    vec2 aa = min(fwidth(tile),vec2(.23));
    float grout = 1.0-min(smoothstep(.009,.024+aa.x,edge.x),smoothstep(.009,.024+aa.y,edge.y));
    float salt = smoothstep(.66,.91,wallNoise(vPosition.xz*2.9+wallNoise(vPosition.xz*22.0)*.34));
    color *= .86+.15*hash(floor(tile))+.10*wallNoise(vPosition.xz*35.0)+.56*salt+.21*grout;
  }
  if (kind > 74.5 && kind < 75.5) {
    vec2 weave = vMeters/mix(.10,.048,style);
    vec2 edge = min(fract(weave),1.0-fract(weave));
    vec2 aa = min(fwidth(weave),vec2(.68));
    float mesh = 1.0-min(smoothstep(.028,.080+aa.x,edge.x),smoothstep(.028,.080+aa.y,edge.y));
    if (mesh < .43) discard;
    color *= mix(.61,1.09,mesh);
  }
  if (kind > 75.5 && kind < 76.5) {
    vec2 p = vPosition.xz;
    float blade = wallNoise(p*25.0);
    float thatch = wallNoise(p*7.8);
    float lawn = wallNoise(p*1.62);
    float band = sin(dot(p,vec2(.42,.363))*1.63);
    color *= .79+.19*blade+.12*thatch+.13*lawn+.037*band;
  }
  if (kind > 76.5 && kind < 77.5) {
    vec2 floorGrid = vec2(dot(vPosition.xz,vec2(.7559,.6548)),dot(vPosition.xz,vec2(.6548,-.7559)));
    vec2 tile = floorGrid/vec2(.74,.60);
    vec2 edge = min(fract(tile),1.0-fract(tile));
    vec2 aa = min(fwidth(tile),vec2(.20));
    float grout = 1.0-min(smoothstep(.007,.016+aa.x,edge.x),smoothstep(.007,.015+aa.y,edge.y));
    float tileTone = hash(floor(tile))-.5;
    float grain = wallNoise(floorGrid*vec2(24.0,12.0))-.5;
    color *= .89+.19*tileTone+.16*grain+.21*grout;
    vec2 lightPool = fract(floorGrid/vec2(3.0,3.5))-.5;
    emission += color*vec3(.18,.135,.085)*exp(-8.4*dot(lightPool,lightPool));
  }
  if (kind > 77.5 && kind < 78.5) {
    vec2 axis = style > .5 ? vMeters.yx : vMeters;
    float finish = wallNoise(axis*.79);
    float flecks = wallNoise(axis*32.0);
    if (style > 1.5) {
      color *= .78 + .24*finish + .12*flecks;
    } else {
      vec2 panel = axis/vec2(.43,1.05);
      float column = floor(panel.x);
      panel.y += mod(column,2.0)*.5;
      vec2 pixel = min(fwidth(panel),vec2(.45));
      vec2 position = fract(panel);
      float seam = 1.0-smoothstep(.014,.048+pixel.x,abs(position.x-.035));
      float raised = 1.0-smoothstep(.012,.030+pixel.x,abs(position.x-.085));
      float joint = 1.0-smoothstep(.006,.030+pixel.y,min(position.y,1.0-position.y));
      float patina = wallNoise(axis*vec2(1.8,.58)+finish*.25);
      float variation = hash(floor(panel))*.16+.16*finish+.23*patina;
      float detail = 1.0-smoothstep(.22,.73,max(pixel.x,pixel.y));
      color *= .66+variation+detail*(.10*raised-.31*seam-.095*joint+.07*flecks);
      float grazing=pow(1.0-abs(dot(normal,viewDirection)),3.0);
      emission += skyReflection(reflect(-viewDirection,normal))*(.018+.055*grazing)*day;
    }
  }
  bool politicalGatePavers = kind > 54.5 && kind < 55.5;
  if (politicalGatePavers && kind > 55.35) {
    // Cast iron insert, coordinates in lid radii. Keep the rim visible at a distance.
    vec2 q=vMeters;
    float r=length(q);
    float aa=clamp(fwidth(r),.004,.15);
    float angle=atan(q.y,q.x+.00001);
    float ring=abs(fract(r*5.0+.12)-.5);
    float rib=abs(fract(angle*3.81972)-.5)*r;
    float grid=length(fract(mat2(.71,.71,-.71,.71)*q*5.6)-.5);
    float relief=style>.5 ? min(ring*.2,rib*.262) : abs(grid-.32)*.18;
    float edge=1.0-smoothstep(.006,.012+aa,relief);
    float face=smoothstep(.17,.195,r)*(1.0-smoothstep(.794,.82,r));
    float rim=1.0-smoothstep(.012,.02+aa,min(abs(r-.88),abs(r-.977)));
    float grit=hash(floor(vPosition.xz*160.0));
    float detail=1.0-smoothstep(.04,.15,aa);
    color*=1.04-.66*rim+detail*(.32*(grit-.5)+face*(.28-.83*edge));
    color+=vec3(.116,.096,.076)*smoothstep(.89,.924,r)*(1.0-smoothstep(.932,.96,r));
    float bolt=length(vec2(abs(q.x)-.674,q.y));
    color*=.31+.69*smoothstep(.038,.051+aa,bolt);
  } else if (politicalGatePavers && kind > 55.05) {
    // The paired pavers turn with each alley. Use the same grid underneath
    // the worn red bands and in adjoining exposed blocks.
    vec2 axis = kind > 55.25 ? (vPosition.z<180. ? vec2(1.,0.) : vec2(.99166,-.12892)) :
      kind > 55.15 ? vec2(1.,0.) : vPosition.z>312. ? vec2(.915,-.403) : vec2(.996,-.088);
    vec2 p=vec2(dot(vPosition.xz,axis),dot(vPosition.xz,vec2(-axis.y,axis.x)));
    vec2 square=p/.204;
    vec2 cell=floor(square);
    float turned=mod(cell.x+cell.y,2.);
    vec2 scale=mix(vec2(1.,2.),vec2(2.,1.),turned);
    vec2 uv=fract(square*scale);
    vec2 border=min(uv,1.-uv)/scale;
    float dist=min(border.x,border.y);
    vec2 pixel=fwidth(square);
    float aa=max(pixel.x,pixel.y);
    float fade=1.-smoothstep(.095,.55,aa);
    float joint=1.-smoothstep(.004,.015+min(.06,aa*.58),dist);
    float edge=1.-smoothstep(.003,.015+aa*.38,abs(dist-.023));
    float unitTone=hash(floor(square*scale)+turned*143.);
    if(kind>55.25 && (vPosition.z<180. || vPosition.x< -524.35)){
      // Arcs of setts fan out towards Gaeunsa-gil. A second origin halfway
      // across each row fills the scallop at the shoulders of its neighbour.
      vec2 alley=vPosition.z<180. ? vec2(vPosition.z,-vPosition.x) : vec2(p.y,-p.x);
      float row=floor(alley.y/.43);
      vec2 local=vec2(mod(alley.x+.54+.54*mod(row,2.),1.08)-.54,mod(alley.y,.43)+.32);
      if(length(local)>.75){
        row+=1.;
        local.x=mod(local.x,1.08)-.54;
        local.y-=.43;
      }
      float radius=length(local);
      float band=floor(radius/.075);
      float arc=atan(local.x,local.y+.0001);
      float segment=arc*max(1.,band+.5)*.64+mod(band,2.)*.5;
      vec2 gap=abs(fract(vec2(segment,radius/.075))-.5);
      border=(.5-gap)*vec2(.56,.368);
      dist=min(border.x,border.y);
      joint=1.-smoothstep(.003,.014+min(.06,aa*.51),dist);
      edge=1.-smoothstep(.002,.009+aa*.32,abs(dist-.022));
      unitTone=hash(vec2(floor(segment)+row*13.,band+floor(alley.x/1.08)*17.));
      uv=fract(vec2(segment,radius/.075));
    }
    float grit=hash(floor(p*139.));
    float stain=wallNoise(p*1.32)*.61+wallNoise(p*5.5)*.39;
    float wear=wallNoise(p*12.)*.31+stain*.43+grit*.26;
    if(vPigment.r>vPigment.g*2.1 && vPigment.b>vPigment.g*.71){
      float chip=smoothstep(.625,.83,wear+joint*.233+edge*.076);
      color=mix(color,vec3(.178,.17,.193),chip*fade);
    }
    color*=1.+.18*(stain-.5)+fade*(.24*(unitTone-.5)+.18*(grit-.5)-.39*joint+.135*edge);
    vec2 bevel=(step(.5,uv)*2.-1.)*(1.-smoothstep(vec2(.0),vec2(.038),border));
    normal=normalize(normal+vec3(axis*bevel.x+vec2(-axis.y,axis.x)*bevel.y,0.).xzy*.26*fade);
  } else if (politicalGatePavers) {
    // The block courses change bearing at the bend by the florist.
    vec2 axis = vPosition.z < 312.0 ? vec2(.993,-.118) : vec2(.915,-.403);
    vec2 p = vec2(dot(vPosition.xz,axis),dot(vPosition.xz,vec2(-axis.y,axis.x)));
    vec2 tile = p / vec2(.206,.105);
    tile.x += .5*mod(floor(tile.y),2.0);
    vec2 margin = min(fract(tile),1.0-fract(tile));
    vec2 pixel = fwidth(tile);
    float joint = 1.0-min(smoothstep(.014,.041+pixel.x,margin.x),smoothstep(.012,.029+pixel.y,margin.y));
    float detail = 1.0-smoothstep(.22,.80,max(pixel.x,pixel.y));
    float grain = hash(floor(p*61.0))-.5;
    // Pale thermoplastic over the alley blocks wears away at joints first.
    if (vPosition.z > 369.0 && vPosition.z < 373.0 && min(vPigment.r,min(vPigment.g,vPigment.b)) > .44) {
      float fleck = hash(floor(p*87.0));
      float wear = smoothstep(.63,.97,joint*.85+fleck*.41);
      color *= 1.0-detail*(.64*wear+.13*fleck);
    }
    if (range < 48.0 && vPosition.z < 369.0) {
      float weather = wallNoise(p*.87)*.6 + wallNoise(p*5.75)*.4;
      float chips = hash(floor(p*97.0));
      // Red thermoplastic loses pigment in patches, especially along joints.
      if (vPigment.r > vPigment.g*2.1 && vPigment.b > vPigment.g*.72) {
        float wear = smoothstep(.61,.91,weather*.6+chips*.29+joint*.37+grain*.14);
        color = mix(color,vec3(.19,.18,.205),wear*detail);
      }
      color *= 1.0+(.23*(weather-.5)+.057*(chips-.5))*detail;
    }
    color *= 1.0+detail*(.161*(hash(floor(tile))-.5)-joint*.21+.093*grain);
  }
  if (range < 145.0 && asphalt && materialReady.x > .5) {
    vec3 surface = texture2D(asphaltTexture, vPosition.xz / 3.2).rgb;
    float contrast = clamp(dot(surface,vec3(.2126,.7152,.0722)) * 8.0,.53,1.45);
    color *= mix(1.0,contrast,(gateRoad ? .39 : surveyedAsphalt ? .13 : 1.0)*(1.0-smoothstep(38.0,145.0,range)));
  }
  if (range < 110.0 && kind > 6.5 && kind < 7.5 && materialReady.y > .5) {
    vec3 surface = texture2D(sidewalkTexture, vPosition.xz / 4.5).rgb;
    color = mix(color,surface*.84,(1.0-smoothstep(24.0,110.0,range))*.52);
  }
  if (kind > 7.5 && kind < 10.5) {
    float tiles = kind < 8.5 ? 2.8 : kind < 9.5 ? 5.4 : 1.35;
    vec2 tile = vPosition.xz*tiles;
    vec2 uv = min(fract(tile),1.0-fract(tile));
    float seam = smoothstep(.02,.02+min(.24,max(fwidth(tile.x),fwidth(tile.y))),min(uv.x,uv.y));
    float noise = hash(floor(tile));
    color *= mix(.69+.20*seam,.96+.09*noise,smoothstep(15.0,120.0,range));
    if (kind > 9.5) {
      float wet = .44+.45*sin(vPosition.x*.069+vPosition.z*.117);
      float edge = pow(1.0-clamp(normalize(toCamera).y,.0,1.0),3.0);
      color = mix(color,fogColor*.74,wet*edge*.6);
    }
  }
  if (kind > 43.5 && kind < 44.5) {
    vec2 boards = vMeters / vec2(.148,2.62);
    float board = hash(vec2(floor(boards.x),floor(boards.y+hash(vec2(floor(boards.x),5.0)))));
    float density = 1.0-smoothstep(.22,.64,fwidth(boards.x));
    float joint = 1.0-smoothstep(.018,.055+min(fwidth(boards.x),.28),min(fract(boards.x),1.0-fract(boards.x)));
    float grain = sin(vMeters.x*204.0+sin(vMeters.y*.91)*.78+board*13.0);
    color *= 1.0+density*((board-.5)*.27-joint*.31+grain*.035);
  } else if (plazaBrick) {
    // World-space joints remain continuous across the terrain triangles.
    vec2 grid = mat2(.7504,-.6610,.6610,.7504) * (vPosition.xz + vec2(344.7,-226.8));
    vec2 bricks;
    vec2 footprint = fwidth(grid);
    vec2 unit = vec2(.206,.103);
    if (gateBrick) {
      // Alternating horizontal and vertical pairs fit together on a four-cell diagonal.
      vec2 cells = gateGrid(vPosition.xz)/.103;
      vec2 cell = floor(cells);
      float index = mod(cell.x+cell.y,4.);
      bool vertical = index>1.5;
      vec2 axis = vertical ? vec2(0.,1.) : vec2(1.,0.);
      vec2 start = cell-axis*mod(index,2.);
      vec2 dims = 1.+axis;
      unit = dims*.103;
      bricks = start+(cells-start)/dims;
      footprint = fwidth(cells)*.103;
    } else if (kind > 79.5) {
      vec2 weave = grid/.27;
      float turn = mod(floor(weave.x)+floor(weave.y),2.0);
      vec2 local = fract(weave);
      bricks = floor(weave)*3.0+mix(local,local.yx,turn)*vec2(1.0,3.0);
      unit = vec2(.27,.09);
      footprint = mix(footprint,footprint.yx,turn);
    } else {
      bricks = grid/unit;
      bricks.x += .5*mod(floor(bricks.y),2.0);
    }
    vec2 gap = min(fract(bricks),1.0-fract(bricks))*unit;
    vec2 edge = 1.0-smoothstep(vec2(.001),vec2(.0035)+footprint*.5,gap);
    vec2 joint = edge*(1.0-smoothstep(unit*.24,unit*.88,footprint));
    float fade = 1.0-smoothstep(.26,.85,max(footprint.x/unit.x,footprint.y/unit.y));
    float fired = hash(floor(bricks))-.5;
    float grit = (hash(floor(grid*121.0))-.5)*(1.0-smoothstep(.004,.024,length(footprint)));
    color *= 1.0 + .18*grit + fade*fired*vec3(.33,.41,.44) - .38*max(joint.x,joint.y);
    // Diffuse shade below the pre-renovation Democracy Plaza pergola.
    // The direct shadow pass may be disabled on low-power devices.
    vec2 arbor=grid-vec2(35.70,25.57);
    // Soft sky occlusion beneath the two rows of plaza plane trees.
    if(arbor.x>-21. && arbor.x<8. && abs(arbor.y)<25.) {
      vec2 row=vec2(arbor.x,abs(arbor.y));
      float radius=min(length(row-vec2(0.,17.6)),min(length(row-vec2(-13.3,6.5)),length(row-vec2(-13.3,17.9))));
      float shade=1.-smoothstep(1.4,6.6,radius+1.65*(wallNoise(grid*1.85)-.5));
      color*=1.-shade*(.36+.23*day-.31*smoothstep(.53,.78,wallNoise(grid*6.9)));
    }
    if(abs(arbor.x)<5. && abs(arbor.y)<11.) {
      float fringe=wallNoise(grid*2.8)-.5;
      vec2 edgeDistance=abs(arbor)-vec2(3.12,8.97);
      float shade=1.-smoothstep(-.74,.64,max(edgeDistance.x,edgeDistance.y)+fringe*.62);
      float gaps=smoothstep(.55,.81,wallNoise(grid*10.1)+.29*fringe);
      color*=1.-shade*(.51+.20*day-.42*gaps*day);
    }
  } else if (kind > 39.5) {
    // Road plates and signal lenses are shaded above, before the reflection pass.
    // Interior colors are shaded below so the material can use a separate light level.
  } else if (kind > 38.5) {
    vec2 tiles = vMeters/vec2(.54,.27);
    vec2 gap = min(fract(tiles),1.0-fract(tiles));
    vec2 aa = min(fwidth(tiles),vec2(.38));
    float joint = 1.0-smoothstep(.014,.03+max(aa.x,aa.y),min(gap.x,gap.y));
    float tileTone = hash(floor(tiles)+floor(vPosition.xz*.043));
    color *= (.62+.38*exp(-vMeters.x*.18))*(.67+.23*tileTone)*(1.0-.49*joint);
  } else if (kind > 37.5) {
    shadeGlass(kind,style,normal,viewDirection,range,color,emission,surfaceAlpha);
  } else if (kind > 36.5 && storefrontRows > .5) {
    float labelIndex = floor(style+.5);
    vec2 cell = vec2(mod(labelIndex,16.0),storefrontRows-1.0-floor(labelIndex/16.0));
    vec2 decalUV = (cell+mix(vec2(.025,.042),vec2(.975,.958),clamp(vMeters,0.0,1.0))) / vec2(16.0,storefrontRows);
    vec4 marking = texture2D(storefrontAtlas,decalUV);
    if (marking.a < .45) discard;
    float fading = hash(floor(vPosition.xz*193.0));
    color = marking.rgb*(.79+.19*fading);
  } else if (kind > 35.5) {
    vec2 local = vec2(dot(vPosition.xz,vec2(.8935,.4491)),dot(vPosition.xz,vec2(-.4491,.8935)));
    vec2 grid = local/vec2(.212,.116);
    grid.x += mod(floor(grid.y),2.0)*.5;
    vec2 gap = min(fract(grid),1.0-fract(grid));
    vec2 aa = min(fwidth(grid),vec2(.46));
    float seam = 1.0-smoothstep(.026,.052+max(aa.x,aa.y),min(gap.x,gap.y));
    float gain = 1.0-smoothstep(.17,.62,max(aa.x,aa.y));
    color *= 1.0+gain*(.22*(hash(floor(grid))-.5)-.37*seam);
  } else if (kind > 34.5) {
    vec2 unit = normal.y>.7 ? vPosition.xz/.075 : vec2(vPosition.x+vPosition.z,vPosition.y)/vec2(.083,.16);
    float fade = 1.0-smoothstep(.19,.52,fwidth(unit.x));
    float bar = 1.0-smoothstep(.13,.22+min(fwidth(unit.x),.28),abs(fract(unit.x)-.5));
    color *= .86-fade*.57*bar;
  } else if (kind > 33.5) {
    float warmth = .49 + .51*(1.0-day);
    emission += color*style*warmth;
  } else if (kind > 32.5) {
    vec2 panel = vMeters/vec2(2.76,.68);
    vec2 line = min(fract(panel),1.0-fract(panel));
    vec2 aa = min(fwidth(panel),vec2(.38));
    float recess = 1.0-smoothstep(.014,.038+max(aa.x,aa.y),min(line.x,line.y));
    float variation = hash(floor(panel)+floor(vPosition.xz*.023));
    float brushed = sin(vMeters.y*53.0)*.023*(1.0-smoothstep(.08,.52,aa.y));
    color *= .85+.18*variation-recess*.39+brushed;
    float glare = pow(1.0-abs(dot(viewDirection,normal)),2.7);
    emission += skyReflection(reflect(-viewDirection,normal))*(.056+.12*glare)*day;
  } else if (kind > 31.5) {
    vec2 axis = vec2(.6083682,.7936549);
    vec2 local = vec2(dot(vPosition.xz,axis),dot(vPosition.xz,vec2(-axis.y,axis.x)));
    vec2 grid = local/vec2(.61,.224);
    grid.x += mod(floor(grid.y),2.0)*.5;
    vec2 line = min(fract(grid),1.0-fract(grid));
    vec2 aa = min(fwidth(grid),vec2(.42));
    float joint = smoothstep(.022,.060+min(max(aa.x,aa.y),.27),min(line.x,line.y));
    float slab = hash(floor(grid));
    float stripe = smoothstep(.83,.98,sin(local.y*2.14));
    color *= .76+.19*slab+.13*joint+.065*stripe;
    color = mix(color,color*vec3(1.10,.89,.65),step(.968,slab)*joint*.63);
    color = mix(color,color*vec3(.74,.91,1.09),step(slab,.029)*joint*.52);
    if (range<30.0) {
      float grain=hash(floor(vPosition.xz*86.0));
      color *= .95+.092*grain;
    }
  } else if (kind > 30.5) {
    vec2 panel = vMeters/vec2(1.49,max(2.8,style));
    vec2 line = min(fract(panel),1.0-fract(panel));
    vec2 aa = min(fwidth(panel),vec2(.47));
    float vertical = 1.0-smoothstep(.011,.028+aa.x,line.x);
    float slab = 1.0-smoothstep(.021,.039+aa.y,line.y);
    float floorFrame = 1.0-smoothstep(.012,.036+aa.y,abs(fract(panel.y)-.27));
    float blind = hash(floor(panel)+floor(vPosition.xz*.014));
    float stripe = smoothstep(.78,.89,blind)*smoothstep(.43,.45,fract(panel.y));
    float rim = max(vertical,slab*.87);
    vec3 reflection=skyReflection(reflect(-viewDirection,normal));
    if (streetReflectionReady>.5 && reflectionCapture<.5 && range<163.0) {
      reflection=mix(reflection,textureLod(streetReflection,reflect(-viewDirection,normal),1.45).rgb,
        .65*(1.0-smoothstep(62.0,163.0,range)));
    }
    float facing = pow(1.0-abs(dot(normal,viewDirection)),2.25);
    color=mix(color*(.49+.25*blind+.17*stripe+.18*floorFrame),vec3(.249,.302,.309),rim);
    emission=reflection*(.10+.25*facing)*(1.0-.73*rim)*(day*.76+.25);
    emission+=vec3(.41,.28,.14)*(1.0-smoothstep(.10,.57,day))*smoothstep(.65,.88,blind)*(1.0-rim)*.51;
  } else if (kind > 29.5) {
    vec2 p = vPosition.xz / vec2(.63,.46);
    vec2 cell = floor(p);
    float first = 10.0, second = 10.0, tone = 0.0;
    for (int i=-1;i<=1;i++) for (int j=-1;j<=1;j++) {
      vec2 id = cell+vec2(float(i),float(j));
      vec2 center = id+.5+.60*(vec2(hash(id),hash(id+7.13))-.5);
      float distance = dot(center-p,center-p);
      if (distance<first) {
        second = first;
        first = distance;
        tone = hash(id+13.7);
      } else {
        second = min(second,distance);
      }
    }
    float joint = smoothstep(.032,.073+min(length(fwidth(p)),.22),second-first);
    color = mix(vec3(.125,.101,.071),color*(.71+.48*tone),joint);
  } else if (kind > 28.5) {
    vec2 p = (vPosition.xz+vPosition.y*vec2(.61,-.42))*47.0;
    float leaf = hash(floor(p));
    float canopy = hash(floor(p*.17));
    float fine = 1.0-smoothstep(.19,1.10,length(fwidth(p)));
    color *= .67+.34*canopy+fine*(.39+.53*canopy)*(leaf-.36);
    emission += color*max(normal.y,0.0)*day*.093;
  } else if (kind > 27.5) {
    vec3 reflection = skyReflection(reflect(-viewDirection,normal));
    float edge = pow(1.0-clamp(dot(normal,viewDirection),0.0,1.0),3.0);
    float glint = pow(max(dot(normal,normalize(viewDirection+sunDirection)),0.0),32.0);
    emission += reflection*(.061+.25*edge)+sunlight*glint*.41*day;
  } else if (kind > 26.5) {
    vec2 t = (vMeters-vec2(.075,.26))/vec2(.85,.50);
    float offset = t.x*4.55;
    float aa = clamp(length(fwidth(t)*vec2(4.55,1.0)),.012,.23);
    float mark = 0.0;
    if (vMeters.y>.19 && vMeters.y<.86 && t.x>-.02 && t.x<1.02) {
      if (offset<2.0 || offset>2.55) {
        int hour = int(clockMinute)/60, minute = int(clockMinute)%60;
        int digit = offset<1.0 ? hour/10 : offset<2.0 ? hour%10 : offset<3.55 ? minute/10 : minute%10;
        float cell = offset>2.55 ? offset-.55 : offset;
        mark = clockDigit(vec2(fract(cell),t.y),digit,aa);
      } else {
        vec2 dotPoint = vec2(offset-2.275,abs(t.y-.5)-.18);
        mark = 1.0-smoothstep(.067,.067+aa,length(dotPoint));
      }
    }
    color = mix(color*.28,vec3(.041,.071,.064),mark);
    emission = mix(vec3(.48,.64,.64),vec3(.015,.034,.037),mark)*.68;
  } else if (kind > 25.5) {
    float crosswise = normal.y < -.27 || normal.y > .27 ? vMeters.y : vMeters.x;
    float period = crosswise/(style>.5 ? .36 : .277);
    float fade = 1.0 - smoothstep(.14,.62,fwidth(period));
    float stripe = 1.0-smoothstep(.028,.06+min(.14,fwidth(period)),abs(fract(period)-.5));
    float folds = sin(period*18.0)*.028;
    color *= .87+fade*(folds+.38*stripe);
    if(normal.y<-.27) emission += color*(.15+.18*stripe*fade);
  } else if (kind > 23.5) {
    bool alley = kind < 24.5;
    vec2 orientation = alley ? vec2(.953,.303) : vec2(.022,.9998);
    vec2 grid = vec2(dot(vPosition.xz,orientation),dot(vPosition.xz,vec2(-orientation.y,orientation.x)));
    vec2 repeat = grid/(alley ? vec2(.243,.192) : vec2(.225,.115));
    repeat.x += mod(floor(repeat.y),2.0)*.5;
    vec2 gap = min(fract(repeat),1.0-fract(repeat));
    vec2 pixel = min(fwidth(repeat),vec2(.45));
    float mortar = 1.0-smoothstep(.022,.069+max(pixel.x,pixel.y),min(gap.x,gap.y));
    float fade = 1.0-smoothstep(.35,.78,max(pixel.x,pixel.y));
    float variation = hash(floor(repeat))-.5;
    color *= 1.0+fade*(.23*variation-.36*mortar);
    if (!alley && range < 34.0) {
      float grain = hash(floor(vPosition.xz*88.0))-.5;
      color *= 1.0 + .16*grain*(1.0-smoothstep(12.0,34.0,range));
    }
    if(alley){
      vec2 diagonal = vec2(grid.x+grid.y*.83,grid.x-grid.y*.83)/4.38;
      vec2 edge = min(fract(diagonal),1.0-fract(diagonal));
      float stripe = 1.0-smoothstep(.034,.061,min(edge.x,edge.y));
      color = mix(color,vec3(.32,.172,.074)*(1.0+variation*.23-mortar*.20*fade),stripe*.80);
    }
  } else if (kind > 22.5) {
    if (style > 3.5) {
      vec2 wallMeters=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
      bool splitFace=style>4.5;
      vec2 slab=wallMeters/(splitFace ? vec2(.66,.245) : vec2(.94,.46));
      slab.x+=mod(floor(slab.y),2.0)*.5;
      vec2 edge=min(fract(slab),1.0-fract(slab));
      vec2 aa=fwidth(slab);
      float seam=max(1.0-smoothstep(.004,.012+aa.x,edge.x),1.0-smoothstep(.007,.020+aa.y,edge.y));
      float detail=1.0-smoothstep(11.0,31.0,range);
      float feldspar=pow(hash(floor(wallMeters*126.0)),10.0)*detail;
      color *= .96+.16*(hash(floor(slab))-.5);
      if(splitFace) {
        float coarse=hash(floor(wallMeters*vec2(21.0,32.0)))-.5;
        float fine=hash(floor(wallMeters*103.0))-.5;
        float relief=(coarse*.23+fine*.11)*(1.0-smoothstep(13.0,37.0,range));
        color *= 1.0+relief;
      }
      color += vec3(.035,.033,.029)*feldspar;
      vec3 ray=reflect(-viewDirection,normal);
      vec3 reflection=skyReflection(ray);
      if (streetReflectionReady > .5 && reflectionCapture < .5 && range < 88.0) {
        reflection=mix(reflection,textureLod(streetReflection,ray,1.05).rgb,.67);
      }
      float polish=splitFace?.23:1.0;
      color=mix(color,reflection,polish*(.08+.15*pow(1.0-abs(dot(normal,viewDirection)),2.0))*(1.0-seam*.74));
      color=mix(color,vec3(.157,.160,.151),seam*.46*(1.0-smoothstep(.19,.49,max(aa.x,aa.y))));
    } else {
      bool orangeReliefBrick=style>1.20 && style<1.45;
      bool smallCeramicTiles=style>1.5;
      bool namjeongTile=style>2.5;
      vec2 wallMeters=namjeongTile||orangeReliefBrick?vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y):vMeters;
      vec2 p=wallMeters/(namjeongTile?vec2(.096,.122):(smallCeramicTiles?vec2(.075,.105):(orangeReliefBrick?vec2(.206,.052):vec2(.228,.079))));
      float course=floor(p.y);
      if (!smallCeramicTiles) p.x+=mod(course,2.0)*.5;
      vec2 edge=min(fract(p),1.0-fract(p));
      vec2 aa=min(fwidth(p),vec2(.48));
      float joint=max(1.0-smoothstep(.032,.045+aa.x,edge.x),
        1.0-smoothstep(.051,.069+aa.y,edge.y));
      float amount=(1.0-smoothstep(22.0,119.0,range))*(1.0-smoothstep(.40,.79,max(aa.x,aa.y)));
      float dye=hash(floor(p)+floor(vPosition.xz*.065));
      vec3 grout=namjeongTile?vec3(.244,.218,.204):(smallCeramicTiles?vec3(.185,.174,.136):vec3(.26,.234,.197));
      color=mix(color*(.91+(dye-.46)*(smallCeramicTiles?.21:.29)),grout,joint*.71*amount);
      if (orangeReliefBrick){
        vec2 relief=fract(p*vec2(3.0,1.0))-.5;
        float rounded=max(0.0,1.0-dot(relief*vec2(1.5,1.7),relief*vec2(1.5,1.7)));
        float edgeShade=smoothstep(.22,.48,abs(relief.y));
        color*=1.0+amount*(1.0-joint)*(.116*rounded-.17*edgeShade);
      }
      if (detailReady.y>.5&&range<73.0){
        float grain=dot(texture2D(brickTexture,wallMeters/1.8).rgb,vec3(.23,.64,.13));
        color*=1.0+clamp((grain-.24)*.84,-.20,.20)*amount*.54;
      }
    }
  } else if (kind > 21.5) {
    shadeGlass(kind,style,normal,viewDirection,range,color,emission,surfaceAlpha);
  } else if (kind > 20.5 && style > 8.635 && style < 8.645) {
    // Split-faced granite. Recessed courses and chipped bevels on the POSCO piers.
    vec2 m=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 g=m/vec2(.59,.32);
    g.x+=.5*mod(floor(g.y),2.);
    vec2 aa=min(fwidth(g),vec2(.46));
    float rock=wallNoise(m*14.)-.5;
    vec2 p=fract(g)+rock*vec2(.056,.078);
    vec2 d=min(p,1.-p);
    vec2 bed=smoothstep(vec2(.008,.015),vec2(.041,.068)+aa*.52,d);
    float joint=1.-min(bed.x,bed.y);
    float ridge=smoothstep(.69,.91,p.y)-.8*(1.-smoothstep(.08,.26,p.y));
    float relief=wallNoise(m*vec2(28.,42.))-.5;
    float detail=1.-smoothstep(.24,.54,max(aa.x,aa.y));
    color*=.88+.19*(hash(floor(g))-.5)+detail*(.28*rock+.25*relief+.26*ridge-.46*joint);
  } else if (kind > 20.5 && style > 8.60 && style < 8.62) {
    // The woven screen bows between scaffold posts, with seams at the deck levels.
    vec2 p=vMeters;
    float fold=p.y+.19*sin(p.x*1.78)+.05*sin(p.x*5.+p.y*.8);
    float ripple=wallNoise(vec2(p.x*6.,fold*12.))-.5;
    float line=abs(fract((vPosition.y-34.38)/1.86)-.5);
    float horizontal=smoothstep(.414,.495,line);
    float thread=hash(floor(p*98.))-.5;
    color*=1.+.42*ripple+.086*sin(fold*15.)-.31*horizontal+.15*thread*(1.-smoothstep(10.,32.,range));
    float sag=sin(p.x*1.76);
    float hem=fract((p.y+.23*sag*sag)/1.86);
    color*=.97+.14*cos(hem*6.283)+.085*sin(hem*27.+sag*3.);
    color*=1.-.28*smoothstep(.92,1.,hem);
    color=mix(color,vec3(.14,.13,.14),.06+.07*horizontal);
  } else if (kind > 20.5 && style > 8.545 && style < 8.565) {
    // Tiger Plaza café. Keep the grain running across each fitted board.
    vec2 woodUV=vMeters;
    woodUV.y+=.008*sin(woodUV.x*6.+woodUV.y*8.)+.004*sin(woodUV.x*13.);
    float fine=wallNoise(woodUV*vec2(9.,257.))-.5;
    float bands=wallNoise(woodUV*vec2(2.3,48.))-.5;
    float fade=1.-smoothstep(.003,.018,fwidth(woodUV.y));
    color*=.98+.16*bands+.26*fine*fade;
  } else if (kind > 20.5 && style > 8.565 && style < 8.585) {
    // Local floor coordinates of the long window bay and counter.
    float seat=abs(mod(vMeters.x-.445,2.19)-1.095);
    float table=length(vec2(seat*.76,vMeters.y-1.04));
    float counter=length(max(vec2(7.2-vMeters.x,3.19-vMeters.y),0.));
    float wall=min(min(vMeters.x,12.97-vMeters.x),min(vMeters.y,4.8-vMeters.y));
    float shade=.28*(1.-smoothstep(.1,1.04,table))*(1.-smoothstep(10.96,11.51,vMeters.x));
    shade+=.29*(1.-smoothstep(.0,.42,counter))+.17*(1.-smoothstep(.0,.21,wall));
    float slat=floor(vMeters.y*4.);
    color*=1.-shade+.065*(hash(vec2(slat,3.))-.5)+.074*(wallNoise(vMeters*vec2(4.,124.))-.5);
  } else if (kind > 20.5 && style > 8.50 && style < 8.54) {
    // Folded metal panels on the KB Jongam Center.
    vec2 meters=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 panel=meters/vec2(1.215,.637);
    vec2 edge=min(fract(panel),1.0-fract(panel));
    vec2 footprint=fwidth(panel);
    vec2 seam=(1.0-smoothstep(vec2(.004,.007),vec2(.012,.018)+footprint*.5,edge))
      *(1.0-smoothstep(vec2(.12),vec2(.37),footprint));
    float tone=hash(floor(panel))-.5;
    color*=1.0+tone*.035-max(seam.x,seam.y)*.42;
  } else if (kind > 20.5 && style > 8.27 && style < 8.36) {
    vec2 wall = vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 aggregate = wall / vec2(.52,.31);
    aggregate.x += mod(floor(aggregate.y),2.0)*.5;
    vec2 edge = min(fract(aggregate),1.0-fract(aggregate));
    float joint = 1.0-smoothstep(.022,.064+max(fwidth(aggregate.x),fwidth(aggregate.y)),min(edge.x,edge.y));
    color *= .91+.29*hash(floor(aggregate))-.29*joint;
    float patches = sin(wall.x*1.29+sin(wall.y*1.25)*1.8)+sin(wall.y*2.43+wall.x*1.37)*.53;
    vec2 leaves = wall / vec2(.064,.057);
    leaves.x += .5*mod(floor(leaves.y),2.0);
    float leaf = 1.0-smoothstep(.25,.54+min(.18,fwidth(leaves.x)),length((fract(leaves)-.5)*vec2(1.1,.93)));
    float pattern = patches+.71*(hash(floor(leaves*.4))-.5);
    float cover = smoothstep(-.03,.49,pattern+.12);
    vec3 ivy = mix(vec3(.052,.077,.023),vec3(.158,.236,.068),hash(floor(leaves)));
    color = mix(color,ivy*(.68+.46*leaf),cover*(.79+.21*leaf));
  } else if (kind > 20.5 && style > 9.375 && style < 9.385) {
    // Woodang's rough granite courses run continuously across the wall and pilasters.
    vec2 m = abs(normal.y) > .8 ? vPosition.xz : vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 grid=m/vec2(.675,.306);
    vec2 footprint=fwidth(grid);
    grid.x+=mod(floor(grid.y),2.)*.5;
    vec2 cell=floor(grid);
    vec2 edge=min(fract(grid),1.-fract(grid));
    vec2 bevel=smoothstep(vec2(.005,.013),vec2(.027,.052)+min(footprint,.12),edge);
    float face=min(bevel.x,bevel.y);
    float tone=hash(cell)-.5;
    float grain=hash(floor(m*71.))-.5;
    float coarse=hash(floor(m*18.))-.5;
    float chisel=sin(m.x*31.+coarse)*sin(m.y*51.+m.x*7.);
    float detail=1.-smoothstep(.16,.56,max(footprint.x,footprint.y));
    float shade=1.+tone*.19+detail*(face*(grain*.139+coarse*.174+chisel*.075)-.294*(1.-face));
    color*=shade*vec3(1.+tone*.046,1.,1.-tone*.062);
  } else if (kind > 20.5 && style > 8.9 && style < 9.5) {
    vec2 wallMeters=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 meters=mix(wallMeters,vPosition.xz,step(.8,abs(normal.y)));
    float splitStone=float(style>9.11 && style<9.19);
    float futureHallGranite=float(style>9.34 && style<9.36);
    vec2 unit=style>9.2 ? mix(vec2(.233,.071),vec2(.51,.24),futureHallGranite) :
      mix(vec2(.62,.34),vec2(.81,.42),splitStone);
    float row=floor(meters.y/unit.y);
    vec2 block=meters/unit+vec2(mod(row,2.0)*.5,0.0);
    vec2 cell=floor(block);
    vec2 margin=min(fract(block),1.0-fract(block));
    vec2 aa=min(fwidth(block),vec2(.22));
    float mortar=1.0-min(smoothstep(.012,.026+aa.x,margin.x),smoothstep(.02,.048+aa.y,margin.y));
    float largeGrain=hash(floor(meters*26.0))-.5;
    float fineGrain=hash(floor(meters*92.0))-.5;
    float blockTone=hash(cell)-.5;
    float fade=1.0-smoothstep(38.0,137.0,range);
    float relief=sin(meters.x*15.0+sin(meters.y*29.0)*1.3)*sin(meters.y*23.0+meters.x*5.7);
    float dressed=.23*(1.0-mortar)*relief-.08*mortar;
    color *= 1.0+fade*(mix(.27,.15,futureHallGranite)*blockTone-mix(.36,.23,futureHallGranite)*mortar+
      .13*largeGrain+.07*fineGrain+max(splitStone,futureHallGranite)*dressed);
    if (style > 9.415 && style < 9.425) {
      float darkBrick = smoothstep(.81,.92,blockTone+.5);
      color *= 1.0+fade*(.079*mortar-.41*darkBrick*(1.0-mortar));
    }
  } else if (kind > 20.5 && style > 8.15 && style < 8.25) {
    // Rough-cut granite laid in staggered courses along the Anam-ro wall.
    vec2 meters = vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 grid = meters / vec2(.47,.32);
    grid.x += .5*mod(floor(grid.y),2.0);
    vec2 pixel = min(fwidth(grid),vec2(.50));
    if(abs(style-8.22)<.005){
      // Anam-ro uses alternating pairs of upright and horizontal stones.
      vec2 pair=meters/.47;
      vec2 gradientWidth=fwidth(pair);
      vec2 tile=floor(pair);
      vec2 local=fract(pair);
      if(mod(tile.x+tile.y,2.)<.5){
        local=local.yx;
        gradientWidth=gradientWidth.yx;
      }
      pixel=min(gradientWidth*vec2(2.,1.),vec2(.50));
      grid=tile*2.+local*vec2(2.,1.);
    }
    vec2 block = floor(grid), face = fract(grid);
    vec2 edge = min(face,1.0-face);
    float jagged = (hash(floor(meters*29.0))-.5)*.035;
    float joint = 1.0-min(smoothstep(.018,.046+pixel.x,edge.x+jagged),smoothstep(.020,.044+pixel.y,edge.y+jagged));
    float bevel = smoothstep(.015,.16,edge.y)*(1.0-smoothstep(.52,.96,face.y));
    float lightStone = hash(floor(meters*8.5))-.5;
    float smallGrain = (hash(floor(meters*83.0))-.5)*(1.0-smoothstep(13.0,36.0,range));
    float visible = (1.0-smoothstep(.25,.62,max(pixel.x,pixel.y)))*(1.0-smoothstep(62.0,136.0,range));
    color *= 1.0+visible*((hash(block)-.5)*.32+bevel*.21-joint*.38+lightStone*.17+smallGrain*.32);
  } else if (kind > 20.5 && style > 7.9 && style < 8.1) {
    vec2 meters=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    vec2 grid=meters/vec2(.34,.145);
    grid.x+=.5*mod(floor(grid.y),2.0);
    vec2 cell=floor(grid), local=fract(grid);
    vec2 aa=min(fwidth(grid),vec2(.42));
    vec2 edge=min(local,1.0-local);
    float joint=1.0-min(smoothstep(.019,.042+aa.x,edge.x),smoothstep(.036,.064+aa.y,edge.y));
    float relief=(1.0-smoothstep(.26,.50,abs(local.y-.5)))*(1.0-joint);
    float chips=(hash(floor(meters*49.0))-.5)*(1.0-smoothstep(12.0,40.0,range));
    float detail=(1.0-smoothstep(35.0,118.0,range))*(1.0-smoothstep(.22,.51,max(aa.x,aa.y)));
    color*=1.0+detail*(.29*(hash(cell)-.5)-joint*.36+relief*.10+chips*.17);
  } else if (kind > 20.5 && style > 2.85 && style < 2.95) {
    vec2 meters=vec2(dot(vPosition.xz,vec2(normal.z,-normal.x)),vPosition.y);
    float closeup=1.0-smoothstep(22.0,105.0,range);
    float joint=1.0-smoothstep(.004,.018+fwidth(meters.x)/3.9,abs(fract(meters.x/3.9)-.5));
    float stains=hash(floor(vec2(meters.x*4.2,meters.y*.55)));
    float streak=pow(max(0.0,sin(meters.x*5.5+sin(meters.x*3.2)*3.0)),6.0);
    float fine=hash(floor(meters*36.0))-.5;
    color*=1.0-closeup*(.12*joint+.095*streak*stains-.055*fine);
  } else if (kind > 20.5 && style > 3.33 && style < 3.35) {
    vec2 uv=vMeters*212.0;
    float visible=1.0-smoothstep(.23,1.1,length(fwidth(uv)));
    float crystal=hash(floor(uv))-.5;
    float mineral=hash(floor(uv*.34))-.5;
    color*=1.0+crystal*.53*visible+mineral*.26;
  } else if (kind > 20.5) {
    // Cut joints are a fraction of the panel width and fade with projected size.
    vec2 tileSize = style > 6.5 ? vec2(.117,.158) : mix(vec2(1.86,.47),vec2(1.19,1.02),style);
    if (style > 3.29 && style < 3.31) tileSize = vec2(.88,.56);
    vec2 meter = vMeters / tileSize;
    vec2 edge = min(fract(meter),1.0-fract(meter));
    vec2 aa = min(fwidth(meter),vec2(.25));
    float joint = max(1.0-smoothstep(.004,.007+aa.x,edge.x),1.0-smoothstep(.006,.012+aa.y,edge.y));
    float scale = 1.0-smoothstep(78.0,215.0,range);
    float panel = hash(floor(meter)+floor(vPosition.xz*.043));
    float wash = sin(vPosition.y*.834+vPosition.x*.14+vPosition.z*.19);
    color *= 1.0+scale*((panel-.5)*.068-joint*.23+wash*.017);
  } else if (kind > 19.5) {
    if (range < 125.0) {
      float stone = hash(floor(vPosition.xz*6.0+vPosition.y*vec2(2.7,5.4)));
      color *= 1.0+(stone-.5)*.095*(1.0-smoothstep(36.0,125.0,range));
    }
  } else if (kind > 18.5) {
    float accent = style > .5 ? sin(clockSeconds*.19+vPosition.x*.003) : -.85;
    vec3 tint = style > .5 ? mix(color,vec3(.31,.18,.56),smoothstep(.1,.82,accent)*.70) : color;
    emission = tint*(1.0-smoothstep(.15,.52,day))*.86;
  } else if (kind > 17.5) {
    float reflected = pow(1.0-abs(dot(normal,viewDirection)),2.6);
    float seam = smoothstep(.022,.046,min(fract(vMeters.x),1.0-fract(vMeters.x)));
    float marble = smoothstep(.040,.075,vMeters.y);
    vec3 atrium = mix(vec3(.038,.056,.062),fogColor,.13+reflected*.36);
    if (streetReflectionReady > .5 && reflectionCapture < .5 && range < 152.0) {
      vec3 ray = reflect(-viewDirection,normal);
      atrium = mix(atrium,textureLod(streetReflection,ray,1.7).rgb,
        (.25+reflected*.41)*(1.0-smoothstep(65.0,152.0,range)));
    }
    color = mix(vec3(.29,.27,.22),mix(vec3(.032,.039,.039),atrium,seam),marble);
    emission = vec3(.43,.32,.20)*(1.0-smoothstep(.15,.58,day))*seam*marble*.37;
  } else if (kind > 16.5) {
    float reflected = pow(1.0-abs(dot(normal,viewDirection)),2.9);
    vec2 grid = fract(vec2(vPosition.x*.56,vPosition.y*.30));
    float seam = smoothstep(.02,.065,min(min(grid.x,1.0-grid.x),min(grid.y,1.0-grid.y)));
    color = mix(vec3(.11,.16,.18),fogColor,.24+reflected*.33) * (.80+.20*seam);
  } else if (kind > 15.5) {
    float oblique = pow(1.0-abs(dot(normal,viewDirection)),2.8);
    float mullion = min(fract(vMeters.x),1.0-fract(vMeters.x));
    float glass = smoothstep(.027,.046,mullion)*smoothstep(.017,.032,abs(vMeters.y-.76));
    float warm = hash(vec2(style,floor(vMeters.x)))*.44+.16;
    float inside = smoothstep(.04,.19,vMeters.y)*(1.0-smoothstep(.70,.96,vMeters.y));
    float fixtures = .73+.27*cos(vMeters.x*14.6+vMeters.y*5.3+style);
    color = mix(vec3(.025,.032,.032),mix(vec3(.027,.042,.044),fogColor,.13+oblique*.43),glass);
    emission = vec3(.87,.61,.35)*warm*glass*fixtures*inside*(1.0-smoothstep(.15,.58,day))*.6;
  } else if (kind > 14.5) {
    if (storefrontRows > .5) {
      // The interpolated slot can be slightly below an integer at column zero.
      float labelIndex = floor(style+.5);
      vec2 localUV = mix(vec2(.027,.04),vec2(.973,.96),clamp(vMeters,0.0,1.0));
      // The first 2048 negative styles are halves of 1024 cells.
      if (labelIndex < -2048.0) {
        float part = -labelIndex-2049.0;
        localUV.x = (mod(part,4.0)+localUV.x)*.25;
        labelIndex = floor(part*.25);
      } else if (labelIndex < 0.0) {
        float part = -labelIndex-1.0;
        localUV.x = (mod(part,2.0)+localUV.x)*.5;
        labelIndex = floor(part*.5);
      }
      vec2 cell = vec2(mod(labelIndex,16.0),storefrontRows-1.0-floor(labelIndex/16.0));
      vec2 labelUV = (cell+localUV) / vec2(16.0,storefrontRows);
      vec4 label = texture2D(storefrontAtlas,labelUV);
      if(label.a < .42) discard;
      color = label.rgb;
      emission = color*(1.0-smoothstep(.14,.62,day))*.78;
    }
  } else if (kind > 13.5) {
    emission = vec3(1.0,.85,.61)*(1.0-smoothstep(.12,.34,day))*2.7;
  } else if (kind > 12.5) {
    shadeGlass(kind,style,normal,viewDirection,range,color,emission,surfaceAlpha);
  } else if (kind > 11.5) {
    // The shallow basin preserves the stone bed and catches reflections at grazing angles.
    vec2 basin = vec2(dot(vPosition.xz,vec2(.616,.788)),dot(vPosition.xz,vec2(.788,-.616)));
    float nearWater=1.0-smoothstep(41.0,146.0,range);
    float a=sin(basin.y*6.9+sin(basin.x*1.73)*.63-clockSeconds*4.6);
    float b=cos(basin.x*6.7-basin.y*2.6+clockSeconds*3.2);
    vec3 wetNormal=normalize(normal+vec3(a*.041*nearWater,0.0,b*.048*nearWater));
    float fresnel=pow(1.0-max(0.0,dot(viewDirection,wetNormal)),3.4);
    vec3 r=skyReflection(reflect(-viewDirection,wetNormal));
    float tiles=1.0-smoothstep(.015,.028+min(.08,fwidth(basin.x)),abs(fract(basin.x*.78)-.5));
    color*=.66+(a*b*.065-tiles*.17)*nearWater;
    float flash=pow(max(0.0,dot(normalize(viewDirection+sunDirection),wetNormal)),67.0);
    emission=r*(.071+fresnel*.45)+sunlight*flash*.34*day;
    float dots=step(.991,hash(floor(basin*1.65)));
    emission+=vec3(.53,.76,1.0)*dots*nearWater*(1.0-smoothstep(.13,.28,day))*.73;
  } else if (kind > 10.5) {
    float skyReflected = pow(1.0-clamp(abs(dot(normal,normalize(toCamera))),0.0,1.0),2.0);
    color = mix(color*.7,fogColor,.17+skyReflected*.53);
  }
  float groundBounce = .19 + day*.47;
  bool ground = plazaBrick || (kind > 69.5 && kind < 70.5) || (kind > 71.5 && kind < 72.5) || surveyedAsphalt || roadPaint || politicalGatePavers || crossingPavers || campusBlocks || (kind > 52.5 && kind < 54.5) || (kind > 48.5 && kind < 50.5) || kind < .5 || (kind > 3.5 && kind < 5.5) || (kind > 6.5 && kind < 10.5) ||
    (kind > 23.5 && kind < 25.5) || (kind > 31.5 && kind < 32.5);
  bool shadedGround = ground && range < 235.0 && reflectionCapture < .5;
  bool surveyedGround = kind < .5 && range < 550.0;
  if ((aerialReady > .5 && kind < .5) || (contactReady > .5 && (shadedGround || surveyedGround))) {
    vec2 mapPosition = (vPosition.xz-aerialExtent.xy)/(aerialExtent.zw-aerialExtent.xy);
    if (all(greaterThanEqual(mapPosition,vec2(.0))) && all(lessThanEqual(mapPosition,vec2(1.0)))) {
      vec2 mapUV = vec2(mapPosition.x,1.0-mapPosition.y);
      if (contactReady > .5 && (shadedGround || surveyedGround)) {
        vec4 contact = texture2D(contactTexture,mapUV);
        if (surveyedGround) {
          float cover = contact.a;
          float vegetation = smoothstep(.48,.72,cover);
          float woodland = smoothstep(.72,.84,cover);
          vec3 paved = mix(vec3(.188,.180,.157),vec3(.248,.225,.162),smoothstep(.33,.57,cover));
          vec3 planted = mix(vec3(.123,.192,.076),vec3(.090,.142,.052),woodland);
          float influence = (1.0-smoothstep(.86,.994,cover))*(1.0-smoothstep(375.0,550.0,range));
          color = mix(color,mix(paved,planted,vegetation),influence*.73);
        }
        if (shadedGround) {
          float aboveTerrain = vPosition.y-(contact.b*255.0-5.0);
          float weight = (1.0-smoothstep(.95,4.4,aboveTerrain))*(1.0-smoothstep(105.0,235.0,range));
          groundBounce *= 1.0-weight*min(.79,contact.r+contact.g);
        }
      }
      if (aerialReady > .5 && kind < .5) {
        vec3 satellite = texture2D(aerialTexture,mapUV).rgb;
        float altitude = max(0.0,cameraPosition.y-vPosition.y);
        float weight = smoothstep(30.0,150.0,altitude)*.85;
        color = mix(color,satellite,weight);
      }
    }
  }
  if (detailReady.x > .5 && kind < .5 && range < 135.0) {
    float intensity = 1.0-smoothstep(35.0,135.0,range);
    float vegetation = smoothstep(.004,.060,color.g-color.r);
    vec3 grass = texture2D(grassTexture,vPosition.xz/3.3).rgb;
    vec3 textured = color*(.57+dot(grass,vec3(1.1,1.5,.58)));
    textured = mix(textured,grass*.94,vegetation*.45);
    color = mix(color,textured,intensity*.74);
  }
  vec3 result;
  if (kind > 56.5 && kind < 57.5) {
    result = color * 1.7;
  } else if (kind > 55.5 && kind < 56.5 && abs(style-5.71)<.01) {
    // Varnished boards in the museum seating bay. Project the three
    // window bays onto the floor in the local axes of the long wing.
    vec2 p=vMeters-vec2(2.702,0.);
    vec3 ray=reflect(-viewDirection,normal);
    float forward=dot(ray.xz,vec2(-.636,.772));
    float distanceToPane=(13.396-p.y)/max(.01,forward);
    float x=p.x+distanceToPane*dot(ray.xz,vec2(-.772,-.636));
    float y=distanceToPane*ray.y;
    float pane=(1.-smoothstep(2.43,2.71,abs(x)))*(1.-smoothstep(3.05,3.44,y))
      *smoothstep(.72,1.19,y)*smoothstep(.0,.2,forward);
    pane*=smoothstep(.08,.26,abs(abs(x)-1.35))*(.64+.36*smoothstep(.0,.12,abs(x)));
    float plank=floor(vMeters.x/.169);
    float grain=hash(vec2(floor(p.x*130.),floor(p.y*2.)));
    float seam=abs(fract(vMeters.x/.169)-.5);
    float wood=.83+.26*hash(vec2(plank,1.))+.12*grain-.25*smoothstep(.453,.5,seam);
    float shade=1.-.48*smoothstep(1.65,2.65,abs(p.x));
    result=color*wood*shade+pane*vec3(.21,.245,.31)*(.78+.22*grain);
  } else if (kind > 55.5 && kind < 56.5 && abs(style-5.64)<.01) {
    // Museum marble. Intersect the reflected view ray with the cylindrical
    // balcony fronts and the overhead skylight in the hall's metre grid.
    vec2 p=vMeters-vec2(11.4,21.94);
    vec3 ray=reflect(-viewDirection,normal);
    vec2 dir=vec2(dot(ray.xz,vec2(.636,-.772)),dot(ray.xz,vec2(-.772,-.636)));
    float lateral=max(length(dir),.001);
    float along=dot(p,dir)/lateral;
    float dist=sqrt(max(0.0,along*along+111.09-dot(p,p)))-along;
    float height=dist*ray.y/lateral;
    float angle=atan(p.y+dir.y*dist/lateral,p.x+dir.x*dist/lateral);
    float rail=exp(-12.0*abs(fract((height-3.48)/3.94)-.12));
    float column=exp(-16.0*abs(fract(angle*2.54648)-.5));
    float lightwell=1.0-smoothstep(6.6,7.6,length(p+dir*(17.85/max(ray.y,.02))));
    vec2 tile=fract(vMeters/.82);
    vec2 gap=min(tile,1.0-tile);
    float grout=1.0-smoothstep(.001,.01+length(fwidth(tile))*.14,min(gap.x,gap.y));
    float fleck=hash(floor(vMeters*94.0))-.5;
    float hall=1.0-smoothstep(8.0,11.0,length(p));
    float sheen=hall*(.22+.34*pow(1.0-clamp(ray.y,0.0,1.0),2.0));
    result=color*(.57+.16*hall+.033*fleck-.15*grout)
      +vec3(.75,.86,.92)*sheen*(.26*rail+.15*column+.68*lightwell-.18);
  } else if (kind > 55.5 && kind < 56.5) {
    // Polished porcelain beneath the library lobby's rectangular ceiling lights.
    vec2 grid = vMeters/.66;
    vec2 gap = min(fract(grid),1.0-fract(grid));
    float grout = 1.0-smoothstep(.010,.023+length(fwidth(grid))*.40,min(gap.x,gap.y));
    float grain = hash(floor(vMeters*97.0));
    color *= .97+grain*.020-grout*.21;
    vec3 ray = reflect(-viewDirection,normal);
    vec2 rayLocal = vec2(dot(ray.xz,vec2(.658,-.753)),dot(ray.xz,vec2(-.753,-.658)));
    vec2 reflected = vMeters + rayLocal * (3.38/max(.14,ray.y));
    float u = reflected.x-8.06;
    float d = mod(reflected.y-.98,3.10);
    float fromEnd = min(abs(d),abs(d-2.17));
    float fromSide = min(min(abs(u+7.85),abs(u+3.91)),min(abs(u+3.04),abs(u-2.34)));
    fromSide = min(fromSide,min(abs(u-3.77),abs(u-8.89)));
    bool insideWidth = (u>-7.85 && u<-3.91) || (u>-3.04 && u<2.34) || (u>3.77 && u<8.89);
    float edge = min(insideWidth ? fromEnd : 1.0, d<2.17 ? fromSide : 1.0);
    float lamp = (1.0-smoothstep(.014,.088+length(fwidth(reflected))*.29,edge));
    lamp *= smoothstep(.72,.98,reflected.y)*(1.0-smoothstep(13.8,14.72,reflected.y));
    float fresnel = pow(1.0-max(0.0,dot(normal,viewDirection)),2.25);
    result = color*.77 + vec3(1.0,.97,.85)*lamp*(.09+fresnel*.33);
  } else if (kind > 41.5 && kind < 43.5) {
    // Warm ambient light with broad pools under the fixtures. vMeters uses
    // the dimensions of each room surface, so the pools stay fixed in place.
    vec2 pool = fract(vMeters/vec2(1.93,2.42))-.5;
    float fixture = exp(-5.5*dot(pool,pool));
    float grain = hash(floor(vPosition.xz*52.0+vPosition.y*29.0));
    float texture = .97+.055*grain-step(.92,grain)*step(.74,normal.y)*.23;
    float occlusion = .87+.13*smoothstep(0.0,.54,vMeters.y);
    result = color*texture*occlusion*(vec3(.62,.54,.45)+fixture*vec3(.28,.24,.17));
  } else {
#endif
    float sun = 1.0;
    if (light > .04 && !(kind > 2.5 && kind < 3.5)) sun = min(sunVisibility(normal,range),studentVisibility(range));
    // The crown shadows on the upper walk are finer than the district map.
    // Project along the live sunlight direction, including in low-power mode.
    if (kuPlaza>.5 && normal.y>.72 && range<106. && (ground || abs(kind-20.)<.1)
        && vPosition.y>29. && vPosition.y<36.8) {
      vec2 g=gateGrid(vPosition.xz);
      if(abs(g.x)<44. && g.y>136. && g.y<202.){
        vec2 run=vec2(dot(sunDirection.xz,vec2(-66.,75.)),dot(sunDirection.xz,vec2(75.,66.)))
                /(length(vec2(66.,75.))*max(.27,sunDirection.y));
        vec2 tree=vec2(g.x<0.?-22.1:24.45,170.3);
        vec2 p=g-tree;
        vec2 crown=p-run*6.35;
        float noise=wallNoise(g*1.26)*.48+wallNoise(g*5.22)*.32+wallNoise(g*16.1)*.20;
        float dist=length(crown)-4.36+2.92*(noise-.5);
        float bank=abs(g.x+1.84)-(28.43+(g.y-142.)*.258);
        float fringe=smoothstep(-4.6,1.1,bank+5.*(noise-.5));
        float cover=max(fringe,1.-smoothstep(-.73,.43,dist))*(1.-smoothstep(.54,.78,noise));
        float foot=1.-smoothstep(.38,1.64,length(p));
        vec2 pedestal=max(abs(g-vec2(2.35,167.25))-vec2(1.06),0.);
        foot=max(foot,1.-smoothstep(0.,.64,length(pedestal)));
        float bench=min(min(abs(g.x+17.),abs(g.x+10.95)),min(abs(g.x-15.1),abs(g.x-20.65)));
        foot=max(foot,1.-smoothstep(.15,.62,length(max(vec2(bench-.94,abs(p.y)-.16),0.))));
        float fade=(1.-smoothstep(82.,106.,range))*smoothstep(136.,144.,g.y)*(1.-smoothstep(196.,202.,g.y));
        sun=min(sun,1.-.91*cover*fade);
        groundBounce*=(1.-.43*cover*fade*day)*(1.-.55*foot*fade);
        if(abs(kind-.24)<.005){
          float dry=wallNoise(g*.19)*.36+wallNoise(g*.82)*.34+noise*.30;
          float cut=.5+.5*sin(g.x*2.05+.17*wallNoise(g*.3));
          color=mix(color,color*vec3(1.46,1.18,.90),smoothstep(.38,.67,dry));
          color*=.87+.08*cut+.22*(noise-.25);
        }
      }
    }
    // A 5 cm post is narrower than one texel of the district depth map.
    if (directShadows>.5 && range<65. && normal.y>.8 && distance(vPosition.xz,vec2(-124.1,164.1))<32.) {
      vec2 grid=gateGrid(vPosition.xz);
      vec2 run=vec2(dot(sunDirection.xz,vec2(-66.,75.)),dot(sunDirection.xz,vec2(75.,66.)))
               /(length(vec2(66.,75.))*max(.18,sunDirection.y));
      float fade=1.-smoothstep(50.,65.,range);
      if ((gateRoad || abs(kind-50.)<.5 || abs(kind-6.)<.5) && distance(grid,vec2(-4.16,-14.79))<12.) {
        vec2 d=grid-vec2(-4.16,-14.79);
        float h=clamp(dot(d,run)/max(dot(run,run),.001),0.,2.24);
        float post=length(d-h*run)-.024;
        // Project the vertical disk along the same light vector as the lamps.
        vec2 axis=normalize(vec2(.304,.953));
        vec2 side=vec2(axis.y,-axis.x);
        float slope=dot(side,run);
        if(abs(slope)>.045){
          float t=dot(side,d)/slope;
          float disc=length(vec2(dot(axis,d-run*t),t-1.838))-.407;
          post=min(post,disc*min(1.,abs(slope)));
        }
        float signCover=fade*(1.-smoothstep(-.018,.02,post));
        sun=min(sun,1.-.94*signCover);
        groundBounce*=1.-.38*signCover*day;
      }
      if (gateRoad || (kind>49.5 && kind<50.5)) {
        sun=min(sun,1.-.83*fade*(1.-gateLampShade(grid,run)));
      }
      if (abs(grid.x)<25. && abs(grid.y)<19. && (gateRoad || gateBrick || abs(kind-6.)<.5 || abs(kind-50.)<.5)) {
        float cover=gateCover(grid,run)*fade;
        sun=min(sun,1.-.94*cover);
        groundBounce*=1.-.44*cover*day;
      }
    }
    if (asphalt && range < 145.0 && light > .02) {
      emission += sunlight*asphaltHighlight(normal,viewDirection,light,roughness)*sun*day
        *(1.0-smoothstep(75.0,145.0,range));
    }
    vec3 lamps = range < 134.0 ? streetIllumination(normal,kind) : vec3(.0);
    result = color*(groundBounce*vec3(.83,.92,1.08) + light*sun*sunlight*(.27+.66*day)+lamps) + emission;
  }
  if(kuPlaza>.5 && day<.2 && vPosition.y>23.9){
    vec2 p=vPosition.xz-vec2(-124.1,164.1);
    vec2 campus=vec2(dot(p,vec2(66.,-75.)),dot(p,vec2(-75.,-66.)))/sqrt(9981.);
    vec2 delta=campus-vec2(-.6,43.2);
    if(dot(delta,delta)<625. && normal.y>.55 && vPosition.y<27.){
      float pool=exp(-dot(delta,delta)*.009);
      result*=.52+.48*smoothstep(225.,625.,dot(delta,delta));
      result+=vec3(.25,.60,.94)*pool*(.18+color*1.6);
    }
    // Amber uplights on the Main Hall, behind the cool white arches.
    if(abs(campus.x+3.)<46. && campus.y>204. && campus.y<213. && vPosition.y>35.){
      float h=vPosition.y-35.;
      float dx=mod(campus.x+6.2,6.2)-3.1;
      float cone=exp(-dx*dx/(.65+h*.45));
      result+=vec3(1.,.225,.022)*(.56+cone*3.65)*exp(-h*.103)*color*2.25;
    }
  }
  if(abs(style-14.44)<.004 && abs(kind-6.)<.01){
    // Small convex traffic mirrors. Reproject the road plane and a distant
    // canopy instead of rendering a second copy of the campus each frame.
    vec3 ray=reflect(-viewDirection,normal);
    vec2 delta=gateGrid(vPosition.xz+ray.xz)-gateGrid(vPosition.xz);
    vec2 p=gateGrid(vPosition.xz)+delta*min(38.,1.98/max(.008,-ray.y));
    float lateral=abs(p.y-132.1),branch=abs(p.x-169.26-.058*(p.y-131.4));
    float paved=min(lateral-3.35,branch-3.65);
    float leaves=wallNoise(delta*16.)*.54+wallNoise(delta*41.+ray.y*14.)*.46;
    vec3 grove=mix(vec3(.034,.043,.021),vec3(.138,.173,.105),leaves);
    vec3 road=mix(vec3(.23,.21,.196),vec3(.71,.68,.62),1.-smoothstep(.05,.11,abs(paved+.18)));
    if(lateral<.11 && p.x<161.)road=vec3(.49,.356,.111);
    if(abs(p.x-162.35)<1.7 && lateral<3.13 && fract((p.y-128.94)/.64)<.53)road=vec3(.59,.565,.52);
    vec3 terrain=mix(road,vec3(.297,.25,.212),smoothstep(0.,.15,paved));
    terrain=mix(terrain,grove,smoothstep(1.6,2.6,paved));
    vec3 sky=mix(grove,vec3(.59,.69,.76),smoothstep(.27,.33,ray.y+leaves*.37));
    result=mix(terrain,sky,smoothstep(-.16,.015,ray.y))*(.19+.63*day);
    result+=vec3(.09,.11,.14)*pow(1.-abs(dot(normal,viewDirection)),2.);
  }
  float fog = 1.0 - exp(-range * range * .00000016);
  gl_FragColor = vec4(mix(result, fogColor, fog), surfaceAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
#endif
}
