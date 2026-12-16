import { scienceFace } from './ku-sci-signs'
import type {frame} from './ku-sci-a-shapes'

export function letters(f:ReturnType<typeof frame>,text:string,x:number,z:number,y:number,size:number,color:string,vertical=false){
  const rows=vertical?[...text]:[text]
  rows.forEach((row,i)=>{
    const half=size*row.length*(row==='GRILLBOX'?.46:.56)
    const bottom=y-size*(.54+i*1.14)
    scienceFace(f.batch,row,color,f.at(x-half,z,bottom),f.at(x+half,z,bottom),size*1.08)
  })
}
