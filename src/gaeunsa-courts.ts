import type {RowKit} from './ku-anam138'
import type {LaneBuilding} from './gaeunsa-lanes-layout'

// Coffee Bean service lane. The old panorama still shows the former café.
// Keep all ground-floor glazing closed, including the rear vehicle shutter.
export function stationCourt(k:RowKit,b:LaneBuilding){
  const {box,slate,grey,silver,ivory,wood,dark,lamp,surface,lettering,paint}=k
  const {w,d,y,label}=b
  const glass=paint('#253640')
  box(slate,w/2,d/2,y-1.3,w,d,2.6)
  if(b.use==='garage'){
    box(wood,w/2,d/2,y+1.5,w,d,3)
    box(silver,w/2,-.05,y+1.24,w-.29,.15,2.48)
    for(let i=0;i<13;i++)box(i===8?k.red:grey,w/2,-.15,y+.15+i*.18,w-.32,.04,.038)
    return
  }
  if(!label){
    box(ivory,w/2,d/2,y+1.32,w,d,2.64)
    for(const side of [-1,1]){
      box(slate,w/2+side*w*.25,d/2,y+2.91,w*.56,d+.51,.19,-side*.21)
      box(wood,w/2+side*w*.25,-.18,y+2.8,w*.56,.12,.16,-side*.21)
    }
    box(dark,w/2,d/2,y+3.41,.22,d+.66,.2)
    box(grey,w*.74,-.06,y+1.04,w*.32,.17,2.08)
    box(silver,w*.74,-.18,y+1.04,.08,.08,2.08)
    box(wood,w*.3,-.07,y+1.46,2.75,.16,1.31)
    box(glass,w*.3,-.16,y+1.46,2.54,.05,1.12)
    for(let i=-5;i<=5;i++)box(silver,w*.3+i*.22,-.21,y+1.46,.034,.05,1.12)
    return
  }
  const h=b.building[0],red=paint('#8d2620')
  box(dark,w/2,d/2,y+3,w,d,6)
  box(ivory,w/2,d/2,y+3+h/2,w,d,h-6)
  box(slate,w/2,d/2,y+h,w+.24,d+.24,.18)
  for(let i=0;i<2;i++){
    const mid=y+1.42+3*i
    box(glass,w/2,-.06,mid,w-.35,.18,2.56)
    for(let j=0;j<=6;j++)box(grey,.2+(w-.4)*j/6,-.17,mid,.07,.09,2.6)
    box(silver,w/2,-.19,mid+.66,w-.32,.08,.065)
    box(lamp,w/2,-.22,mid+1.18,w-.5,.05,.045)
  }
  box(slate,w/2,-.49,y+2.69,w,.99,.17)
  box(red,w/2,-.27,y+3.14,4.68,.26,.79)
  surface(w/2,-.415,y+3.14,4.65,.78,c=>{
    c.fillStyle='#8d2620'
    c.fillRect(0,0,4.65,.78)
    lettering(c,label,2.32,.4,.54,4.28,'#ffe7ce')
  })
  // West return faces the main road.
  box(red,w+.07,d/2,y+4.46,.18,d-.13,2.73)
  surface(w+.18,d/2,y+4.46,d-.14,2.69,c=>{
    c.fillStyle='#8d2620'
    c.fillRect(0,0,d-.14,2.69)
    lettering(c,label,(d-.14)/2,1.35,.44,d-.25,'#f5daac')
    for(const v of [.56,2.11])for(let i=0;i<3;i++){
      c.fillStyle='#f1dfcc'
      c.beginPath();c.ellipse((i+.5)*(d-.14)/3,v,.39,.22,0,0,2*Math.PI);c.fill()
    }
  }).rotation.y=Math.PI/2
  for(let i=2;i<b.levels;i++){
    const mid=y+1.48+i*2.92
    for(const u of [w*.21,w*.71]){
      box(slate,u,-.04,mid,2.35,.15,1.32)
      box(glass,u,-.13,mid,2.21,.07,1.18)
      box(grey,u,-.17,mid,.07,.04,1.22)
    }
    for(const u of [0,w])box(glass,u,d/2,mid,.16,1.64,1.21)
  }
  box(glass,w*.45,-.09,y+3+h/2,.81,.2,h-6)
}
