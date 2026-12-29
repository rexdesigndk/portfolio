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
for(const card of cards){
 const cue=card.querySelector('.case-cue');
 if(!cue)continue;
 const media=cue.parentElement;
 card.addEventListener('pointermove',event=>{
   if(!finePointer.matches||motion.matches||event.pointerType==='touch')return;
   const box=media.getBoundingClientRect();
   const x=Math.min(box.width-cue.offsetWidth-12,Math.max(12,event.clientX-box.left+16));
   const y=Math.min(box.height-cue.offsetHeight-56,Math.max(12,event.clientY-box.top+16));
   cue.style.transform='translate('+x+'px,'+y+'px)';
 });
}
