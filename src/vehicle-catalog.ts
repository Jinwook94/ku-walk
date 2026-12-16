import { cityVehicleSpecs } from './vehicle-city-specs'

export type VehicleModel = 'ioniq-5' | 'sonata-the-edge' | 'carnival' | keyof typeof cityVehicleSpecs
export type BodyStation = readonly [z:number, halfWidth:number, crown:number, shoulder:number, sill:number]
export type CabinStation = readonly [z:number, sillWidth:number, sillHeight:number, railWidth:number, roofHeight:number]

export type VehicleSpec = {
  name:string
  length:number
  width:number
  height:number
  wheelbase:number
  track:readonly [rear:number,front:number]
  axleOffset:number
  tireWidth:number
  tireRadius:number
  rimRadius:number
  arch:number
  body: readonly BodyStation[]
  cabin: readonly CabinStation[]
  glass: readonly (readonly [number,number])[]
  frontWindow?:readonly [number,number]
  rearWindow?:readonly [number,number]
}

// Metres. The body stations run from the rear bumper to the nose.
export const vehicleSpecs: Record<VehicleModel,VehicleSpec> = {
  ...cityVehicleSpecs,
  'ioniq-5': {
    name:'Hyundai IONIQ 5 (NE, 2021)',length:4.635,width:1.890,height:1.605,wheelbase:3,
    track:[1.637,1.628],axleOffset:.018,tireWidth:.255,tireRadius:.36875,rimRadius:.254,arch:.407,
    body:[
      [-2.3175,.69,1.015,.960,.245],[-2.29,.78,1.071,.991,.226],[-2.22,.855,1.089,1.012,.211],
      [-2.08,.897,1.095,1.037,.209],[-1.82,.929,1.076,1.024,.211],[-1.50,.945,1.049,1.004,.216],
      [-1.05,.929,1.067,.999,.214],[-.48,.912,1.085,.993,.207],[.28,.904,1.099,.985,.208],
      [.84,.913,1.105,.973,.216],[1.24,.930,1.072,.950,.240],[1.54,.945,1.038,.920,.247],
      [1.83,.928,.991,.877,.254],[2.06,.895,.942,.847,.260],[2.23,.843,.884,.813,.274],
      [2.29,.770,.842,.784,.293],[2.3175,.684,.809,.761,.332],
    ],
    cabin:[
      [-2.194,.752,1.064,.696,1.117],[-1.929,.777,1.080,.687,1.323],[-1.731,.789,1.093,.673,1.501],
      [-1.487,.796,1.089,.666,1.561],[-1.135,.800,1.083,.656,1.595],[-.546,.802,1.087,.650,1.605],
      [.101,.801,1.099,.640,1.585],[.528,.797,1.097,.625,1.530],[.735,.788,1.082,.625,1.439],
      [1.055,.773,1.067,.639,1.267],[1.279,.754,1.062,.675,1.122],[1.363,.745,1.064,.681,1.067],
    ],
    glass:[[-1.705,-1.465],[-1.393,-.485],[-.389,.506],[.558,1.171]],
  },
  'sonata-the-edge': {
    name:'Hyundai SONATA The Edge (DN8, 2023)',length:4.91,width:1.86,height:1.445,wheelbase:2.84,
    track:[1.623,1.615],axleOffset:.025,tireWidth:.215,tireRadius:.33415,rimRadius:.2159,arch:.361,
    body:[
      [-2.455,.68,.917,.834,.211],[-2.422,.770,.992,.878,.206],[-2.35,.856,1.014,.929,.197],
      [-2.19,.904,1.016,.948,.186],[-1.86,.927,1.012,.936,.170],[-1.42,.930,.999,.923,.164],
      [-.99,.914,.991,.913,.160],[-.31,.899,.988,.902,.156],[.33,.898,.979,.893,.159],
      [.84,.906,.969,.881,.161],[1.19,.916,.938,.868,.168],[1.49,.93,.903,.850,.174],
      [1.83,.911,.870,.821,.180],[2.09,.888,.838,.785,.191],[2.28,.824,.800,.752,.204],
      [2.39,.775,.756,.716,.237],[2.455,.676,.722,.681,.271],
    ],
    cabin:[
      [-1.894,.742,1.002,.675,1.019],[-1.594,.763,1.002,.637,1.155],[-1.228,.777,.996,.606,1.318],
      [-.866,.778,.994,.611,1.401],[-.467,.781,.989,.623,1.437],[-.084,.785,.981,.628,1.445],
      [.292,.784,.974,.619,1.425],[.539,.777,.966,.601,1.381],[.814,.766,.950,.604,1.258],
      [1.105,.745,.936,.634,1.092],[1.301,.735,.926,.672,.929],
    ],
    glass:[[-1.553,-1.247],[-1.187,-.406],[-.315,.467],[.52,1.061]],
  },
  carnival: {
    name:'Kia Carnival (KA4 facelift)',length:5.155,width:1.995,height:1.775,wheelbase:3.09,
    track:[1.741,1.741],axleOffset:.17,tireWidth:.235,tireRadius:.37055,rimRadius:.2413,arch:.404,
    body:[
      [-2.5775,.773,1.159,1.117,.254],[-2.55,.851,1.195,1.161,.230],[-2.477,.914,1.210,1.172,.214],
      [-2.32,.955,1.216,1.179,.210],[-1.95,.985,1.221,1.182,.202],[-1.37,.9975,1.227,1.183,.195],
      [-.80,.985,1.228,1.186,.185],[-.02,.972,1.229,1.190,.182],[.63,.973,1.228,1.193,.182],
      [1.00,.977,1.199,1.166,.185],[1.36,.987,1.146,1.106,.200],[1.68,.9975,1.099,1.054,.207],
      [1.96,.980,1.067,1.016,.216],[2.22,.954,1.023,.967,.229],[2.395,.890,.986,.938,.243],
      [2.514,.837,.951,.899,.260],[2.5775,.749,.909,.857,.284],
    ],
    cabin:[
      [-2.520,.850,1.190,.821,1.231],[-2.364,.917,1.205,.803,1.463],[-2.126,.930,1.224,.799,1.656],
      [-1.983,.932,1.231,.793,1.711],[-1.582,.932,1.235,.790,1.734],[-.911,.929,1.237,.779,1.742],
      [-.257,.928,1.237,.766,1.731],[.349,.926,1.237,.747,1.694],[.652,.917,1.235,.723,1.645],
      [.956,.905,1.205,.718,1.526],[1.229,.877,1.165,.744,1.343],[1.489,.848,1.125,.771,1.122],
    ],
    glass:[[-2.299,-1.348],[-1.170,-.355],[-.263,.552],[.613,1.265]],
  },
}

export const playerVehicleModel='ioniq-5'
export const playerVehicleSpec=vehicleSpecs[playerVehicleModel]

const fleetMix:readonly [model:VehicleModel,weight:number,paints:readonly string[]][]=[
  ['avante',15,['#c8ced1','#e4e5e0','#27343b','#747d85','#385a73']],
  ['carnival',9,['#c4c8ca','#344b64','#283037']],
  ['sportage',11,['#e2e2d6','#69766e','#333a42','#9da2a4']],
  ['grandeur',9,['#e4e1db','#34434d','#353534','#8a8c8f']],
  ['tucson',10,['#c2c8c7','#293238','#43555c','#616a54']],
  ['sorento',10,['#d9dbd7','#333b46','#5b6864','#8b8e94']],
  ['sonata-the-edge',12,['#dce0df','#c5c9c8','#252c31','#52616f']],
  ['santafe',7,['#666a53','#dedcd3','#8b8e82','#333a42']],
  ['seltos',6,['#abb4a2','#bfc3c3','#2a3e46','#a8493c']],
  ['ray',6,['#dad8cd','#cdd5bb','#bbd2d5','#92929a']],
  ['porter',5,['#d8ddd9','#4e6c8d','#7b8889']],
  ['ioniq-5',5,['#9fb4aa','#d9d6ca','#68747f']],
]
const weightedFleet=fleetMix.flatMap(([model,weight,paints])=>Array.from({length:weight},(_,i)=>({
  model,paint:paints[i%paints.length],taxi:false,
})))
export function cityFleetEntry(index:number) {
  if (index%19===6) return {model:'sonata-the-edge' as const,paint:'#d57842',taxi:true}
  return weightedFleet[(index*37+11)%weightedFleet.length]
}

export function wheelPositions(model:VehicleModel) {
  const {track,wheelbase,axleOffset,tireRadius} = vehicleSpecs[model]
  return ([-1,1] as const).flatMap(side=>track.map((tread,i)=>({
    side, x:side*tread*.5, y:tireRadius,z:axleOffset+(i ? .5 : -.5)*wheelbase, front:i===1,
  })))
}
