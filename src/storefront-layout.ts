import type {Region} from './geo'

export const storefrontColumns=16
export const surveyTextureSize=4096

// A 15 MiB base level at one byte per texel uses about 20 MiB with
// the full mip chain. Keep the height of Korean and Hanja glyphs. Round
// the width down in pairs of 4px blocks so half slots have aligned edges.
const surveyPixels=15*1024*1024
export function storefrontLayout(rows:number,maxSize:number,region:Region){
  const scale=region==='korea-university' && maxSize>=surveyTextureSize ? 2 : 1
  const cellHeight=Math.min(32*scale,Math.floor(maxSize/rows))
  const height=rows*cellHeight
  let cellWidth=Math.min(128*scale,Math.floor(maxSize/storefrontColumns))
  if(scale===2 && maxSize===surveyTextureSize && height>0)
    cellWidth=Math.min(cellWidth,8*Math.floor(surveyPixels/(height*storefrontColumns*8)))
  return {cellWidth,cellHeight,width:storefrontColumns*cellWidth,height}
}

export function validSurveySheet({rows,width,height}:{rows:number,width:number,height:number},maxSize:number){
  if(!Number.isSafeInteger(rows) || rows<1 || rows>surveyTextureSize || width>maxSize || height>maxSize)return false
  const expected=storefrontLayout(rows,surveyTextureSize,'korea-university')
  return width===expected.width && height===expected.height
}
