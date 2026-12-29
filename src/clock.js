(()=>{
 const format=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Copenhagen',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 function tick(){
   const now=new Date(),value=format.format(now);
   const [h,m]=value.split(':').map(Number);
   document.querySelectorAll('.local-time').forEach(clock=>{
     clock.querySelector('time').textContent=(h%12||12)+':'+value.slice(-2)+(h>=12?' PM':' AM');
     clock.style.setProperty('--hour',(30*h+m/2)+'deg');
     clock.style.setProperty('--minute',(6*m)+'deg');
   });
   setTimeout(tick,60050-now.getSeconds()*1000-now.getMilliseconds());
 }
 tick();
})();