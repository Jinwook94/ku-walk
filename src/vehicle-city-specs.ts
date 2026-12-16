import type { VehicleSpec } from './vehicle-catalog'

type Dimensions = {
  name:string;length:number;width:number;height:number;wheelbase:number
  axleOffset:number;track:number;tire:[width:number,aspect:number,diameter:number]
}
type Profile = {
  hood:number; tail:number; belt:number; sill:number
  rearRoof:number; rearGlass:number; peak:number; frontRoof:number; windshield:number
  shoulder:number; taper:number
}

function dimensions(data:Dimensions) {
  const {track,tire,...size}=data
  const [tireWidth,aspect,diameter]=tire
  const rimRadius=diameter*.0127
  const tireRadius=rimRadius+tireWidth*aspect
  return {...size,track:[track+.007,track] as const,tireWidth,rimRadius,tireRadius,arch:tireRadius+.045}
}

function passenger(data:Dimensions,shape:Profile):VehicleSpec {
  const {width:w,length,height:h}=data,half=length*.5
  const {hood,tail,belt,sill,rearRoof,rearGlass,peak,frontRoof,windshield,shoulder,taper}=shape
  const rearBase=Math.max(-.98,rearGlass-.023)
  const frontBase=windshield+.035
  const glass=(a:number,b:number)=>[a*half,b*half] as const
  const pillar=(rearRoof+frontRoof)*.50-.08
  return {
    ...dimensions(data),
    body:[
      [-half,w*.375,tail-.051,tail-.125,sill+.112],[-half*.979,w*.438,tail-.017,tail-.071,sill+.055],
      [-half*.919,w*.479,tail,tail-.037,sill+.021],[-half*.73,w*.497,tail+.013,belt-.02,sill],
      [-half*.46,w*.5,belt+.025,belt-.034,sill],[-half*.04,w*.489,belt+.028,belt-.035,sill-.007],
      [half*.32,w*.492,belt+.016,belt-.037,sill],[half*.62,w*.500,hood+.052,belt-.06,sill+.006],
      [half*.76,w*.491,hood+.025,hood-.026,sill+.018],[half*.88,w*.472,hood-.017,hood-.053,sill+.04],
      [half*.961,w*.442,hood-.05,hood-.102,sill+.06],[half,w*.375,hood-.092,hood-.153,sill+.094],
    ],
    cabin:[
      [half*rearBase,w*shoulder,tail,w*taper,tail+.013],[half*rearGlass,w*shoulder,tail,w*taper,tail+.05],
      [half*(rearGlass*.48+rearRoof*.52),w*(shoulder+.01),belt+.016,w*(taper-.027),h*.90],
      [half*rearRoof,w*shoulder,belt+.021,w*(taper-.017),h*.984],
      [half*peak,w*shoulder,belt+.021,w*taper,h],
      [half*frontRoof,w*(shoulder-.005),belt+.011,w*(taper-.01),h*.963],
      [half*(frontRoof*.53+windshield*.47),w*(shoulder-.013),belt-.014,w*(taper-.011),h*.88],
      [half*windshield,w*(shoulder-.03),hood+.043,w*(taper+.017),hood+.055],
      [half*frontBase,w*(shoulder-.034),hood+.035,w*(taper+.032),hood+.04],
    ],
    glass:[glass(rearRoof-.035,pillar-.027),glass(pillar+.035,windshield-.07)],
    rearWindow:glass(rearGlass,rearRoof-.019),frontWindow:glass(frontRoof+.013,windshield),
  }
}

export const cityVehicleSpecs = {
  avante:passenger({name:'Hyundai Avante (CN7 facelift)',length:4.71,width:1.825,height:1.42,
    wheelbase:2.72,axleOffset:-.028,track:1.579,tire:[.225,.45,17]},
  {hood:.805,tail:.969,belt:.969,sill:.164,rearRoof:-.336,rearGlass:-.746,peak:-.117,frontRoof:.21,windshield:.553,shoulder:.411,taper:.325}),
  grandeur:passenger({name:'Hyundai Grandeur (GN7)',length:5.035,width:1.88,height:1.46,
    wheelbase:2.895,axleOffset:.027,track:1.622,tire:[.245,.45,19]},
  {hood:.841,tail:.992,belt:1.013,sill:.173,rearRoof:-.463,rearGlass:-.78,peak:-.183,frontRoof:.223,windshield:.522,shoulder:.421,taper:.333}),
  tucson:passenger({name:'Hyundai Tucson (NX4 facelift)',length:4.64,width:1.865,height:1.665,
    wheelbase:2.755,axleOffset:.031,track:1.615,tire:[.235,.55,19]},
  {hood:1.041,tail:1.102,belt:1.119,sill:.204,rearRoof:-.815,rearGlass:-.976,peak:-.32,frontRoof:.241,windshield:.583,shoulder:.442,taper:.372}),
  sportage:passenger({name:'Kia Sportage (NQ5 facelift)',length:4.685,width:1.865,height:1.665,
    wheelbase:2.755,axleOffset:.063,track:1.615,tire:[.235,.55,19]},
  {hood:1.017,tail:1.166,belt:1.128,sill:.213,rearRoof:-.799,rearGlass:-.981,peak:-.205,frontRoof:.258,windshield:.607,shoulder:.431,taper:.357}),
  sorento:passenger({name:'Kia Sorento (MQ4 facelift)',length:4.815,width:1.9,height:1.695,
    wheelbase:2.815,axleOffset:.103,track:1.637,tire:[.255,.45,20]},
  {hood:1.081,tail:1.15,belt:1.161,sill:.227,rearRoof:-.824,rearGlass:-.979,peak:-.404,frontRoof:.227,windshield:.593,shoulder:.444,taper:.368}),
  santafe:passenger({name:'Hyundai Santa Fe (MX5)',length:4.83,width:1.9,height:1.73,
    wheelbase:2.815,axleOffset:.132,track:1.643,tire:[.255,.45,20]},
  {hood:1.103,tail:1.194,belt:1.206,sill:.224,rearRoof:-.914,rearGlass:-.973,peak:-.469,frontRoof:.265,windshield:.611,shoulder:.463,taper:.407}),
  seltos:passenger({name:'Kia Seltos (SP3)',length:4.43,width:1.83,height:1.61,
    wheelbase:2.69,axleOffset:.065,track:1.575,tire:[.235,.45,18]},
  {hood:1.008,tail:1.151,belt:1.123,sill:.201,rearRoof:-.829,rearGlass:-.974,peak:-.269,frontRoof:.283,windshield:.63,shoulder:.438,taper:.367}),
  ray:passenger({name:'Kia Ray (TAM facelift)',length:3.595,width:1.595,height:1.7,
    wheelbase:2.52,axleOffset:-.065,track:1.416,tire:[.175,.5,15]},
  {hood:.943,tail:1.037,belt:1.015,sill:.167,rearRoof:-.89,rearGlass:-.974,peak:-.405,frontRoof:.425,windshield:.776,shoulder:.471,taper:.434}),
  porter:{
    ...dimensions({name:'Hyundai Porter II Electric Super Cab',length:5.105,width:1.74,height:1.97,
      wheelbase:2.81,axleOffset:.53,track:1.485,tire:[.195,.7,15]}),
    body:[
      [-2.5525,.735,.79,.721,.436],[-2.50,.835,.79,.735,.413],[-2.21,.864,.79,.738,.405],
      [-.24,.87,.79,.738,.412],[.50,.852,.856,.797,.395],[1.14,.859,1.093,1.015,.317],
      [1.83,.870,1.095,1.009,.307],[2.29,.841,1.073,.986,.31],[2.48,.796,1.051,.933,.344],[2.5525,.735,.998,.908,.369],
    ],
    cabin:[
      [.43,.751,1.04,.662,1.105],[.61,.798,1.052,.711,1.55],[.715,.826,1.056,.719,1.868],
      [.83,.832,1.062,.717,1.947],[1.14,.824,1.075,.71,1.97],[1.63,.816,1.071,.692,1.943],
      [1.908,.807,1.051,.692,1.789],[2.297,.778,1.025,.718,1.29],[2.408,.75,1.024,.718,1.049],
    ],
    glass:[[.786,1.175],[1.231,2.23]],rearWindow:[.65,.81],frontWindow:[1.644,2.365],
  } satisfies VehicleSpec,
}
