// Use the two walk-up views from the places menu. Share only the destination
// and the permanent post ID, even when the sender arrived with other parameters.
export function daejaboView(east:boolean){
  return east?'ku-sci-east-board':'ku-political-gate-board-upper'
}

export function daejaboURL(id:number,view:string){
  const link=new URL(import.meta.env.BASE_URL,location.href)
  link.searchParams.set('view',view)
  link.searchParams.set('daejabo',String(id))
  return link.href
}

export function shareButton(title:string,link:()=>string,notify:(message:string)=>void){
  const button=document.createElement('button')
  button.className='share'
  button.title='공유'
  button.setAttribute('aria-label',title+' 공유')
  button.innerHTML=`<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 5.5 12 1.5 16 5.5M12 2v12M7 9H5a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 5 22h14a1.5 1.5 0 0 0 1.5-1.5v-10A1.5 1.5 0 0 0 19 9h-2"/>
  </svg>`
  button.onclick=async()=>{
    const url=link()
    if(navigator.share){
      try{
        await navigator.share({title,url})
        return
      }catch(error){
        if(error instanceof DOMException && error.name==='AbortError')return
      }
    }
    try{
      await navigator.clipboard.writeText(url)
      notify('링크를 복사했습니다.')
    }catch{
      window.prompt('아래 링크를 복사해 주세요.',url)
    }
  }
  return button
}
