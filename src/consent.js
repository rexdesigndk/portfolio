(()=>{
 const id='G-4WSYNDEQ7Z';
 const key='rex-portfolio-v1-'+(id||'preview');
 const ttl=180*86400;
 const banner=document.querySelector('.choice');
 const status=document.querySelector('#status');
 let active=false, opener;
 function saved(){
   try{const item=JSON.parse(localStorage.getItem(key));if(item?.until>Date.now())return item.value}catch{}
 }
 function update(value){
   if(status)status.textContent=!id?'Google Analytics is not connected. No analytics data is collected.':value==='yes'?'Analytics allowed.':'Analytics off.';
 }
 function open(){
   banner.hidden=false;
   banner.querySelector('h2').focus();
 }
 banner.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();banner.hidden=true;opener?.focus()}
 });
 document.querySelectorAll('.settings').forEach(button=>button.onclick=()=>{opener=button;open()});
 function enable(){
   if(!id||active)return;
   active=true;
   window.dataLayer=window.dataLayer||[];
   window.gtag=function(){window.dataLayer.push(arguments)};
   gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   gtag('js',new Date());
   gtag('config',id,{cookie_domain:'none',cookie_path:'/',cookie_expires:ttl,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname});
   const tag=document.createElement('script');
   tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
   document.head.append(tag);
 }
 function disable(){
   if(!id)return;
   window['ga-disable-'+id]=true;
   for(const name of ['_ga','_ga_'+id.slice(2)])document.cookie=name+'=; Max-Age=0; Path=/; Secure';
   if(active)location.reload();
 }
 function choose(value){
   try{localStorage.setItem(key,JSON.stringify({value,until:Date.now()+ttl*1000}))}catch{}
   banner.hidden=true;(opener||[...document.querySelectorAll('.settings')].find(b=>b.getClientRects().length))?.focus();update(value);
   if(value==='yes'){if(id)window['ga-disable-'+id]=false;enable()}else disable();
 }
 document.querySelector('#accept').onclick=()=>choose('yes');
 document.querySelector('#reject').onclick=()=>choose('no');
 function sync(){
   const value=saved();update(value);
   banner.hidden=!!value||!!status;
   if(value==='yes'){if(id)window['ga-disable-'+id]=false;enable()}else if(active)disable();
 }
 window.addEventListener('storage',sync);
 window.addEventListener('pageshow',sync);
 sync();
})();
