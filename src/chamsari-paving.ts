import {pochaPoint} from './chamsari-pocha-layout'
import {pubPoint} from './chamsari-yeokjeon-layout'
import {hillPaving} from './chamsari-hill'
import {point24,treePits24,w as width24} from './chamsari-insaeng-layout'
import {point20,w as width20} from './chamsari-moirita-layout'
import {indiyaPoint} from './chamsari-indiya-layout'
import {palosPoint} from './chamsari-palos-layout'
import {point9,pit9,w as bakeryWidth} from './chamsari-baguette-layout'
import {point11,w as ttoryeotWidth,l as ttoryeotDepth} from './chamsari-ttoryeot-layout'
import {point15,w as polarisWidth,l as polarisDepth} from './chamsari-polaris-layout'
import {point17,w as teaWidth} from './chamsari-tea-layout'
import {point1,w as cherryWidth,l as cherryDepth,cut as cherryCut} from './chamsari-cherry-layout'
import {point5,l as jipsinDepth} from './chamsari-jipsin-layout'
import {point7,width as townWidth,depth as townDepth,cut as townCut,lip as townLip,gateEnd} from './chamsari-town-layout'
import {point8,width as width8,depth as depth8} from './chamsari-hub-layout'
import {point6,width as width6,depth as depth6} from './chamsari-squid-layout'
import {point23,width as width23,depth as depth23,cut} from './chamsari-photolab-layout'
import {point25,width as width25,pit25,north25} from './chamsari-preppers-layout'
import {point27,width as width27,pit27,north27} from './chamsari-mattacco-layout'
import {point31,width as width31,depth as depth31} from './chamsari-baskin-layout'
import {point35,width as width35,depth as depth35} from './chamsari-ediya-layout'
import {point37} from './chamsari-frank-layout'
import {isaacPoint} from './chamsari-isaac-layout'
import {pits87} from './chamsari-87-layout'
import {offset86,start86,length86} from './chamsari-86-layout'
import {fromAnam,fromNorth,fromWest,hub,toFork,forkLength,toGrill,toSpur,serviceLane,lot49Stops} from './chamsari-paving-layout'
import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch} from './meshes'
import {anamRoadText,chamsariGreen} from './anam-streets'
import {anamSign} from './anam-signs'
import {kuRoadAsphalt,kuTactileDots,kuTactileGuide,kuRoadPaint,kuYeopsariPavers,kuAnamLanePavers,kuCrossLanePavers} from './ku-street-materials'

type Point=[number,number]
type Surface=(ring:Point[],lift:number,color:Color,kind:number)=>void
type Label=Parameters<typeof anamSign>[0]
const grey=new Color('#918f92'),red=new Color('#ae6956'),green=new Color('#579283')
const yellow=new Color('#e3ad46'),white=new Color('#efece3'),iron=new Color('#514d4b'),steel=new Color('#8e8781')
export function yeopsariPaving(geo:Geography,tile:(x:number,z:number)=>GeometryBatch,draw:Surface,count:number){
  function disk([x,z]:Point,r:number,lift:number,tint:Color,kind=kuRoadPaint){
    const steps=r>.6?48:20
    draw(Array.from({length:steps},(_,i):Point=>{
      const a=i*2*Math.PI/steps
      return [x+r*Math.cos(a),z+r*Math.sin(a)]
    }),lift,tint,kind)
  }
  function drain(p:Point){
    const [x,z]=p
    disk(p,.346,.224,iron);disk(p,.312,.226,steel);disk(p,.286,.228,iron)
    for(let j=-3;j<=3;j++){
      const a=Math.sqrt(.259**2-(j*.067)**2)
      draw([[x-a,z+j*.067],[x+a,z+j*.067],[x+a,z+j*.067+.018],[x-a,z+j*.067+.018]],.23,steel,kuRoadPaint)
    }
  }
  function lane(at:typeof fromAnam,kind:number,lift:number){
    const patch=(a:number,b:number,l:number,r:number,color:Color,y=lift,material=kind)=>
      draw([at(a,l),at(b,l),at(b,r),at(a,r)],y,color,material)
    const stripe=(a:number,b:number,l:number,r:number,color=yellow)=>patch(a,b,l,r,color,.221,kuRoadPaint)
    function diamond(u:number,d:number,r:number){
      draw([at(u-r,d),at(u,d-r),at(u+r,d),at(u,d+r)],.207,red,kind)
    }
    function word(name:Label,u:number,d:number,w:number,h:number,sign=1){
      anamRoadText(tile(...at(u,d)),geo,anamSign(name,count),(s,t)=>at(u+sign*(s-.5)*w,d+sign*(.5-t)*h))
    }
    function speed(d:number,u=0){
      disk(at(u,d),1.432,.216,white)
      disk(at(u,d),1.268,.218,new Color('#747477'),kind)
      word('yeopsariSpeed',u,d,2.247,2.276)
    }
    function boundary(d:number){
      for(const side of [-1,1]){
        const u=side*1.077
        for(const t of [-1,1]){
          stripe(u+t*.934-.073,u+t*.934+.073,d-1.36,d+1.36)
          stripe(u-.946,u+.946,d+t*1.29-.07,d+t*1.29+.07)
        }
        word(side===1?'anamStart':'anamEnd',u,d,1.756,2.249,side)
      }
    }
    function senior(d:number,u=0){
      word('anamSenior',u,d,2.946,2.755)
      word('sungryeSlowZone',u,d+2.981,3.515,2.863)
    }
    function arrow(d:number,sign:number,cross=false){
      const p=(x:number,y:number)=>at(x,d+y*sign)
      draw([p(-.571,-.412),p(0,-2.468),p(.571,-.412),p(0,-.963)],.219,white,kuRoadPaint)
      if(!cross){stripe(-.096,.096,d-1.41,d+2.291,white);return}
      stripe(-.089,.089,d+.82,d+1.512,white)
      stripe(-.089,.089,d-1.31,d-.82,white)
      for(const s of [-1,1])draw([p(-.771,-.692*s),p(-.602,-.782*s),p(.771,.692*s),p(.602,.782*s)],.222,white,kuRoadPaint)
    }
    return {patch,stripe,diamond,word,speed,senior,arrow,boundary}
  }
  const east=lane(fromAnam,kuAnamLanePavers,.195)
  east.patch(-3.47,2.926,0,28.176,grey)
  east.patch(-3.441,-2.103,4.474,28.176,green,.203)
  for(let d=4.64;d<27.9;d+=.923)east.patch(-3.213,-2.524,d,Math.min(d+.508,27.801),new Color('#b0aaa7'),.205)
  east.patch(-3.467,-2.214,27.801,29.931,green,.205)
  east.patch(-3.504,2.658,28.176,30.782,grey,.194)
  const curb=new Color('#c7bfb4'),concrete=new Color('#afa9a1')
  const stone=new Color('#cec7ba')
  hillPaving(draw)
  // Driveways break up the raised walk. Keep the original road markings
  // and both station junctions outside the strips.
  const westWalk=lane((u,z)=>[-548.27+.034*(z-516)+u,z],kuCrossLanePavers,.202)
  for(const [start,end] of [[516.15,536],[541.9,556],[561.5,573],[579.5,593.2],[603.1,620],[628.4,641.7]]){
    westWalk.patch(-.38,2.77,start,end,stone)
    westWalk.patch(2.61,2.77,start,end,curb,.216,kuRoadPaint)
    for(let z=start+.35;z<end;z+=1.06)westWalk.patch(2.61,2.77,z,z+.025,grey,.217,kuRoadPaint)
  }
  const alley=lane((u,z)=>[-493.5+.037*(z-492)+u,z],kuRoadAsphalt,.196)
  for(const sign of [-1,1]){
    const center=sign*2.53
    for(const [a,b] of [[500,511],[514,525],[530,545],[549,562],[565,576]]){
      alley.patch(center-.19,center+.19,a,b,concrete)
      alley.stripe(center-.066,center+.066,a,b)
    }
  }
  for(const p of [[-491.8,534],[-490.6,574],[-552.2,598.3],[-520.4,536.2],[-524.7,451.1]] as Point[])drain(p)
  const south22=lane((u,d)=>[-589.976+.013*(d-496)+u,d],kuRoadAsphalt,.206)
  south22.word('yeopsariSpeed',0,505.349,1.617,2.788,-1)
  south22.word('youthRoadOneWay',0,511.541,1.979,1.756,-1)
  south22.word('youthRoadDirection',0,509.478,1.979,1.756,-1)
  south22.stripe(-.093,.093,513.016,515.071,white)
  draw([[-590.283,514.76],[-589.733,516.153],[-589.193,514.76]],.227,white,kuRoadPaint)
  disk([-589.217,497.533],.443,.221,yellow)
  for(const p of [[-589.217,497.533],[-590.376,499.076],[-589.669,502.367],[-591.119,495.38],[-547.579,493.429]] as Point[])drain(p)
  const walk24=lane(point24,kuCrossLanePavers,.207)
  walk24.patch(0,width24,-3.012,0,stone)
  walk24.patch(0,width24,-3.012,-2.855,curb,.221,kuRoadPaint)
  for(const u of treePits24){
    walk24.patch(u-.45,u+.45,-2.471,-1.571,iron,.224,kuRoadPaint)
    for(let j=-4;j<=4;j++)walk24.patch(u-.41,u+.41,-2.04+j*.094,-2.01+j*.094,steel,.226,kuRoadPaint)
  }
  const walk20=lane(point20,kuCrossLanePavers,.206)
  walk20.patch(0,width20,-2.918,0,stone)
  walk20.patch(0,width20,-2.918,-2.774,curb,.218,kuRoadPaint)
  walk20.patch(.044,.642,-1.413,-.817,yellow,.226,kuTactileDots)
  walk20.patch(.642,4.466,-1.279,-.981,yellow,.225,kuTactileGuide)
  walk20.patch(4.466,5.064,-1.413,-.817,yellow,.226,kuTactileDots)
  walk20.patch(4.615,4.913,-2.274,-1.413,yellow,.225,kuTactileGuide)
  walk20.patch(4.176,5.398,-2.874,-2.274,yellow,.226,kuTactileDots)
  drain(point20(1.069,-1.942))
  const chicken16=lane(indiyaPoint,kuCrossLanePavers,.206)
  chicken16.patch(0,17.487,-2.566,0,stone)
  chicken16.patch(0,17.487,-2.566,-2.422,curb,.218,kuRoadPaint)
  chicken16.patch(14.308,17.318,0,9.56,concrete,.20,kuRoadPaint)
  drain(indiyaPoint(12.792,-.512))
  drain(indiyaPoint(13.499,-.537))
  drain(indiyaPoint(4.983,-1.788))
  const pub14=lane(pubPoint,kuCrossLanePavers,.206)
  pub14.patch(0,9.247,-2.791,0,stone)
  pub14.patch(0,9.247,-2.79,-2.647,curb,.218,kuRoadPaint)
  pub14.patch(.181,2.714,-.912,0,grey,.216,kuRoadPaint)
  pub14.patch(7.116,9.247,-1.12,0,grey,.216,kuRoadPaint)
  const palosWalk=lane(palosPoint,kuCrossLanePavers,.206)
  palosWalk.patch(-4.194,17.414,-3.759,0,stone)
  palosWalk.patch(-4.194,17.414,-3.759,-3.597,curb,.218,kuRoadPaint)
  palosWalk.patch(-4.194,0,0,14.881,concrete,.192,kuRoadPaint)
  for(const a of [-3.992,-.722])palosWalk.patch(a,a+.138,.186,14.876,curb,.218,kuRoadPaint)
  for(const d of [1.162,4.65])drain(palosPoint(-2.628,d))
  palosWalk.patch(0,11.42,-.64,0,grey,.221,kuRoadPaint)
  for(const [u,d] of [[3.87,-3.382],[11.17,-3.182]]){
    palosWalk.patch(u-.532,u+.532,d-.393,d+.393,curb,.222,kuRoadPaint)
    palosWalk.patch(u-.461,u+.461,d-.339,d+.339,new Color('#553b29'),.23,kuRoadPaint)
  }
  drain(palosPoint(13.553,-.635))
  drain(palosPoint(14.352,-.716))
  const bakery=lane(point9,kuCrossLanePavers,.206)
  bakery.patch(-8.49,bakeryWidth,-4.294,0,stone)
  bakery.patch(-8.49,bakeryWidth,-4.294,-4.152,curb,.221,kuRoadPaint)
  bakery.patch(-8.49,-5.192,0,12.211,grey,.187,kuRoadAsphalt)
  bakery.patch(-5.192,0,0,.196,concrete)
  bakery.patch(0,bakeryWidth,-.567,0,grey,.213,kuRoadPaint)
  const [u9,d9]=pit9
  bakery.patch(u9-.49,u9+.49,d9-.43,d9+.43,curb,.222,kuRoadPaint)
  bakery.patch(u9-.43,u9+.43,d9-.377,d9+.377,new Color('#483826'),.229,kuRoadPaint)
  drain(point9(-7.023,2.22))
  const busLane=lane(point11,kuCrossLanePavers,.206)
  busLane.patch(-4.21,ttoryeotWidth,-3.635,0,stone)
  busLane.patch(-4.21,ttoryeotWidth,-3.634,-3.485,curb,.219,kuRoadPaint)
  busLane.patch(-4.21,0,0,ttoryeotDepth,new Color('#47816d'),.202,kuRoadPaint)
  busLane.patch(0,ttoryeotWidth,-.563,0,grey,.213,kuRoadPaint)
  busLane.patch(2.484,2.791,-3.172,-.309,yellow,.224,kuTactileGuide)
  busLane.patch(2.481,3.095,-3.483,-3.171,yellow,.224,kuTactileDots)
  const lensLane=lane(point15,kuCrossLanePavers,.206)
  lensLane.patch(-5.973,polarisWidth,-3.316,0,stone)
  lensLane.patch(-5.973,polarisWidth,-3.315,-3.166,curb,.219,kuRoadPaint)
  lensLane.patch(-5.973,0,0,polarisDepth,new Color('#47816d'),.202,kuRoadPaint)
  for(const a of [-5.572,-2.782,-.116])lensLane.patch(a,a+.078,.387,polarisDepth,white,.207,kuRoadPaint)
  lensLane.patch(0,polarisWidth,-.563,0,grey,.213,kuRoadPaint)
  drain(point15(6.371,-.771))
  const teaLane=lane(point17,kuCrossLanePavers,.205)
  teaLane.patch(-2.076,teaWidth+1.1,-3.264,0,stone)
  teaLane.patch(0,teaWidth,-.449,0,concrete,.219,kuRoadPaint)
  teaLane.patch(-2.076,teaWidth+1.1,-3.274,-3.104,curb,.221,kuRoadPaint)
  const cherryLane=lane(point1,kuCrossLanePavers,.204)
  cherryLane.patch(-2.877,0,cherryCut,cherryDepth,stone)
  cherryLane.patch(cherryCut,cherryWidth,-1.147,0,stone)
  cherryLane.patch(cherryWidth,cherryWidth+.853,-1.147,cherryDepth,concrete)
  draw([point1(-2.877,cherryCut),point1(-2.697,1.037),point1(-1.145,-1.147),point1(cherryCut,-1.147),
    point1(cherryCut,0),point1(0,cherryCut)],.204,stone,kuCrossLanePavers)
  cherryLane.stripe(cherryCut,cherryWidth,-1.356,-1.238)
  cherryLane.patch(-2.417,-1.849,.783,1.416,yellow,.228,kuTactileDots)
  cherryLane.patch(-2.417,-2.098,1.416,5.749,yellow,.228,kuTactileGuide)
  cherryLane.patch(-1.849,.416,.779,1.114,yellow,.228,kuTactileGuide)
  cherryLane.patch(.021,.612,-.963,.794,yellow,.229,kuTactileDots)
  drain(point1(cherryWidth+.427,-1.247))
  const jipsinLane=lane(point5,kuCrossLanePavers,.2)
  jipsinLane.patch(-3.386,0,-3.197,jipsinDepth,stone)
  jipsinLane.patch(-6.159,-3.386,-3.197,jipsinDepth,concrete)
  jipsinLane.patch(8.882,10.49,-3.197,0,concrete)
  jipsinLane.stripe(-5.898,-3.981,-3.373,-3.232)
  jipsinLane.stripe(8.114,10.49,-3.373,-3.232)
  const townLane=lane(point7,kuCrossLanePavers,.203)
  townLane.patch(0,townLip,-2.409,0,stone)
  townLane.patch(townWidth,townWidth+2.193,townCut,gateEnd,stone)
  townLane.patch(townWidth-.256,townWidth,townDepth,gateEnd,concrete)
  draw([point7(townLip,-2.409),point7(townLip+.721,-2.409),point7(townWidth+2.193,townCut-.944),
    point7(townWidth+2.193,townCut),point7(townWidth,townCut),point7(townLip,0)],.203,stone,kuCrossLanePavers)
  townLane.stripe(.22,townLip+.71,-2.387,-2.245)
  townLane.stripe(townWidth+1.993,townWidth+2.136,townCut-.943,gateEnd)
  const hubLane=lane(point8,kuCrossLanePavers,.203)
  hubLane.patch(0,width8+.432,-2.615,0,stone)
  hubLane.patch(0,width8+.432,-2.615,-2.459,curb,.215,kuRoadPaint)
  hubLane.patch(-2.788,0,-1.084,depth8,stone)
  hubLane.patch(-2.768,-.092,.331,7.235,new Color('#66824a'),.209,kuRoadPaint)
  hubLane.patch(-2.783,-2.673,-.791,depth8,curb,.213,kuRoadPaint)
  draw([point8(0,-2.615),point8(-1.295,-2.615),point8(-2.788,-1.084),point8(0,-1.084)],.203,stone,kuCrossLanePavers)
  hubLane.stripe(-1.132,width8+.432,-2.919,-2.787)
  hubLane.stripe(-3.096,-2.963,-.698,depth8)
  const seafood=lane(point6,kuCrossLanePavers,.202)
  seafood.patch(0,width6+1.033,-2.692,0,stone)
  seafood.patch(0,width6+1.033,-2.692,-2.53,curb,.214,kuRoadPaint)
  seafood.patch(width6,width6+1.033,0,depth6,new Color('#879ea6'))
  seafood.patch(width6+1.033,width6+2.162,0,depth6,concrete,.196,kuRoadAsphalt)
  seafood.stripe(0,width6-.963,-2.994,-2.866)
  const photo=lane(point23,kuCrossLanePavers,.201)
  photo.patch(0,width23,-2.766,0,stone)
  photo.patch(-2.248,0,0,depth23,stone)
  draw([point23(0,0),point23(0,cut),point23(cut,0)],.201,stone,kuCrossLanePavers)
  draw([point23(0,0),point23(-2.248,0),point23(-2.248,-1.477),point23(-1.744,-2.342),
    point23(-.954,-2.766),point23(0,-2.766)],.201,stone,kuCrossLanePavers)
  photo.patch(0,width23,-2.766,-2.597,curb,.213,kuRoadPaint)
  photo.patch(-2.248,-2.089,0,depth23,curb,.213,kuRoadPaint)
  photo.patch(-1.54,-.955,-2.183,-.414,yellow,.224,kuTactileDots)
  photo.patch(-.955,1.035,-1.491,-1.195,yellow,.224,kuTactileGuide)
  photo.patch(1.035,1.633,-2.44,.217,yellow,.224,kuTactileDots)
  drain(point23(-.287,-1.989))
  photo.patch(2.428,2.937,-2.136,-1.333,iron,.223,kuRoadPaint)
  for(let j=0;j<10;j++)photo.patch(2.438+j*.05,2.46+j*.05,-2.127,-1.347,steel,.227,kuRoadPaint)
  const pocha=lane(pochaPoint,kuCrossLanePavers,.201)
  pocha.patch(0,3.71,-2.248,0,stone)
  pocha.patch(2.389,3.71,0,1.26,concrete)
  pocha.patch(-3.06,0,-2.248,11.09,concrete,.201,kuRoadAsphalt)
  pocha.stripe(-.211,-.094,-1.56,5.416,white)
  const arcade=lane(point25,kuCrossLanePavers,.201)
  arcade.patch(north25-.256,width25,-2.916,0,stone)
  arcade.patch(north25-.256,width25,-2.916,-2.752,curb,.213,kuRoadPaint)
  arcade.patch(north25,0,0,2.031,concrete,.198,kuRoadPaint)
  const [u25,d25]=pit25
  arcade.patch(u25-.55,u25+.55,d25-.429,d25+.429,curb,.224,kuRoadPaint)
  arcade.patch(u25-.48,u25+.48,d25-.376,d25+.376,new Color('#513926'),.232,kuRoadPaint)
  const pub=lane(point27,kuCrossLanePavers,.201)
  pub.patch(north27,width27,-2.561,0,stone)
  pub.patch(north27,width27,-2.561,-2.409,curb,.213,kuRoadPaint)
  pub.patch(0,2.18,-1.083,0,new Color('#807f7d'),.211,kuRoadPaint)
  const [treeU,treeD,pitWidth,pitDepth]=pit27
  pub.patch(treeU-pitWidth/2,treeU+pitWidth/2,treeD-pitDepth/2,treeD+pitDepth/2,curb,.222,kuRoadPaint)
  pub.patch(treeU-.332,treeU+.332,treeD-.364,treeD+.364,new Color('#534236'),.233,kuRoadPaint)
  const ice=lane(point31,kuCrossLanePavers,.201)
  ice.patch(-4.25,width31,-2.951,0,stone)
  ice.patch(-4.25,width31,-2.951,-2.799,curb,.213,kuRoadPaint)
  ice.patch(-4.25,0,0,depth31,new Color('#787473'),.198,kuRoadPaint)
  ice.patch(-4.25,0,-.28,0,new Color('#bc9c68'),.217,kuRoadPaint)
  drain(point31(-3.012,3.155))
  const cafe=lane(point35,kuCrossLanePavers,.201)
  cafe.patch(-3.588,width35,-3.241,0,stone)
  cafe.patch(-3.588,width35,-3.241,-3.089,curb,.213,kuRoadPaint)
  cafe.patch(-3.588,0,0,depth35,concrete,.198,kuRoadPaint)
  cafe.patch(width35,10.637,-2.333,depth35,concrete,.198,kuRoadPaint)
  cafe.patch(width35,10.637,-3.241,-2.333,stone)
  cafe.patch(.016,width35,-1.373,-1.246,concrete,.207,kuRoadPaint)
  const frank=lane(point37,kuCrossLanePavers,.202)
  frank.patch(-3.451,10.26,-3.372,0,stone)
  frank.patch(-3.451,10.26,-3.372,-3.192,curb,.21,kuRoadPaint)
  frank.patch(-3.451,0,0,9.43,concrete,.198,kuRoadPaint)
  frank.patch(0,10.234,-1.084,-.936,concrete,.208,kuRoadPaint)
  frank.patch(4.72,5.14,-2.979,-1.636,steel,.217,kuRoadPaint)
  for(let i=0;i<16;i++)frank.patch(4.744,5.113,-2.932+i*.078,-2.89+i*.078,iron,.221,kuRoadPaint)
  // The curved curb meets the north end of the surveyed zebra.
  const corner=lane(isaacPoint,kuCrossLanePavers,.201)
  corner.patch(.01,9.24,-3.441,0,stone)
  corner.patch(.01,9.24,-3.441,-3.256,curb,.21,kuRoadPaint)
  const arc=(t:number,r:number)=>isaacPoint(9.24+Math.sin(t)*r,-.04-Math.cos(t)*r)
  corner.patch(9.24,13.137,-4.184,-.04,chamsariGreen,.193,kuRoadPaint)
  corner.patch(12.642,13.137,-.04,2.608,chamsariGreen,.193,kuRoadPaint)
  for(let i=0;i<18;i++){
    const a=i*Math.PI/36,b=(i+1)*Math.PI/36
    draw([isaacPoint(9.24,-.04),arc(a,3.218),arc(b,3.218)],.201,stone,kuCrossLanePavers)
    for(const [lo,hi,tint,h] of [[3.218,3.401,curb,.21],[3.401,3.706,concrete,.208]] as const)
      draw([arc(a,lo),arc(a,hi),arc(b,hi),arc(b,lo)],h,tint,kuRoadPaint)
  }
  draw([isaacPoint(9.24,-.04),isaacPoint(12.64,-.04),isaacPoint(12.64,2.61),isaacPoint(11.844,2.61)],.2,stone,kuCrossLanePavers)
  corner.patch(12.451,12.64,-.04,2.61,curb,.211,kuRoadPaint)
  corner.patch(12.64,12.948,-.04,2.61,concrete,.208,kuRoadPaint)
  corner.patch(12.955,13.059,2.61,11.58,yellow,.223,kuRoadPaint)
  corner.patch(8.64,11.989,-1.648,-1.347,yellow,.222,kuTactileGuide)
  corner.patch(9.858,10.46,-2.555,-.745,yellow,.223,kuTactileDots)
  for(let i=0;i<5;i++){
    const u=9.237+i*.601
    const d=-3.052+[0,.301,.601,1.202,2.104][i]
    corner.patch(u,u+.601,d,d+.598,yellow,.224,kuTactileDots)
  }
  corner.patch(9.233,9.768,-2.342,-1.026,steel,.228,kuRoadPaint)
  for(let j=0;j<16;j++)corner.patch(9.283,9.718,-2.284+j*.076,-2.243+j*.076,iron,.231,kuRoadPaint)
  drain(isaacPoint(11.733,-.384))
  drain(isaacPoint(13.514,3.15))
  // The two dotted aprons follow the flared mouth, with no zebra across it.
  for(const side of [-1,1]){
    const xy=(a:number,d:number)=>fromAnam(side*a,d)
    draw([xy(2.69,28.25),xy(6.07,28.25),xy(6.07,30.76),xy(3.49,30.76),xy(2.69,29.89)],.209,concrete,kuAnamLanePavers)
    draw([xy(2.65,28.25),xy(2.78,28.25),xy(2.78,29.89),xy(2.65,29.89)],.213,curb,kuRoadPaint)
    draw([xy(2.65,29.89),xy(2.78,29.89),xy(3.56,30.67),xy(3.49,30.77)],.213,curb,kuRoadPaint)
    draw([xy(3.49,30.77),xy(3.56,30.67),xy(6.07,30.67),xy(6.07,30.77)],.213,curb,kuRoadPaint)
    for(let i=0;i<6;i++){
      const x=3.097+Math.max(0,i-2)*.216,d=28.656+i*.3
      draw([xy(x,d),xy(x+.302,d),xy(x+.302,d+.3),xy(x,d+.3)],.224,yellow,kuTactileDots)
    }
    draw([xy(3.392,29.252),xy(6.07,29.252),xy(6.07,29.552),xy(3.392,29.552)],.223,yellow,kuTactileGuide)
  }
  // The loading apron joins the tactile strip at the north-east corner.
  east.patch(4.137,13.046,27.339,29.245,new Color('#b8a795'),.202)
  east.patch(6.071,13.046,29.245,30.779,concrete,.209)
  east.patch(6.071,13.046,29.252,29.552,yellow,.223,kuTactileGuide)
  east.patch(6.071,13.046,30.669,30.779,curb,.213,kuRoadPaint)
  east.patch(2.62,4.137,18.87,28.244,new Color('#98918b'),.199)
  east.stripe(-2.213,-2.061,4.45,28.176)
  east.stripe(2.429,2.585,5.114,28.176)
  east.patch(-2.07,2.449,5.719,6.081,red,.206)
  east.diamond(-1.336,8.323,.722);east.diamond(.127,11.884,2.081);east.diamond(1.231,22.42,1.105)
  east.word('yeopsariNoEntry',.186,4.315,3.865,2.502,-1)
  east.arrow(8.326,-1,true)
  east.senior(13.322,.155)
  east.speed(19.611,.155)
  east.arrow(23.519,1)
  east.word('anamInward',.164,26.91,4.271,2.346)
  disk(fromAnam(.093,10.892),.493,.215,yellow)
  drain(fromAnam(.093,10.892))

  const north=lane(fromNorth,kuYeopsariPavers,.197)
  north.patch(-2.863,3.39,-.62,21.82,grey)
  north.patch(-2.681,3.14,4.694,5.02,red,.206)
  north.patch(3.39,offset86,start86,start86+length86,grey)
  north.patch(2.831,offset86,start86+length86-.092,start86+length86,red,.205)
  north.diamond(1.337,13.409,1.799)
  north.diamond(-.79,20.059,1.304)
  north.stripe(2.836,2.968,4.821,21.77)
  for(let d=4.7;d<21;d+=3.15)north.stripe(-2.714,-2.576,d,Math.min(d+1.873,21.82))
  north.speed(7.927)
  north.senior(11.712)
  north.boundary(17.913)
  drain(fromNorth(1.45,3.373))

  // The block pavement turns into a narrow asphalt service lane opposite the parking lot.
  const salmon=lane(toFork,kuYeopsariPavers,.196)
  const grill=lane(toGrill,kuYeopsariPavers,.195)
  const asphalt=new Color('#59585a')
  const neck=lane(toSpur,kuRoadAsphalt,.193)
  const service=lane(serviceLane,kuRoadAsphalt,.192)
  const end=forkLength
  salmon.patch(-3.014,3.391,-.32,end+.19,grey)
  grill.patch(-3.414,3.272,-.19,15.424,grey)
  salmon.stripe(-2.746,-2.61,.42,end-3.94)
  for(let d=.76;d<end;d+=3.514)salmon.stripe(2.679,2.811,d,Math.min(d+2.063,end))
  for(let d=.668;d<15;d+=3.514)grill.stripe(2.679,2.811,d,Math.min(d+2.063,15.412))
  grill.stripe(-2.756,-2.621,3.749,15.412)
  salmon.diamond(.93,5.363,1.615)
  salmon.diamond(-1.262,11.31,1.323)
  salmon.diamond(-.526,end-.824,2.716)
  grill.diamond(1.472,8.71,1.28)
  grill.diamond(-.98,13.672,1.889)
  drain(toFork(.472,end-4.211))
  drain(toSpur(-.726,4.435))
  neck.patch(-2.561,2.883,2.481,6.016,asphalt)
  service.patch(-2.572,2.664,-.072,34.24,asphalt)
  disk(serviceLane(0,0),2.617,.194,asphalt,kuRoadAsphalt)
  service.patch(2.349,3.217,7.192,21.947,concrete,.199,kuCrossLanePavers)
  service.patch(2.316,2.441,7.192,21.947,curb,.203,kuRoadPaint)
  service.patch(-2.462,-1.974,4.031,17.311,new Color('#787475'),.201)
  draw([toSpur(-2.393,3.449),[-489.098,643.591],[-481.783,645.788],serviceLane(-2.31,6.816),serviceLane(-2.31,0)],.198,concrete,kuCrossLanePavers)
  service.patch(-5.706,-2.465,9.941,21.882,concrete,.193,kuCrossLanePavers)
  const apron=lane(serviceLane,kuCrossLanePavers,.191)
  apron.patch(2.631,7.761,.742,13.922,grey)
  draw([toGrill(-2.84,2.843),toGrill(-2.84,7.42),serviceLane(7.761,.749),serviceLane(2.631,.749)],.19,grey,kuCrossLanePavers)
  // Yellow return lines wrap around the two kerb inlets.
  for(const [at,d,sign] of [[toFork,end-3.94,1],[toGrill,3.749,-1]] as const){
    const corner=lane(at,kuRoadPaint,.222)
    corner.patch(-2.543,-2.184,d-.712,d-.114,iron)
    for(let i=0;i<8;i++)corner.patch(-2.527,-2.205,d-.681+i*.073,d-.653+i*.073,steel,.224)
    const arc=(i:number,r:number)=>at(-3.427+r*Math.cos(i*Math.PI/16),d+sign*r*Math.sin(i*Math.PI/16))
    for(let i=0;i<8;i++)draw([arc(i,.677),arc(i,.812),arc(i+1,.812),arc(i+1,.677)],.221,yellow,kuRoadPaint)
  }

  service.patch(3.217,21.51,9.13,26.218,new Color('#8d898b'),.201)
  service.patch(3.217,20.157,20.888,26.083,grey,.206,kuCrossLanePavers)
  service.patch(6.613,20.157,9.238,14.527,grey,.206,kuCrossLanePavers)
  service.patch(16.686,20.157,9.238,14.527,new Color('#5299bf'),.209,kuCrossLanePavers)
  for(const u of [...lot49Stops.map(c=>c-1.393),20.14])service.stripe(u-.046,u+.046,20.888,26.083,white)
  for(const u of [6.613,9.365,11.821,14.277,16.686,20.14])service.stripe(u-.046,u+.046,9.238,14.527,white)
  service.stripe(3.394,20.191,20.84,20.935,white)
  service.stripe(6.572,20.191,14.48,14.576,white)
  service.patch(2.573,21.587,30.222,32.682,concrete,.206,kuCrossLanePavers)
  service.patch(2.573,3.226,25.982,30.222,concrete,.196,kuCrossLanePavers)
  for(const [u,d] of [[2.977,32.161],[2.115,31.878],[1.256,31.582]])drain(serviceLane(u,d))
  service.patch(-38.8,-22.192,32.73,35.937,new Color('#c8bba9'),.194,kuCrossLanePavers)
  service.patch(-22.192,-4.891,32.232,35.937,new Color('#c8bba9'),.194,kuCrossLanePavers)
  service.patch(-4.897,-2.571,22.385,32.25,concrete,.197,kuCrossLanePavers)
  service.patch(-38.8,-4.891,35.936,36.093,curb,.196,kuRoadPaint)
  service.patch(-38.8,-4.891,34.154,35.936,new Color('#859081'),.201,kuCrossLanePavers)
  service.patch(-38.8,-4.891,34.489,34.796,yellow,.218,kuTactileGuide)
  for(const u of pits87){
    service.patch(u-.542,u+.542,35.085,36.063,curb,.212,kuRoadPaint)
    service.patch(u-.471,u+.471,35.154,35.992,new Color('#544536'),.216,kuRoadPaint)
    for(let i=0;i<13;i++){
      const v=u-.431+i*.068
      service.patch(v,v+.026,35.164,35.985,iron,.222,kuRoadPaint)
    }
  }
  for(const u of [-10.481,-8.748])drain(serviceLane(u,33.992))
  service.patch(-12.672,-12.24,33.337,33.853,iron,.221,kuRoadPaint)
  for(let i=0;i<7;i++)service.patch(-12.644+i*.057,-12.621+i*.057,33.36,33.832,steel,.225,kuRoadPaint)
  // Wheelchair stencil, facing the aisle.
  const mark=(x:number,y:number)=>serviceLane(18.42+x,11.992+y)
  disk(mark(-.212,-.904),.181,.222,white)
  const wheel=(i:number,r:number)=>mark(-.18+r*Math.cos(i*.21),.271+r*Math.sin(i*.21))
  for(let i=1;i<22;i++)draw([wheel(i,.631),wheel(i,.487),wheel(i+1,.487),wheel(i+1,.631)],.222,white,kuRoadPaint)
  const stroke=(x:number,y:number,a:number,b:number)=>{
    const t=.074/Math.hypot(x-a,y-b),du=(y-b)*t,dv=(a-x)*t
    draw([mark(x+du,y+dv),mark(x-du,y-dv),mark(a-du,b-dv),mark(a+du,b+dv)],.222,white,kuRoadPaint)
  }
  stroke(-.203,-.719,-.096,.102);stroke(-.176,-.392,.398,-.392)
  stroke(-.164,.053,.454,.053);stroke(.396,.017,.703,.698);stroke(.639,.658,.887,.552)
  for(const [u,d] of [[3.658,14.868],[9.912,20.419]]){
    service.patch(u-.294,u+.294,d-.23,d+.23,iron,.223,kuRoadPaint)
    for(let i=0;i<10;i++)service.patch(u-.271+i*.055,u-.253+i*.055,d-.216,d+.216,steel,.225,kuRoadPaint)
  }

  draw([[-409,502],[-392,502],[-392,523],[-419,523],[-414,514]],.195,new Color('#b3a998'),kuRoadAsphalt)
  const fork=lane((u,d)=>[-428.2+.826*u-.563*d,532.1+.563*u+.826*d],kuAnamLanePavers,.193)
  fork.patch(-2.73,2.73,-7.6,48.4,grey)
  for(let d=-7;d<47;d+=4.5)fork.stripe(-2.56,-2.43,d,d+2.45)
  const west=lane(fromWest,kuCrossLanePavers,.193)
  west.patch(-2.789,2.781,0,21.199,grey)
  west.patch(-2.762,2.735,5.43,5.846,red,.204)
  west.diamond(.138,7.729,1.873);west.diamond(-1.038,15.777,1.625)
  west.stripe(2.504,2.628,3.862,20.985)
  for(let d=4.7;d<20;d+=4.29)west.stripe(-2.569,-2.43,d,Math.min(d+2.712,20.99))
  west.arrow(8.895,-1,true)
  west.senior(13.036)
  west.boundary(19.121)
  disk(hub,3.173,.201,grey,kuCrossLanePavers)
  disk(hub,2.313,.209,red,kuCrossLanePavers)
  disk(hub,1.296,.211,iron);disk(hub,1.254,.213,new Color('#62666c'))
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    function radial(r:number,b:number):Point{return [hub[0]+r*Math.cos(b),hub[1]+r*Math.sin(b)]}
    draw([radial(.32,a-.168),radial(1.202,a-.214),radial(1.229,a),radial(1.202,a+.214),radial(.32,a+.168)],.215,steel,kuRoadPaint)
  }
  disk(hub,.316,.217,iron);disk(hub,.287,.219,steel)
  drain(fromAnam(-.839,1.829))
}
