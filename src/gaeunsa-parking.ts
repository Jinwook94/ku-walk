import type {RowKit} from './ku-anam138'
import type {LaneBuilding} from './gaeunsa-lanes-layout'

// Static rack seen through the gap from W5. The lower deck is equipment,
// not an underpass. Its full footprint is shared with street collision.
export function drawParkingRack(k:RowKit,b:LaneBuilding){
  const {box,dark,grey,slate,silver,paint}=k
  const {w,d,y}=b
  const ochre=paint('#aa7e42'),rust=paint('#754e32')
  box(slate,w/2,d/2,y-.17,w,d,.38)
  for(const u of [.12,w-.12]){
    for(const v of [.12,d/2,d-.12]){
      box(ochre,u,v,y+5.93,.17,.2,11.86)
      box(dark,u,v,y+.71,.24,.26,1.42)
      for(let j=0;j<4;j++)box(ochre,u,v,y+.19+j*.34,.25,.27,.14)
    }
    for(let j=0;j<6;j++)box(rust,u,d/2,y+1.95+j*1.94,.16,d,.15)
  }
  for(const v of [.09,d-.09]){
    for(const u of [1.02,w-1.02])box(ochre,u,v,y+6.92,.11,.15,9.67)
    for(let j=0;j<6;j++)box(ochre,w/2,v,y+2.07+j*1.93,w,.17,.12)
    box(silver,w/2,v,y+5.02,1.02,.21,2.18)
  }
  for(const h of [.06,2.32,6.23,10.13]){
    box(grey,w/2,d/2,y+h,w-.32,d-.36,.13)
    for(const u of [.62,w-.62])box(slate,u,d/2,y+h+.11,.54,d-.37,.12)
  }
  box(dark,w/2,d-.19,y+1.04,w-.23,.11,1.93)
}
