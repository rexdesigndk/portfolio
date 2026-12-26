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
new ResizeObserver(layout).observe(document.body);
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
  const video=button.querySelector('video');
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
