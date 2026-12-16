// Local metres from the left jamb of the shop. Seat count and distances are
// estimates from the interior photo. Keep the main aisle at x=4.87 clear.
export const goraeDoorOffset=1.57
export const goraeRight=-57.96
export const goraeDoor=goraeRight-goraeDoorOffset

export function goraeFixtures(a:number){
  const rect=(x:number,d:number,w:number,l:number)=>({
    left:a+x-w/2,right:a+x+w/2,near:d-l/2,far:d+l/2,
  })
  const tables=[1.04,3.07].flatMap(x=>[1.57,3.96,6.35,8.74].map(d=>rect(x,d,1.32,1.69)))
  const fridge=rect(.618,10.85,.881,1.064)
  const cash=rect(5.72,9.65,.969,2.19)
  const bench=rect(3.83,12.34,3.59,.75)
  const tree=rect(3.91,5.125,.392,.391)
  const columns=[.451,5.99].map(x=>rect(x,5.144,.47,.476))
  return {tables,fridge,cash,bench,tree,columns,obstacles:[...tables,fridge,cash,bench,tree,...columns]}
}
