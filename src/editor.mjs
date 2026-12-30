import {renderCase} from './case-renderer.mjs'
if(window.parent!==window && new URLSearchParams(location.search).has('_storyblok')){
  const script=document.createElement('script')
  script.src='https://app.storyblok.com/f/storyblok-v2-latest.js'
  script.onload=()=>{
    const bridge=new window.StoryblokBridge()
    const note=document.createElement('p')
    note.setAttribute('role','status')
    note.textContent='Showing the site copy. Edit a field to preview your draft.'
    document.querySelector('.case').before(note)
    bridge.on('input',({story})=>{
      if(story?.content?.component!=='case_study')return
      try{
        const result=renderCase(story)
        document.querySelector('.case-summary').outerHTML=result.sidebar
        document.querySelector('.case').outerHTML=result.html
        note.hidden=true
      }catch{
        note.hidden=false
        note.textContent='Complete the title, content and media fields to refresh this preview.'
      }
    })
  }
  document.head.append(script)
}
