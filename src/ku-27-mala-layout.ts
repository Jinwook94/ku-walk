// Metres in the alley entrance frame. Positive depth points north, toward
// the back of 22-3. The long side of that building begins at depth 3.3.
export const malaEntry='정후 골목 · 천라쿵푸 마라탕'
export const malaX=-534.4,malaZ=256.48,malaBase=30.23
export const malaSteps=20,malaTread=.251,malaRiser=.17,malaFirst=.32
export const malaFloor=malaBase+malaSteps*malaRiser
export const malaTop=malaFirst+malaSteps*malaTread
export const malaTables=[-6.46,-4.49,-2.52]
export const malaRows=[4.49,8.55]
export const malaFixtures=[
  ...malaTables.flatMap(x=>malaRows.map(z=>[x-.77,x+.77,z-.52,z+.52])),
  [-.84,2.29,8.26,9.57],[-1.15,-.15,3.64,5.49],
]
export function malaHeight(x:number,z:number,previous:number){
  const u=x-malaX,d=malaZ-z
  if(d<-.3||d>9.69||u< -7.49||u>2.54)return
  if(u>.38&&d<malaTop){
    const tread=Math.max(0,Math.floor((d-malaFirst)/malaTread)+1)
    const y=malaBase+tread*malaRiser
    if(Math.abs(previous-y)<.69)return y
  }else if(d>3.52&&Math.abs(previous-malaFloor)<.69)return malaFloor
}
export function malaPassage(x:number,z:number,y:number,r:number,head:number){
  const u=x-malaX,d=malaZ-z
  const floor=malaHeight(x,z,y)
  if(floor===undefined||Math.abs(y-floor)>.32||head>2.36||r>.45)return false
  if(d-r<5.55){
    if(u-r>.44&&u+r<2.43)return true
    if(u+r>-.13||d-r<3.62)return false
  }
  if(d+r>9.57||u-r< -7.36||u+r>2.43)return false
  if(d+r>7.73&&u+r>-.13&&u-r<.44)return false
  return !malaFixtures.some(([l,b,a,f])=>u+r>l&&u-r<b&&d+r>a&&d-r<f)
}
