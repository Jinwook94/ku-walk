// The world must present a real frame. Optional work can use the remaining
// loading cover without blocking entry indefinitely.
type Job='programs'|'people'|'audio'|'signs'
type Phase='pending'|'ready'|'fallback'
export function startupReadiness(){
  const jobs:Partial<Record<Job,Phase>>={}
  let first:number|undefined,finished:number|undefined,frames=0
  let pendingAtReveal:Job[]=[]
  function track(key:Job,work:Promise<unknown>){
    jobs[key]='pending'
    void work.then(value=>{jobs[key]=value===false?'fallback':'ready'},()=>{jobs[key]='fallback'})
  }
  function presented(now:number){
    if(finished!==undefined)return true
    first??=now
    frames++
    const pending=(Object.keys(jobs) as Job[]).filter(key=>jobs[key]==='pending')
    // Render a second frame after installing resources. Spend less time
    // waiting when the connection has already exhausted the startup budget.
    const allowance=Math.max(0,Math.min(220,4500-first))
    if(now-first<allowance && (frames<2 || pending.length))return false
    finished=now
    pendingAtReveal=pending
    return true
  }
  return {
    track,presented,
    snapshot:()=>({jobs:{...jobs},frames,first,finished,pendingAtReveal:[...pendingAtReveal]}),
  }
}
