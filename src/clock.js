(()=>{
 const format=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const clocks=[...document.querySelectorAll('.local-time')];
 const ns='http://www.w3.org/2000/svg';
 const pose=(x,y,a)=>'translate('+x+'px,'+y+'px) rotate('+a+'deg)';
 const pile=[[10,33,12],[27,33,-14],[40,37,158],[40,44,-4],[24,43,181],[8,44,4],[12,39,164],[25,38,10],[35,29,77],[11,29,104]];
 let hits=0,hour=0,minute=0;
 const faces=clocks.map(clock=>{
   const button=document.createElement('button');
   button.type='button';
   button.className='clock-toy';
   const svg=document.createElementNS(ns,'svg');
   svg.setAttribute('viewBox','0 0 48 48');
   svg.setAttribute('aria-hidden','true');
   const parts=pile.map((_,i)=>{
     const p=document.createElementNS(ns,'path');
     p.setAttribute('d',i<8?'M-7.7 1.54 A20 20 0 0 1 7.7 1.54':i===8?'M0 7.5V-7.5':'M0 5V-5');
     p.setAttribute('stroke',i===9?'#ffc536':'currentColor');
     p.setAttribute('stroke-width','2');
     if(i>=8)p.setAttribute('stroke-linecap','round');
     svg.append(p);
     return p;
   });
   button.append(svg);
   clock.querySelector('i').replaceWith(button);
   button.addEventListener('click',()=>{
     hits=(hits+1)%4;
     render(true);
   });
   return {button,parts,svg};
 });
 function render(interactive){
   for(const {button,parts,svg} of faces){
     button.dataset.hits=hits;
     button.setAttribute('aria-label',hits===3?'Reassemble clock':hits===2?'Break clock apart':'Tap clock '+(3-hits)+' times to break it apart');
     const animate=interactive&&!motion.matches&&button.offsetWidth&&svg.animate;
     if(interactive)svg.getAnimations().forEach(a=>a.cancel());
     if(animate&&hits>0&&hits<3){
       const angle=hits===1?7:-14;
       svg.animate([0,angle,-angle*.65,angle*.3,0].map(a=>({transform:'rotate('+a+'deg)'})),{duration:320});
     }
     parts.forEach((p,i)=>{
       const angle=i<8?i*45:i===8?minute:hour;
       const radius=i<8?20:i===8?7.5:5;
       const rad=angle*Math.PI/180;
       const x=24+radius*Math.sin(rad),y=24-radius*Math.cos(rad);
       const [tx,ty,rotation]=pile[i];
       const home=pose(x,y,angle),rest=pose(tx,ty,rotation);
       const start=getComputedStyle(p).transform;
       if(interactive)p.getAnimations().forEach(a=>a.cancel());
       p.style.transform=hits===3?rest:home;
       if(!animate||hits===1||hits===2)return;
       if(hits===3){
         const arc=rotation+(i%2?360:-360);
         p.animate([
           {transform:start,offset:0,easing:'ease-out'},
           {transform:pose(x+(tx-x)*.24,y-5-i%4,angle+(arc-angle)*.25),offset:.2,easing:'ease-in'},
           {transform:pose(tx,ty,arc-12),offset:.72,easing:'ease-out'},
           {transform:pose(tx,ty-4,arc+7),offset:.84,easing:'ease-in'},
           {transform:pose(tx,ty,arc),offset:1}
         ],{duration:590+i*18});
       }else{
         p.animate([{transform:start},{transform:home}],{duration:430+i*10,easing:'cubic-bezier(.22,.85,.25,1.08)'});
       }
     });
   }
 }
 function tick(){
   const now=new Date(),value=format.format(now);
   const [h,m]=value.split(':').map(Number);
   hour=30*h+m/2;
   minute=6*m;
   clocks.forEach(clock=>clock.querySelector('time').textContent=(h%12||12)+':'+value.slice(-2)+(h>=12?' PM':' AM'));
   render(false);
   setTimeout(tick,60050-now.getSeconds()*1000-now.getMilliseconds());
 }
 motion.addEventListener('change',()=>faces.forEach(({svg})=>svg.getAnimations({subtree:true}).forEach(a=>a.cancel())));
 tick();
})();