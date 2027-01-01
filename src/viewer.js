(()=>{
 const dialog=document.createElement('dialog')
 if(!dialog.showModal)return
 dialog.className='viewer'
 dialog.setAttribute('aria-label','Image viewer')
 dialog.innerHTML='<div class="viewer-tools"><button type="button" class="scale">100%</button><button type="button" class="dismiss" aria-label="Close image" autofocus>×</button></div><div class="stage" tabindex="0" role="region" aria-label="Image, scroll to pan at full size"><img alt=""></div>'
 document.body.append(dialog)
 const stage=dialog.querySelector('.stage'),photo=stage.querySelector('img')
 const scale=dialog.querySelector('.scale')
 let origin
 function zoom(full){
   stage.classList.toggle('actual',full)
   scale.textContent=full?'Fit':'100%'
   scale.setAttribute('aria-label',full?'Fit image to screen':'View at 100%')
   if(full){
     stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2
     stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2
   }
 }
 scale.onclick=()=>zoom(!stage.classList.contains('actual'))
 photo.onclick=scale.onclick
 dialog.querySelector('.dismiss').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===stage||e.target===dialog)dialog.close()}
 dialog.onclose=()=>{
   photo.removeAttribute('src')
   origin?.focus({preventScroll:true})
 }
 function enhance(){
   for(const img of document.querySelectorAll('.case-media img,.case img,.personal img,.identity img')){
     if(img.closest('.expandable'))continue
     const wrap=document.createElement('div')
     wrap.className='expandable'
     const button=document.createElement('button')
     button.type='button'
     button.className='expand'
     button.setAttribute('aria-haspopup','dialog')
     button.setAttribute('aria-label','Expand image'+(img.alt?' of '+img.alt:''))
     button.innerHTML='<span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/></svg></span>'
     img.before(wrap)
     wrap.append(img,button)
     button.onclick=()=>{
       origin=button
       photo.alt=img.alt
       photo.src=img.currentSrc||img.src
       zoom(false)
       dialog.showModal()
     }
     if(!img.closest('.case-media'))img.onclick=()=>button.click()
   }
 }
 enhance()
 const content=document.querySelector('#content')
 if(content&&content.querySelector('.case'))new MutationObserver(enhance).observe(content,{childList:true})
})();