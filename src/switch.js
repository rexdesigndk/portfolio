(()=>{
 const links=[...document.querySelectorAll('.links a')];
 const panels=[...document.querySelectorAll('.panel')];
 const titles=['Jesper Rex Rørkær · Senior Product Designer | B2B SaaS','About me | Jesper Rex'];
 let current=panels.findIndex(p=>!p.hidden);
 function show(next){
   if(next===current)return;
   const from=panels[current],to=panels[next];
   for(const panel of panels){
     panel.getAnimations?.().forEach(a=>a.cancel());
     panel.classList.remove('leaving');
   }
   current=next;
   document.title=titles[next];
   links.forEach((link,i)=>i===next?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current'));
   const motion=to.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
   from.inert=true;
   if(motion)from.classList.add('leaving');
   else from.hidden=true;
   to.hidden=false;
   to.inert=false;
   if(!next)layout();
   to.querySelector('h2').focus({preventScroll:true});
   if(!motion)return;
   const exit=from.animate([{opacity:1},{opacity:0}],{duration:150,easing:'ease-out',fill:'forwards'});
   exit.onfinish=()=>{
     if(from.inert){from.hidden=true;from.classList.remove('leaving')}
     exit.cancel();
   };
   to.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],
    {duration:260,delay:90,fill:'backwards',easing:'cubic-bezier(.22,.61,.36,1)'});
 }
 links.forEach((link,i)=>link.addEventListener('click',e=>{
   if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!history.pushState)return;
   e.preventDefault();
   if(current===i)return;
   history.pushState(null,'',link.href);
   show(i);
 }));
 addEventListener('popstate',()=>show(/\/about(?:\.html|\/)?$/.test(location.pathname)?1:0));
})();