(()=>{
 const root=document.querySelector('.contact')
 const trigger=root.querySelector('.connect'),panel=root.querySelector('#contact-options')
 const link=panel.querySelector('a'),copy=panel.querySelector('button')
 const status=panel.querySelector('[role=status]'),field=panel.querySelector('input')
 const email=link.getAttribute('href').slice(7)
 let pinned=false,hide,reset
 function open(){
   clearTimeout(hide)
   trigger.setAttribute('aria-expanded','true')
   panel.hidden=false
 }
 function close(){
   clearTimeout(hide)
   pinned=false
   trigger.setAttribute('aria-expanded','false')
   panel.hidden=true
   field.hidden=true
 }
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')open()})
 root.addEventListener('pointerleave',()=>{
   if(!pinned&&!panel.contains(document.activeElement))hide=setTimeout(close,180)
 })
 trigger.onclick=()=>{if(pinned)close();else{pinned=true;open()}}
 trigger.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();open();link.focus()}}
 document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))close()})
 document.addEventListener('focusin',e=>{if(!root.contains(e.target))close()})
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!panel.hidden){
     if(root.contains(document.activeElement))trigger.focus()
     close()
   }
 })
 link.onclick=()=>{trigger.focus();close()}
 copy.onclick=async()=>{
   clearTimeout(reset)
   try{
     await navigator.clipboard.writeText(email)
     copy.textContent='Copied ✓'
     status.textContent='Email address copied'
   }catch{
     if(panel.hidden)return
     field.value=email
     field.hidden=false
     field.select()
     status.textContent='Select and copy the email address'
   }
   reset=setTimeout(()=>{copy.textContent='Copy email';status.textContent=''},2000)
 }
})();