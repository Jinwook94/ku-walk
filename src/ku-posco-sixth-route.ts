import { businessFloors, businessY, routeFits, type RouteRect } from './ku-business-route'
import { hyundaiLevels, hyundaiSections } from './ku-hyundai-layout'

export const poscoSixth='LG-POSCO경영관 6층'
export const poscoUpperStair='LG-POSCO경영관 5·6층 계단'
export const poscoHall='안영일홀 · 쿠쿠홀'
export const poscoSixthY=hyundaiLevels[6]
export const banquetDoors=[209.1,220.3]
export const banquetTables=[206.3,211.9,217.5,223.1].flatMap(u=>[43.5,49.8,56.1].map(v=>({u,v})))
export const poscoUpperPlan={
  stair:[189.35,66.92,201.65,70.62],
  aisle:[198.7,62.84,274.82,66.24],
  wing:[271.72,66.24,274.82,85.4],
  hall:[203.55,40.6,226.7,62.84],
} as const
const {stair,aisle,wing,hall}=poscoUpperPlan
export const stepStart=191.7,stepEnd=198.7
export const upperStepY=(u:number)=>businessY.upper+(poscoSixthY-businessY.upper)*Math.max(0,Math.min(1,(u-stepStart)/(stepEnd-stepStart)))
const rooms:RouteRect[]=[stair,aisle,wing,hall,[189.35,66.15,191.7,66.92],[198.7,66.24,201.65,66.92],[271.72,85.4,274.82,86.3]]

export function walkPoscoSixth(u:number,v:number,y:number,section:string,oldV:number){
  const lowDoor=u>189.64 && u<191.41
  const highDoor=Math.abs(u-273.27)<.81
  const active=section===poscoSixth || section===poscoUpperStair || section===poscoHall
  if(!active){
    if(section===businessFloors.upper){
      if(!lowDoor || v<66.62 || v>67.4 || Math.abs(y-businessY.upper)>.34)return
    }else if(section===hyundaiSections[6]){
      if(!highDoor || v>85.84 || v<85.22 || Math.abs(y-poscoSixthY)>.34)return
    }else return
  }
  if(active && lowDoor && v<66.62 && oldV>=66.62)return {section:businessFloors.upper,y:businessY.upper}
  if(active && highDoor && v>85.84 && oldV<=85.84)return {section:hyundaiSections[6],y:poscoSixthY}
  if(!routeFits(u,v,rooms))return false
  if(u<stepEnd && v<67.18 && !lowDoor)return false
  if(v>84.9 && !highDoor)return false
  if(Math.abs(v-62.84)<.32 && u>203 && u<227 && !banquetDoors.some(x=>Math.abs(u-x)<.96))return false
  if(v<62.84){
    if(banquetTables.some(t=>Math.hypot(u-t.u,v-t.v)<1.82))return false
    return {section:poscoHall,y:poscoSixthY}
  }
  if(u<201.65 && v>66.24)return {section:poscoUpperStair,y:upperStepY(u)}
  if((Math.abs(u-259.7)<.34 || Math.abs(u-262.32)<.34) && Math.abs(v-64.54)>.81)return false
  return {section:poscoSixth,y:poscoSixthY}
}
