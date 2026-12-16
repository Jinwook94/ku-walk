export const officeView = [-964.2,-162.8,-1.57] as const
export const memorialView = [-237,226,.15] as const
export const sadangParkView = [1523.7,26.3,-2.58] as const
export const memorialCenter = [-233.2,244.4] as const
export const robotCenter = [1519.5,19.6] as const
export const civicTrees = [
  [-250.0,235.2,7.2,'소나무'],[-242.7,228.7,6.1,'소나무'],[-243.4,249.5,5.7,'느티나무'],
  [-220.9,240.0,6.5,'소나무'],[-228.0,251.5,5.2,'느티나무'],
  [1498.1,16.2,7.6,'느티나무'],[1508.7,11.1,6.9,'느티나무'],
  [1528.9,16.5,6.3,'느티나무'],[1537.7,17.0,5.0,'느티나무'],
] as const

export function civicObstacle(x:number,z:number) {
  return Math.abs(x-memorialCenter[0])<.82 && Math.abs(z-memorialCenter[1])<.69 ||
    Math.abs(x-robotCenter[0])<.91 && Math.abs(z-robotCenter[1])<.83
}
