// One cooperative allowance for scene assembly, reset by the game's own
// animation frame. Never interrupt an individual builder halfway through a
// mesh. The nearest room/street can borrow time to keep an entrance intact.
type Kind='trees'|'buildings'|'people'
export class SceneWork {
  private limit=3
  private used=0
  private peak=0
  private overruns=0
  private readonly counts={trees:0,buildings:0,people:0}
  private readonly queue:(()=>void)[]=[]

  constructor(private readonly clock=()=>performance.now()){}

  get available(){return this.used<this.limit}

  begin(elapsed:number,opening:boolean){
    if(this.used>this.limit)this.overruns++
    this.limit=opening?6:elapsed>32?1:elapsed>20?1.5:3
    this.used=0
    // FIFO and a positive minimum slice guarantee progress even if the
    // previous frame missed its target. New submissions wait a frame.
    let pending=this.queue.length
    while(pending-->0 && this.available)this.queue.shift()!()
  }

  run<T>(kind:Kind,build:()=>T):T{
    const start=this.clock()
    try{return build()}
    finally{
      this.counts[kind]++
      this.used+=this.clock()-start
      this.peak=Math.max(this.peak,this.used)
    }
  }

  schedule<T>(kind:Kind,build:()=>T,signal?:AbortSignal){
    return new Promise<T>((resolve,reject)=>{
      this.queue.push(()=>{
        try{
          signal?.throwIfAborted()
          resolve(this.run(kind,build))
        }catch(error){reject(error)}
      })
    })
  }

  snapshot(){
    return {limit:this.limit,used:this.used,peak:this.peak,overruns:this.overruns,queued:this.queue.length,...this.counts}
  }
}
