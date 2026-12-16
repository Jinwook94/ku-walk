import type { Bounds, Ring } from './geo'

export const phoBuilding = '남부순환로 1923'
export const hojeonBuilding = '호전크리닉스타워'
export const gimbapBuilding = '남부순환로 1939'
export const burgerBuilding = '낙성대빌딩'
export const cafeBuilding = '남부순환로 1932'
export const centralBuilding = '남부순환로 1940'
export const banaBuilding = '남부순환로 1942'
export const twosomeBuilding = '경동제약빌딩'
export const duesungBuilding = '두성오피스텔'
export const seaExplorersBuilding = '남부순환로 1935'
export const starbucksBuilding = '남부순환로 1933'
export const minervaBuilding = '남부순환로 1927'
export const exitSixCornerBuilding='남부순환로 1929'
export const exitSixCornerRoofRise=.84

export const sadangGarageBuilding = '남부순환로 2039'
export const sadangGarage = {
  left:.052,right:.502,doorLeft:.058,doorRight:.493,floor:.18,soffit:3.31,depth:5.95,
  landing:{depth:.12,run:.49,rise:.10},
  centerPost:{left:.260,right:.276,near:0,far:.35},
  tireRack:{left:.061,right:.147,near:3.38,far:5.48},
  rearBench:{left:.154,right:.487,near:5.18,far:5.89},
} as const

export const donghaeBuilding='동해빌딩'
export const kikoBuilding='남부순환로 2050'
export const donghaeDosirak={
  left:.263,right:.636,doorLeft:.490,doorRight:.607,floor:.22,soffit:2.68,depth:6.08,
  landing:{depth:.12,run:.36,rise:.125},
  counter:{left:.283,right:.613,near:4.33,far:5.16},
  table:{left:.281,right:.386,near:1.13,far:3.47},
}
export const kikoSalon={
  left:.219,right:.716,doorLeft:.347,doorRight:.419,floor:.39,soffit:2.74,depth:5.05,
  landing:{depth:.44,tread:.24,riser:.10,steps:3},
  reception:{left:.245,right:.399,near:3.38,far:4.13},
  workstations:[
    {left:.518,right:.591,near:1.87,far:2.71},
    {left:.619,right:.689,near:2.37,far:3.22},
    {left:.522,right:.606,near:3.74,far:4.65},
  ],
}

export const dongbangBuilding='동방빌딩'
export const saeinBuilding='세인투게더빌딩'
export const bonito={
  left:.018,right:.481,doorLeft:.374,doorRight:.440,floor:.40,soffit:3.39,depth:12.65,
  landing:{depth:.13,run:.65,rise:.24},
  counter:{left:.101,right:.460,near:10.05,far:10.94},
  tables:[
    {left:.027,right:.084,near:1.09,far:1.84},
    {left:.113,right:.165,near:1.26,far:2.06},
    {left:.198,right:.247,near:1.38,far:2.10},
    {left:.278,right:.327,near:1.28,far:2.05},
    {left:.073,right:.130,near:4.23,far:4.99},
    {left:.156,right:.210,near:4.64,far:5.38},
    {left:.268,right:.318,near:4.78,far:5.52},
    {left:.387,right:.449,near:5.72,far:6.47},
    {left:.073,right:.127,near:7.56,far:8.29},
    {left:.195,right:.249,near:7.93,far:8.70},
  ],
}

export const solbatWestBuilding='남부순환로 1915'
export const solbatCornerBuilding='남부순환로 1917'
export const daboa={
  left:.285,right:.620,doorLeft:.413,doorRight:.504,floor:.15,soffit:3.54,depth:8.42,
  landing:{depth:.125,run:.355,rise:.115},
  counter:{left:.525,right:.607,near:2.03,far:6.28},
  wallCase:{left:.294,right:.361,near:2.22,far:6.91},
}
export const baskinPorch={
  left:.103,right:.886,doorLeft:.421,doorRight:.604,floor:.63,soffit:2.72,depth:0,
  landing:{depth:.23,tread:.29,riser:.142,steps:4},
  obstacles:[],
}

export const spaghettiStoryBuilding='남부순환로 1943'
export const ahnmillBuilding='남부순환로 1945'
export const socratesBuilding='소크라테스빌딩'
export const socratesPorch={
  left:.035,right:.542,doorLeft:.252,doorRight:.519,floor:.61,soffit:2.63,depth:0,
  landing:{depth:.21,tread:.30,riser:.135,steps:4},
  obstacles:[],
}
export const spaghettiStory={
  left:.232,right:.976,doorLeft:.425,doorRight:.555,floor:.22,soffit:2.76,depth:8.74,
  landing:{depth:.19,run:.39,rise:.13},
  display:{left:.248,right:.408,near:.045,far:.66},
  tables:[
    {left:.741,right:.931,near:1.04,far:1.79},
    {left:.741,right:.931,near:2.58,far:3.33},
    {left:.278,right:.402,near:1.14,far:1.90},
    {left:.278,right:.402,near:2.70,far:3.47},
    {left:.686,right:.929,near:4.72,far:5.67},
    {left:.314,right:.426,near:5.34,far:6.29},
    {left:.625,right:.938,near:7.91,far:8.60},
  ],
}
export const ahnmill={
  left:.085,right:.817,revealLeft:.405,doorLeft:.444,doorRight:.601,floor:.145,soffit:3.12,depth:13.34,
  landing:{depth:.10,run:.46,rise:.075},
  bench:{left:.092,right:.158,near:1.41,far:7.19},
  communal:{left:.338,right:.562,near:1.81,far:5.93},
  coffeeBar:{left:.148,right:.797,near:8.21,far:9.04},
  memoTree:{left:.466,right:.514,near:6.51,far:6.91},
}

export const dongdongDining={
  left:.224,right:.985,doorLeft:.529,doorRight:.618,floor:.19,soffit:2.84,depth:6.31,
  landing:{depth:.12,run:.38,rise:.08},
  counter:{left:.670,right:.961,near:4.91,far:5.53},
  tables:[
    {left:.273,right:.393,near:1.18,far:1.92},
    {left:.273,right:.393,near:2.68,far:3.42},
    {left:.273,right:.393,near:4.16,far:4.90},
    {left:.681,right:.780,near:1.54,far:2.23},
    {left:.838,right:.938,near:1.54,far:2.23},
    {left:.838,right:.938,near:3.04,far:3.73},
  ],
}
// The ground-floor entrance leads down to the B1 venue. Only the stairs and
// the part of the interior supported by visitor photos are represented here.
export const siloEntry={left:.037,right:.190,near:-.18,far:.60,floor:.095}
export const siloStairs={left:.043,right:.185,near:.59,far:4.49,steps:15} as const
export const siloFloor=-2.68
export const siloCeiling=-.21
export const siloLanding:Rectangle={left:.041,right:.342,near:4.48,far:6.15}
export const siloBooth:Rectangle={left:.345,right:.572,near:3.23,far:5.98}
export const siloBoothDoor:Rectangle={left:.329,right:.353,near:4.69,far:5.69}
export const siloBoothBench:Rectangle={left:.531,right:.572,near:3.42,far:5.80}
export const siloMachine:Rectangle={left:.368,right:.463,near:3.27,far:3.69}
export const siloStepDepth=(siloStairs.far-siloStairs.near)/siloStairs.steps

const overlaps=(area:Rectangle,u:number,d:number,r:number,along:number)=>
  u+r>area.left&&u-r<area.right&&d+along>area.near&&d-along<area.far

export function siloStep(index:number) {
  return siloEntry.floor+(siloFloor-siloEntry.floor)*(index+1)/siloStairs.steps
}

function siloSupport(u:number,d:number,previous:number) {
  let level:number|undefined
  if(contains(siloEntry,u,d))level=siloEntry.floor
  else if(contains(siloStairs,u,d))level=siloStep(Math.min(siloStairs.steps-1,Math.floor((d-siloStairs.near)/siloStepDepth)))
  else if(contains(siloLanding,u,d)||contains(siloBooth,u,d)||contains(siloBoothDoor,u,d))level=siloFloor
  return level!==undefined && Math.abs(previous-level)<.56 ? level : undefined
}

function siloPassage(u:number,d:number,y:number,across:number,radius:number,headroom:number) {
  if(d< -radius-.13 || across>.055 || siloSupport(u,d,y)===undefined)return false
  if(d-radius<.085 && u+across>(siloEntry.left+siloEntry.right)*.51-.003)return false
  if(d<4.54 && y>siloFloor+.44){
    if(u-across<siloEntry.left+.009 || u+across>siloEntry.right-.009)return false
    const overhead=d<3.59?2.17:siloCeiling
    return y+headroom<overhead
  }
  if(y+headroom>siloCeiling-.028)return false
  const points=[[u-across,d],[u+across,d],[u,d-radius],[u,d+radius]]
  if(!points.every(([x,z])=>siloSupport(x,z,y)!==undefined))return false
  if(overlaps(siloBoothDoor,u,d,across,radius) && (d-radius<siloBoothDoor.near || d+radius>siloBoothDoor.far))return false
  return ![siloBoothBench,siloMachine].some(area=>overlaps(area,u,d,across,radius))
}

export const solCityBuilding = '솔앤시티'
export const solCityHeading = [-.450,.893] as const
export const solCityBays = {
  lobby:{left:.070,right:.410,floor:.22,height:2.62,depth:5.1},
  parking:{left:.477,right:.778,floor:.17,height:2.59,depth:11.4},
  gym:{left:.843,right:.927,floor:.16,height:2.63,depth:1.30},
} as const
export const moonstayBuilding = '솔밭로2길 4'
export const juwonBuilding = '주원'
export const solbatSixBuilding = '솔밭로2길 6'

// Viewed from Solbat-ro 2-gil, left is east and the outer wall faces north.
export const solbatSixHeading = [-.898,-.439] as const
export const solbatSixParking = [
  {left:.023,right:.272,floor:.20,height:2.53,depth:5.05},
  {left:.367,right:.784,floor:.20,height:2.53,depth:5.77},
] as const

export const solbatHouse = '솔밭로2길 20'
export const paichichiBuilding = '파이치치21'
export const basementMens = {
  left:.326,right:.958,doorLeft:.369,doorRight:.473,floor:.14,soffit:2.58,depth:6.89,
  landing:{depth:.18,run:.39,rise:.105},
  stations:[
    {left:.766,right:.905,near:1.43,far:2.18},
    {left:.766,right:.905,near:3.36,far:4.11},
    {left:.766,right:.905,near:5.18,far:5.93},
  ],
  display:{left:.365,right:.432,near:2.10,far:4.61},
  shampoo:{left:.395,right:.565,near:5.35,far:6.68},
  waiting:{left:.558,right:.767,near:.28,far:.90},
} as const

export const hansolBuilding = '한솔빌라'
export const evergreenBuilding = '에버그린오피스텔'
export const evergreenAxis = [-.889,-.456] as const
// The north shop threshold sits above the side entry at this sloping corner.
export const evergreenMarketRise = .95
export const hansolGroundDrop = .55
export const hansolParking={left:.081,right:.910,floor:.20,height:2.60,depth:9.2}
export const evergreenMarket={
  left:.335,right:.983,doorLeft:.613,doorRight:.728,floor:.25,soffit:2.58,depth:6.27,
  landing:{depth:.82,run:.69,rise:.19},
  fixtures:[
    {left:.350,right:.435,near:.92,far:4.31},
    {left:.865,right:.969,near:1.46,far:4.31},
    {left:.536,right:.605,near:1.83,far:3.67},
  ],
  cooler:{left:.366,right:.959,near:5.58,far:6.21},
  checkout:{left:.805,right:.963,near:.72,far:1.35},
} as const
export const evergreenAudrey={
  left:.531,right:.960,doorLeft:.586,doorRight:.660,floor:.63,soffit:2.79,depth:6.38,
  heading:[-.442,.897] as const,
  landing:{depth:.27,tread:.245,riser:.131,steps:4},
  shelves:{left:.846,right:.947,near:.66,far:3.32},
  desk:{left:.683,right:.891,near:2.63,far:3.30},
  chair:{left:.707,right:.863,near:3.82,far:5.78},
} as const

export const haengunBuilding = '행운오피스텔'
export const haengunFront = [-.466,.884] as const
export const haengunParking = {left:.033,right:.341,floor:.36,height:2.66,depth:7.04} as const
export const dolSushi = {
  left:.372,right:.982,doorLeft:.418,doorRight:.504,floor:.415,soffit:2.80,depth:8.49,
  landing:{depth:.32,run:.72,rise:.23},
  bench:{left:.892,right:.968,near:1.44,far:5.35},
  tables:[
    {left:.725,right:.902,near:1.40,far:2.39},
    {left:.723,right:.901,near:3.27,far:4.26},
    {left:.552,right:.701,near:.71,far:1.50},
    {left:.587,right:.717,near:4.31,far:5.20},
  ],
  sushiBar:{left:.391,right:.952,near:6.22,far:7.01},
  dishes:{left:.395,right:.497,near:2.60,far:4.86},
} as const

export const shopGlazingPrefix = '낙성대 점포 유리 '
export const taeyangPaint = '#c3b474'

export const usongBuilding = '남부순환로 1937'

export const usongMarket = {
  left:.047, right:.381, doorLeft:.143, doorRight:.255,
  floor:.13, soffit:2.72, depth:4.94,
  freezer:{left:.271,right:.378,near:.14,far:1.03},
  baskets:{left:.342,right:.379,near:.03,far:.31},
  leftShelving:{left:.053,right:.113,near:1.62,far:4.52},
  rightShelving:{left:.315,right:.379,near:1.66,far:4.55},
  gondola:{left:.208,right:.273,near:1.65,far:3.34},
  cooler:{left:.061,right:.368,near:4.42,far:4.92},
} as const

export const edenOfficetel = '에덴오피스텔'

export const edenSubway = {
  left:.186, right:.596, doorLeft:.417, doorRight:.465,
  floor:.22, soffit:3.03, depth:7.36,
  landing:{depth:.20,run:.62,rise:.13},
  orderCounter:{left:.252,right:.521,near:5.65,far:6.41},
  rearCabinets:{left:.204,right:.567,near:6.76,far:7.28},
  windowSeats:{left:.212,right:.386,near:.31,far:.95},
  tables:[
    {left:.237,right:.278,near:1.47,far:2.41},
    {left:.240,right:.281,near:2.89,far:3.82},
    {left:.534,right:.576,near:1.52,far:2.46},
    {left:.530,right:.572,near:2.96,far:3.91},
  ],
} as const

export const geumgangBuilding = '금강빌딩'

export const geumgangJeonju = {
  left:.108,right:.959,doorLeft:.366,doorRight:.445,
  floor:.235,soffit:3.08,depth:8.5,
  landing:{depth:.82,run:.29,rise:.15},
  tables:[
    {left:.135,right:.254,near:1.26,far:2.37},
    {left:.135,right:.254,near:2.76,far:3.87},
    {left:.135,right:.254,near:4.25,far:5.36},
    {left:.584,right:.702,near:1.25,far:2.36},
    {left:.584,right:.702,near:2.76,far:3.87},
    {left:.584,right:.702,near:4.25,far:5.36},
    {left:.789,right:.924,near:1.25,far:2.36},
    {left:.789,right:.924,near:2.76,far:3.87},
    {left:.789,right:.924,near:4.25,far:5.36},
  ],
  counter:{left:.455,right:.617,near:6.30,far:7.19},
  kitchen:{left:.426,right:.943,near:7.57,far:8.49},
} as const

export const donglimBuilding = '남부순환로 1924'

export const lensmeShop = {
  left:.313,right:.585,doorLeft:.386,doorRight:.515,
  floor:.25,soffit:3.22,depth:7.7,
  landing:{depth:.12,run:.45,rise:.12},
  sampleWall:{left:.317,right:.351,near:1.11,far:4.92},
  stockWall:{left:.553,right:.584,near:1.84,far:7.63},
  island:{left:.441,right:.527,near:2.37,far:3.79},
  counter:{left:.464,right:.547,near:5.69,far:6.54},
} as const

export const donglimGukbap = {
  left:.023,right:.299,doorLeft:.124,doorRight:.201,
  floor:.265,soffit:3.10,depth:13.12,
  landing:{depth:.79,run:.37,rise:.13},
  tables:[
    {left:.043,right:.100,near:1.27,far:2.77},
    {left:.043,right:.101,near:3.35,far:4.85},
    {left:.043,right:.104,near:5.44,far:6.94},
    {left:.043,right:.104,near:7.51,far:9.01},
    {left:.219,right:.285,near:1.28,far:2.78},
    {left:.219,right:.286,near:3.36,far:4.86},
    {left:.216,right:.285,near:5.42,far:6.92},
    {left:.217,right:.286,near:7.55,far:9.05},
  ],
  selfBar:{left:.186,right:.284,near:10.20,far:11.13},
  kitchen:{left:.034,right:.291,near:11.83,far:13.12},
} as const

export const donglimAgu = {
  hall:{left:.640,right:.806,near:0,far:8.04,floor:.25,head:3.10},
  stair:{near:1.24,tread:.268,rise:.169,steps:8},
  door:{left:.664,right:.778,at:8.04,height:2.31},
  room:{left:.222,right:.965,near:8.04,far:17.24,soffit:4.74},
  tables:[
    {left:.266,right:.369,near:9.23,far:11.05},
    {left:.266,right:.369,near:11.79,far:13.60},
    {left:.266,right:.369,near:14.32,far:16.17},
    {left:.446,right:.555,near:9.35,far:11.14},
    {left:.446,right:.555,near:11.80,far:13.58},
    {left:.446,right:.555,near:14.23,far:16.11},
    {left:.847,right:.935,near:9.36,far:11.14},
    {left:.847,right:.935,near:11.80,far:13.61},
    {left:.847,right:.935,near:14.28,far:16.19},
  ],
  bench:{left:.223,right:.259,near:8.63,far:16.43},
  service:{left:.625,right:.810,near:15.81,far:17.23},
} as const

export const donglimAguFloor=donglimAgu.hall.floor+donglimAgu.stair.steps*donglimAgu.stair.rise

function aguFloor(u:number,d:number) {
  const {hall,stair,room}=donglimAgu
  if(u>=hall.left && u<=hall.right && d>=-.25 && d<=hall.far) {
    const tread=Math.max(0,Math.min(stair.steps,Math.floor((d-stair.near)/stair.tread)+1))
    return hall.floor+tread*stair.rise
  }
  if(u>=room.left && u<=room.right && d>=room.near && d<=room.far) return donglimAguFloor
}

function aguAllowsPassage(u:number,d:number,y:number,across:number,radius:number,headroom:number) {
  const {hall,door,room,tables,bench,service}=donglimAgu
  if(d< -radius-.04 || d+radius>room.far-.015) return false
  const floor=aguFloor(u,d)
  if(floor===undefined || y<floor-.38 || y+headroom>room.soffit) return false
  if(d-radius<door.at+.035 && d+radius>door.at-.035) {
    if(u-across<door.left || u+across>door.right || y+headroom>donglimAguFloor+door.height) return false
  }
  const bounds=d<door.at ? hall : room
  if(u-across<bounds.left+.006 || u+across>bounds.right-.006) return false
  return ![...tables,bench,service].some(area=>u+across>area.left && u-across<area.right &&
    d+radius>area.near && d-radius<area.far)
}

type Rectangle = {left:number; right:number; near:number; far:number}
type Recess = {left:number; right:number; floor:number; height:number; depth:number}
export type ShopPlan = {
  basement?:{bottom:number;floorAt:(u:number,depth:number)=>number};
  rightDoor?:{near:number;far:number};
  // A 45-degree cut across the street/right corner. Dimensions are metres.
  diagonalDoor?:{width:number;cut:number;halfOpening:number};
  left:number; right:number; doorLeft:number; doorRight:number; floor:number; soffit:number; depth:number;
  obstacles:readonly Rectangle[];
  streetSide?:-1;
  floorDatum?:number;
  streetHeading?:readonly [number,number];
  minimumFrontWidth?:number;
  recesses?:readonly Recess[];
  adjacent?:ShopPlan;
  landing?: {depth:number; tread:number; riser:number; steps:number} | {depth:number; run:number; rise:number};
}

export const cheongdongBuilding = '남부순환로 1922'
export const cheeseBuilding = '남부순환로 1921-1'

export const cheeseShop = {
  left:.337,right:.655,doorLeft:.363,doorRight:.478,
  floor:.29,soffit:2.84,depth:7.20,
  landing:{depth:.15,run:.48,rise:.10},
  counter:{left:.350,right:.645,near:3.10,far:3.93},
  seats:{left:.596,right:.645,near:1.43,far:2.94},
} as const

export const catchingDuck = {
  left:.676,right:.995,doorLeft:.778,doorRight:.894,
  floor:.57,soffit:2.84,depth:7.08,
  landing:{depth:.15,run:.62,rise:.36},
  leftRow:{left:.684,right:.748,near:1.09,far:5.88},
  rightRow:{left:.918,right:.989,near:1.09,far:5.88},
  backRow:{left:.719,right:.968,near:6.10,far:7.03},
} as const

const duckPlan:ShopPlan={...catchingDuck,obstacles:[catchingDuck.leftRow,catchingDuck.rightRow,catchingDuck.backRow]}

export const artbox = {
  left:.053,right:.948,doorLeft:.522,doorRight:.663,
  floor:1.035,soffit:3.93,depth:12.56,
  landing:{depth:.20,run:.89,rise:.135},
  racks:[
    {left:.114,right:.165,near:1.62,far:10.45},
    {left:.243,right:.294,near:2.62,far:10.56},
    {left:.370,right:.420,near:2.24,far:10.34},
    {left:.745,right:.797,near:2.46,far:10.47},
    {left:.876,right:.927,near:1.68,far:8.03},
  ],
  islands:[
    {left:.443,right:.508,near:3.48,far:5.17},
    {left:.451,right:.507,near:7.33,far:9.08},
    {left:.652,right:.712,near:4.59,far:6.41},
  ],
  columns:[{left:.319,right:.352,near:5.06,far:5.77},{left:.826,right:.857,near:5.06,far:5.77}],
  checkout:{left:.749,right:.918,near:10.96,far:11.71},
  wallShelves:{left:.069,right:.689,near:11.96,far:12.52},
} as const

const donglimGukbapPlan:ShopPlan={
  ...donglimGukbap,
  obstacles:[...donglimGukbap.tables,donglimGukbap.selfBar,donglimGukbap.kitchen],
}

function inGukbapBounds(u:number,depth:number) {
  const {left,right,depth:interior,landing}=donglimGukbap
  return u>=left && u<=right && depth>=-(landing.depth+landing.run) && depth<=interior
}

export const phoShop = {
  left: .410, right: .961,
  doorLeft: .533, doorRight: .648,
  floor: .43, soffit: 2.88, depth: 6.25,
  tables: [
    {left: .469, right: .558, near: 1.40, far: 2.08},
    {left: .469, right: .558, near: 3.02, far: 3.72},
    {left: .469, right: .558, near: 4.70, far: 5.37},
    {left: .793, right: .913, near: .35, far: .79},
    {left: .832, right: .915, near: 2.18, far: 2.90},
    {left: .832, right: .915, near: 3.83, far: 4.53},
  ],
  kiosk: {left: .443, right: .487, near: .57, far: 1.01},
} as const

export const hojeonLobby={left:.090,right:.300,floor:.19,height:2.91,depth:2.68}
export const hojeonPizza={
  left:.638,right:.985,doorLeft:.664,doorRight:.783,floor:.23,soffit:3.72,depth:8.45,
  landing:{depth:.15,run:.43,rise:.16},
  bench:{left:.927,right:.980,near:1.09,far:5.58},
  tables:[1.2,2.56,3.91,5.28].map(near=>({left:.821,right:.948,near,far:near+.61})),
  service:{left:.658,right:.785,near:5.88,far:6.63},
  fridge:{left:.652,right:.727,near:6.8,far:8.0},
  backCounter:{left:.864,right:.967,near:6.49,far:8.25},
} as const

export const gimbapShop = {
  left: .332, right: .994, doorLeft: .481, doorRight: .646,
  floor: .38, soffit: 2.96, depth: 8.25,
  landing: {depth:1.37, tread:.28, riser:.168, steps:3},
  rows: [
    {left:.379,right:.524,near:2.49,far:3.38},
    {left:.379,right:.524,near:4.35,far:5.23},
    {left:.379,right:.524,near:6.19,far:7.10},
    {left:.820,right:.961,near:2.28,far:3.19},
    {left:.820,right:.961,near:4.14,far:5.04},
  ],
  windowSeat: {left:.689,right:.964,near:.24,far:.72},
  menuTerminal: {left:.350,right:.424,near:.52,far:1.05},
  partition: {left:.760,right:.770,near:1.96,far:7.16},
  service: {left:.784,right:.994,near:5.53,far:6.69},
  kitchen: {left:.609,right:.994,near:7.21,far:8.25},
} as const

export const burgerShop = {
  left:.014, right:.684, doorLeft:.403, doorRight:.485,
  floor:.88, soffit:3.57, depth:12.15,
  windowBar:{left:.061,right:.366,near:.15,far:.63},
  stools:[.089,.153,.218,.283,.343],
  kiosks:[
    {left:.310,right:.338,near:3.93,far:4.36},
    {left:.352,right:.380,near:3.93,far:4.36},
  ],
  tables:[
    {left:.080,right:.146,near:2.02,far:3.42},
    {left:.080,right:.146,near:4.10,far:5.50},
    {left:.080,right:.146,near:6.34,far:7.74},
    {left:.222,right:.282,near:5.01,far:6.41},
    {left:.222,right:.282,near:7.16,far:8.56},
    {left:.568,right:.636,near:2.29,far:3.69},
    {left:.568,right:.636,near:4.51,far:5.91},
    {left:.568,right:.636,near:6.75,far:8.15},
  ],
  counter:{left:.302,right:.532,near:8.99,far:12.15},
  stairs:{left:.708,right:.816,floor:.39,height:3.19,depth:1.18},
  garage:{left:.826,right:.981,floor:.29,height:3.19,depth:2.68},
} as const

export const gamsungCafe = {
  left:.665, right:.995, doorLeft:.813, doorRight:.857,
  floor:.57, soffit:2.91, depth:10.28, sideGlass:7.78,
  takeout:{left:.665,right:.765,near:.04,far:2.21},
  counter:{left:.665,right:.756,near:2.22,far:4.58},
  terminal:{left:.756,right:.784,near:3.37,far:3.88},
  display:{left:.742,right:.785,near:4.32,far:4.76},
  beamColumns:[
    {left:.908,right:.936,near:1.88,far:2.40},
    {left:.757,right:.790,near:5.23,far:5.91},
  ],
  benches:[
    {left:.938,right:.990,near:2.40,far:4.01},
    {left:.931,right:.992,near:6.12,far:8.32},
    {left:.722,right:.990,near:9.48,far:10.25},
  ],
  tables:[
    {left:.861,right:.906,near:3.20,far:3.91},
    {left:.855,right:.907,near:6.57,far:7.40},
    {left:.851,right:.902,near:8.04,far:8.77},
    {left:.704,right:.750,near:6.55,far:7.60},
    {left:.733,right:.790,near:8.67,far:9.47},
    {left:.804,right:.851,near:8.86,far:9.46},
    {left:.883,right:.932,near:8.94,far:9.46},
  ],
  stools:[
    {left:.911,right:.934,near:4.28,far:4.70},
    {left:.908,right:.932,near:7.03,far:7.47},
    {left:.830,right:.853,near:8.22,far:8.63},
    {left:.774,right:.800,near:7.26,far:7.77},
  ],
  backRoom:{left:.665,right:.719,near:7.89,far:10.28},
} as const

export const centralNoodles = {
  left:.258, right:.771, doorLeft:.584, doorRight:.685,
  floor:.38, soffit:3.06, depth:13.80,
  entryColumn:{left:.446,right:.486,near:.12,far:.58},
  columns:[
    {left:.476,right:.503,near:4.04,far:4.58},
    {left:.466,right:.498,near:8.42,far:8.91},
  ],
  tables:[
    {left:.277,right:.352,near:1.29,far:2.44},
    {left:.277,right:.352,near:3.54,far:4.75},
    {left:.275,right:.354,near:5.86,far:7.08},
    {left:.276,right:.352,near:8.21,far:9.43},
    {left:.406,right:.480,near:5.37,far:6.54},
    {left:.405,right:.478,near:9.28,far:10.60},
    {left:.695,right:.753,near:2.16,far:3.42},
    {left:.693,right:.753,near:4.43,far:5.70},
    {left:.694,right:.754,near:6.80,far:7.96},
    {left:.694,right:.754,near:9.04,far:10.25},
  ],
  waitlist:{left:.676,right:.709,near:.71,far:1.19},
  selfBar:{left:.716,right:.771,near:10.94,far:12.71},
  kitchen:{left:.258,right:.771,near:12.95,far:13.80},
} as const

export const banaCafe = {
  left:.354,right:.706,doorLeft:.550,doorRight:.633,
  floor:.47,soffit:2.94,depth:12.23,landing:{depth:.20,run:.58,rise:.22},
  pickup:{left:.361,right:.471,near:.008,far:2.64},
  terminals:[
    {left:.665,right:.702,near:1.40,far:1.86},
    {left:.667,right:.702,near:2.50,far:2.96},
  ],
  partition:[
    {left:.354,right:.426,near:3.31,far:3.49},
    {left:.526,right:.706,near:3.31,far:3.49},
  ],
  benches:[
    {left:.358,right:.403,near:4.05,far:11.93},
    {left:.361,right:.704,near:11.70,far:12.23},
  ],
  tables:[
    {left:.408,right:.458,near:4.20,far:5.19},
    {left:.409,right:.458,near:6.40,far:7.37},
    {left:.408,right:.458,near:8.61,far:9.62},
    {left:.609,right:.692,near:5.01,far:6.22},
    {left:.608,right:.695,near:7.25,far:8.43},
    {left:.609,right:.692,near:9.63,far:10.85},
  ],
  commonDoor:{left:.758,right:.934,floor:.32,height:2.55,depth:.72},
} as const

export const starbucksCafe = {
  left:.368,right:.996,doorLeft:.544,doorRight:.628,
  floor:.38,soffit:4.17,depth:11.18,
  slats:{left:.421,right:.525,near:.085,far:.31},
  service:{left:.369,right:.496,near:2.03,far:7.15},
  stockroom:{left:.369,right:.499,near:7.15,far:11.18},
  case:{left:.486,right:.529,near:2.17,far:3.61},
  bench:{left:.511,right:.943,near:10.40,far:11.18},
  sharedTable:{left:.660,right:.777,near:5.48,far:8.84},
  pillars:[
    {left:.913,right:.962,near:.08,far:.53},
    {left:.945,right:.993,near:4.97,far:5.48},
    {left:.944,right:.994,near:9.73,far:10.20},
  ],
  tables:[
    {left:.725,right:.802,near:.38,far:1.72},
    {left:.866,right:.931,near:2.09,far:3.31},
    {left:.868,right:.936,near:3.69,far:4.89},
    {left:.865,right:.926,near:6.67,far:8.04},
    {left:.538,right:.614,near:9.38,far:10.32},
    {left:.658,right:.734,near:9.38,far:10.32},
    {left:.778,right:.855,near:9.38,far:10.32},
  ],
} as const

// Back entrance against the surveyed 26.9 m by 13.4 m rear facade vector.
export const kyungdongRear = {
  x:-50,z:36.1,ax:26.9/Math.hypot(26.9,13.4),az:13.4/Math.hypot(26.9,13.4),
  left:20.05,right:29.47,doorLeft:21.31,doorRight:22.83,
  head:2.41,soffit:2.04,threshold:-.066,depth:14.15,
  stair:{start:.66,tread:.265,rise:.157,count:6},
  aisle:{left:21.04,right:23.18,near:0,far:3.27},
  selfBar:{left:27.42,right:29.10,near:4.76,far:7.24},
  tables:[3.63,5.71,7.8,9.87,11.94].flatMap(near=>[
    {left:20.28,right:21.79,near,far:near+1.78},
    {left:24.29,right:25.86,near,far:near+1.78},
    {left:27.41,right:29.16,near:near+3.67,far:near+5.45},
  ]).filter(table=>table.far<14.0),
} as const

export const kyungdongDiningFloor=kyungdongRear.threshold-kyungdongRear.stair.rise*kyungdongRear.stair.count

export const kyungdongF45 = {
  doorLeft:14.88,doorRight:17.58,threshold:-.256,
  stair:{start:.96,tread:.283,rise:.174,steps:16,landing:1.17},
  hall:{left:14.88,right:17.58,far:13.92},
  room:{left:4.01,right:19.59,near:13.92,far:25.56,height:3.02},
  rig:{left:8.62,right:9.32,near:15.52,far:23.68},
  shelves:[
    {left:4.18,right:4.87,near:15.32,far:19.63},
    {left:4.18,right:4.86,near:20.12,far:24.27},
    {left:12.52,right:15.94,near:24.17,far:25.42},
  ],
  benches:[
    {left:11.09,right:11.94,near:17.69,far:19.22},
    {left:13.32,right:14.19,near:20.46,far:22},
    {left:16.01,right:16.86,near:17.69,far:19.22},
  ],
} as const

const f45Stair = kyungdongF45.stair
const f45FlightRun=f45Stair.tread*f45Stair.steps
export const f45SecondFlight=f45Stair.start+f45FlightRun+f45Stair.landing
export const f45Floor=kyungdongF45.threshold-2*f45Stair.steps*f45Stair.rise

function f45Support(u:number,d:number,previous:number) {
  const {doorLeft,doorRight,threshold,stair,hall,room,rig,shelves,benches}=kyungdongF45
  if(d<-.29 || d>=room.far-.05) return
  if(d<hall.far) {
    if(u<=doorLeft+.11 || u>=doorRight-.11) return
    const step=(start:number)=>Math.max(0,Math.min(stair.steps,Math.floor((d-start)/stair.tread)+1))
    const height=threshold-(step(stair.start)+step(f45SecondFlight))*stair.rise
    return Math.abs(height-previous)<.84 ? height : undefined
  }
  if(Math.abs(f45Floor-previous)>=.84 || u<=room.left+.13 || u>=room.right-.13) return
  if([rig,...shelves,...benches].some(b=>
    u>b.left-.13 && u<b.right+.13 && d>b.near-.13 && d<b.far+.13)) return
  return f45Floor
}

function rearLocal(x:number,z:number):[number,number] {
  const {x:ox,z:oz,ax,az}=kyungdongRear
  const dx=x-ox,dz=z-oz
  return [dx*ax+dz*az,dx*az-dz*ax]
}

function rearFloor(u:number,d:number) {
  const {left,right,doorLeft,doorRight,depth,threshold,stair,aisle}=kyungdongRear
  if(d<-.28 || d>depth || u<left || u>right) return
  if(d<0) return u>=doorLeft && u<=doorRight ? threshold : undefined
  if(d<aisle.far && (u<aisle.left || u>aisle.right)) return
  const count=Math.max(0,Math.min(stair.count,Math.floor((d-stair.start)/stair.tread)+1))
  return threshold-count*stair.rise
}

function rearPassage(u:number,d:number,y:number,radius:number,headroom:number) {
  const {left,right,doorLeft,doorRight,depth,head,aisle,tables,selfBar,soffit}=kyungdongRear
  const floor=rearFloor(u,d)
  if(floor===undefined || d+radius>=depth || y<floor-.34 || y+headroom>soffit+.30) return false
  if(d-radius<.07 && (u-radius<doorLeft || u+radius>doorRight || y+headroom>head)) return false
  if(d<aisle.far && (u-radius<aisle.left || u+radius>aisle.right)) return false
  if(u-radius<left || u+radius>right) return false
  return ![...tables,selfBar].some(b=>u+radius>b.left && u-radius<b.right && d+radius>b.near && d-radius<b.far)
}

export const twosomeCafe = {
  left:.573,right:.981,doorLeft:.909,doorRight:.973,
  floor:.91,soffit:3.98,depth:10.84,
  landing:{depth:.24,run:.71,rise:.076},
  kiosk:{left:.821,right:.842,near:.68,far:1.18},
  windowSeats:{left:.593,right:.708,near:.11,far:.93},
  bench:{left:.585,right:.614,near:2.19,far:7.49},
  case:{left:.889,right:.971,near:3.87,far:5.24},
  service:{left:.891,right:.975,near:5.26,far:9.77},
  rearCabinets:{left:.585,right:.970,near:10.07,far:10.84},
  tables:[
    {left:.620,right:.684,near:2.63,far:3.68},
    {left:.621,right:.682,near:4.31,far:5.38},
    {left:.620,right:.685,near:5.98,far:7.09},
    {left:.810,right:.863,near:1.95,far:3.27},
    {left:.807,right:.854,near:4.03,far:5.26},
    {left:.796,right:.855,near:6.98,far:8.41},
  ],
} as const

export const duesungParking = [
  {left:.037,right:.245,floor:.14,height:2.48,depth:4.17},
  {left:.272,right:.482,floor:.14,height:2.48,depth:4.17},
  {left:.508,right:.750,floor:.14,height:2.48,depth:4.17},
  {left:.777,right:.964,floor:.14,height:2.48,depth:4.17},
] as const

export const seaExplorers = {
  left:.708,right:.980,doorLeft:.806,doorRight:.950,
  floor:.33,soffit:3.55,depth:3.10,
  stair:{left:.825,right:.971,near:2.02,steps:20,tread:.292,rise:.181},
  landing:{left:.732,right:.978,near:7.48,far:8.88},
  upperDoor:{left:.796,right:.922,near:8.52,far:8.95},
  upperRoom:{left:.140,right:.979,near:8.87,far:11.98},
  reception:{left:.427,right:.724,near:9.80,far:10.47},
  lounge:{left:.145,right:.382,near:10.99,far:11.95},
  loungeTable:{left:.211,right:.338,near:10.12,far:10.65},
  parking:{left:.025,right:.227,floor:.182,height:3.08,depth:3.08},
} as const

export const seaExplorersUpperFloor=seaExplorers.floor+seaExplorers.stair.steps*seaExplorers.stair.rise
const seaExplorersUpperCeiling=seaExplorersUpperFloor+2.85
const seaExplorersUpperAreas=[seaExplorers.landing,seaExplorers.upperDoor,seaExplorers.upperRoom]
const seaExplorersFurniture=[seaExplorers.reception,seaExplorers.lounge,seaExplorers.loungeTable]
const seaExplorersStairEnd=seaExplorers.stair.near+seaExplorers.stair.steps*seaExplorers.stair.tread

export const naks1932Stair = {
  left:.602, right:.665, floor:.525, start:.84, tread:.256, steps:18, rise:.185,
  clearance:6.55,
} as const

const stairEnd=naks1932Stair.start+naks1932Stair.tread*naks1932Stair.steps
export const naks1932UpperFloor=naks1932Stair.floor+naks1932Stair.rise*naks1932Stair.steps
export const naks1932UpperCeiling=6.56

export const naks1932Hall = {
  window:{left:.537,right:.715,near:.062,far:1.49},
  passage:{left:.537,right:.602,near:.06,far:6.68},
  landing:{left:.538,right:.665,near:stairEnd,far:6.68},
} as const

export const seongyeonRoom = {
  left:.023,right:.525,near:.075,far:10.22,
  door:{left:.518,right:.551,near:.269,far:1.382},
  bench:{left:.023,right:.073,near:1.36,far:5.71},
  register:{left:.458,right:.509,near:1.55,far:2.10},
  divider:{left:.023,right:.208,near:6.31,far:6.56},
  drinks:{left:.401,right:.521,near:6.26,far:6.61},
  tables:[
    {left:.074,right:.132,near:1.54,far:2.72,chairs:2},
    {left:.074,right:.137,near:3.16,far:4.37,chairs:2},
    {left:.078,right:.139,near:4.78,far:5.92,chairs:2},
    {left:.405,right:.518,near:2.79,far:4.175,chairs:4},
    {left:.406,right:.518,near:4.64,far:5.96,chairs:4},
    {left:.065,right:.174,near:7.10,far:8.49,chairs:4},
    {left:.064,right:.173,near:8.64,far:10.0,chairs:4},
    {left:.394,right:.507,near:8.25,far:9.64,chairs:4},
  ],
} as const

export const acropolisRoom = {
  left:.729,right:.994,near:.069,far:9.92,
  door:{left:.706,right:.745,near:.289,far:1.42},
  benches:[
    {left:.942,right:.992,near:1.61,far:4.57},
    {left:.943,right:.991,near:5.03,far:8.59},
  ],
  tables:[
    {left:.874,right:.940,near:1.79,far:2.73},
    {left:.875,right:.942,near:3.46,far:4.40},
    {left:.875,right:.943,near:5.36,far:6.35},
    {left:.875,right:.943,near:7.22,far:8.19},
  ],
  counter:{left:.732,right:.806,near:5.75,far:8.86},
  storage:{left:.735,right:.992,near:9.31,far:9.91},
} as const

const upperWalkable: readonly Rectangle[]=[
  naks1932Hall.window,naks1932Hall.passage,naks1932Hall.landing,
  seongyeonRoom,seongyeonRoom.door,acropolisRoom,acropolisRoom.door,
]
const upperObstacles: readonly Rectangle[]=[
  seongyeonRoom.bench,seongyeonRoom.register,seongyeonRoom.divider,seongyeonRoom.drinks,...seongyeonRoom.tables,
  acropolisRoom.counter,acropolisRoom.storage,...acropolisRoom.benches,...acropolisRoom.tables,
]

const contains = (bay:Rectangle,u:number,d:number) => u>=bay.left && u<=bay.right && d>=bay.near && d<=bay.far
const onUpperFloor=(u:number,d:number)=>upperWalkable.some(bay=>contains(bay,u,d))

function stairFloor(u:number,depth:number) {
  const stair=naks1932Stair
  if(u<stair.left || u>stair.right || depth<-.17 || depth>stairEnd) return
  const tread=Math.max(0,Math.min(stair.steps,Math.floor((depth-stair.start)/stair.tread)+1))
  return stair.floor+tread*stair.rise
}


export function shopTerrainOpening(front:Pick<ShopFront,'x'|'z'|'ax'|'az'|'width'>,left:number,right:number,near:number,far:number) {
  const {x,z,ax,az,width}=front
  const corners=[[left,near],[right,near],[left,far],[right,far]].map(([u,d])=>
    [x+ax*u*width+az*d,z+az*u*width-ax*d])
  const xs=corners.map(point=>point[0]),zs=corners.map(point=>point[1])
  const bounds:Bounds=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const across=x*ax+z*az,depth=x*az-z*ax
  const planes:[number,number,number][]=[
    [ax,az,across+left*width],[-ax,-az,-across-right*width],
    [az,-ax,depth+near],[-az,ax,-depth-far],
  ]
  return {bounds,planes}
}

function naks1932Floor(u:number,depth:number,previous:number) {
  if (Math.abs(previous-naks1932UpperFloor)<.77 && onUpperFloor(u,depth)) return naks1932UpperFloor
  return stairFloor(u,depth)
}

function naks1932Passage(u:number,depth:number,height:number,width:number,radius:number,headroom:number) {
  const across=radius/width
  const stair=naks1932Stair
  if (height>=naks1932UpperFloor-.059 && height+headroom<naks1932UpperCeiling &&
      [[u,depth],[u-across,depth],[u+across,depth],[u,depth-radius],[u,depth+radius]]
        .every(([x,z])=>onUpperFloor(x,z) ||
          (x>=stair.left && x<=stair.right && z>=stairEnd-stair.tread && z<=stairEnd)) &&
      !upperObstacles.some(bay=>u+across>bay.left && u-across<bay.right &&
        depth+radius>bay.near && depth-radius<bay.far)) return true
  const top=depth<1.49 ? naks1932UpperFloor-.105 : stair.clearance
  return depth>=-radius-.04 && depth<=stairEnd && u-across>=stair.left && u+across<=stair.right &&
    height>=stair.floor-.60 && height<=naks1932UpperFloor+.065 && height+headroom<top
}

function seaExplorersFloor(u:number,depth:number,previous:number) {
  const {stair,floor}=seaExplorers
  if (Math.abs(previous-seaExplorersUpperFloor)<.65 && seaExplorersUpperAreas.some(area=>contains(area,u,depth))) {
    return seaExplorersUpperFloor
  }
  if (u<stair.left || u>stair.right || depth<stair.near || depth>seaExplorersStairEnd) return
  const tread=Math.min(stair.steps,1+Math.floor((depth-stair.near)/stair.tread))
  return floor+tread*stair.rise
}

function seaExplorersPassage(u:number,depth:number,height:number,width:number,radius:number,headroom:number) {
  const across=radius/width
  const {stair,floor}=seaExplorers
  if (u-across>=stair.left && u+across<=stair.right &&
      depth>=stair.near-radius && depth<=seaExplorersStairEnd && height>=floor-.06 &&
      height+headroom<seaExplorersUpperCeiling) return true
  if (Math.abs(height-seaExplorersUpperFloor)>.09 || height+headroom>seaExplorersUpperCeiling) return false
  const sample=(a:number,d:number)=>seaExplorersUpperAreas.some(area=>contains(area,a,d)) ||
    (a>=stair.left && a<=stair.right && d>=seaExplorersStairEnd-stair.tread && d<=seaExplorersStairEnd)
  if (!sample(u,depth) || !sample(u-across,depth) || !sample(u+across,depth) ||
      !sample(u,depth-radius) || !sample(u,depth+radius)) return false
  if (depth+radius>seaExplorers.upperDoor.near && depth-radius<seaExplorers.upperRoom.near &&
      (u-across<seaExplorers.upperDoor.left || u+across>seaExplorers.upperDoor.right)) return false
  return !seaExplorersFurniture.some(area=>u+across>area.left && u-across<area.right &&
    depth+radius>area.near && depth-radius<area.far)
}

export const evergreenAudreyPlan:ShopPlan={
  ...evergreenAudrey,minimumFrontWidth:13,streetHeading:evergreenAudrey.heading,
  obstacles:[evergreenAudrey.shelves,evergreenAudrey.desk,evergreenAudrey.chair],
}

export const hyeongjeBuilding = '형제빌딩'
export const hyeongjeLocation = [-6.47,57.30] as const

export const milhyanggi = {
  left:.461,right:.974,doorLeft:.717,doorRight:.810,floor:.36,soffit:3.11,depth:7.45,
  landing:{depth:.22,run:.72,rise:.21},
  tables:[
    {left:.489,right:.638,near:.79,far:2.54},
    {left:.489,right:.638,near:2.75,far:4.38},
    {left:.499,right:.639,near:4.63,far:6.13},
    {left:.852,right:.945,near:1.01,far:2.72},
    {left:.851,right:.950,near:2.96,far:4.55},
    {left:.852,right:.947,near:4.79,far:6.24},
  ],
  counter:{left:.537,right:.943,near:6.56,far:7.39},
}

export const daehoBuilding = '대호오피스텔'
export const daehoLocation = [7.04,63.72] as const
export const coffeeBurnett = {
  left:.210,right:.979,doorLeft:.359,doorRight:.535,floor:.398,soffit:3.36,depth:7.88,
  landing:{depth:2.10,run:.49,rise:.23},
  roaster:{left:.239,right:.338,near:.28,far:1.32},
  pastryCase:{left:.245,right:.361,near:1.91,far:3.30},
  bar:{left:.239,right:.400,near:3.30,far:6.58},
  coldCase:{left:.575,right:.707,near:.27,far:1.22},
  backCounter:{left:.235,right:.548,near:6.53,far:7.84},
  bench:{left:.895,right:.971,near:2.80,far:7.51},
  tables:[
    {left:.730,right:.897,near:1.29,far:2.58},
    {left:.691,right:.896,near:2.87,far:4.17},
    {left:.716,right:.897,near:4.51,far:5.69},
    {left:.734,right:.900,near:6.11,far:7.44},
  ],
  terraceRails:[
    {left:.225,right:.328,near:-2.10,far:-2.04},
    {left:.558,right:.984,near:-2.10,far:-2.04},
    {left:.225,right:.234,near:-2.055,far:-.23},
    {left:.974,right:.984,near:-2.061,far:-.052},
  ],
  parkingGate:{left:1.004,right:1.275,near:-1.75,far:-1.61},
  patioTables:[
    {left:.628,right:.775,near:-1.86,far:-.43},
    {left:.799,right:.943,near:-1.86,far:-.47},
  ],
}

export const tugariBuilding = '봉천로 595-1'
export const tugariLocation = [18.79,71.66] as const
export const tugariTrafficPost = [17.41,78.78] as const
export const tugari = {
  left:.493,right:.977,doorLeft:.665,doorRight:.827,floor:.312,soffit:2.93,depth:8.71,
  landing:{depth:.15,run:.42,rise:.17},
  selfBar:{left:.803,right:.975,near:6.48,far:7.88},
  service:{left:.504,right:.974,near:8.19,far:8.65},
  tables:[
    {left:.51,right:.657,near:1.27,far:2.40},
    {left:.51,right:.657,near:2.75,far:3.88},
    {left:.51,right:.657,near:4.24,far:5.40},
    {left:.51,right:.657,near:5.73,far:6.84},
    {left:.803,right:.971,near:1.33,far:2.45},
    {left:.803,right:.971,near:2.82,far:3.95},
    {left:.803,right:.971,near:4.24,far:5.39},
  ],
}

export const bongcheon597 = '봉천로 597'
export const bongcheon597Location = [29.47,76.74] as const
export const saligo = {
  left:.195,right:.490,doorLeft:.362,doorRight:.475,floor:.384,soffit:3.14,depth:8.36,
  landing:{depth:.19,run:.63,rise:.25},
  windowSeats:{left:.208,right:.336,near:.42,far:1.27},
  bar:{left:.207,right:.380,near:1.72,far:7.65},
  back:{left:.208,right:.467,near:8.01,far:8.32},
}
export const hangukTongdak = {
  left:.508,right:.980,doorLeft:.572,doorRight:.691,floor:.362,soffit:3.11,depth:8.58,
  landing:{depth:.24,run:.51,rise:.20},
  display:{left:.514,right:.568,near:.38,far:1.88},
  station:{left:.515,right:.632,near:3.02,far:6.43},
  back:{left:.527,right:.651,near:6.42,far:8.53},
  tables:[
    {left:.815,right:.970,near:.90,far:2.28},
    {left:.815,right:.970,near:2.60,far:4.06},
    {left:.815,right:.970,near:4.45,far:5.89},
    {left:.815,right:.970,near:6.24,far:7.68},
    {left:.528,right:.630,near:2.02,far:2.86},
  ],
}
const hangukTongdakPlan:ShopPlan={...hangukTongdak,
  obstacles:[hangukTongdak.display,hangukTongdak.station,hangukTongdak.back,...hangukTongdak.tables]}

export const bongcheon599 = '봉천로 599'
export const bongcheon599Location = [45.8,82.75] as const
export const myeonRestaurant = {
  left:.029, right:.832, doorLeft:.421, doorRight:.560,
  floor:.23, soffit:2.77, depth:8.05,
  landing:{depth:.21,run:.37,rise:.18},
  tables:[
    {left:.584,right:.790,near:1.43,far:2.89},
    {left:.584,right:.790,near:3.26,far:4.72},
    {left:.584,right:.790,near:5.07,far:6.61},
  ],
  counterSeats:{left:.066,right:.303,near:.55,far:1.91},
  selfBar:{left:.077,right:.232,near:4.35,far:5.02},
  kitchen:{left:.083,right:.776,near:6.92,far:7.96},
}

export const bongcheon601 = '봉천로 601'
export const bongcheon601Location = [68.25,96.18] as const
export const gukminUdon = {
  left:.026,right:.976,doorLeft:.055,doorRight:.381,
  floor:.44,soffit:2.87,depth:9.43,
  landing:{depth:.22,tread:.233,riser:.128,steps:3},
  tables:[
    {left:.050,right:.407,near:2.64,far:4.00},
    {left:.050,right:.407,near:4.16,far:5.51},
    {left:.050,right:.407,near:5.68,far:7.02},
    {left:.602,right:.946,near:1.28,far:2.67},
    {left:.602,right:.946,near:2.82,far:4.17},
  ],
  kiosk:{left:.68,right:.913,near:4.52,far:4.92},
  selfBar:{left:.728,right:.952,near:5.16,far:6.54},
  kitchen:{left:.184,right:.958,near:7.76,far:9.32},
}

export const bongcheon584 = '봉천로 584'
export const bongcheon584Location = [-118.55,39.04] as const
export const jangDonkkaseu = {
  left:.308,right:.797,doorLeft:.367,doorRight:.494,
  floor:.19,soffit:2.91,depth:9.34,
  landing:{depth:.58,run:.43,rise:.15},
  windowSeats:{left:.512,right:.760,near:.08,far:.95},
  bench:{left:.727,right:.794,near:1.64,far:6.54},
  tables:[
    {left:.607,right:.729,near:1.73,far:3.05},
    {left:.607,right:.729,near:3.25,far:4.57},
    {left:.607,right:.729,near:4.76,far:6.06},
  ],
  selfBar:{left:.321,right:.483,near:5.84,far:7.43},
  kitchen:{left:.351,right:.780,near:7.93,far:9.27},
}

export const bongcheon582 = '봉천로 582'
export const bongcheon582Location = [-129.60,31.3] as const
export const naksRealty = {
  left:.049,right:.960,doorLeft:.426,doorRight:.584,
  floor:.22,soffit:2.99,depth:5.53,
  landing:{depth:.24,run:.45,rise:.11},
  desks:[
    {left:.087,right:.296,near:1.49,far:2.72},
    {left:.681,right:.859,near:1.62,far:3.09},
    {left:.402,right:.649,near:4.14,far:5.19},
  ],
}
export const bongcheon582Rails = [[-138.09,26.67],[-138.82,28.19],[-139.56,29.73]] as const
export function bongcheon582RailBlocks(x:number,z:number) {
  return bongcheon582Rails.some(([px,pz])=>{
    const dx=x-px,dz=z-pz
    const along=dx*-.449+dz*.8935
    return along>-.245 && along<1.185 && Math.abs(dx*.8935+dz*.449)<.215
  })
}

export const solbatOneBuilding='봉천빌딩'
export const solbatOneStreetAxis=[.440,-.898] as const
export const solbatOneLobby = {left:.036,right:.293,floor:.46,height:2.51,depth:1.53} as const
export const solbatHansot = {
  left:.301,right:.684,doorLeft:.549,doorRight:.664,floor:.47,soffit:2.91,depth:6.59,
  landing:{depth:.32,run:.47,rise:.21},
  windowBar:{left:.324,right:.513,near:.66,far:1.56},
  counter:{left:.317,right:.661,near:4.27,far:5.14},
  kitchen:{left:.315,right:.670,near:5.45,far:6.51},
} as const
export const solbatPrime = {
  left:.699,right:.984,doorLeft:.851,doorRight:.976,floor:.37,soffit:2.89,depth:5.77,
  landing:{depth:.27,run:.39,rise:.15},
  desk:{left:.704,right:.821,near:1.86,far:4.03},
  backDesk:{left:.723,right:.964,near:4.77,far:5.60},
} as const

export const solbatTwoBuilding='솔밭로 2'
export const solbatTwoStreetAxis=[-.438,.899] as const
export const solbatTwoUtility=[-79.62,-82.32] as const
export const solbatBonjuk = {
  left:.044,right:.954,doorLeft:.407,doorRight:.583,floor:.45,soffit:2.91,depth:7.05,
  landing:{depth:.29,tread:.23,riser:.13,steps:2},
  leftSeats:{left:.070,right:.291,near:1.34,far:5.25},
  rightSeats:{left:.715,right:.925,near:1.16,far:4.98},
  counter:{left:.131,right:.897,near:5.82,far:6.76},
} as const

export const solbatFourBuilding='솔밭로 4'
export const solbatFourUtility=[-75.92,-88.85] as const
const solbatFourHeading=[-.442,.897] as const

export const solbatMara = {
  left:.018,right:.389,doorLeft:.087,doorRight:.192,floor:.61,soffit:2.98,depth:7.85,
  landing:{depth:.24,run:.33,rise:.11},
  toppingCase:{left:.293,right:.373,near:3.73,far:6.70},
  service:{left:.024,right:.376,near:7.00,far:7.80},
  tables:[
    {left:.046,right:.111,near:1.25,far:2.08},
    {left:.046,right:.111,near:2.79,far:3.69},
    {left:.046,right:.111,near:4.40,far:5.34},
    {left:.046,right:.111,near:6.05,far:6.88},
  ],
} as const

export const solbatSioldon = {
  left:.398,right:.797,doorLeft:.674,doorRight:.775,floor:.50,soffit:2.93,depth:8.05,
  landing:{depth:.29,tread:.24,riser:.14,steps:2},
  kiosk:{left:.752,right:.787,near:.62,far:1.08},
  counter:{left:.704,right:.785,near:1.53,far:6.20},
  kitchen:{left:.406,right:.787,near:6.80,far:7.99},
  tables:[
    {left:.433,right:.552,near:1.94,far:2.78},
    {left:.433,right:.552,near:3.49,far:4.34},
    {left:.433,right:.552,near:5.03,far:5.88},
  ],
} as const

export const bongcheon580 = '봉천로 580'
export const bongcheon580Location = [-150.7,23.82] as const

export const tapeoStairs = {
  left:.776,right:.918,doorLeft:.781,doorRight:.911,
  floor:.23,upper:3.37,near:.33,tread:.282,steps:18,landingEnd:6.69,
}
export const tapeoStairTop = tapeoStairs.near+tapeoStairs.steps*tapeoStairs.tread
export const tapeoRoom = {
  left:.113,right:.914,near:.19,far:6.72,ceiling:6.27,
  bar:{left:.161,right:.326,near:3.66,far:6.48},
  tables:[
    {left:.181,right:.343,near:.54,far:1.81},
    {left:.444,right:.606,near:.55,far:1.83},
    {left:.445,right:.610,near:2.18,far:3.65},
    {left:.444,right:.609,near:4.02,far:5.48},
    {left:.650,right:.753,near:.61,far:1.94},
  ],
}
export const daemyeongParking = {
  start:[-147.6,31.6] as const,end:[-143.4,22.1] as const,depth:4.46,floor:.33,
  bays:[{left:.025,right:.312,height:2.61},{left:.364,right:.649,height:2.48}],
}

export function tapeoStepHeight(depth:number) {
  const {floor,upper,near,tread,steps}=tapeoStairs
  const step=Math.max(0,Math.min(steps,Math.floor((depth-near)/tread)+1))
  return floor+(upper-floor)*step/steps
}

function parkingCoordinates(x:number,z:number) {
  const [a,b]=daemyeongParking.start,[c,d]=daemyeongParking.end
  const span=Math.hypot(c-a,d-b)
  const ax=(c-a)/span,az=(d-b)/span
  return {u:((x-a)*ax+(z-b)*az)/span,depth:(x-a)*az-(z-b)*ax,span}
}

function tapeoSupport(u:number,depth:number,x:number,z:number,previous:number) {
  const stair=tapeoStairs
  const room=tapeoRoom
  if(u>=stair.left && u<=stair.right && depth>=-.54 && depth<=stair.landingEnd) {
    if(depth<0) return stair.floor*(1+depth/.54)
    return tapeoStepHeight(depth)
  }
  if(previous>=stair.upper-.44 && u>=room.left && u<=room.right && depth>=room.near && depth<=room.far) {
    return stair.upper
  }
  const side=parkingCoordinates(x,z)
  if(previous<1 && side.depth>=-.39 && side.depth<=daemyeongParking.depth &&
      daemyeongParking.bays.some(bay=>side.u>=bay.left && side.u<=bay.right)) {
    return side.depth<0 ? daemyeongParking.floor-side.depth*.29 : daemyeongParking.floor
  }
}

function tapeoPassage(u:number,depth:number,x:number,z:number,y:number,width:number,radius:number,headroom:number) {
  const stair=tapeoStairs
  const room=tapeoRoom
  const margin=radius/width
  if(depth>=-radius-.055 && depth+radius<=stair.landingEnd &&
      u-margin>stair.left && u+margin<stair.right &&
      (depth-radius>=.16 || (u-margin>stair.doorLeft && u+margin<stair.doorRight)) &&
      y>=tapeoStepHeight(depth)-.51 && y+headroom<room.ceiling) return true
  if(y>=stair.upper-.34 && y+headroom<=room.ceiling &&
      depth-radius>=room.near && depth+radius<=room.far &&
      u-margin>=room.left && u+margin<=room.right) {
    if(u+margin>stair.left && depth-radius<tapeoStairTop) return false
    return ![room.bar,...room.tables].some(box=>u+margin>box.left && u-margin<box.right &&
      depth+radius>box.near && depth-radius<box.far)
  }
  const side=parkingCoordinates(x,z)
  const sideMargin=radius/side.span
  return side.depth>=-radius-.07 && side.depth+radius<daemyeongParking.depth &&
    daemyeongParking.bays.some(bay=>side.u-sideMargin>bay.left && side.u+sideMargin<bay.right &&
      y>=daemyeongParking.floor-.42 && y+headroom<bay.height)
}

export const dongaTown='동아타운아파트'
export const dongaEastWing='동아타운아파트 동측 별동'
export const dongaTower='동아타운아파트 주거동'
export const dongaCore='동아타운아파트 계단탑'

const dongaStart=[-162.8,18.3] as const
const dongaEnd=[-221.9,-6.1] as const
export const dongaWidth=Math.hypot(dongaEnd[0]-dongaStart[0],dongaEnd[1]-dongaStart[1])
const dongaAx=(dongaEnd[0]-dongaStart[0])/dongaWidth
const dongaAz=(dongaEnd[1]-dongaStart[1])/dongaWidth
export const dongaBasePosition=[-195.9,15.35] as const

export function dongaPoint(fraction:number,depth:number):[number,number] {
  return [dongaStart[0]+dongaAx*dongaWidth*fraction+dongaAz*depth,
    dongaStart[1]+dongaAz*dongaWidth*fraction-dongaAx*depth]
}

export const dongaPoles=[
  {position:dongaPoint(.092,-3.85),height:10.4,transformer:false},
  {position:dongaPoint(.518,-4.18),height:10.9,transformer:false},
  {position:dongaPoint(.965,-4.41),height:11.35,transformer:true},
]
export function dongaPoleBlocks(x:number,z:number) {
  return dongaPoles.some(({position:[px,pz]})=>Math.hypot(x-px,z-pz)<.179)
}

export function isDongaUpper(name:string) {
  return name===dongaEastWing || name===dongaTower || name===dongaCore
}

function dongaRing(left:number,right:number,front:number,backLeft:number,backRight=backLeft) {
  return [dongaPoint(left,front),dongaPoint(right,front),
    dongaPoint(right,backRight),dongaPoint(left,backLeft)].flat()
}

export const dongaVolumes = [
  {name:dongaTown,low:0,high:8.84,floors:2,ring:[...dongaStart,...dongaEnd,-229,7.4,-172.4,36.8]},
  {name:dongaEastWing,low:8.71,high:29.10,floors:7,ring:dongaRing(.028,.331,3.18,19.4)},
  {name:dongaTower,low:8.71,high:46,floors:14,ring:dongaRing(.342,.978,1.47,18.3,14.65)},
  {name:dongaCore,low:8.71,high:48.48,floors:15,ring:dongaRing(.444,.511,.91,4.1)},
] as const

export const dongaFloor=.31
export const dongaSoffit=3.04

export const dongaMarket = {
  left:.018,right:.406,depth:9.30,
  doors:[{left:.145,right:.184},{left:.333,right:.372}],
  displays:[
    {left:.047,right:.129,near:.76,far:2.01},
    {left:.192,right:.285,near:.78,far:2.02},
    {left:.086,right:.121,near:3.37,far:7.69},
    {left:.173,right:.207,near:3.41,far:7.77},
    {left:.256,right:.295,near:3.43,far:7.75},
    {left:.341,right:.375,near:3.31,far:7.76},
  ],
}
export const dongaLobby={left:.425,right:.503,depth:5.54,doors:[{left:.438,right:.492}],displays:[]}
export const dongaAima={
  left:.554,right:.639,depth:7.18,doors:[{left:.609,right:.635}],
  displays:[{left:.565,right:.601,near:1.89,far:6.82}],
}
export const dongaUdon={
  left:.731,right:.858,depth:7.79,doors:[{left:.812,right:.847}],
  displays:[
    {left:.739,right:.775,near:1.21,far:2.55},
    {left:.739,right:.775,near:3.11,far:4.42},
    {left:.739,right:.775,near:4.98,far:6.22},
    {left:.816,right:.851,near:2.39,far:3.69},
    {left:.816,right:.851,near:4.29,far:5.54},
    {left:.748,right:.846,near:6.83,far:7.7},
  ],
}
export const dongaPublicRooms=[dongaMarket,dongaLobby,dongaAima,dongaUdon]

export const wowBuilding='낙성대역길 18'
export const gopchangBuilding='낙성대역길 20'
export const wowLocation=[-157,36.74] as const
export const gopchangLocation=[-162.6,49.02] as const
export const wowRoofRise=2.28
const wowStreetHeading=[.481,-.877] as const
const gopchangStreetHeading=[.437,-.899] as const

export const wowShop={
  left:.061,right:.963,doorLeft:.402,doorRight:.608,
  floor:.34,soffit:3.00,depth:8.18,
  landing:{depth:.52,tread:.245,riser:.085,steps:2},
  counter:{left:.652,right:.930,near:2.94,far:4.23},
  kitchen:{left:.047,right:.947,near:6.83,far:8.16},
  tables:[
    {left:.091,right:.353,near:1.18,far:2.58},
    {left:.083,right:.340,near:3.28,far:4.58},
    {left:.095,right:.368,near:5.04,far:6.40},
    {left:.688,right:.942,near:4.84,far:6.21},
  ],
}

export const gopchangShop={
  left:.056,right:.952,doorLeft:.346,doorRight:.523,
  floor:.165,soffit:2.89,depth:9.48,
  landing:{depth:.55,run:.22,rise:.088},
  room:{left:.718,right:.950,near:6.33,far:9.42,doorNear:6.63,doorFar:7.71},
  roomWalls:[
    {left:.715,right:.722,near:6.33,far:6.63},
    {left:.715,right:.722,near:7.71,far:9.42},
    {left:.718,right:.952,near:6.32,far:6.39},
  ],
  roomTable:{left:.758,right:.900,near:8.04,far:8.96},
  tables:[
    ...[1.46,2.94,4.45,5.96,7.48,8.91].map(z=>({left:.083,right:.273,near:z-.52,far:z+.51})),
    ...[1.50,3.02,4.54,5.99].map(z=>({left:.566,right:.753,near:z-.49,far:z+.50})),
    ...[7.55,8.96].map(z=>({left:.486,right:.672,near:z-.48,far:z+.48})),
  ],
  service:{left:.287,right:.471,near:8.88,far:9.43},
}

export const samilBuilding='아름실'
export const samilLocation=[-154.85,75.80] as const
export const samilShop={
  left:.027,right:.416,doorLeft:.304,doorRight:.399,
  floor:.39,soffit:3.08,depth:5.17,
  landing:{depth:.46,run:.23,rise:.09},
  desks:[
    {left:.048,right:.147,near:1.48,far:2.24},
    {left:.053,right:.168,near:3.27,far:4.07},
    {left:.259,right:.402,near:3.84,far:4.63},
  ],
}
export const samilParking=[
  {left:.580,right:.747,floor:.29,height:2.72,depth:4.32},
  {left:.768,right:.945,floor:.29,height:2.72,depth:3.66},
] as const

const plans = new Map<string, ShopPlan>([
  [solbatOneBuilding,{...solbatHansot,streetHeading:solbatOneStreetAxis,minimumFrontWidth:10,
    recesses:[solbatOneLobby],obstacles:[solbatHansot.windowBar,solbatHansot.counter,solbatHansot.kitchen],
    adjacent:{...solbatPrime,obstacles:[solbatPrime.desk,solbatPrime.backDesk]}}],
  [solbatTwoBuilding,{...solbatBonjuk,streetHeading:solbatTwoStreetAxis,minimumFrontWidth:6.8,
    obstacles:[solbatBonjuk.leftSeats,solbatBonjuk.rightSeats,solbatBonjuk.counter]}],
  [solbatFourBuilding,{...solbatMara,streetHeading:solbatFourHeading,minimumFrontWidth:10,
    obstacles:[solbatMara.toppingCase,solbatMara.service,...solbatMara.tables],
    adjacent:{...solbatSioldon,obstacles:[solbatSioldon.kiosk,solbatSioldon.counter,
      solbatSioldon.kitchen,...solbatSioldon.tables]}}],
  [samilBuilding,{...samilShop,minimumFrontWidth:16.5,streetHeading:[-.449,.893],
    recesses:samilParking,obstacles:samilShop.desks}],
  [wowBuilding,{...wowShop,minimumFrontWidth:7.5,streetHeading:wowStreetHeading,
    obstacles:[...wowShop.tables,wowShop.counter,wowShop.kitchen]}],
  [gopchangBuilding,{...gopchangShop,minimumFrontWidth:7.5,streetHeading:gopchangStreetHeading,
    obstacles:[...gopchangShop.tables,gopchangShop.service,...gopchangShop.roomWalls,gopchangShop.roomTable]}],
  [dongaTown,{left:0,right:1,doorLeft:0,doorRight:1,floor:dongaFloor,soffit:dongaSoffit,depth:dongaMarket.depth,
    streetSide:-1,minimumFrontWidth:61,obstacles:[]}],
  [bongcheon580,{...tapeoStairs,soffit:tapeoRoom.ceiling,depth:tapeoStairs.landingEnd,
    streetSide:-1,minimumFrontWidth:12.5,obstacles:[]}],
  [bongcheon582,{...naksRealty,streetSide:-1,minimumFrontWidth:9.5,obstacles:naksRealty.desks}],
  [bongcheon584,{...jangDonkkaseu,streetSide:-1,minimumFrontWidth:9.1,
    obstacles:[...jangDonkkaseu.tables,jangDonkkaseu.windowSeats,jangDonkkaseu.bench,jangDonkkaseu.selfBar,jangDonkkaseu.kitchen]}],
  [bongcheon601,{...gukminUdon,minimumFrontWidth:4.46,
    obstacles:[...gukminUdon.tables,gukminUdon.kiosk,gukminUdon.selfBar,gukminUdon.kitchen]}],
  [bongcheon599,{...myeonRestaurant,minimumFrontWidth:10.8,
    obstacles:[...myeonRestaurant.tables,myeonRestaurant.counterSeats,myeonRestaurant.selfBar,myeonRestaurant.kitchen]}],
  [bongcheon597,{...saligo,minimumFrontWidth:12.50,obstacles:[saligo.windowSeats,saligo.bar,saligo.back]}],
  [tugariBuilding,{...tugari,minimumFrontWidth:7.3,obstacles:[...tugari.tables,tugari.selfBar,tugari.service]}],
  [daehoBuilding,{...coffeeBurnett,minimumFrontWidth:7.8,obstacles:[coffeeBurnett.roaster,coffeeBurnett.pastryCase,
    coffeeBurnett.bar,coffeeBurnett.coldCase,coffeeBurnett.backCounter,coffeeBurnett.bench,...coffeeBurnett.tables]}],
  [hyeongjeBuilding,{...milhyanggi,minimumFrontWidth:16.7,
    obstacles:[...milhyanggi.tables,milhyanggi.counter]}],
  [cheeseBuilding,{...cheeseShop,minimumFrontWidth:13,obstacles:[cheeseShop.counter,cheeseShop.seats],adjacent:duckPlan}],
  [minervaBuilding,{left:0,right:0,doorLeft:0,doorRight:0,floor:0,soffit:0,depth:0,minimumFrontWidth:16,obstacles:[]}],
  [cheongdongBuilding,{...artbox,streetSide:-1,minimumFrontWidth:21,
    obstacles:[...artbox.racks,...artbox.islands,...artbox.columns,artbox.checkout,artbox.wallShelves]}],
  [hojeonBuilding,{...hojeonPizza,minimumFrontWidth:10,recesses:[hojeonLobby],
    obstacles:[hojeonPizza.bench,hojeonPizza.service,hojeonPizza.fridge,hojeonPizza.backCounter,...hojeonPizza.tables]}],
  [phoBuilding,{...phoShop,obstacles:[phoShop.kiosk,...phoShop.tables]}],
  [gimbapBuilding,{...gimbapShop,obstacles:[...gimbapShop.rows,gimbapShop.windowSeat,gimbapShop.menuTerminal,
    gimbapShop.partition,gimbapShop.service,gimbapShop.kitchen]}],
  [burgerBuilding,{...burgerShop,streetSide:-1,recesses:[burgerShop.stairs,burgerShop.garage],
    obstacles:[burgerShop.windowBar,...burgerShop.kiosks,...burgerShop.tables,burgerShop.counter,
      ...burgerShop.stools.map(u=>({left:u-.012,right:u+.012,near:.76,far:1.17}))]}],
  [cafeBuilding,{...gamsungCafe,streetSide:-1,minimumFrontWidth:16,
    obstacles:[gamsungCafe.takeout,gamsungCafe.counter,gamsungCafe.terminal,gamsungCafe.display,
      gamsungCafe.backRoom,...gamsungCafe.beamColumns,...gamsungCafe.benches,...gamsungCafe.tables,...gamsungCafe.stools]}],
  [centralBuilding,{...centralNoodles,streetSide:-1,minimumFrontWidth:17,
    obstacles:[centralNoodles.entryColumn,centralNoodles.waitlist,centralNoodles.selfBar,centralNoodles.kitchen,
      ...centralNoodles.columns,...centralNoodles.tables]}],
  [banaBuilding,{...banaCafe,streetSide:-1,recesses:[banaCafe.commonDoor],
    obstacles:[banaCafe.pickup,...banaCafe.terminals,...banaCafe.partition,...banaCafe.benches,...banaCafe.tables]}],
  [donglimBuilding,{...lensmeShop,streetSide:-1,minimumFrontWidth:15.9,
    obstacles:[lensmeShop.sampleWall,lensmeShop.stockWall,lensmeShop.island,lensmeShop.counter]}],
  [twosomeBuilding,{...twosomeCafe,streetSide:-1,minimumFrontWidth:29,
    obstacles:[twosomeCafe.kiosk,twosomeCafe.windowSeats,twosomeCafe.bench,twosomeCafe.case,twosomeCafe.service,
      twosomeCafe.rearCabinets,...twosomeCafe.tables]}],
  [duesungBuilding,{left:0,right:0,doorLeft:0,doorRight:0,floor:.14,soffit:2.48,depth:0,
    minimumFrontWidth:20,recesses:duesungParking,obstacles:[]}],
  [sadangGarageBuilding,{...sadangGarage,streetHeading:[.986,-.165],minimumFrontWidth:17,
    obstacles:[sadangGarage.centerPost,sadangGarage.tireRack,sadangGarage.rearBench]}],
  [donghaeBuilding,{...donghaeDosirak,streetHeading:[-.978,.207],minimumFrontWidth:10.8,obstacles:[donghaeDosirak.counter,donghaeDosirak.table]}],
  [kikoBuilding,{...kikoSalon,streetHeading:[-.986,.165],minimumFrontWidth:18,obstacles:[kikoSalon.reception,...kikoSalon.workstations]}],
  [saeinBuilding,{...bonito,streetHeading:[-.975,.224],minimumFrontWidth:24,obstacles:[bonito.counter,...bonito.tables]}],
  [solbatWestBuilding,{...daboa,minimumFrontWidth:16.7,obstacles:[daboa.counter,daboa.wallCase]}],
  [solbatCornerBuilding,{...baskinPorch,minimumFrontWidth:10}],
  [spaghettiStoryBuilding,{...spaghettiStory,obstacles:[spaghettiStory.display,...spaghettiStory.tables]}],
  [socratesBuilding,{...socratesPorch,minimumFrontWidth:13}],
  [ahnmillBuilding,{...ahnmill,obstacles:[ahnmill.bench,ahnmill.communal,ahnmill.coffeeBar,ahnmill.memoTree]}],
  [exitSixCornerBuilding,{...dongdongDining,minimumFrontWidth:12,
    obstacles:[dongdongDining.counter,...dongdongDining.tables]}],
  [haengunBuilding,{...dolSushi,streetHeading:haengunFront,minimumFrontWidth:13,
    recesses:[haengunParking],obstacles:[dolSushi.bench,dolSushi.sushiBar,dolSushi.dishes,...dolSushi.tables]}],
  [hansolBuilding,{left:0,right:0,doorLeft:0,doorRight:0,floor:0,soffit:0,depth:0,
    minimumFrontWidth:7.9,recesses:[hansolParking],obstacles:[]}],
  [evergreenBuilding,{...evergreenMarket,streetHeading:evergreenAxis,minimumFrontWidth:10,floorDatum:evergreenMarketRise,
    obstacles:[...evergreenMarket.fixtures,evergreenMarket.checkout,evergreenMarket.cooler]}],
  [paichichiBuilding,{...basementMens,minimumFrontWidth:9,
    obstacles:[basementMens.display,basementMens.shampoo,basementMens.waiting,...basementMens.stations]}],
  [solbatSixBuilding,{left:0,right:0,doorLeft:0,doorRight:0,floor:0,soffit:0,depth:0,
    streetHeading:solbatSixHeading,minimumFrontWidth:12,recesses:solbatSixParking,obstacles:[]}],
  [solCityBuilding,{left:0,right:0,doorLeft:0,doorRight:0,floor:0,soffit:0,depth:0,
    streetHeading:solCityHeading,minimumFrontWidth:12,recesses:Object.values(solCityBays),obstacles:[]}],
  [seaExplorersBuilding,{left:seaExplorers.left,right:seaExplorers.right,doorLeft:seaExplorers.doorLeft,
    doorRight:seaExplorers.doorRight,floor:seaExplorers.floor,soffit:seaExplorers.soffit,depth:seaExplorers.depth,
    minimumFrontWidth:12.5,recesses:[seaExplorers.parking],obstacles:[]}],
  [geumgangBuilding,{...geumgangJeonju,minimumFrontWidth:16.8,
    obstacles:[geumgangJeonju.counter,geumgangJeonju.kitchen,...geumgangJeonju.tables]}],
  [edenOfficetel,{...edenSubway,streetSide:-1,minimumFrontWidth:31,
    obstacles:[edenSubway.orderCounter,edenSubway.rearCabinets,edenSubway.windowSeats,...edenSubway.tables]}],
  [usongBuilding,{...usongMarket,minimumFrontWidth:12,
    obstacles:[usongMarket.freezer,usongMarket.baskets,usongMarket.leftShelving,
      usongMarket.rightShelving,usongMarket.gondola,usongMarket.cooler]}],
  [starbucksBuilding,{...starbucksCafe,minimumFrontWidth:18,
    obstacles:[starbucksCafe.slats,starbucksCafe.service,starbucksCafe.stockroom,starbucksCafe.case,
      starbucksCafe.bench,starbucksCafe.sharedTable,...starbucksCafe.pillars,...starbucksCafe.tables]}],
])

export function hasNaksShop(name:string) {
  return plans.has(name)
}

// Find the street-facing edge in the same left-to-right order as the facade.
export function shopFront(name:string,ring:Ring,base:number,plan=plans.get(name)) {
  if (!plan) return
  const side = plan.streetSide ?? 1
  for (let i=0;i<ring.length;i+=2) {
    const next=(i+2)%ring.length
    const x=ring[i], z=ring[i+1]
    const dx=ring[next]-x, dz=ring[next+1]-z
    const width=Math.hypot(dx,dz)
    if (width<(plan.minimumFrontWidth ?? 7)) continue
    const facesStreet = plan.streetHeading
      ? (dx*plan.streetHeading[0]+dz*plan.streetHeading[1])/width>.98
      : side*dx/width>.85 && side*dz/width>.25
    if (facesStreet) {
      return {x,z,ax:dx/width,az:dz/width,width,base:base+(plan.floorDatum??0),plan,name}
    }
  }
}

export type ShopFront = NonNullable<ReturnType<typeof shopFront>>

function local(front:ShopFront,x:number,z:number) {
  const dx=x-front.x, dz=z-front.z
  return [(dx*front.ax+dz*front.az)/front.width,dx*front.az-dz*front.ax]
}

export function burnettTerraceBlocks(front:ShopFront,x:number,z:number,y:number,radius:number) {
  const [u,d]=local(front,x,z)
  if (d>radius || d< -coffeeBurnett.landing.depth-radius || y>front.base+coffeeBurnett.floor+1.05) return false
  const across=radius/front.width
  return [...coffeeBurnett.terraceRails,...coffeeBurnett.patioTables,coffeeBurnett.parkingGate].some(bay=>u+across>bay.left && u-across<bay.right &&
    d+radius>bay.near && d-radius<bay.far)
}

export function shopFloor(front:ShopFront,x:number,z:number,previous=front.base) {
  const [u,depth]=local(front,x,z)
  if(front.name===exitSixCornerBuilding){
    const level=siloSupport(u,depth,previous-front.base)
    if(level!==undefined)return front.base+level
  }
  if(front.name===gopchangBuilding){
    const {room,floor}=gopchangShop
    if(u>room.left && u<room.right && depth>=room.near && depth<=room.far) return front.base+floor+.082
  }
  if(front.name===dongaTown) {
    const room=dongaPublicRooms.find(room=>u>room.left && u<room.right && depth<=room.depth)
    if(room && depth>=0) return front.base+dongaFloor
    if(room && depth>-.72 && room.doors.some(door=>u>door.left && u<door.right)) {
      return front.base+dongaFloor+(dongaFloor-.17)*depth/.72
    }
    return
  }
  if(front.name===bongcheon580) {
    const elevation=tapeoSupport(u,depth,x,z,previous-front.base)
    return elevation===undefined ? undefined : front.base+elevation
  }
  if (front.name===bongcheon597 && u>=hangukTongdak.left) front={...front,plan:hangukTongdakPlan}
  if(front.name===donglimBuilding) {
    const floor=aguFloor(u,depth)
    if(floor!==undefined) return front.base+floor
    if(inGukbapBounds(u,depth)) front={...front,plan:donglimGukbapPlan}
  }
  if(front.name===twosomeBuilding) {
    const coordinates=rearLocal(x,z)
    const floor=rearFloor(...coordinates) ?? f45Support(...coordinates,previous-front.base)
    if(floor!==undefined) return front.base+floor
  }
  if(front.name===cafeBuilding) {
    const floor=naks1932Floor(u,depth,previous-front.base)
    if(floor!==undefined) return front.base+floor
  }
  if(front.name===seaExplorersBuilding) {
    const floor=seaExplorersFloor(u,depth,previous-front.base)
    if(floor!==undefined) return front.base+floor
  }
  const plan=front.plan.adjacent && u>=front.plan.adjacent.left ? front.plan.adjacent : front.plan
  const {left,right,doorLeft,doorRight,floor,landing,recesses}=plan
  const recess=recesses?.find(bay=>u>=bay.left && u<=bay.right && depth>=0 && depth<=bay.depth)
  if (recess) return front.base+recess.floor
  if(plan.basement && depth>=0 && depth<=plan.depth && u>=left && u<=right)
    return front.base+plan.basement.floorAt(u,depth)
  if (plan.rightDoor && depth>=plan.rightDoor.near && depth<=plan.rightDoor.far &&
      u>right && (u-right)*front.width<=.28)return front.base+floor
  if (depth>=0 && depth<=plan.depth && u>=left && u<=right) return front.base+floor
  if (depth>=0 || u<left || u>right) return
  const outside=-depth
  if (!landing) return outside<=.18 && u>=doorLeft && u<=doorRight ? front.base+floor : undefined
  if (outside<=landing.depth) return front.base+floor
  if (u<doorLeft-.035 || u>doorRight+.035) return
  if ('run' in landing) {
    const slope=(outside-landing.depth)/landing.run
    return slope<=1 ? front.base+floor-slope*landing.rise : undefined
  }
  const step=Math.ceil((outside-landing.depth)/landing.tread)
  if (step<=landing.steps) return front.base+floor-step*landing.riser
}

export function shopAllowsPassage(front:ShopFront,x:number,z:number,y:number,radius:number,headroom:number) {
  const [u,depth]=local(front,x,z)
  if(front.name===exitSixCornerBuilding && siloPassage(u,depth,y-front.base,radius/front.width,radius,headroom))return true
  if(front.name===dongaTown) {
    const margin=radius/front.width,relative=y-front.base
    if(relative<dongaFloor-.39 || relative+headroom>dongaSoffit || depth<-radius-.07) return false
    return dongaPublicRooms.some(room=>u-margin>room.left && u+margin<room.right && depth+radius<room.depth &&
      (depth-radius>.076 || room.doors.some(door=>u-margin>door.left && u+margin<door.right)) &&
      !room.displays.some(display=>u+margin>display.left && u-margin<display.right &&
        depth+radius>display.near && depth-radius<display.far))
  }
  if(front.name===bongcheon580) return tapeoPassage(u,depth,x,z,y-front.base,front.width,radius,headroom)
  if (front.name===bongcheon597 && u>=hangukTongdak.left) front={...front,plan:hangukTongdakPlan}
  if(front.name===donglimBuilding) {
    if(aguAllowsPassage(u,depth,y-front.base,radius/front.width,radius,headroom)) return true
    if(inGukbapBounds(u,depth)) front={...front,plan:donglimGukbapPlan}
  }
  if(front.name===twosomeBuilding) {
    const coordinates=rearLocal(x,z)
    if(rearPassage(...coordinates,y-front.base,radius,headroom)) return true
    if(f45Support(...coordinates,y-front.base) !== undefined) return true
  }
  if(front.name===cafeBuilding && naks1932Passage(u,depth,y-front.base,front.width,radius,headroom)) return true
  if(front.name===seaExplorersBuilding && seaExplorersPassage(u,depth,y-front.base,front.width,radius,headroom)) return true
  const plan=front.plan.adjacent && u>=front.plan.adjacent.left ? front.plan.adjacent : front.plan
  const {left,right,doorLeft,doorRight,floor,soffit,obstacles,recesses}=plan
  const across=radius/front.width
  if (recesses?.some(bay=>depth>=-radius-.04 && depth+radius<bay.depth &&
      u-across>bay.left && u+across<bay.right &&
      y>=front.base+bay.floor-.38 && y+headroom<front.base+bay.height)) return true
  const level=plan.basement?.floorAt(u,depth)??floor
  const atRightDoor=plan.rightDoor && depth-radius>plan.rightDoor.near && depth+radius<plan.rightDoor.far &&
    (u-right)*front.width<=radius+.16
  if (y<front.base+level-.62 || (plan.basement && y>front.base+level+.62) || y+headroom>front.base+soffit || depth< -radius-.04 ||
      depth+radius>plan.depth-.055 || u-across<left+.004 || (!atRightDoor && u+across>right-.004)) return false
  if(plan.diagonalDoor){
    const {width,cut,halfOpening}=plan.diagonalDoor
    const along=u*front.width
    const setback=(width-cut-along+depth)*Math.SQRT1_2
    const lateral=(along+depth-width)*Math.SQRT1_2
    if(depth-radius<.13 || (setback<radius+.07 && Math.abs(lateral)+radius>=halfOpening))return false
  }else if (depth-radius<.16 && (u-across<doorLeft+.003 || u+across>doorRight-.003)) return false
  return !obstacles.some(fixture=>u+across>fixture.left && u-across<fixture.right &&
    depth+radius>fixture.near && depth-radius<fixture.far)
}