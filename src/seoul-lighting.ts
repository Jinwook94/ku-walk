import { getTimes } from 'suncalc'

// Korea University, Seoul. Resolve the Korean calendar day even on overseas devices.
const campus = { latitude: 37.5894, longitude: 127.032 }
const kstOffsetMinutes = 9 * 60
const minute = 60_000

export function initialSeoulLighting(now: Date) {
  const time = now.getTime()
  if (!Number.isFinite(time)) return 'day'
  const { sunrise, sunset } = getTimes(now, campus.latitude, campus.longitude, 0, kstOffsetMinutes)
  if (!sunrise || !sunset || !(sunrise < sunset)) return 'day'

  const evening = sunset.getTime()
  if (time < sunrise.getTime() || time >= evening + 30 * minute) return 'night'
  return time >= evening - 45 * minute ? 'sunset' : 'day'
}
