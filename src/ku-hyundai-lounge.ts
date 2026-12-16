import type { Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'

// The published 2F photograph looks down the aisle between the sofas and the
// study counter. Coordinates within the glazed return are a placement estimate.
export const loungeSeats=[293.04,296.34]
export const loungeRows=[87.36,88.19,89.02,89.85,90.68,91.51]
export const loungeTables=[87.89,89.44,90.99]
export const loungeStools=[288.42,290.55]
export const loungeSides=[286.64,298.37]

export function studentLoungeBlocks(u:number,v:number){
  if(u<286.26 || u>298.8 || v>94.43)return false
  if(v<94.28 && loungeSides.some(x=>Math.abs(u-x)<.34))return true
  if(v>93.46 && (u<288.42 || u>297.84))return true
  if(v>86.42 && v<92.43 && loungeSeats.some(x=>Math.abs(u-x)<.72))return true
  if(Math.abs(u-294.69)<.71 && loungeTables.some(z=>Math.abs(v-z)<.86))return true
  if(Math.abs(u-289.48)<.86 && v>86.43 && v<92.69)return true
  if(loungeStools.some(x=>Math.abs(u-x)<.53) && loungeRows.some(z=>Math.abs(v-z)<.54))return true
  return u>297.38 && v>86.23 && v<92.76
}

export function addStudentLounge(f:MetroFixtures,y:number,top:number,m:{
  shell:Material, dark:Material, leather:Material, edge:Material, metal:Material,
  panel:Material, glass:Material, tint:Material, light:Material, shade:Material,
}) {
  const box=(material:Material,u:number,v:number,h:number,w:number,d:number,t:number)=>
    f.box(material,u,y+h,-v,w,t,d)
  const height=top-y-.32
  box(m.tint,292.5,85.553,height/2,11.72,.02,height)
  for(let i=0;i<=6;i++)box(m.metal,286.65+i*1.95,85.59,height/2,.051,.076,height)
  for(const h of [.13,height-.47])box(m.metal,292.5,85.59,h,11.72,.086,.061)
  for(const u of loungeSides){
    const side=u<290?1:-1
    box(m.panel,u,89.83,height/2,.09,8.72,height)
    box(m.glass,u+side*.064,89.83,height/2,.022,8.72,height)
    for(let j=0;j<7;j++)box(m.shell,u+side*.08,85.56+j*1.42,height/2,.02,.024,height)
    box(m.edge,u+side*.083,89.83,.048,.03,8.72,.09)
    box(m.shell,u+side*.12,93.94,height/2,.37,.48,height)
    box(m.shell,u+side*.22,89.84,height-.155,.48,8.77,.31)
    box(m.light,u+side*.405,89.8,height-.316,.082,8.4,.014)
  }
  box(m.shell,287.48,93.94,height/2,1.45,.48,height)
  box(m.shell,292.51,93.94,height-.14,11.52,.48,.28)
  for(const u of [289.49,293.18,296.37]){
    box(m.shell,u,89.82,height-.094,.58,8.24,.18)
    box(m.edge,u,89.82,height-.19,.053,8.15,.016)
    for(let j=0;j<6;j++)box(m.light,u,86.47+j*1.34,height-.21,.21,.52,.038)
  }
  // Low black leather modules with separate arms, piping and a recessed plinth.
  for(const u of loungeSeats){
    const side=u>294?1:-1
    box(m.shade,u,89.44,.009,1.14,5.31,.006)
    box(m.dark,u,89.44,.115,.78,4.98,.19)
    for(const v of loungeRows){
      box(m.leather,u,v,.252,.91,.817,.197)
      box(m.edge,u-side*.08,v,.349,.77,.805,.028)
      box(m.leather,u-side*.08,v,.408,.76,.803,.096)
      box(m.leather,u+side*.348,v,.584,.223,.812,.536)
      box(m.leather,u+side*.218,v,.645,.053,.779,.37)
      box(m.edge,u+side*.347,v,.852,.21,.803,.012)
    }
    for(const v of [86.88,92])box(m.leather,u,v,.402,.94,.149,.54)
  }
  for(const v of loungeTables){
    box(m.shade,294.69,v,.009,1.13,1.44,.006)
    box(m.dark,294.69,v,.17,.76,1.08,.32)
    box(m.edge,294.69,v,.353,.9,1.24,.063)
    box(m.leather,294.69,v,.393,.894,1.237,.025)
  }
  box(m.shade,289.48,89.53,.009,2.82,5.52,.006)
  box(m.shell,289.48,89.53,1.021,1.24,5.68,.085)
  for(const v of [86.74,92.32])box(m.shell,289.48,v,.503,1.24,.096,1.005)
  for(const v of loungeTables)box(m.metal,289.48,v,1.069,.16,.31,.012)
  for(const u of loungeStools)for(const v of loungeRows){
    const side=u>289?1:-1
    box(m.leather,u,v,.713,.47,.48,.061)
    box(m.leather,u+side*.221,v,.954,.047,.48,.46)
    for(const dx of [-.19,.19])for(const dz of [-.196,.196])
      box(m.dark,u+dx,v+dz,.35,.031,.031,.7)
    box(m.metal,u-side*.19,v,.272,.032,.42,.034)
  }
  box(m.shell,297.98,89.49,.81,.64,5.98,.07)
  for(const v of [86.55,92.43])box(m.shell,297.98,v,.394,.64,.09,.788)
}
