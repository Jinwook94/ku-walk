import {track,trackRepeatedClick} from '../analytics/client'
import {pageProperties} from '../analytics/page'

const list=pageProperties('daejabo_list')
const detail=pageProperties('daejabo_detail')

function post(id:number){
  return {target_resource_type:'daejabo',target_resource_id:String(id)}
}

export function trackList(location_id:string,entry_point:'board'|'back'|'missing_link'){
  track('page_viewed',{...list,location_id,entry_point})
}

export function trackDetail(location_id:string,id:number,entry_point:'list'|'shared_link'){
  track('page_viewed',{...detail,location_id,entry_point,...post(id)})
}

export function trackAction(location_id:string,id:number,inList:boolean,action:'heart'|'share'){
  const page=inList?list:detail
  const common={...page,...post(id),location_id,section_name:page.page_name}
  if(action==='heart'){
    trackRepeatedClick({...common,button_name:'heart_daejabo',name_kor:'대자보 하트'})
  }else{
    track('button_clicked',{...common,button_name:'share_daejabo',name_kor:'대자보 공유'})
  }
}
