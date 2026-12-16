// Centreline drawings for the arched 高麗大學校 embroidery. Coordinates are
// local to each 70 x 80 glyph. Rounded ends follow the satin-stitched caps.
const crest=[
  // 高
  ['M32 6Q36 9 36 14 M9 21Q33 17 61 16',
   'M20 29L22 40Q34 39 48 38L51 26Q34 27 20 29 M10 49L11 75 M10 49Q39 44 61 45Q64 58 59 73Q57 77 49 71',
   'M25 56L26 67L44 65L46 54Q36 54 25 56'],
  // 麗
  ['M5 9L31 6 M39 7L63 5 M15 18L19 22 M47 17L51 21',
   'M7 17L8 27 M7 17L29 14L28 25 M40 15L40 25 M40 15L61 13L60 23 M33 26L37 31 M12 35Q33 30 62 30 M12 35Q15 57 4 74 M15 43L57 40L55 49L14 53 M27 34L27 51 M41 32L40 50',
   'M25 53Q26 66 23 75L36 69 M26 62L35 59 M44 52Q39 74 48 74Q63 76 65 65 M44 62L58 56'],
  // 大
  ['M32 5Q37 7 35 25Q34 60 9 73 M14 34Q16 36 23 35L55 33',
   'M35 38Q47 64 63 75L56 73'],
  // 學
  ['M10 38L7 47 M10 38Q35 35 61 36L64 45L58 44 M18 33L15 14L23 8 M17 24L24 21 M44 10L56 9L54 35 M47 21L55 21',
   'M30 8L41 15 M40 6L30 17 M30 22L41 29 M41 20L30 31 M23 46L46 44L34 54 M12 60Q36 57 59 58',
   'M33 53Q39 65 35 76L28 73'],
  // 校
  ['M5 28Q16 25 28 24 M18 6Q21 33 19 73 M17 30Q13 44 4 55 M20 34L29 42 M42 6Q47 9 47 15 M33 22L62 19',
   'M41 31Q37 37 31 41 M53 29L64 38 M54 41Q46 61 27 73',
   'M36 47Q47 64 65 71L60 70'],
]
const widths=[[9,7.6,6.3],[7.1,7.1,8],[10.8,9.5],[7.4,6.3,8.8],[7.7,8,8.3]]
const placement=[[-125,83,-53],[-72,22,-29],[0,0,-3],[72,24,25],[126,81,51]]

export function archedSchoolName(thread:string){
  const glyphs=crest.map((paths,i)=>{
    const [x,y,angle]=placement[i]
    const strokes=paths.map((d,j)=>`<path stroke-width="${widths[i][j]}" d="${d}"/>`).join('')
    return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(.93 1) translate(-35 -40)">${strokes}</g>`
  })
  return `<g transform="translate(200 249) scale(.568 1.36)" fill="none" stroke="${thread}" stroke-linecap="round" stroke-linejoin="round">${glyphs.join('')}</g>`
}
