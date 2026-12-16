// Anam-ro 24-gil 4. Across the artificial turf from the kerb, Suyuri faces
// Anam-ro and Bina opens onto the lane on the perpendicular side.
export const corner24={left:-82.63,right:-77.68,front:5.92,partition:12.79,rear:17.84,height:16.66}
export const binaName='안암로24길 4 비나레스토랑'
export const binaDoor=15.96
export const binaFixtures=[
  {left:-17.55,right:-16.92,near:1.15,far:4.56},
  ...[13.56,14.91].map(d=>({left:-d-.6,right:-d+.6,near:1.22,far:3.04})),
  {left:-16.79,right:-13.02,near:3.87,far:4.68},
]
export const cuAisles=[
  {left:-77.46,right:-76.54,near:1.24,far:7.85},
  {left:-77.42,right:-68.35,near:8.92,far:9.78},
  {left:-75.35,right:-74.46,near:2.54,far:7.33},
  {left:-71.18,right:-70.29,near:2.54,far:7.33},
  {left:-69.66,right:-68.36,near:1.26,far:4.62},
]
export const yardStacks=[1.13,1.75,3.37,3.99].map(d=>({u:corner24.right-.43,d,r:.307}))
