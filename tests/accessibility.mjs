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
   await key('Tab')
   check(await focus()==='skip','first tab '+path)
   await key('Enter')
   check(await focus()==='content','skip target '+path)
   await page.addStyleTag({content:'* {line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'})
   check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+' text spacing')
 }
 await go('')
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
 await page.goBack()
 await page.locator('.projects').waitFor({timeout:4000})
 check(await page.locator('.projects video').evaluateAll(v=>v.every(el=>el.paused)),'reduced motion')
 const play=page.locator('button.preview').first()
 await play.focus()
 await key('Space')
 await page.waitForFunction(()=>!document.querySelector('button.preview video').paused,null,{timeout:5000})
 await key('Space')
 await page.waitForFunction(()=>document.querySelector('button.preview').getAttribute('aria-label').startsWith('Play '))
 check(await play.getAttribute('aria-label').then(s=>s.startsWith('Play ')),'pause label')
 await page.close()
}
}finally{await browser.close()}
assert.equal(failures,0)
