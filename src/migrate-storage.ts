// Run before analytics, audio or chat reads its first value on this origin.
const previous=import.meta.env.VITE_PREVIOUS_STORAGE_PREFIX?.trim()
const current='ku-walk'
const endpoint=import.meta.env.VITE_CHAT_WS_URL?.trim()

function migrate(scope:'localStorage'|'sessionStorage',suffixes:string[]){
  if(!previous || previous===current)return
  try {
    const store=window[scope]
    const move=(from:string,to:string)=>{
      const value=store.getItem(from)
      if(value===null)return
      if(store.getItem(to)===null)store.setItem(to,value)
      store.removeItem(from)
    }
    for(const suffix of suffixes)move(previous+suffix,current+suffix)
    if(scope!=='localStorage'||!endpoint)return
    // Outstanding heart batches also carry the previous WebSocket URL.
    for(const key of Object.keys(store)){
      if(!key.startsWith(previous+'-hearts:'))continue
      const id=key.slice(key.lastIndexOf(':')+1)
      if(/^[0-9a-f-]{36}$/i.test(id))move(key,current+'-hearts:'+endpoint+':'+id)
    }
  }catch{
    // Storage may be disabled or full. Keep any value that could not be copied.
  }
}

migrate('localStorage',[
  '.analytics.device','.analytics.initial-referrer','.control-layout',
  '-audio-v1','-chat-guest','-chat-read-through',
])
migrate('sessionStorage',['.analytics.session','.touch-hints-v2-seen','.landscape-hint-seen'])
