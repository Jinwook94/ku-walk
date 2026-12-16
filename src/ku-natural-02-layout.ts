// Clockwise in map coordinates. First edge is the surveyed street wall.
// Rear depths and the houses behind the printing alley are estimates.
export type Point=[number,number]
type Lot={ring:Point[],floors:number,finish:string,shop:string,trim:string}
export const lots:Lot[]=[]
function lot(ring:Point[],floors:number,finish:string,shop='',trim='#36393a'){
  lots.push({ring,floors,finish,shop,trim})
}
function row(a:Point,b:Point,d:number,f:number,c:string,s='',trim?:string){
  const dx=b[0]-a[0],dz=b[1]-a[1],k=d/Math.hypot(dx,dz)
  const back=([x,z]:Point):Point=>[x-dz*k,z+dx*k]
  lot([a,b,back(b),back(a)],f,c,s,trim)
}
const brick='#935f51',red='#a96751',cream='#d4c8b7',grey='#aca9a4'
// Western cul-de-sac and the staggered houses (#841–846).
row([-642.4,723.7],[-633,730.9],7,3,brick)
row([-632.2,714.8],[-625,719.1],5.8,2,cream)
// Zone 03 retires #843 for the corner. Keep only its rear neighbour.
row([-628,729],[-630.5,732.5],3,3,grey)
row([-607.8,714.5],[-611.3,720.7],9.4,3,cream,'front','#f1eadb')
row([-611.55,721.1],[-615.1,726.8],9.1,3,'#bfb39e','서병장','#ece6da')
row([-615.5,727.35],[-620.1,734.6],7.6,4,brick,'front')
// Keep #846 unsigned. Map POIs 73-15 and 73-14 face each other further west.
row([-606.5,694.4],[-601.6,697.52],6.5,3,brick,'front')
row([-612.9,689.6],[-609.35,692.15],8.1,2,'#b5afa3','이공무지개문화사','#eeeae0')
row([-628,691],[-621.6,688],9,4,cream)
row([-621,701],[-613,699.8],7,3,red)
row([-631,703],[-623,703],8,3,grey)
row([-620,682],[-613,680],4.6,2,brick)
lot([[-603.5,689.3],[-605.3,684.6],[-600,681.6],[-597.8,692.5]],3,cream,'다정문화사','#e4e0d7')
// The lease frontage ends before the sightline to the noodle shop (Rc1).
lot([[-596.25,693.55],[-597.7,692.15],[-599.6,681.2],[-591.6,682]],3,brick,'lease','#b7b5af')
// Rc1, Rc2 and Qh7. Cut the noodle shop corner across the two sightlines.
lot([[-600.9,698.65],[-596.7,700.85],[-600.35,706],[-604.95,703.5]],1,'#c4b8ad','이공 辛 냉면','#822c2d')
row([-602.15,706.2],[-605.85,712.1],5.5,3,'#a87554','오바케돈부리','#2f2927')
row([-606.1,712.4],[-607.25,714.23],4.7,1,grey,'shutter')
// East side of 22-gil, then the north side towards Anam-ro.
row([-587.15,690.7],[-585.3,683.7],8.1,3,'#313842','glass')
lot([[-586.95,701.8],[-589.3,699.7],[-584.8,696.9],[-580.9,696.5],[-581.45,700]],1,'#eee6df','매머드커피','#262630')
lot([[-580.4,707],[-586.95,702.05],[-580.8,700.1],[-575,699]],1,cream,'front','#ae2c42')
lot([[-561,722.9],[-571.8,714.1],[-565.5,706],[-556.3,710],[-556.3,721]],5,'#dedcda')
row([-572,713.95],[-576.5,710.35],8,3,grey)
// The brick nose has a short diagonal print shop and a long blind west wall.
lot([[-592.45,705.2],[-588.4,708.55],[-592.8,717.8],[-599.1,715.95]],3,brick,'kt','#ebe8df')
lot([[-588.25,708.7],[-583.8,712.3],[-587.7,719.5],[-592.5,717.9]],2,'#c6a797','front','#e6c4b8')
lot([[-583.6,712.5],[-575.4,719.1],[-578.8,723.15],[-587.4,719.65]],2,'#39414a','front')
lot([[-575.1,719.35],[-566.8,726.1],[-570.1,730.2],[-578.55,723.4]],4,'#bbb7ae','front','#edbb28')
row([-566.55,726.3],[-562.4,729.65],3.8,2,red,'shutter')
lot([[-604.2,724.15],[-599.3,716.3],[-592.7,718.2],[-591,724.5],[-596,728.9]],4,'#b7afa2','NOCHUN TACO','#eadfd2')
row([-609.85,733.15],[-604.45,724.55],9.5,4,'#c8b9ae','신의주 부대찌개','#e0d4c1')
lot([[-611.9,736.1],[-610.1,733.55],[-601.7,739.2],[-602,740]],4,cream,"shutter")

export const trees=[[-583.9,682.15,5.7],[-581.9,681.9,3.6],[-599.1,693.15,6.4],[-616.1,687.25,6.9],[-625,700,7],[-626.5,726,5.3]]
export const poles:Point[]=[[-586.8,695.5],[-596.19,700.82],[-599.4,715.15],[-607.2,717.05],[-612.85,735.45],[-579.3,708.55],[-566.9,718.65]]
const origins=new Set(['-642.4,723.7','-625,719.1','-607.8,714.5','-618.5,729.7','-598.5,699.5','-583.2,719','-579.9,726.4'])
export function replaced(r:number[]){return origins.has(r[0]+','+r[1])}
export function blocks(x:number,z:number,y:number,r:number){
  if(x< -649||x> -554||z<678||z>744)return false
  if(x> -585.3-r&&x< -580+r&&Math.abs(z-683.06)<r+.21)return true
  if(z>680.4-r&&z<687.2+r&&Math.abs(x+612+(687.2-z)*.9/6.8)<r+.14)return true
  if(trees.some(([u,v])=>Math.hypot(x-u,z-v)<r+.16))return true
  if(poles.some(([u,v])=>Math.hypot(x-u,z-v)<r+.15))return true
  return lots.some(({ring})=>ring.every(([u,v],i)=>{
    const [a,b]=ring[(i+1)%ring.length],dx=a-u,dz=b-v
    return dx*(z-v)-dz*(x-u)>-(r+.12)*Math.hypot(dx,dz)
  }))
}
