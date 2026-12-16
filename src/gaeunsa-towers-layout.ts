import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const lobbyY=30.21,levelRise=3.48
export const stairRun={start:2.8,end:8.8,split:1.82,count:20}
function tower(name:string,x:number,z:number,s:number,width:number,split:number,first:number,second:number,levels:string[]){
  const ax=s*.0514,az=s*Math.sqrt(1-.0514**2)
  const point=(u:number,d=0):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
  function view(u:number,d:number,t:number,to=0):[number,number,number]{
    const [x,z]=point(u,d),[a,b]=point(t,to)
    return [x,z,Math.atan2(a-x,b-z)]
  }
  const shop:ShopFront={name,x,z,ax,az,width:1,base:lobbyY,plan:{
    left:.14,right:width-.14,depth:12.14,doorLeft:first-.83,doorRight:first+.83,floor:0,soffit:3.17,obstacles:[],
  }}
  const building:Building=[21.35,6,0,0,name,[[...point(0),...point(width),...point(width,12.3),...point(0,12.3)]]]
  return {shop,point,view,width,split,first,second,building,levels}
}
export const wangrim=tower('왕림빌딩 GS25 뉴고대안암점',-558.38,295.39,-1,17.38,11.88,8.33,14.57,
  ['GS25','무등산 참숯갈비','요가 · 필라테스'])
export const cheongpyeong=tower('청평빌딩 옥두헌손두부',-545.07,278.83,1,13.81,7.93,5.71,10.51,
  ['옥두헌손두부','MASS PLATE','플러스 휘트니스','플러스 휘트니스'])
export type Tower=typeof wangrim
export const towers=[wangrim,cheongpyeong]
export function replaceCheongpyeong([h,,,,name,[r]]:Building){
  return !name&&h===20&&r.length===8&&r[0]===-528.4&&r[1]===291.6
}
type Fixture={u:number,d:number,w:number,l:number,kind:'rack'|'table'|'bar'|'trainer'|'mat'}
function fixtures(t:Tower,n:number){
  const set:Fixture[]=[]
  const add=(u:number,d:number,w:number,l:number,kind:Fixture['kind'])=>set.push({u,d,w,l,kind})
  if(!n&&t===wangrim){
    for(const u of [3.99,6.17,10.97])add(u,5.07,.76,6.41,'rack')
    add(7.59,10.86,7.93,1.16,'rack')
    add(4.92,.92,2.25,.95,'bar')
  }else if(!n){
    for(const u of [4.23,12.58])for(const d of [1.95,4.66,7.37])add(u,d,1.11,2.08,'table')
    add(5.62,10.36,4,1.32,'bar')
    add(10.86,10.36,5.31,1.32,'bar')
  }else{
    for(let u=4.98;u<t.width-1;u+=3.47)for(const d of [1.85,4.62,7.39]){
      add(u,d,1.84,2.04,n===1?'table':t===wangrim||n===3?'mat':'trainer')
    }
    add(t.width-3.34,10.73,5.92,1.04,'bar')
  }
  return set
}
export const furniture=new Map(towers.map(t=>[t,t.levels.map((_,n)=>fixtures(t,n))]))
export function towerSite(shop:ShopFront){
  return shop===wangrim.shop?wangrim:shop===cheongpyeong.shop?cheongpyeong:undefined
}
function local({shop:{x,z,ax,az}}:Tower,px:number,pz:number){
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax]
}
export function towerHeight(t:Tower,x:number,z:number,previous:number){
  const [u,d]=local(t,x,z)
  if(u<0||u>t.width||d<0||d>12.3)return
  const {start,end,count,split}=stairRun
  const offset=u<split&&d>=start&&d<end?(1+Math.floor((d-start)*count/(end-start)))/count:0
  const n=Math.round((previous-lobbyY)/levelRise-offset)
  return lobbyY+levelRise*(Math.max(0,Math.min(n,t.levels.length-(offset?2:1)))+offset)
}
export function towerPassage(t:Tower,x:number,z:number,y:number,r:number,head:number){
  const [u,d]=local(t,x,z)
  const level=(y-lobbyY)/levelRise,n=Math.round(level)
  if(u-r<.14||u+r>t.width-.14||d+r>12.14||head>3.12||level<-.12||level>t.levels.length-.91)return false
  if(d-r<.18){
    if(n)return false
    return Math.abs(u-1.8)+r<1.02||Math.abs(u-t.first)+r<.83||
      Math.abs(u-t.second)+r<(t===wangrim?2.35:.83)
  }
  if(Math.abs(u-3.31)<r+.085&&(!n||d-r<9.15||d+r>11.61))return false
  if(Math.abs(u-1.82)<r+.069&&d+r>2.74&&d-r<8.86)return false
  if(!n&&Math.abs(u-t.split)<.079+r)return false
  if(!n&&t===wangrim){
    if(u>t.split&&d+r>10.61)return false
    if(u+r>10.79&&u-r<11.81&&d-r<.77)return false
  }
  return !furniture.get(t)![n].some(o=>Math.abs(o.u-u)<o.w/2+r&&Math.abs(o.d-d)<o.l/2+r)
}
