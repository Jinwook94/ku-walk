// These are standalone CLIs. Chrome can exit before Playwright acknowledges
// shutdown, leaving its transport open. Only bound teardown after all writes.
export async function closeRenderBrowser(browser) {
  if(!browser)return
  let timer
  try {
    await Promise.race([
      browser.close(),
      new Promise(resolve=>{
        timer=setTimeout(()=>{
          console.warn('Chrome shutdown timed out after rendering completed')
          // Allow any pending assertion or build error to propagate first.
          setTimeout(()=>process.exit(process.exitCode??0),1000).unref()
          resolve()
        },8000)
      }),
    ])
  }finally{clearTimeout(timer)}
}
