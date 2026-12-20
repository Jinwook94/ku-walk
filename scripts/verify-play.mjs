import test from 'node:test'
import assert from 'node:assert/strict'
import { PlayMeter } from '../src/features/analytics/play.ts'

test('mode distances, stick and pitch are deltas, teleport and idle are excluded',()=>{
  const events=[]
  const meter=new PlayMeter(row=>events.push(row))
  const pose={x:-3,y:11,z:5,angle:0}
  const step=(mode,dx,dy,dz,stick=false,region='korea-university')=>
    meter.sample(100,region,mode,pose,'',dx,dy,dz,0,stick,stick)
  step('walk',3,6,4,true)
  meter.rotate(-Math.PI,Math.PI/4)
  step('fly',0,-2,0)
  step('drive',1,0,0)
  pose.x=500
  step('walk',503,0,0)
  for(let i=0;i<96;i++)step('walk',0,0,0)
  assert.deepEqual(events,[{
    region:'korea-university',mode:'walk',last_x_m:500,last_y_m:11,last_z_m:5,
    last_place:undefined,visited_cells:['-1:0','5:0'],walk_cm:500,drive_cm:100,fly_cm:200,
    joystick_ms:100,active_ms:5100,play_ms:10000,camera_yaw_deg:180,camera_pitch_deg:45
  }])
  for(let i=0;i<350;i++)step('walk',0,0,0)
  assert.equal(events.length,1)
  step('walk',1,0,0,true)
  assert.equal(events[1].walk_cm,100)
  meter.pause()
  step('walk',0,0,0)
  step('drive',1,0,0,false,'nakseongdae')
  meter.flush()
  meter.flush()
  assert.equal(events.length,4)
  assert.equal(events[2].active_ms,0)
  assert.equal(events[3].region,'nakseongdae')
  assert.equal(events[3].drive_cm,100)
})
