// Shop boundaries estimated from the main-gate row. Positive u points to the gate.
export const shops164={
  left:-166.88,phone:-162.27,brickEnd:-153.78,fruit:-150.14,shutter:-146.79,right:-145.54,
  printDoor:-152.28,fruitDoor:-148.54,beerDoor:-157.05,
}
const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const printerRow=[
  ...[.84,2.21,3.58,4.95].map(d=>fixture(-151.31,-150.33,d,d+1.054)),
  fixture(-153.61,-152.86,1.47,5.84),
  fixture(-153.57,-150.32,6.56,7.76),
]
export const fruitRow=[
  fixture(-147.96,-146.95,1.33,5.58),
  fixture(-149.95,-149.19,1.56,5.87),
  fixture(-149.95,-146.96,6.61,7.73),
]
export const tables164=[
  fixture(-162.09,-154.06,6.69,7.98),
  ...[-161.79,-159.68,-155.75].flatMap(u=>[.69,2.62,4.55].map(d=>fixture(u,u+1.414,d,d+1.712))),
]
export const hardware164=[
  {u:-154.46,d:-.48,r:.383},
  {u:-150.78,d:-.53,r:.209},
  {u:-154.63,d:-4.565,r:.384},{u:-165.26,d:-4.328,r:.384},
]
