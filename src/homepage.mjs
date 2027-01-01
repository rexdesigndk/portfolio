export const projects = [
  ['Continia PartnerZone','I redesigned Continia’s partner portal and daily active users grew by 230%','Platforms','Daily active users grew from 200 to 660 (+230%). Onboarding completion rose 22%.','continia'],
  ['Continia Price Calculator','I designed a calculator so partners could compare licence costs before buying','Tools','The tool shows how licence choices affect the total price.','price-calculator'],
  ['Elektro Isola','I designed a pipe configurator that guides customers through each specification','Tools','The configurator guides Elektro Isola customers through each requirement.','elektro'],
  ['Scankab','I redesigned project ordering so customers could track every order in one dashboard','Platforms','Scankab customers can track all their orders in one dashboard.','scankab'],
  ['MasterQMS','I redesigned the dashboard so quality teams could see what complaints cost','Platforms','MasterQMS brings complaints, nonconformities and costs into one view.'],
  ['Egeskov','I designed a mobile checkout that lets visitors choose a date before picking tickets','Web','Egeskov visitors choose their visit date before selecting tickets.','egeskov'],
];
const num = n=>String(n).padStart(2,'0');
function preview(name,cover,asset,fallback){
 const mp4=asset && /\.mp4($|\?)/i.test(asset)
 const animated=['Continia PartnerZone','Scankab','Continia Price Calculator'].includes(name)
 const video=animated && (mp4?asset:['continia','scankab'].includes(cover)?'./covers/'+cover+'.mp4':'')
 const still=(asset&&!mp4?asset:'') || (cover==='egeskov'?'./covers/egeskov-mobile.webp':cover==='elektro'?'./covers/elektro-pipe.webp':cover?'./covers/'+cover+'.webp':'')
 if(video)return '<video muted loop playsinline preload="metadata" '+(still?'poster="'+still+'" ':'')+'src="'+video+'" width="960" height="644" aria-hidden="true"></video>'+
 '<button class="preview" type="button" aria-label="Play '+name+' preview" data-name="'+name+'"><span aria-hidden="true"></span></button>'
 const alt=cover==='price-calculator'?'Continia Price Calculator on a tablet showing monthly document volume, optional features and the total monthly price':cover==='egeskov'?'Egeskov mobile homepage, ticket selection and order summary':cover==='elektro'?'Elektro Isola pipe configurator showing material, inner diameter and pipe length options':name
 return still?'<img src="'+still+'" alt="'+alt+'" loading="lazy">':'<div class="frame" aria-hidden="true">'+fallback+'</div>'
}
export function homepage(standalone=false,css,js,links={}){
 const count=num(projects.length);
 const mail='mailto:jesperex@gmail.com';
 return `<!doctype html>
<html lang="en"><head>
<link rel="icon" sizes="32x32" href="./covers/icon32.png">
<link rel="icon" sizes="192x192" href="./covers/icon192.png">
<link rel="apple-touch-icon" sizes="180x180" href="./covers/icon180.png">
<link rel="manifest" href="./site.webmanifest">
<meta charset="utf-8"><meta name="color-scheme" content="only dark"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Jesper Rex R&oslash;rk&aelig;r &middot; Senior Product Designer | B2B</title>
<meta name="description" content="Jesper Rex, Senior Product Designer focused on B2B product adoption and engagement. Daily active users grew 230% after the Continia PartnerZone redesign.">
<!-- Atlas Icons, https://iconsatlas.com/
MIT License

Copyright (c) 2022 Ramy Wafaa

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
-->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Sans:wght@400;500;600;700&amp;display=swap">
<style>${css}</style></head>
<body id="top">
<a class="skip" href="#content">Skip to main content</a>
<aside aria-label="Jesper Rex">
<a class="brand" style="width:clamp(116px,calc(100vw - 200px),131px);height:44px" href="#top" aria-label="Jesper Rex"><svg aria-hidden="true" width="131" height="44" viewBox="0 0 202 68" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" style="max-width:100%;height:44px">
<g transform="rotate(-3 101 34)">
<path d="M34 16 Q44 9 43 12 C32 27 4 58 5 62 Q6 64 16 59 L50 40"/>
<path d="M34 38 Q48 28 45 26 C42 24 31 44 38 41 L53 29 Q59 23 58 27 C54 27 47 34 52 35 C71 36 56 44 45 47 Q40 48 46 43 L65 30"/>
<path d="M68 22 C62 34 53 62 54 61 C57 52 68 23 75 28 Q78 32 64 41 C59 44 65 39 71 38 Q88 30 84 26 C80 25 72 44 80 39 L94 25 L87 40 Q97 23 103 29"/>
<path d="M125 6 Q121 23 118 31 L109 62"/>
<path d="M105 32 Q124 21 151 9 Q160 5 155 12 Q148 21 104 35 Q132 44 151 50 Q157 52 159 48"/>
<path d="M137 37 C146 32 154 21 149 24 C144 26 132 48 146 38 L158 25 Q159 34 163 39 C169 45 172 32 177 24 Q185 10 198 21"/>
<path d="M172 24 L151 44"/>
</g></svg></a><script>
(()=>{
  const mark=document.currentScript.previousElementSibling;
  const key='rex.portfolio.signature.v2';
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches || !Element.prototype.animate)return;
  try{if(sessionStorage.getItem(key))return}catch{return}
  const strokes=mark.querySelectorAll('path');
  const timing=[[60,320],[390,300],[690,365],[1110,140],[1270,350],[1640,275],[1940,90]];
  if(strokes.length!==timing.length)return;
  const animations=[];
  function finish(){animations.forEach(a=>a.cancel())}
  try{
    strokes.forEach((path,i)=>{
      const [delay,duration]=timing[i];
      const length=path.getTotalLength()+3;
      animations.push(path.animate([
        {strokeDasharray:length+'px '+length+'px',strokeDashoffset:length+'px',opacity:0},
        {strokeDasharray:length+'px '+length+'px',strokeDashoffset:(length-3)+'px',opacity:1,offset:0.018},
        {strokeDasharray:length+'px '+length+'px',strokeDashoffset:'0px',opacity:1}
      ],{delay,duration,fill:'backwards',easing:'cubic-bezier(.27,.12,.65,.95)'}));
    });
    sessionStorage.setItem(key,'1');
    motion.addEventListener('change',finish,{once:true});
    window.addEventListener('pagehide',finish,{once:true});
  }catch{finish()}
})();
</script>
<h1 class="work-intro">I’m a <strong>Senior Product Designer</strong> with <strong>8&nbsp;years</strong> of experience bringing clarity to complex B2B products. I helped grow a partner portal from <strong>200 to 660 daily active users (+230%)</strong>.</h1>

<nav class="social" aria-label="Contact"><a href="https://www.linkedin.com/in/jesperrex/" title="LinkedIn" aria-label="LinkedIn (opens in a new tab)" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 1068 1024" fill="currentColor"><path transform="translate(0 938.667) scale(1 -1)" d="M0 938.667h1067.613v-1024h-1067.613zM999.468 870.521h-931.322v-887.709h931.322zM806.843 122.284h-68.146v282.577c0.145 2.189 0.227 4.746 0.227 7.322 0 65.235-52.884 118.119-118.119 118.119s-118.119-52.884-118.119-118.119c0-2.576 0.082-5.133 0.245-7.668l-0.018 0.346v-282.577h-68.146v282.577c-0.145 2.746-0.227 5.962-0.227 9.196 0 102.871 83.393 186.264 186.264 186.264s186.264-83.393 186.264-186.264c0-3.235-0.082-6.45-0.245-9.644l0.018 0.448zM328.916 122.284h-68.146v478.382h68.146zM338.456 687.437c0-24.087-19.526-43.613-43.613-43.613s-43.613 19.526-43.613 43.613c0 24.087 19.526 43.613 43.613 43.613s43.613-19.526 43.613-43.613zM502.914 383.054h-68.146v217.611h68.146z"/></svg></a><a href="${mail}" title="Email" aria-label="Email Jesper Rex"><svg aria-hidden="true" viewBox="0 0 1024 1024" fill="currentColor"><path transform="translate(0 938.667) scale(1 -1)" d="M0 805.102h1001.739v-746.63h-1001.739zM934.957 738.319h-868.174v-613.064h868.174zM500.87 517.848l-316.817 226.705 38.867 54.317 277.949-198.923 277.994 198.923 38.867-54.317zM500.87 305.212l-487.112 354.482 39.313 54.005 447.8-325.855 447.844 325.81 39.313-54.005zM798.275 738.319h-594.81v66.783h594.81zM831.666 58.027h-661.593v504.877h66.783v-438.094h528.028v438.094h66.783z"/></svg></a><a href="https://dribbble.com/JesperRex" title="Dribbble" aria-label="Dribbble (opens in a new tab)" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 1024 1024" fill="currentColor"><path transform="translate(0 938.667) scale(1 -1)" d="M512 938.667c282.674-0.127 511.777-229.308 511.777-512 0-141.273-57.217-269.182-149.741-361.818l0.005 0.005c-93.237-96.47-223.79-156.365-368.331-156.365-282.77 0-512 229.23-512 512 0 144.485 59.848 274.992 156.107 368.082l0.143 0.137c92.141 92.633 219.696 149.961 360.641 149.961 0.492 0 0.984-0.001 1.476-0.002h-0.076zM512-17.066c245.067 0 443.733 198.666 443.733 443.733s-198.666 443.733-443.733 443.733c-245.067 0-443.733-198.666-443.733-443.733v0c0.285-244.952 198.78-443.448 443.705-443.733h0.028zM684.26-8.692c-17.063 145.394-50.76 277.849-99.577 402.729l3.776-10.97c-24.074 63.926-47.753 116.18-74.258 166.719l3.897-8.158v0.273c-59.712 116.713-129.001 217.318-209.483 307.742l1.27-1.452 51.063 45.511c82.876-93.149 155.377-198.478 213.892-312.183l3.97-8.488c23.594-44.244 48.314-98.808 69.868-154.942l3.586-10.627c46.918-118.671 82.025-256.665 99.040-400.206l0.766-7.938zM88.747 436.998q-26.806 0-53.703 1.092l2.776 68.267c15.296-0.679 33.236-1.066 51.266-1.066 160.84 0 314.486 30.798 455.364 86.818l-8.329-2.922 1.092 0.41c117.26 41.704 217.434 105.895 299.755 187.979l-0.019-0.018 48.242-48.242c-89.248-89.042-197.854-158.723-318.955-202.18l-6.040-1.892c-139.602-55.852-301.416-88.246-470.796-88.246-0.23 0-0.459 0-0.689 0h0.036zM228.375 52.52l-61.713 29.218c85.96 178.59 249.209 308.225 445.154 346.426l3.95 0.641h0.319c42.151 7.922 90.642 12.453 140.191 12.453 85.823 0 168.471-13.594 245.909-38.747l-5.627 1.581-20.708-65.035c-65.707 21.598-141.333 34.054-219.868 34.054-45.117 0-89.274-4.111-132.116-11.978l4.461 0.68c-177.922-34.944-323.197-150.361-398.496-305.958l-1.456-3.336z"/></svg></a></nav>

</aside>
<main id="work">
<header><nav class="links" aria-label="Portfolio">
<a href="./">Work</a><a href="./about.html">About me</a></nav><div class="contact">
<button type="button" class="connect" aria-expanded="false" aria-controls="contact-options">${mail.slice(7)}</button>
<div id="contact-options" hidden>
<a href="${mail}">Open email app</a>
<button type="button" class="copy-email">Copy email</button>
<span class="sr" role="status"></span>
<input aria-label="Email address to copy" readonly hidden>
</div></div></header>
<h2 class="sr" tabindex="-1">Selected work</h2>
<div class="projects grid-4">
${projects.map(([name,title,category,outcome,cover,asset],i)=>`
<article class="span-2 tablet-full" id="case-${i+1}" aria-labelledby="project-${i+1}">
<div class="case-media">
${preview(name,cover,asset,num(i+1)+" / "+count)}
${links[name]?'<span class="case-cue" aria-hidden="true">View case ↗</span>':'<span class="case-cue" aria-hidden="true">Coming soon</span>'}
</div>
<h3 id="project-${i+1}">${links[name] ? `<a class="read-case" href="./${links[name]}.html">${title}</a>` : `<button type="button" class="read-case pending">${title}<span class="sr"> — Coming soon</span></button>`}</h3>
</article>`).join('')}
</div>
</main>

<script>${js}</script></body></html>`;
}
