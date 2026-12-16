import { scienceFace } from './ku-sci-signs'
import { clearanceY, depth } from './ku-sci-c-layout'
import { iron, white, type Model } from './ku-sci-c-geometry'

export function sign(
  m: Model,
  label: string,
  u: number,
  v: number,
  y: number,
  width: number,
  orientation = 1,
  color = white
) {
  const pitch=width/label.length
  const at=(offset:number)=>m.world(Math.abs(orientation)===1
    ? [u-orientation*offset,v,y] : [u,v+orientation*.5*offset,y])
  const [x,,z]=at(0)
  let left=-width/2
  for(const word of label.split(' ')){
    const right=left+pitch*word.length
    scienceFace(m.tile(x,z),word,'#'+color.toString(16),at(left),at(right),pitch)
    left=right+pitch
  }
}
export function signs(m: Model) {
  const { box } = m,
    B = -depth
  sign(m, '과학도서관', 9.15, 8.8, 2.38, 1.17, 1, iron)
  sign(m, 'SCIENCE LIBRARY', 6.28, 5.48, 6.39, 8.4, 1, iron)
  box([5, 13, -18.2, -18], B + 3.1, B + 3.85, 0x702136)
  sign(m, '과학도서관', 9, -18.22, B + 3.21, 2.28)
  box([12, 12.2, -34, -24], B + 3.25, B + 4.1, 0x702136)
  sign(m, 'HANA SQUARE', 12.22, -29, B + 3.36, 7.5, -2)
  const base = clearanceY + 0.56
  sign(m, '차량통과높이', 76.27, -49, base + 0.105, 2.28, -2)
  for (const v of [-51, -47]) {
    sign(m, '2.15m', 76.27, v, base + 0.15, 1.08, -2)
    for (const h of [0.045, 0.467]) box([76.26, 76.28, v - 0.43, v + 0.43], base + h, base + h + 0.022, white)
  }
}
