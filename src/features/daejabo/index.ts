import koreapasIcon from '../../assets/koreapas.ico?url'
import {posts,type Stance} from './posts'
import {heartButton} from './heart-button'
import {daejaboURL,daejaboView,shareButton} from './share'
import {trackList,trackDetail,trackAction} from './analytics'
import type {Hearts} from './hearts'
import './reader.css'

export function bindDaejabo(hearts:Hearts,onChange:()=>void,atEast:()=>boolean){
  const button=document.createElement('button')
  button.className='board-open'
  button.hidden=true
  button.innerHTML='<kbd>B</kbd> 대자보 보기'
  button.setAttribute('aria-haspopup','dialog')
  const dialog=document.createElement('dialog')
  dialog.lang='ko'
  dialog.dir='ltr'
  dialog.className='daejabo'
  dialog.setAttribute('aria-labelledby','daejabo-heading')
  dialog.innerHTML=`
    <header>
      <button class="back" hidden>‹ 목록</button>
      <h2 id="daejabo-heading">대자보</h2>
      <small>출처 <img src="${koreapasIcon}" width="16" height="16" alt="">고파스</small>
      <button class="close" aria-label="닫기">×</button>
    </header>
    <div class="filters" role="group" aria-label="대법원장 탄핵에 대한 글의 입장"></div>
    <small class="heart-notice" role="status" hidden></small>
    <output class="feedback"></output>
    <ol reversed></ol>
    <article hidden tabindex="0"><h3></h3><section><p><span></span> · <a target="_blank" rel="noopener noreferrer">고파스 원문 ↗</a></p></section><div></div></article>`
  const filters=dialog.querySelector<HTMLElement>('.filters')!
  const list=dialog.querySelector('ol')!
  const article=dialog.querySelector('article')!
  const meta=article.querySelector('section')!
  const notice=dialog.querySelector<HTMLElement>('.heart-notice')!
  const feedback=dialog.querySelector('output')!
  let feedbackTimer:number
  function notify(message:string){
    window.clearTimeout(feedbackTimer)
    feedback.textContent=message
    feedbackTimer=window.setTimeout(()=>feedback.textContent='',2400)
  }
  const buttons=new Map<number,ReturnType<typeof heartButton>>()
  hearts.onChange(id=>{
    if(id!==undefined)return buttons.get(id)?.refresh()
    if(!dialog.open)return
    for(const heart of buttons.values())heart.refresh()
    notice.textContent=hearts.notice()
    notice.hidden=!notice.textContent
  })
  const back=dialog.querySelector<HTMLButtonElement>('.back')!
  const close=dialog.querySelector<HTMLButtonElement>('.close')!
  let selected:HTMLButtonElement,scrollTop=0
  let returnURL:string
  let view:string
  function leavePost(){
    const actions=meta.querySelector('.post-actions')
    if(!actions)return
    selected.parentElement!.append(actions)
    history.replaceState(history.state,'',returnURL)
  }
  function showList(){
    leavePost()
    article.hidden=back.hidden=true
    filters.hidden=list.hidden=false
    list.scrollTop=scrollTop
    selected.focus({preventScroll:true})
  }
  function backToList(){
    showList()
    trackList(view,'back')
  }
  const rows=posts.map(({id,title,body,byline,date,posted,url,pages,stance},index)=>{
    const li=document.createElement('li')
    li.value=posts.length-index
    const row=document.createElement('button')
    const heart=heartButton(hearts,id,title)
    const link=()=>daejaboURL(id,view)
    const actions=document.createElement('span')
    actions.className='post-actions'
    const share=shareButton(title,link,notify)
    // Capture before the native share sheet can background the page.
    share.addEventListener('click',()=>trackAction(view,id,article.hidden,'share'),true)
    heart.button.addEventListener('click',()=>trackAction(view,id,article.hidden,'heart'),true)
    actions.append(heart.button,share)
    buttons.set(id,heart)
    row.className='read'
    row.innerHTML='<span></span><strong></strong><small></small>'
    row.querySelector('span')!.textContent=String(li.value).padStart(2,'0')
    row.querySelector('strong')!.textContent=title
    const stamp=(posted?'게시일 ':'')+date.replaceAll('-','.')
    row.querySelector('small')!.textContent=stamp+'  ·  '+byline
    function read(entry:'list'|'shared_link'){
      selected=row
      meta.append(actions)
      const permalink=link()
      if(location.href!==permalink)history.replaceState(history.state,'',permalink)
      scrollTop=list.scrollTop
      filters.hidden=list.hidden=true
      article.hidden=back.hidden=false
      article.querySelector('h3')!.textContent=title
      article.querySelector('p span')!.textContent=stamp+' · '+byline
      article.querySelector('a')!.href=url
      const content=article.querySelector('div')!
      content.textContent=body
      pages.forEach((src,index)=>{
        const zoom=document.createElement('button')
        const image=new Image()
        image.alt=title+' '+(index+1)+'쪽'
        image.src=src
        zoom.setAttribute('aria-label',image.alt+' 확대')
        zoom.setAttribute('aria-pressed','false')
        zoom.onclick=()=>{
          const enlarged=zoom.classList.toggle('enlarged')
          zoom.setAttribute('aria-pressed',String(enlarged))
        }
        zoom.append(image)
        content.append(zoom)
      })
      article.scrollTop=0
      article.focus()
      trackDetail(view,id,entry)
    }
    row.onclick=()=>read('list')
    li.append(row,actions)
    return {id:String(id),stance,li,read}
  })
  function filterList(stance:Stance|null){
    const visible=rows.filter(row=>!stance||row.stance===stance)
    list.replaceChildren(...visible.map(({li})=>li))
    list.scrollTop=0
    for(const option of filters.querySelectorAll('button')){
      option.setAttribute('aria-pressed',String(option.value===(stance??'전체')))
    }
  }
  for(const stance of [null,'찬성','반대'] as const){
    const option=document.createElement('button')
    option.value=stance??'전체'
    option.textContent=stance?'탄핵 '+stance:'전체'
    option.onclick=()=>filterList(stance)
    filters.append(option)
  }
  function open(postID?:string){
    if(button.hidden||dialog.open)return
    // A previous close event may still be queued if we reopen immediately.
    leavePost()
    view=daejaboView(atEast())
    feedback.textContent=''
    const url=new URL(location.href)
    if(postID!==undefined)url.searchParams.delete('daejabo')
    returnURL=url.href
    selected=filters.querySelector('button')!
    scrollTop=0
    filterList(null)
    dialog.showModal()
    hearts.setOpen(true)
    showList()
    onChange()
    if(postID===undefined){
      trackList(view,'board')
    }else{
      const target=rows.find(row=>row.id===postID)
      if(!target){
        history.replaceState(history.state,'',returnURL)
        notify('해당 대자보를 찾을 수 없습니다.')
        trackList(view,'missing_link')
        return
      }
      target.li.scrollIntoView({block:'nearest'})
      target.read('shared_link')
    }
  }
  button.onclick=()=>open()
  back.onclick=backToList
  close.onclick=()=>dialog.close()
  dialog.onkeydown=e=>{
    e.stopPropagation()
    if(e.key!=='Escape')return
    e.preventDefault()
    if(e.repeat)return
    if(article.hidden)dialog.close()
    else backToList()
  }
  dialog.oncancel=e=>{
    if(!article.hidden){e.preventDefault();backToList()}
  }
  dialog.onclose=()=>{
    if(dialog.open)return
    leavePost()
    hearts.setOpen(false)
    onChange()
  }
  document.body.append(button,dialog)
  return {button,dialog,openShared(){
    const id=new URLSearchParams(location.search).get('daejabo')
    if(id!==null)open(id)
  }}
}
