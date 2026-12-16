import type { Point } from './geo'

export const exitThree={
  label:'안암|3',mouth:[-517.76,388.18],direction:[Math.sqrt(1-.038**2),-.038],
  depth:10.53,width:2.29,postAcross:1.41,postAlong:.94,postHalfWidth:.156,postHalfDepth:.137,postHeight:2.65,
} as const

export function alignExitThree(point:Point):Point{
  if(point[3]!==exitThree.label)return point
  return [1,...exitThree.mouth,exitThree.label,exitThree.width,0,6,[...exitThree.direction,exitThree.depth]]
}
export function exitThreePoint(u:number,v:number):[number,number]{
  const [x,z]=exitThree.mouth,[fx,fz]=exitThree.direction
  return [x+u*fz+v*fx,z-u*fx+v*fz]
}
export const exitThreePosts=[
  {point:exitThreePoint(exitThree.postAcross,exitThree.postAlong),r:.172},
  ...Array.from({length:29},(_,i)=>[-1,1].map(s=>({point:exitThreePoint(s*1.145,.078-.378*i),r:.113}))).flat(),
  ...Array.from({length:6},(_,i)=>({point:exitThreePoint(-.915+i*.366,-exitThree.depth),r:.116})),
]
