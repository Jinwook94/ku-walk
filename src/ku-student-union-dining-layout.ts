export const studentUnionCounters = [
  {id:'papaJohns',left:2.94,right:6.15,near:8.53,far:9.39,kiosk:5.83,kioskDepth:7.24,menu:[4.57,5.66]},
  {id:'mamaChicken',left:6.29,right:10.20,near:8.53,far:9.43,kiosk:7.28,kioskDepth:7.18,menu:[7.56,8.75,9.66]},
] as const

export const studentUnionStairs = {
  left:-2.32,right:1.53, entrance:9.66, doorLeft:-1.91,doorRight:1.26,
  stairLeft:-1.90,stairRight:-.16,firstNose:11.36,landing:14.47,back:15.63,
  treads:11,riser:.158,
} as const

export const studentUnionDedication = {left:-1.55,right:-1.34,near:6.91,far:10.48}
export const studentUnionDiningInset = 3.6
export const studentUnionDiningLeft = -10.81
export const studentUnionDiningDepth = studentUnionStairs.back+studentUnionDiningInset

export function studentUnionDiningLocal(u:number,d:number): [number,number] {
  return [-u,d+studentUnionDiningInset]
}

const stair = studentUnionStairs
export const studentUnionDiningObstacles = [
  ...studentUnionCounters.flatMap(({left,right,near,far,kiosk,kioskDepth})=>[
    {left,right,near,far},
    {left:kiosk-.30,right:kiosk+.30,near:kioskDepth-.32,far:kioskDepth+.32},
    {left,right,near:far,far:stair.back},
  ]),
  studentUnionDedication,
  {left:-6.85,right:stair.doorLeft,near:stair.entrance-.10,far:stair.entrance+.11},
  {left:stair.doorRight,right:2.94,near:stair.entrance-.10,far:stair.entrance+.11},
  {left:-6.85,right:stair.left,near:stair.entrance+.11,far:stair.back},
  {left:stair.right,right:2.94,near:stair.entrance+.11,far:stair.back},
  {left:10.20,right:-studentUnionDiningLeft,near:8.53,far:stair.back},
  {left:-.16,right:stair.right,near:11.18,far:14.47},
  {left:-1.95,right:stair.doorLeft,near:8.54,far:stair.entrance-.10},
  {left:stair.doorRight,right:1.3,near:8.54,far:stair.entrance-.10},
  {left:9.59,right:10.18,near:7.00,far:7.47},
  {left:2.15,right:2.72,near:7.58,far:8.14},
].map(({left,right,near,far})=>({left:-right,right:-left,near:near+studentUnionDiningInset,far:far+studentUnionDiningInset}))

export const studentUnionDiningLabels = [
  {text:'PAPA JOHNS',caption:'Better Ingredients. Better Pizza.',background:'transparent',ink:'#c74740',width:1.94,height:.47,artwork:'kuPapaJohns'},
  {text:'MAMA CHICKEN',background:'transparent',ink:'#eeeae2',width:2.30,height:.33,artwork:'kuMamaChicken'},
  {text:'MAMA',background:'#e0e0d8',ink:'#315447',width:.60,height:.40,artwork:'kuMamaBadge'},
  {text:'한국투자금융지주',background:'transparent',ink:'#574633',width:2.84,height:.31},
  {text:'도전하는 여러분의 열정이',background:'transparent',ink:'#c5a26b',width:1.92,height:.17},
  {text:'세상을 움직입니다.',background:'transparent',ink:'#c5a26b',width:1.38,height:.17},
  {text:'익숙함에 안주하지 않고',background:'transparent',ink:'#c5a26b',width:1.75,height:.17},
  {text:'새로운 가치를 과감히 만들어가는',background:'transparent',ink:'#c5a26b',width:2.44,height:.17},
  {text:'여러분을 응원합니다.',background:'transparent',ink:'#c5a26b',width:1.58,height:.17},
  {text:'2025.09.29',background:'transparent',ink:'#c5a26b',width:.77,height:.17},
  {text:'←',background:'#d1f0e4',ink:'#2a8a72',width:.31,height:.23},
] as const
