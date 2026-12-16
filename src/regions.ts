import regions from './regions.json'

export type Region = keyof typeof regions
export const defaultRegion: Region = 'korea-university'
export const regionIds = Object.keys(regions) as Region[]
export const districts = regions

export function findRegion(value: string | null): Region | undefined {
  return value && Object.hasOwn(regions,value) ? value as Region : undefined
}
