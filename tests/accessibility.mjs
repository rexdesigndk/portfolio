import {chromium} from 'playwright-core'
import axe from 'axe-core'
import {strict as assert} from 'node:assert'
const browser=await chromium.launch({channel:'chrome',headless:true})
let failures=0
const check=(ok,message)=>{if(!ok){failures++;console.log('FAIL '+message)}}
try{
for(const width of [320,1440]){
 const page=await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'})
 const key=value=>page.keyboard.press(value)
 const focus=()=>page.evaluate(()=>document.activeElement.id||document.activeElement.className)
 const scan=async label=>{
   await page.addScriptTag({content:axe.source})
   const result=await page.evaluate(async()=>{
    const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})
    return {pass:r.passes.length,manual:r.incomplete.map(i=>i.id),issues:r.violations.map(i=>[i.id,i.nodes.map(n=>n.target)])}
   })
   console.log('SCAN',width,label,JSON.stringify(result))
   check(!result.issues.length,label+' axe')
   check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),label+' reflow')
 }
 const go=p=>page.goto('http://127.0.0.1:8173/'+p)
 await go('')
 await scan('cookie banner')
 await page.locator('#reject').click()
 for(const path of ['','about.html','privacy.html','cases/continia-partnerzone/']){
   await go(path)
   await scan(path||'work')
   check(await page.locator('img,video,.case-media,.frame,.media-slot').evaluateAll(nodes=>
     nodes.every(node=>getComputedStyle(node).borderRadius==='8px')
   ),path+' media corners')
   if(path.startsWith('cases/')){
     const summary=page.locator('aside .case-summary')
     assert.equal(await page.locator('aside .social').count(),0)
     assert.equal(await page.locator('.case .media-slot').count(),0)
     assert.ok(await page.locator('.case img[src*="covers/continia-"]').evaluateAll(async images=>{
       await Promise.all(images.map(img=>{img.loading='eager';return img.decode()}))
       return images.length===5 && images.every(img=>img.naturalWidth && img.alt && img.clientWidth<=innerWidth)
     }))
     assert.equal(await summary.locator('h1').count(),1)
     assert.ok(await summary.locator('.case-intro').innerText())
     assert.equal(await summary.locator('.project-name').count(),0)
     assert.equal(await summary.locator('.case-intro').evaluate(el=>getComputedStyle(el).fontSize),'14px')
     assert.ok(await page.locator('.case-summary h2,.case-facts dt').evaluateAll(nodes=>nodes.length>1&&nodes.every(el=>getComputedStyle(el).textTransform==='uppercase')))
     assert.equal(await summary.locator('.stat').count(),2)
     assert.equal(await page.locator('main h1,main .case-results').count(),0)
     const metrics=await summary.locator('.stat strong').allTextContents()
     const featured=await page.locator('main .stat strong').allTextContents()
     assert.ok(featured.every(value=>!metrics.includes(value)))
     assert.deepEqual(featured,['50%'])
     assert.equal(await summary.locator('.back').evaluate(a=>new URL(a.href).pathname),'/')
     const box=await summary.boundingBox(),story=await page.locator('.case').boundingBox()
     check(width<700?box.y+box.height<=story.y:box.x+box.width<=story.x,'Case overview layout')
   }
   await key('Tab')
   check(await focus()==='skip','first tab '+path)
   await key('Enter')
   check(await focus()==='content','skip target '+path)
   await page.addStyleTag({content:'* {line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'})
   check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+' text spacing')
 }
 await go('')
 await page.locator('.projects img[src$="egeskov-mobile.webp"]').evaluate(img=>{img.loading='eager';return img.decode()})
 assert.deepEqual(await page.locator('.projects button.preview').evaluateAll(nodes=>nodes.map(n=>n.dataset.name)),['Continia PartnerZone','Scankab'])
 const settings=page.locator('.settings:visible').first()
 await settings.focus()
 await key('Enter')
 check(await focus()==='cookie-title','cookie focus')
 await key('Escape')
 check(await settings.evaluate(b=>b===document.activeElement),'restore focus')
 await page.getByRole('link',{name:'About me',exact:true}).focus()
 await key('Enter')
 await page.locator('.about-title').waitFor({timeout:4000})
 check(await page.locator('.about-title').evaluate(b=>b===document.activeElement),'About focus')
 check(await page.locator('.profile').isVisible(),'About profile')
 check(await page.locator('.profile img,.personal img').evaluateAll(async images=>{
   await Promise.all(images.map(img=>{img.loading='eager';return img.decode()}))
   return images.length===7 && images.every(img=>img.naturalWidth>0)
 }),'About gallery and portrait')
 check(await page.locator('.local-time:visible time').evaluate(el=>el.textContent===new Intl.DateTimeFormat('en-US',{timeZone:'Europe/Copenhagen',hour:'numeric',minute:'2-digit'}).format(new Date()).replace(/\s/g,' ')),'Danish clock')
 const clock=page.locator('.clock-toy:visible')
 await clock.click({clickCount:3})
 assert.equal(await clock.getAttribute('data-hits'),'3')
 assert.ok(await clock.evaluate(b=>b.getAnimations({subtree:true}).length===0))
 await clock.press('Enter')
 assert.equal(await clock.getAttribute('data-hits'),'0')
 await page.goBack()
 await page.locator('.projects').waitFor({timeout:4000})
 check(await page.locator('.projects video').evaluateAll(v=>v.every(el=>el.paused)),'reduced motion')
 check(!await page.locator('.profile').isVisible(),'Work intro restored')
 const pending=page.locator('article:has(.pending)').first()
 if(await pending.count()){
   await pending.locator('.pending').press('Enter')
   check(await pending.locator('.case-cue').evaluate(el=>el.textContent==='Coming soon'&&getComputedStyle(el).opacity==='1'),'Pending case keyboard feedback')
   await pending.evaluate(el=>el.classList.remove('notified'))
   await pending.locator('.case-media').click({force:true})
   check(await pending.evaluate(el=>el.classList.contains('notified')),'Pending card feedback')
 }
 const play=page.locator('button.preview').first()
 await play.focus()
 await key('Space')
 await page.waitForFunction(()=>!document.querySelector('.case-media video').paused,null,{timeout:5000})
 await key('Space')
 await page.waitForFunction(()=>document.querySelector('button.preview').getAttribute('aria-label').startsWith('Play '))
 check(await play.getAttribute('aria-label').then(s=>s.startsWith('Play ')),'pause label')
 const box=await play.boundingBox()
 assert.equal(box.width,44)
 assert.equal(box.height,44)
 const before=page.url()
 await play.click({position:{x:2,y:2}})
 assert.equal(page.url(),before)
 await page.waitForFunction(()=>!document.querySelector('.case-media video').paused,null,{timeout:5000})
 await play.click({position:{x:42,y:42}})
 assert.equal(page.url(),before)
 assert.ok(await page.locator('.case-media video').first().evaluate(v=>v.paused))
 const card=page.locator('.projects article').first()
 await card.scrollIntoViewIfNeeded()
 const media=await card.locator('.case-media').boundingBox()
 await page.mouse.move(media.x+32,media.y+32)
 assert.equal(await card.locator('.case-cue').evaluate(el=>getComputedStyle(el).opacity),'1')
 await page.emulateMedia({reducedMotion:'no-preference'})
 await page.waitForFunction(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches && document.querySelector('.case-media video').readyState>=2,null,{timeout:5000})
 await page.mouse.move(media.x+42,media.y+42,{steps:5})
 const lens=card.locator('.case-cue canvas')
 await lens.waitFor({state:'visible',timeout:5000})
 assert.ok(await lens.evaluate(c=>c.getContext('2d').getImageData(1,1,1,1).data[3]===255))
 assert.ok(await card.evaluate(node=>{
   const cue=getComputedStyle(node.querySelector('.case-cue'),'::after')
   const control=getComputedStyle(node.querySelector('button.preview span'))
   return cue.backgroundImage.includes('linear-gradient') && cue.backgroundImage===control.backgroundImage && cue.color===control.color
 }))
 // Sample the frosted fill under the label at both ends of the luminance range.
 for(const bg of ['black','white']){
   const sample=await page.evaluateHandle(bg=>{
     const node=document.createElement('div')
     node.style.cssText='position:fixed;top:0;left:0;z-index:99999;padding:8px;background:'+bg
     node.innerHTML='<span class="case-cue" style="position:relative;transform:none;opacity:1;transition:none;width:128px"></span>'
     document.body.append(node)
     return node
   },bg)
   const png=await sample.asElement().screenshot()
   const ratio=await sample.evaluate(async(node,data)=>{
     const img=new Image()
     img.src='data:image/png;base64,'+data
     await img.decode()
     const ctx=document.createElement('canvas').getContext('2d')
     ctx.drawImage(img,0,0,144,60)
     const lum=rgb=>[.2126,.7152,.0722].reduce((sum,w,i)=>{
       const v=rgb[i]/255
       return sum+w*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
     },0)
     const ink=lum(getComputedStyle(node.firstChild).color.match(/\d+/g))
     let min=Infinity
     for(let x=28;x<=116;x+=4)for(let y=23;y<=37;y+=2)
       min=Math.min(min,(ink+.05)/(lum(ctx.getImageData(x,y,1,1).data)+.05))
     node.remove()
     return min
   },png.toString('base64'))
   console.log('Cue contrast',bg,ratio)
   assert.ok(ratio>=4.5)
 }
 await page.mouse.move(1,1)
 await lens.waitFor({state:'hidden',timeout:3000})
 await page.mouse.click(media.x+32,media.y+32)
 await page.waitForURL('**/preview-continia.html',{timeout:4000})
 await page.goBack()
 await page.locator('.read-case').first().press('Enter')
 await page.waitForURL('**/preview-continia.html',{timeout:4000})
 const toy=page.locator('.clock-toy:visible')
 await toy.click({clickCount:3})
 await page.waitForTimeout(900)
 assert.ok(await toy.evaluate(b=>Array.from(b.querySelectorAll('path')).every(p=>new DOMMatrix(getComputedStyle(p).transform).f>=29)))
 await toy.click()
 await page.waitForTimeout(700)
 assert.ok(await toy.evaluate(b=>new DOMMatrix(getComputedStyle(b.querySelector('path')).transform).f===4))
 await page.setViewportSize({width:2560,height:1440})
 const article=await page.locator('.case').boundingBox()
 const container=await page.locator('#content').boundingBox()
 assert.equal(article.width,960)
 assert.ok(Math.abs(article.x-container.x-(container.width-article.width)/2)<1)
 console.log('PASS card, pause target and keyboard',width)
 await page.close()
}
}finally{await browser.close()}
assert.equal(failures,0)
