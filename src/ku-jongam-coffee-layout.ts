import type { ShopFront, ShopPlan } from './naks-shop-layout'

export const kuJongamCoffee = '스타벅스'
export const kuJongamCoffeeFloor = 23.64
export const kuJongamCoffeeUpper = 27.71
export const kuJongamCoffeeDoor = [49.503,-243.44] as const
export const kuJongamCoffeeDoorHalf = 1.11
const sx = .2/Math.hypot(.2,26.1), sz = -26.1/Math.hypot(.2,26.1)

export function kuJongamCoffeePoint(u:number,d:number):[number,number] {
  return [kuJongamCoffeeDoor[0]+u*sx+d*sz,kuJongamCoffeeDoor[1]+u*sz-d*sx]
}

function local(x:number,z:number):[number,number] {
  const dx=x-kuJongamCoffeeDoor[0],dz=z-kuJongamCoffeeDoor[1]
  return [dx*sx+dz*sz,dx*sz-dz*sx]
}

export const kuJongamCoffeeView = [...kuJongamCoffeePoint(-2.7,-21.8),-1.70] as const
export const kuJongamCoffeeDoorView = [...kuJongamCoffeePoint(0,-3.52),-1.578] as const
export const kuJongamCoffeeDriveView = [56.5,-254.8,-1.532] as const

export const kuJongamCoffeeCounter = {left:.99,right:4.28,near:3.58,far:5.42}
export const kuJongamCoffeeDisplay = {left:-2.78,right:-1.56,near:3.93,far:5.30}
export const kuJongamTables = [
  {u:-9.25,d:4.28},{u:-7.36,d:4.22},{u:-5.42,d:4.28},
  {u:-2.32,d:2.57},{u:2.85,d:1.43},
] as const
export const kuJongamTablesUpper = [
  {u:-11.05,d:3.77},{u:-8.85,d:4.13},{u:-6.76,d:4.14},{u:-4.56,d:4.22},
  {u:-1.98,d:1.96},{u:.07,d:1.92},{u:2.59,d:1.58},{u:4.48,d:1.74},
  {u:6.55,d:3.43},{u:8.63,d:3.48},{u:10.64,d:2.44},
] as const
export const kuJongamCoffeeStairs = {left:-10.4,right:-3.68,near:.76,far:2.39,treads:23} as const
const stairBorder = .057
const plan:ShopPlan={
  left:-12.93,right:5.95,depth:5.48,floor:0,soffit:3.60,
  doorLeft:-kuJongamCoffeeDoorHalf,doorRight:kuJongamCoffeeDoorHalf,
  obstacles:[kuJongamCoffeeCounter,kuJongamCoffeeDisplay,...kuJongamTables.map(({u,d})=>({
    left:u-.65,right:u+.65,near:d-.45,far:d+.45,
  }))],
}

export function kuJongamCoffeeFront(name:string):ShopFront|undefined {
  if(name!==kuJongamCoffee) return
  const [x,z]=kuJongamCoffeeDoor
  return {name,x,z,ax:sx,az:sz,width:1,base:kuJongamCoffeeFloor,plan}
}

export const kuJongamDrivePath = [
  [59,-254.95],[49.59,-254.58],[46.84,-254.56],[44.60,-253.75],[43.06,-251.60],
  [42.30,-248.34],[41.96,-245.98],[42.13,-240.11],[42.39,-234.15],
  [42.51,-229.57],[45.00,-227.34],[48.42,-226.73],[55.76,-226.78],[61.6,-226.98],
] as const

export function kuJongamDrivePassage(x:number,z:number,y:number,radius:number,headroom:number) {
  if (x<38 || x>51 || z< -259.4 || z> -228.5 || y+headroom>kuJongamCoffeeUpper-.24) return false
  return kuJongamDrivePath.some(([a,b],i)=>{
    if (i===0) return false
    const [u,v]=kuJongamDrivePath[i-1]
    const dx=a-u,dz=b-v
    const t=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
    return Math.hypot(x-u-t*dx,z-v-t*dz)<2.30-radius
  })
}

const step = (kuJongamCoffeeUpper-kuJongamCoffeeFloor)/kuJongamCoffeeStairs.treads
export function kuJongamStairY(u:number) {
  const {left,right,treads}=kuJongamCoffeeStairs
  const steps=Math.max(0,Math.min(treads,Math.ceil((u-left)/(right-left)*treads)))
  return kuJongamCoffeeFloor+step*steps
}

export function kuJongamCoffeeHeight(x:number,z:number,y:number) {
  if (x<42 || x>49.65 || z< -255.45 || z> -230.15) return
  const [u,d]=local(x,z)
  const {left,right,near,far}=kuJongamCoffeeStairs
  if (u>=left-.03 && u<=right+.04 && d>=near && d<=far) {
    const stepY=kuJongamStairY(u)
    if(Math.abs(stepY-y)<.62) return stepY
    return
  }
  if (y>=kuJongamCoffeeUpper-.64 && u>-12.75 && u<11.55 && d>.19 && d<6.30) return kuJongamCoffeeUpper
}

export function kuJongamCoffeeUpperPassage(x:number,z:number,y:number,radius:number,headroom:number) {
  if (x<42 || x>49.65 || z< -255.45 || z> -230.15) return false
  const [u,d]=local(x,z)
  const {left,right,near,far}=kuJongamCoffeeStairs
  if (u>left-.24 && u<right+.20 && d>near+radius+stairBorder && d<far-radius-stairBorder &&
      Math.abs(y-kuJongamStairY(u))<.59) return true
  if (y<kuJongamCoffeeUpper-.63 || y+headroom>kuJongamCoffeeUpper+3.29 ||
      u-radius< -12.76 || u+radius>11.56 || d-radius<.18 || d+radius>6.30) return false
  if (u+radius>left && u-radius<right && d+radius>near && d-radius<far) return false
  return !kuJongamTablesUpper.some(table=>Math.abs(u-table.u)<radius+.64 && Math.abs(d-table.d)<radius+.43)
}

export const kuJongamCoffeeLabels = [
  {text:'STARBUCKS',background:'transparent',ink:'#f4f1e8',width:5.27,height:.57},
  {text:'DRIVE THRU',background:'#363936',ink:'#f4f2e9',width:1.20,height:.31},
  {text:'진입 높이 제한',caption:'DRIVE THRU',background:'#286349',ink:'#e9f0e6',width:1.64,height:.33},
  {text:'COFFEE',caption:'ESPRESSO · BREWED',background:'#292b26',ink:'#fff0dc',width:1.05,height:.50},
  {text:'BEVERAGES',caption:'TEA · COLD BREW',background:'#292b26',ink:'#fff0dc',width:1.05,height:.50},
  {text:'FOOD',caption:'BAKERY · SANDWICHES',background:'#292b26',ink:'#fff0dc',width:1.05,height:.50},
] as const
