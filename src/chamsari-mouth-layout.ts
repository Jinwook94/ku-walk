import {Color} from 'three'
import {kuAnamGranitePavers,kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers,kuTactileDots} from './ku-street-materials'

type Point=[number,number]
export const exitAxis=(z:number)=>-534.2+(z-741.6)*2.5/64
export const exitSupports:Point[]=[[-539.45,732.17],[-529.88,732.17]]
export const exitPosts:Point[]=[]
for(const z of [710.3,714.7,719.1,723.5,727.9]){
  exitPosts.push([exitAxis(z)-3.68,z],[exitAxis(z)+3.58,z])
}
export function exitBlocks(x:number,z:number,r:number){
  if(z<709-r||z>733+r||x< -541-r||x> -528+r)return false
  return exitPosts.some(([a,b])=>Math.hypot(x-a,z-b)<.091+r)||
    exitSupports.some(([a,b])=>Math.hypot(x-a,z-b)<.156+r)
}
export const exitCrossing=(r:number[])=>r[0]===-535.58 && r[1]===737.63

export function exitPaving(draw:(points:Point[],lift:number,color:Color,kind:number)=>void){
  const stone=new Color('#a6a39b'),brick=new Color('#a36554'),yellow=new Color('#e1aa36')
  const asphalt=new Color('#85868b'),stripe=new Color('#efece2'),curb=new Color('#ccc7be')
  function patch(x:number,z:number,a:number,b:number,lift:number,tint:Color,kind:number){
    draw([[x,z],[a,z],[a,b],[x,b]],lift,tint,kind)
  }
  draw([[-542.94,645.28],[-539.83,645.28],[-539.42,656.35],[-542.94,656.35]],.19,stone,kuAnamGranitePavers)
  draw([[-542.94,656.35],[-539.42,656.35],[-538.88,674.84],[-542.94,674.84]],.19,stone,kuAnamGranitePavers)
  draw([[-542.94,669.48],[-542.94,672.94],[-546.4,672.94]],.19,stone,kuAnamGranitePavers)
  patch(-561.5,672.94,-542.94,674.84,.19,stone,kuAnamGranitePavers)
  patch(-541.34,667.9,-540.99,672.87,.209,yellow,kuTactileDots)
  patch(-542.98,671.77,-539.67,672.12,.21,yellow,kuTactileDots)
  draw([[-537.26,600.45],[-536.55,599.94],[-529.79,599.94],[-529.79,616.63],[-536.74,616.63]],.193,stone,kuAnamGranitePavers)
  draw([[-529.79,599.94],[-515.24,599.11],[-515.24,601.29],[-529.79,601.29]],.193,stone,kuAnamGranitePavers)
  patch(-529.79,615.84,-528.92,616.63,.194,stone,kuAnamGranitePavers)
  draw([[-520.5,592.5],[-502.6,591],[-502.6,593.14],[-520.5,593.69]],.108,stone,kuAnamGranitePavers)
  patch(-519.88,581.56,-515.7,592.46,.094,asphalt,kuRoadAsphalt)
  draw([[-515.24,599.11],[-499.5,598.64],[-499.5,601.55],[-515.24,601.55]],.113,stone,kuAnamGranitePavers)
  // Narrow walk from the restaurant toward the corner ice chests.
  draw([[-476.94,589.84],[-473,592.06],[-473.86,593.58],[-476.94,593.58]],.114,stone,kuAnamGranitePavers)
  draw([[-477.41,591.26],[-475.65,592.38],[-475.71,592.48],[-477.47,591.36]],.125,new Color('#d9aa43'),kuRoadPaint)
  // Resurface the triangular gaps between imported square sidewalk ends and chamfered shops.
  draw([[-487.44,587.99],[-485.63,587.99],[-481.32,592.52],[-481.32,593.48],[-487.44,593.48]],.216,asphalt,kuRoadAsphalt)
  draw([[-496.02,598.56],[-491.78,598.56],[-491.78,602.98],[-492.97,602.98],[-496.02,599.74]],.188,asphalt,kuRoadAsphalt)
  const edge39=new Color('#d1a642')
  patch(-486.61,582.51,-486.49,584.93,.219,edge39,kuRoadPaint)
  patch(-486.61,585.78,-486.49,588.03,.219,edge39,kuRoadPaint)
  patch(-481.98,592.91,-479.07,593.036,.219,edge39,kuRoadPaint)
  patch(-478.21,592.91,-476.9,593.036,.219,edge39,kuRoadPaint)
  // Yellow edge line turns with the arcade step, leaving the opening clear.
  const line=new Color('#dbab42')
  patch(-502.58,598.31,-495.37,598.427,.201,line,kuRoadPaint)
  draw([[-495.37,598.31],[-491.711,601.97],[-491.828,602.017],[-495.416,598.427]],.201,line,kuRoadPaint)
  patch(-501.14,627.33,-493.85,640.001,.11,stone,kuAnamGranitePavers)
  for(let i=0;i<=4;i++)patch(-500.61,629.13+i*2.505,-495.177,629.211+i*2.505,.127,stripe,kuRoadPaint)
  patch(-501.21,612.08,-492.82,617.94,.095,asphalt,kuRoadAsphalt)
  patch(-492.815,617.95,-491.973,627.36,.113,stone,kuAnamGranitePavers)
  for(let z=612.31;z<618;z+=1.417)patch(-491.886,z,-491.744,z+.869,.201,line,kuRoadPaint)
  patch(-491.886,618.04,-491.744,626.941,.201,line,kuRoadPaint)
  draw([[-491.886,626.941],[-491.744,626.941],[-492.531,628.218],[-492.639,628.118]],.201,line,kuRoadPaint)
  patch(-491.828,601.97,-491.711,612.09,.201,line,kuRoadPaint)
  patch(-535.09,600.98,-534.69,605.52,.207,yellow,kuTactileDots)
  patch(-535.08,601.21,-532.37,601.59,.209,yellow,kuTactileDots)
  patch(-535.54,600.55,-534.23,601.25,.211,yellow,kuTactileDots)
  draw([[-536.74,616.63],[-528.92,616.63],[-528.92,630.52],[-536.28,630.52]],.193,stone,kuAnamGranitePavers)
  draw([[-536.28,630.52],[-528.52,630.52],[-528.52,654.4],[-535.45,654.4]],.193,stone,kuAnamGranitePavers)
  // Corner of 55: a diagonal threshold followed by the long south-facing shop windows.
  draw([[-535.45,654.4],[-529.6,654.4],[-529.6,674.08],[-534.78,674.08]],.193,stone,kuAnamGranitePavers)
  draw([[-529.6,669.5],[-526.5,672.6],[-529.6,672.6]],.19,stone,kuAnamGranitePavers)
  draw([[-529.6,672.6],[-508.8,672.6],[-508.8,675.08],[-529.6,675.73]],.191,stone,kuAnamGranitePavers)
  patch(-532.79,667.9,-532.46,672.72,.206,yellow,kuTactileDots)
  patch(-533.65,670.87,-530.09,671.21,.208,yellow,kuTactileDots)
  patch(-533.43,672.56,-531.91,673.06,.209,yellow,kuTactileDots)
  draw([[-542.48,680.49],[exitAxis(680.49)-2.03,680.49],[exitAxis(708.24)-2.03,708.24],[-542.48,708.24]],.192,stone,kuAnamGranitePavers)
  patch(-556,680.49,-542.48,683.3,.188,stone,kuAnamGranitePavers)
  draw([[-542.48,683.3],[-542.48,685.7],[-544.88,683.3]],.188,stone,kuAnamGranitePavers)
  patch(-540.61,680.57,-540.22,685.74,.207,yellow,kuTactileDots)
  patch(-542.01,682.04,-539.03,682.43,.213,yellow,kuTactileDots)
  // Continue the paved apron past the bus stop to the chamfer at the CU junction.
  draw([[exitAxis(681.37)+2.03,681.37],[-527.5,681.37],[-527.5,708.24],
    [exitAxis(708.24)+2.03,708.24]],.192,stone,kuAnamGranitePavers)
  patch(-527.5,681.37,-510.4,684,.187,stone,kuAnamGranitePavers)
  draw([[-527.5,684],[-524.4,684],[-527.5,687.1]],.187,stone,kuAnamGranitePavers)
  patch(-531.29,695.68,-530.91,708.2,.206,yellow,kuTactileDots)
  patch(-531.29,698.01,-529.41,698.48,.21,yellow,kuTactileDots)
  for(const side of [-1,1]){
    const edge=(z:number,w:number):Point=>[exitAxis(z)+side*w,z]
    const outer=side<0?-541.7:-528.7
    draw([edge(708.24,2.01),edge(731.21,2.01),[outer,731.21],[outer,708.24]],.192,stone,kuAnamGranitePavers)
    draw([edge(708.24,1.91),edge(731.21,1.91),edge(731.21,2.06),edge(708.24,2.06)],.202,curb,kuRoadPaint)
    const x=side<0?-555.9:-510.1
    const start=side<0?730.1:731.2
    patch(Math.min(outer,x),start,Math.max(outer,x),735.93,.12,stone,kuAnamGranitePavers)
    patch(Math.min(outer,x),start,Math.max(outer,x),start+.84,.129,brick,kuSidewalkPavers)
    const inner=exitAxis(731.21)+side*2.01
    draw([[outer,731.21],[inner,731.21],[inner+side*.58,735.93],[outer,735.93]],.193,stone,kuAnamGranitePavers)
    const a=inner+side*1.72
    patch(a-.16,731.44,a+.16,735.82,.21,yellow,kuTactileDots)
    patch(Math.min(a,x),733.65,Math.max(a,x),733.96,.211,yellow,kuTactileDots)
    patch(Math.min(a,inner+side*.53),733.46,Math.max(a,inner+side*.53),734.17,.218,yellow,kuTactileDots)
  }
  // The imported zebra extends over the eastern sidewalk. Centre its five
  // stripes on the actual one-way carriageway, allowing for the curb flare.
  const m=exitAxis(734.6)
  draw([[m-2,731.21],[m+2,731.21],[m+2.7,736.08],[m-2.7,736.08]],.207,asphalt,kuRoadAsphalt)
  for(let i=-2;i<=2;i++)patch(m+i*.94-.246,733.05,m+i*.94+.246,735.96,.228,stripe,kuRoadPaint)
  for(const x of [-541.67,-528.65])patch(x-.21,733.47,x+.21,734.16,.221,yellow,kuTactileDots)
}
