// Local u follows the long south facade. v increases toward the court.
export const cjName='CJ International House'
const length=Math.hypot(17.2,13.5),a=17.2/length,b=13.5/length
export const cjLeft=5.34,cjDivider=11.66,cjRight=15.05,cjSoffit=79.42
export const cjPiers=[.38,6.14,12.02]
export const cjPierHalf=.37
export function cjPoint(u:number,v:number):[number,number]{
  return [-752.1+a*u+b*v,-266.3+b*u-a*v]
}
export function cjLocal(x:number,z:number){
  return {u:(x+752.1)*a+(z+266.3)*b,v:(x+752.1)*b-(z+266.3)*a}
}
export function cjOpening(x:number,z:number,r:number,head:number){
  const {u,v}=cjLocal(x,z)
  if(v< -r-.2||v>12.6+r||head>=cjSoffit||u-r<=cjLeft||u+r>=cjRight)return false
  return Math.abs(u-cjDivider)>cjPierHalf+r||cjPiers.every(d=>Math.abs(d-v)>cjPierHalf+r)
}
