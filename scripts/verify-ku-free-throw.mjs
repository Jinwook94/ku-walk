import assert from 'node:assert/strict'
import {test} from 'node:test'
import {attack,approachTime,moves,reach,ballRadius,basket,stance,launchDistance,practiceShot,rate,shoot} from '../src/ku-free-throw.ts'

const rimY=basket.height-.093
const flat=()=>0
test('Shots clear the rim, bank off the board or rebound from the iron',()=>{
  const attempt=depth=>shoot(1.81,rimY,flat,0,depth,1.16)
  const clean=attempt(basket.rimOffset)
  assert.ok(clean.scored && !clean.iron && !clean.board)
  const bank=attempt(-.1)
  assert.ok(bank.scored && bank.board)
  const miss=attempt(.6)
  assert.ok(!miss.scored && miss.iron)
  assert.equal(clean.path[0].z,launchDistance)
  const apex=Math.max(...clean.path.map(p=>p.y))
  assert.ok(apex>rimY+.5)
  const [a,b,c]=clean.path
  assert.ok(Math.abs((c.y-2*b.y+a.y)*rate**2+9.81)<1e-8)
  const hits=clean.path.flatMap((p,i)=>p.y===ballRadius?[i]:[])
  assert.ok(hits.length>=2)
  const [first,second]=hits
  const peak=points=>Math.max(...points.map(p=>p.y))
  assert.ok(peak(clean.path.slice(second))<peak(clean.path.slice(first,second)))
})

test('Practice stays in its lane and gives the player time to reach a descending ball',()=>{
  let seed=418,makes=0
  const random=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32)
  for(const h of [1.69,1.81,1.86]){
    const grade=(x,z)=>.005*x-.004*z
    for(let i=0;i<100;i++){
      const shot=practiceShot(h,rimY,grade,random)
      if(shot.scored)makes++
      assert.ok(shot.bounces>=2)
      for(const p of shot.path){
        assert.ok(p.y>=grade(p.x,p.z)+ballRadius-1e-6)
        assert.ok(Math.abs(p.x)<5 && p.z>-.3 && p.z<10)
      }
      const last=shot.path.at(-1)
      assert.ok(last.y-grade(last.x,last.z)<.56)
      assert.ok(last.y<=shot.path.at(-2).y+.001)
      assert.ok((shot.path.length-1)/rate>1.35+Math.hypot(last.x,last.z-stance)/1.95)
    }
  }
  assert.ok(makes>30 && makes<150)
})

test('Drives and stepbacks release from the hand and rebound within reach of the landing spot',()=>{
  let seed=27
  const random=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32)
  const grade=(x,z)=>.005*x-.004*z
  for(const move of moves){
    for(let i=0;i<100;i++){
      const {motion,shot,landing,landingX}=attack(move,1.94,rimY,grade,random)
      const {air,depth,half}=motion(0)
      assert.equal(motion(-approachTime).depth,stance)
      assert.ok(Math.abs(motion(half).air)<1e-6)
      assert.equal(motion(half).depth,landing)
      assert.ok(Math.abs(shot.path[0].z-depth+reach)<1e-6)
      assert.equal(shot.path[0].y,grade(0,depth)+air+1.94*1.14)
      if(move==='dunk'){
        assert.ok(shot.scored && shot.path[1].y<shot.path[0].y)
        assert.ok(Math.abs(shot.path[0].z-basket.rimOffset)<1e-6)
      }else if(move==='layup'){
        assert.ok(shot.board && shot.path[1].y>shot.path[0].y)
      }else{
        assert.ok(motion(-half-.66).depth<stance && depth>stance)
      }
      const last=shot.path.at(-1)
      const distance=Math.hypot(last.x-landingX,last.z-landing)
      assert.ok(distance>reach && shot.bounces>=2)
      assert.ok((shot.path.length-1)/rate>1.35+distance/1.95)
    }
  }
})
