// A page in the back/forward cache can retain a whole map's GPU allocation
// while a second copy is opened. Release the context on navigation only.
// The existing loss/restore path rehydrates the GPU from the live game.
export function releaseCachedGraphics(canvas:HTMLCanvasElement,gl:WebGL2RenderingContext) {
  let held:WEBGL_lose_context|null=null
  let away=false,notified=false
  function resume(){
    if(away||!notified||!held)return
    const extension=held
    held=null
    extension.restoreContext()
  }
  canvas.addEventListener('webglcontextlost',()=>{
    if(!held)return
    notified=true
    // A frozen page may receive the lost event after pageshow. All loss
    // handlers (including preventDefault) must finish before restoring.
    window.setTimeout(resume,0)
  })
  window.addEventListener('pagehide',event=>{
    away=true
    if(!event.persisted||gl.isContextLost())return
    notified=false
    held=gl.getExtension('WEBGL_lose_context')
    held?.loseContext()
  })
  window.addEventListener('pageshow',()=>{
    away=false
    resume()
  })
}
