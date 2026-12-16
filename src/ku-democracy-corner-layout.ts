// Naver qES_J1lObpJ0cRgGznWzKw, looking up the lane and towards SK Future Hall.
// Curb follows the mapped footway. Inner edge widens towards the glass lobby.
export const cornerSections = [
  [-296.2,256.7,-293.75,253.8],
  [-289.0,262.7,-286.45,259.4],
  [-284.8,265.5,-282.4,261.7],
  [-281.8,267.3,-279.9,263.1],
  [-279.9,268.1,-278.4,263.65],
  [-278.65,268.51,-277.5,263.5],
  [-277.38,268.84,-276.6,263.4],
  [-275.15,269.34,-274.35,263.2],
  [-272.6,269.84,-271.8,264.0],
  [-269.3,270.5,-268.8,265.3],
  [-265.7,271.0,-265.5,266.4],
  [-262.5,271.3,-262.55,267.5],
] as const

export const cornerPosts = [
  [-288.60,262.38],[-286.99,263.46],[-285.38,264.55],[-283.81,265.55],
  [-282.18,266.55],[-280.44,267.34],
  [-276.67,268.49],[-274.72,268.89],[-272.78,269.27],[-270.85,269.65],
] as const
export const cornerSign=[-277.98,268.02] as const
export const cornerLift=.238

export function plazaCornerBlocks(x:number,z:number,radius=0) {
  if(x < -290-radius || x > -269+radius || z < 261-radius || z > 271+radius) return false
  return cornerPosts.some(([a,b])=>Math.hypot(x-a,z-b)<radius+.208) ||
    Math.hypot(x-cornerSign[0],z-cornerSign[1])<radius+.043
}

export function plazaCornerHeight(x:number,z:number,terrain:(x:number,z:number)=>number) {
  if(x < -297 || x > -262 || z < 253 || z > 272) return
  for(let i=1;i<cornerSections.length;i++) {
    const [a,b,c,d]=cornerSections[i-1], [e,f,g,h]=cornerSections[i]
    if(x<Math.min(a,c) || x>Math.max(e,g)) continue
    if((e-a)*(z-b)<=(f-b)*(x-a) && (g-e)*(z-f)<=(h-f)*(x-e) &&
       (c-g)*(z-h)<=(d-h)*(x-g) && (a-c)*(z-d)<=(b-d)*(x-c)) return terrain(x,z)+cornerLift
  }
}
