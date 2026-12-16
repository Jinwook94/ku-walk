// Compare A03 in the unrotated 1040 x 685 view. Pass the panorama crop
// and game screenshot as separate files. No source images ship in the game.
import assert from 'node:assert/strict'
import sharp from 'sharp'

async function stripes(file){
  const {data,info}=await sharp(file).removeAlpha().raw().toBuffer({resolveWithObject:true})
  assert.deepEqual([info.width,info.height,info.channels],[1040,685,3])
  function white(x,y){
    const i=(y*info.width+x)*3
    return Math.min(data[i],data[i+1],data[i+2])>182
  }
  // Use continuous paint across 16 rows to exclude the arrowheads and
  // reflected highlights. Count from the west (screen right) edge.
  const marks=[]
  let start
  for(let x=410;x<=835;x++){
    let painted=true
    for(let y=568;y<584;y++)if(!white(x,y)){painted=false;break}
    if(painted)start??=x
    else if(start!==undefined){
      if(x-start>16)marks.push(Math.floor((start+x)/2))
      start=undefined
    }
  }
  assert.ok(marks.length>=3,'Cannot identify three continuous stripes in '+file)
  return marks.reverse().slice(0,3).map(seed=>{
    // Track the centre up the stripe to account for perspective.
    let x=seed
    const rows=[]
    for(let y=568;y>=510;y--){
      if(!white(x,y))break
      let left=x,right=x
      while(left>0&&white(left-1,y))left--
      while(right<1039&&white(right+1,y))right++
      const width=right-left+1
      if(width<16||width>80)break
      x=Math.round((left+right)/2)
      rows.push({x,y,width})
    }
    const edge=rows.at(-1)
    assert.ok(rows.length>=3&&edge.y>510,'Missing stripe edge at '+seed)
    // Ignore the first two antialiased rows when measuring the stripe.
    const {x:centre,width}=rows.at(-3)
    return {x:centre,y:edge.y,width}
  })
}
const [photo,game]=process.argv.slice(2)
assert.ok(photo&&game,'Expected A03 reference and game screenshot')
const ref=await stripes(photo),rendered=await stripes(game)
for(const [i,{x,y}] of ref.entries()){
  const p=rendered[i]
  const pixels=Math.hypot(p.x-x,p.y-y)
  console.log(JSON.stringify({fromWest:i+1,ref:ref[i],rendered:p,pixels:+pixels.toFixed(1)}))
}
