import {language,onLocaleChange,t,type Message} from '../../i18n'
import {nearBoard} from './locations'
import type {ChatClient,ChatEvent,ChatMessage,ChatStatus} from '../chat/chat-client'
import './guestbook.css'

export function bindGuestbook(client:ChatClient, requestID:()=>string) {
  const button=document.createElement('button')
  button.className='board-open'
  button.hidden=true
  button.innerHTML='<kbd>B</kbd> <span></span> <strong hidden></strong>'
  const badge=button.querySelector('strong')!
  const dialog=document.createElement('dialog')
  dialog.className='guestbook'
  dialog.setAttribute('aria-labelledby','board-title')
  dialog.innerHTML=`
    <header><h2 id="board-title"></h2><button type="button">×</button></header>
    <section tabindex="0"><ol aria-live="polite"></ol>
      <div role="status" hidden></div><button type="button" hidden></button>
    </section>
    <div role="status"></div>
    <form><input autocomplete="off" dir="auto"><footer><span></span><small></small><button></button></footer></form>`
  document.body.append(button,dialog)
  const close=dialog.querySelector('header button') as HTMLButtonElement
  const list=dialog.querySelector('ol')!
  const section=dialog.querySelector('section')!
  const retry=section.querySelector('button')!
  const loading=section.querySelector('div')!
  const notice=dialog.querySelector(':scope > div') as HTMLDivElement
  const form=dialog.querySelector('form')!
  const input=dialog.querySelector('input')!
  const send=dialog.querySelector('footer button') as HTMLButtonElement
  const counter=dialog.querySelector('small')!
  const posts=new Map<string,ChatMessage>()
  let state:ChatStatus='connecting', cursor:string|null=null
  let history:string|undefined, draft:{id:string;text:string}|undefined
  let loadingTimer:number|undefined, sendingTimer:number|undefined
  let failed=false, error:Message|undefined
  const text=()=>input.value.trim()

  function refresh(){
    const count=Array.from(text()).length
    counter.textContent=count+' / 280'
    input.readOnly=sendingTimer!==undefined
    send.disabled=state!=='ready'||input.readOnly||!count||count>280
    retry.hidden=state!=='ready'||!!history||!failed
    loading.hidden=!history
    notice.textContent=state!=='ready'?t(state==='disabled'?'boardOffline':state==='connecting'?'chatConnecting':'chatReconnecting'):
      count>280?t('chatInvalid'):error?t(error):!history&&!posts.size&&!failed?t('boardEmpty'):''
    notice.hidden=!notice.textContent
  }

  function rows(messages:ChatMessage[]){
    const format=new Intl.DateTimeFormat(language(),{dateStyle:'medium',timeStyle:'short'})
    const sorted=messages.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)||b.id.localeCompare(a.id))
    return sorted.map(post=>{
      const row=document.createElement('li')
      const name=document.createElement('bdi')
      const date=document.createElement('time')
      const body=document.createElement('p')
      name.textContent=post.sender.nickname
      date.dateTime=post.createdAt
      date.textContent=format.format(new Date(post.createdAt))
      body.dir='auto'
      body.textContent=post.text
      row.append(name,date,body)
      return row
    })
  }

  function localize(){
    button.querySelector('span')!.textContent=t('boardOpen')
    badge.textContent=t('boardNew')
    dialog.querySelector('h2')!.textContent=t('boardTitle')
    close.setAttribute('aria-label',t('boardClose'))
    input.placeholder=t('boardPlaceholder')
    input.setAttribute('aria-label',input.placeholder)
    send.textContent=t('boardSend')
    retry.textContent=t('retry')
    loading.textContent=t('boardLoading')
    list.replaceChildren(...rows([...posts.values()]))
    refresh()
  }
  localize()
  onLocaleChange(localize)

  function finishHistory(retry:boolean){
    window.clearTimeout(loadingTimer)
    history=undefined
    failed=retry
    refresh()
  }
  function load(){
    if(state!=='ready'||history)return
    history=requestID()
    if(!client.boardHistory(history,cursor??''))return finishHistory(true)
    loadingTimer=window.setTimeout(()=>finishHistory(true),12000)
    refresh()
  }
  function loadNearEnd(){
    if(!dialog.open||!cursor||failed||history||!section.clientHeight)return
    if(section.scrollHeight-section.scrollTop-section.clientHeight<=160)load()
  }
  function reset(){
    posts.clear()
    list.replaceChildren()
    cursor=null
    finishHistory(false)
    load()
  }
  function finishPost(reason?:Message){
    window.clearTimeout(sendingTimer)
    sendingTimer=undefined
    error=reason
    if(!reason){
      draft=undefined
      input.value=''
      section.scrollTop=0
    }
    refresh()
  }

  button.onclick=()=>{
    if(button.hidden||dialog.open)return
    client.reopenAfterFlood()
    badge.hidden=true
    dialog.showModal()
    reset()
  }
  close.onclick=()=>dialog.close()
  dialog.onclose=()=>finishHistory(false)
  dialog.addEventListener('keydown',e=>e.stopPropagation())
  retry.onclick=load
  section.addEventListener('scroll',loadNearEnd)
  new ResizeObserver(loadNearEnd).observe(section)
  input.oninput=()=>{error=undefined;refresh()}
  form.onsubmit=e=>{
    e.preventDefault()
    if(send.disabled)return
    if(draft?.text!==text())draft={id:requestID(),text:text()}
    if(!client.boardPost(draft.id,draft.text))return finishPost('chatSendFailed')
    error=undefined
    sendingTimer=window.setTimeout(()=>finishPost('chatSendFailed'),12000)
    refresh()
  }
  return {
    button,dialog,
    near:nearBoard,
    status(next:ChatStatus){
      state=next
      if(next!=='ready'){
        finishHistory(false)
        if(sendingTimer!==undefined)finishPost('chatSendFailed')
      }else if(dialog.open)reset()
      refresh()
    },
    receive(event:ChatEvent){
      if(event.type==='ready')dialog.querySelector('footer span')!.textContent=event.guest.nickname
      if(event.type==='boardHistory'&&event.requestId===history){
        const page:ChatMessage[]=[]
        for(const post of event.messages){
          if(posts.has(post.id))continue
          posts.set(post.id,post)
          page.push(post)
        }
        // Live posts may arrive before the first page. Later pages are strictly older.
        if(cursor)list.append(...rows(page))
        else list.replaceChildren(...rows([...posts.values()]))
        cursor=event.nextBefore
        finishHistory(false)
        loadNearEnd()
      }else if(event.type==='boardPost'||event.type==='boardSent'){
        if(dialog.open){
          const offset=section.scrollTop, height=section.scrollHeight
          posts.set(event.message.id,event.message)
          list.replaceChildren(...rows([...posts.values()]))
          if(offset>0)section.scrollTop=offset+section.scrollHeight-height
          refresh()
        }else if(event.type==='boardPost')badge.hidden=false
        if(event.type==='boardSent'&&draft?.id===event.requestId){
          if(text()===draft.text)finishPost()
          else draft=undefined
        }
      }else if(event.type==='error'){
        if(event.requestId===history)finishHistory(true)
        if(event.requestId===draft?.id)finishPost(event.code==='rateLimit'?'chatRateLimit':'chatSendFailed')
      }
    },
  }
}
