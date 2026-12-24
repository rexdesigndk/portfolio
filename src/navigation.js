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
function checkIcons(){
 document.querySelectorAll('.social i').forEach(i=>{
  if(getComputedStyle(i,'::before').content!=='none')i.classList.add('loaded');
 });
}
checkIcons();
addEventListener('load',checkIcons);
