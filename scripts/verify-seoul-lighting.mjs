import assert from 'node:assert/strict'
import test from 'node:test'
import { initialSeoulLighting } from '../src/seoul-lighting.ts'
import { getTimes } from 'suncalc'

const lightingAt = instant => initialSeoulLighting(new Date(instant))

test('the same Korean clock time gives different light in summer and winter', () => {
  for (const [hour,summer,winter] of [['06','day','night'],['17','day','sunset'],['19','sunset','night']]) {
    assert.equal(lightingAt(`2026-06-21T${hour}:30:00+09:00`),summer)
    assert.equal(lightingAt(`2026-12-21T${hour}:30:00+09:00`),winter)
  }
})

test('sunrise and both edges of the evening window are inclusive for the new mode', () => {
  for (const date of ['2026-06-21','2026-12-21','2028-02-29']) {
    const { sunrise, sunset } = getTimes(new Date(date),37.5894,127.032,0,540)
    for (const [edge,before,after] of [
      [sunrise.getTime(),'night','day'],
      [sunset.getTime()-45*60_000,'day','sunset'],
      [sunset.getTime()+30*60_000,'sunset','night'],
    ]) {
      assert.equal(lightingAt(edge-1),before)
      assert.equal(lightingAt(edge),after)
    }
  }
})

test('midnight across a year boundary stays dark and an invalid clock falls back to day', () => {
  assert.equal(lightingAt('2026-12-31T14:59:59Z'),'night')
  assert.equal(lightingAt('2026-12-31T15:00:00Z'),'night')
  assert.equal(lightingAt(NaN),'day')
})
