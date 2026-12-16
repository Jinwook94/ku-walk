const gravity=9.81
const launchSpeed=Math.sqrt(2*gravity*.5)

// The street and indoor solvers need the supporting floor, even in midair.
// Keep vertical motion in world space so steps don't lift the entire arc.
export class WalkJump {
  private velocity=0
  private feet?:number
  get airborne(){return this.feet!==undefined}

  start(floor:number){
    if(this.airborne)return
    this.feet=floor
    this.velocity=launchSpeed
  }

  reset(){
    this.feet=undefined
    this.velocity=0
  }

  offset(floor:number){
    return Math.max(0,(this.feet??floor)-floor)
  }

  advance(dt:number,floor:number,blocked:(rise:number)=>boolean){
    if(this.feet===undefined)return
    const next=this.feet+this.velocity*dt-gravity*dt*dt/2
    this.velocity-=gravity*dt
    if(next<=floor){
      this.reset()
    }else if(blocked(next-floor)){
      // Stop at the last clear height without adding a second upward impulse.
      this.velocity=Math.min(0,this.velocity)
      if(this.feet<=floor || blocked(this.feet-floor))this.reset()
    }else{
      this.feet=next
    }
  }
}
