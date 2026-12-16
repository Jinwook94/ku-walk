uniform vec3 sunDirection;
uniform vec3 fogColor;
uniform vec3 zenith;
uniform vec3 sunlight;
uniform float day;
varying vec3 direction;

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(fract(sin(dot(i,vec2(127.1,311.7)))*43758.54),
    fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.54),f.x),
    mix(fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.54),
    fract(sin(dot(i+vec2(1,1),vec2(127.1,311.7)))*43758.54),f.x),f.y);
}

void main() {
  vec3 ray = normalize(direction);
  float elevation = max(0.0, ray.y);
  float sun = max(0.0, dot(ray, sunDirection));
  float glow = (1.0-smoothstep(.04,.46,elevation))*max(.13,day);
  float dusk = smoothstep(.21,.54,day)*(1.0-smoothstep(.78,1.0,day));
  vec3 horizon = mix(fogColor,sunlight*.88,glow*(.17+pow(sun,4.0)*.48)+dusk*.27);
  horizon += vec3(.32,.101,.021)*dusk*exp(-elevation*8.0);
  vec3 color = mix(horizon, zenith, smoothstep(.0, .56, pow(elevation, .77)));
  color += sunlight * (pow(sun, 9.0) * .32 + pow(sun, 64.0) * .46) * max(day,.13);
  color += sunlight * smoothstep(.99918,.99970,sun) * (1.5 + day);
  vec2 coords = ray.xz / max(ray.y + .48, .24) * 4.0;
  float layers = noise(coords * 2.0) * .55 + noise(coords * 4.7) * .27 + noise(coords * 9.2) * .12;
  float cloud = smoothstep(.57,.70,layers) * smoothstep(.035,.42,elevation) * max(.22, day);
  color = mix(color,fogColor*.68+sunlight*(.11+pow(sun,6.0)*.39),cloud*.78);
  if (day < .21) {
    vec2 stars = ray.xz/(ray.y+.95)*128.0;
    float pick = noise(floor(stars)*3.37);
    float falloff = 1.0-smoothstep(.019,.108,length(fract(stars)-.5));
    color += vec3(.21,.25,.36)*step(.982,pick)*falloff*smoothstep(.10,.44,elevation);
  }
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
