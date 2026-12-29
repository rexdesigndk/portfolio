const grid=document.querySelector('.projects');
const cards=[...grid.children];
function layout(){
  const stagger = cards.length && cards[0].offsetWidth < grid.clientWidth-1;
  grid.classList.toggle('ready',Boolean(stagger));
  const style=getComputedStyle(grid);
  const gap=parseFloat(style.getPropertyValue('--row-gap') || style.getPropertyValue('--grid-gap')) || 0;
  for(const card of cards){
    card.style.gridRow=grid.classList.contains('ready')&&!card.hidden?'span '+(card.offsetHeight+gap):'';
  }
}
const resize=new ResizeObserver(layout);
resize.observe(document.body);
for(const card of cards)resize.observe(card);
addEventListener('resize',layout);
document.fonts.ready.then(layout);
layout();

const motion=matchMedia('(prefers-reduced-motion: reduce)');
const previews=new IntersectionObserver(entries=>{
  for(const {target,intersectionRatio} of entries){
    if(intersectionRatio<0.25) target.pause();
    else if(!motion.matches && !target.dataset.paused) target.play().catch(()=>{});
  }
},{threshold:[0,0.25]});
for(const button of grid.querySelectorAll('button.preview')){
  const video=button.parentElement.querySelector('video');
  function update(){
    button.classList.toggle('playing',!video.paused);
    button.setAttribute('aria-label',(video.paused?'Play ':'Pause ')+button.dataset.name+' preview');
  }
  video.onplay=video.onpause=update;
  button.onclick=()=>{
    if(video.paused){ delete video.dataset.paused; video.play().catch(update); }
    else { video.dataset.paused='true'; video.pause(); }
  };
  motion.addEventListener('change',()=>{if(motion.matches) video.pause()});
  previews.observe(video);
}

const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
const solid=matchMedia('(prefers-reduced-transparency:reduce), (prefers-contrast:more), (forced-colors:active)');

// Build the capsule's optical profile once per size. The middle magnifies
// gently. Near the rim the sample bends inward and separates by colour.
function lensMap(w,h){
 const map=new Int32Array(w*h*3);
 const radius=h/2, straight=Math.max(0,(w-h)/2);
 const clamp=(n,max)=>Math.min(max,Math.max(0,Math.round(n)));
 for(let j=0,k=0;j<h;j++)for(let i=0;i<w;i++){
   const x=i+.5-w/2,y=j+.5-radius;
   const dx=x-Math.max(-straight,Math.min(straight,x));
   const distance=Math.hypot(dx,y);
   const edge=Math.max(0,1-(radius-distance)/(radius*.40));
   const bend=Math.pow(Math.min(1,edge),2);
   const strength=.48*bend;
   for(let channel=-1;channel<=1;channel++){
     const amount=strength+channel*.042*bend;
     const sx=clamp(i-x*.055-dx*amount,w-1);
     const sy=clamp(j-y*.055-y*amount,h-1);
     map[k++]=(sy*w+sx)*4+channel+1;
   }
 }
 return map;
}
function makeLens(cue,source){
 const surface=document.createElement('canvas'), sample=document.createElement('canvas');
 const ctx=surface.getContext('2d'), crop=sample.getContext('2d',{willReadFrequently:true});
 if(!ctx||!crop)return;
 let map,output;
 surface.hidden=true;
 cue.prepend(surface);
 return (x,y,box)=>{
   const sw=source.videoWidth||source.naturalWidth,sh=source.videoHeight||source.naturalHeight;
   if(!sw||!sh||!box.width||!box.height)return;
   const scale=Math.min(2,window.devicePixelRatio||1);
   const cw=cue.offsetWidth,ch=cue.offsetHeight;
   const w=Math.round(cw*scale),h=Math.round(ch*scale);
   if(!map||surface.width!==w||surface.height!==h){
     surface.width=sample.width=w;surface.height=sample.height=h;
     map=lensMap(w,h);output=ctx.createImageData(w,h);
   }
   const fit=Math.max(box.width/sw,box.height/sh);
   const left=(sw-box.width/fit)/2+x/fit,top=(sh-box.height/fit)/2+y/fit;
   crop.drawImage(source,left,top,cw/fit,ch/fit,0,0,w,h);
   const pixels=crop.getImageData(0,0,w,h).data,dest=output.data;
   for(let i=0,k=0;i<dest.length;i+=4){
     dest[i]=pixels[map[k++]];dest[i+1]=pixels[map[k++]];dest[i+2]=pixels[map[k++]];dest[i+3]=255;
   }
   ctx.putImageData(output,0,0);
   surface.hidden=false;
 };
}
for(const card of cards){
 const cue=card.querySelector('.case-cue');
 if(!cue)continue;
 const media=cue.parentElement,source=media.querySelector('img,video');
 const label=document.createElement('span');
 label.textContent=cue.textContent;
 cue.replaceChildren(label);
 let paint,failed=false,frame=0,last=0,px,py,dirty=false;
 function stop(){
   cancelAnimationFrame(frame);frame=0;
   const canvas=cue.querySelector('canvas');
   if(canvas)canvas.hidden=true;
 }
 function draw(now){
   frame=0;
   if(!finePointer.matches||motion.matches||!card.querySelector('.read-case:hover'))return stop();
   if(dirty||now-last>=33){
     const box=media.getBoundingClientRect();
     const x=Math.max(8,Math.min(box.width-cue.offsetWidth-8,px-box.left+16));
     const y=Math.max(8,Math.min(box.height-cue.offsetHeight-56,py-box.top+16));
     cue.style.transform='translate('+x+'px,'+y+'px)';
     if(source&&!solid.matches&&!failed){
       try{
         paint ||= makeLens(cue,source);
         paint?.(x,y,box);
       }catch{
         // Remote assets can disallow canvas sampling. Keep the CSS lens.
         failed=true;cue.querySelector('canvas')?.remove();
       }
     }
     last=now;dirty=false;
   }
   if(!failed&&!solid.matches&&source?.tagName==='VIDEO'&&!source.paused)frame=requestAnimationFrame(draw);
 }
 function move(event){
   if(event.pointerType==='touch'||!finePointer.matches||motion.matches||event.target.closest('button.preview'))return stop();
   px=event.clientX;py=event.clientY;dirty=true;
   if(!frame)frame=requestAnimationFrame(draw);
 }
 card.addEventListener('pointermove',move);
 card.addEventListener('pointerleave',stop);
 motion.addEventListener('change',()=>{if(motion.matches){stop();cue.style.transform=''}});
 solid.addEventListener('change',stop);
}

for(const button of document.querySelectorAll('.pending')){
 let timer;
 button.addEventListener('click',()=>{
   const card=button.closest('article');
   card.classList.add('notified');
   clearTimeout(timer);
   timer=setTimeout(()=>card.classList.remove('notified'),2400);
 });
}
