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
    // The full street and traffic atlases continue streaming behind the
    // preview. Give the first upload a frame, never hold a ready camera
    // for a multi-megabyte upgrade that cannot finish in the grace period.
    const upgrading=pending.length===1 && pending[0]==='signs'
    const allowance=Math.max(0,Math.min(upgrading?40:220,4450-first))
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
