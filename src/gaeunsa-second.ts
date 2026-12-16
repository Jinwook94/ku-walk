import type {RowKit} from './ku-anam138'
import type {LaneBuilding} from './gaeunsa-lanes-layout'

// The three residential buildings are closed at the footprint. Shallow
// parking bays and glazed stairwells are visible from the public lanes.
export function secondStreet(k:RowKit,b:LaneBuilding){
  const {paint,box,round,ivory,grey,dark,slate,silver,surface,lettering}=k
  const {w,d,y,address}=b
  const glass=paint('#21323d'),blue=paint('#537f98'),white=paint('#ebe8df')
  const wall=address==='청솔하우스'?paint('#ad6244'):white
  const top=y+b.building[0]
  box(slate,w/2,d/2,y-1.6,w,d,3.16)
  box(wall,w/2,d/2,(top+y+3)/2,w,d,top-y-3)
  box(slate,w/2,d/2,top,w+.24,d+.24,.19)
  box(dark,w/2,d/2+1.16,y+1.47,w,d-2.32,3.06)
  box(grey,w/2,1.13,y+2.94,w,2.31,.19)
  function pane(u:number,v:number,h:number,length:number){
    box(dark,u,v,h,length+.12,.11,1.41)
    box(glass,u,v-.08,h,length,.08,1.3)
    for(let j=1;j<Math.ceil(length/1.28);j++)
      box(slate,u+length*(j/Math.ceil(length/1.28)-.5),v-.146,h,.05,.058,1.36)
  }
  function sign(u:number,v:number,h:number,width:number,height:number,text:string,bg:string,ink:string){
    surface(u,v,h,width,height,c=>{
      c.fillStyle=bg;c.fillRect(0,0,width,height)
      lettering(c,text,width/2,height/2,height*.75,width*.91,ink)
    },1,1,163)
  }
  for(let j=1;j<b.levels;j++){
    const h=y+1.59+2.92*j
    for(let i=0;i<3;i++){
      const v=d*(i+.5)/3
      for(const u of [0,w]){
        box(glass,u,v,h,.11,1.36,1.43)
        box(silver,u,v,h,.16,.06,1.39)
      }
      box(glass,(i+.5)*w/3,d,h,1.44,.13,1.36)
    }
  }
  if(address==='청솔하우스'){
    const axis=4.58
    box(grey,axis,d*.32,top+.72,2.64,3.78,1.53)
    box(slate,axis,d*.32,top+1.54,2.95,4.1,.18)
    round(blue,axis,.53,y+8.97,1.18,11.86)
    for(let j=1;j<=4;j++){
      const h=y+1.58+j*2.92
      pane(1.68,-.04,h,.61)
      pane(7.37,-.04,h,1.58)
      pane(9.65,-.04,h,1.44)
      round(silver,axis,.53,h-1.38,1.22,.11)
      round(slate,axis,.53,h-.52,1.19,.055)
      if(j<4)for(let i=0;i<7;i++)box(slate,9+i*.21,-.22,h-.34,.032,.045,.84)
    }
    box(grey,1.52,.35,y+1.52,3.04,.7,3.04)
    for(let j=0;j<15;j++)box(silver,1.51,-.04,y+.12+j*.178,2.69,.1,.148)
    box(glass,axis,.54,y+1.78,2.49,.16,2.45)
    for(const u of [3.33,5.83])box(ivory,u,.3,y+1.49,.28,1.34,3)
    for(let i=0;i<4;i++)box(grey,axis,.17-i*.28,y+.49-i*.15,2.18,.3,.15)
    for(const u of [6.1,8.12,w-.2])round(ivory,u,.32,y+1.45,.19,2.99)
    sign(8.16,-.12,y+3.19,3.71,.54,'청 솔 하 우 스','#935338','#f2eed8')
    sign(5.84,-.39,y+2.69,.44,.25,'13-31','#244581','#fff')
    return
  }
  const young=address==='유영빌딩'
  for(const u of young?[.21,5.15,9.58,w-.21]:[.26,4.16,8.05,12.3,w-.25]){
    box(slate,u,.42,y+1.46,.43,.72,3.05)
    for(let i=0;i<3;i++)box(k.gold,u,.04,y+.31+i*.23,.37,.06,.068)
  }
  for(let j=1;j<b.levels;j++){
    const h=y+1.57+j*2.92
    if(young){
      pane(4.77,-.07,h,8.46)
      pane(11.92,-.07,h,1.79)
      box(silver,9.4,-.156,h,.18,.36,2.94)
    }else{
      box(slate,4.14,-.08,h,4.91,.22,2.94)
      for(const u of [.86,3.08,5.23,8.4,11.5,14.83])pane(u,-.24,h,u<6.5?1.1:1.97)
    }
  }
  if(young){
    box(slate,w/2,-.04,y+2.91,w,.21,.41)
    sign(2.81,-.065,top-.61,4.38,.79,'유영빌딩','#e6e2d8','#26212b')
    for(const u of [2.7,7.4,11.6])box(k.lamp,u,1.21,y+2.8,1.1,.14,.06)
  }else{
    box(blue,6.12,.22,y+1.38,3.63,.12,2.8)
    for(const u of [4.38,5.54,6.7,7.86])box(dark,u,.11,y+1.38,.05,.18,2.8)
    sign(.28,.028,y+2.31,.43,.31,'31','#334c88','#fff')
    box(k.wood,6.45,-.22,y+.15,2.12,.47,.34)
    for(let i=0;i<9;i++)round(i%3?k.leaf:k.red,5.51+i*.23,-.22,y+.39,.12,.22)
  }
}
