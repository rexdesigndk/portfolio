import {cpSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {publishedCases,renderCase} from './src/cases.mjs';
import {homepage,projects} from "./src/homepage.mjs";
const read=file=>readFileSync('src/'+file,'utf8');
mkdirSync('dist',{recursive:true});
writeFileSync('dist/site.webmanifest',JSON.stringify({name:'Jesper Rex',short_name:'Jesper Rex',start_url:'./',display:'browser',icons:[192,512].map(size=>({src:'./covers/icon'+size+'.png',type:'image/png',sizes:size+'x'+size}))}))
cpSync('covers','dist/covers',{recursive:true});
const cases=new Map();
const links=Object.create(null);
const published=await publishedCases(process.env.STORYBLOK_TOKEN)
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const rankings=new Map()
for(const story of published){
  if(!/^[a-z0-9-]+$/.test(story.slug)) throw Error('Invalid slug')
  const c=story.content
  const name=escapeText(story.name)
  let card=projects.find(p=>p[0]===name)
  if(!card){card=[name];projects.push(card)}
  card[1]=card[1]||escapeText(c.title)
  card[2]=escapeText(c.category||card[2]||'')
  card[3]=escapeText(c.outcome||card[3]||c.summary||'')
  const cover=c.cover?.filename
  if(/^https:\/\/[\w.-]+\.storyblok\.com\/[^\s]+$/i.test(cover))card[5]=escapeText(cover)
  rankings.set(card,Number(c.order)||Infinity)
  const page='work-'+story.slug;
  if(cases.has(page)||links[name])throw Error('Duplicate case');
  links[name]=page;
  cases.set(page,renderCase(story));
}
projects.sort((a,b)=>(rankings.get(a)??Infinity)-(rankings.get(b)??Infinity))
if(!links['Continia PartnerZone']){
  cases.set('preview-continia',renderCase(JSON.parse(read('continia.json'))))
  links['Continia PartnerZone']='preview-continia'
}
const base=homepage(true,read('style.css')+read('pages.css'),read('navigation.js'),links);
const banner=`<section class="choice" hidden aria-labelledby="cookie-title">
<h2 id="cookie-title" tabindex="-1">Analytics cookies</h2>
<p>May I use Google Analytics to see which pages people visit and how they use this portfolio? You can change your choice anytime. <a href="./privacy.html">Privacy policy</a></p>
<div><button id="reject">Reject</button><button id="accept">Accept</button></div></section>`;
for(const page of ['index','about','privacy',...cases.keys()]){
const home=page==='index';
let html=base.replace('href="#top"','href="./"').replace('</aside>',`
<div class="legal"><span class="local-time"><i aria-hidden="true"></i><span><time></time>Odense, Denmark</span></span><a href="./privacy.html">Privacy policy</a><button class="settings">Cookie settings</button><small class="copyright">© 2026 Jesper Rex Rørkær</small></div></aside>`);
if(cases.has(page)){
 const c=cases.get(page);
 html=html.replace(/<title>.*?<\/title>/,()=>'<title>'+c.title+' | Jesper Rex</title>')
   .replace(/<meta name="description".*?>/,()=>'<meta name="description" content="'+c.description+'">'+(page.startsWith('preview-')?'<meta name="robots" content="noindex">':''))
   .replace('<aside aria-label="Jesper Rex">','<aside class="case-sidebar" aria-label="Case study overview">')
   .replace(/<h1 class="work-intro">.*?<\/h1>/,()=>c.sidebar)
   .replace(/<nav class="social"[^]*?<\/nav>/,'')
   .replace(/<\/header>[^]*?<\/main>/,()=>'</header>'+c.html+'</main>')
   .replace(read('navigation.js'),'');
}else if(page!=='privacy'){
 html=html.replace('<nav class="social"',read('profile.html')+'<nav class="social"');
 const about=page==='about';
 if(about)html=html.replace(/<title>.*?<\/title>/,'<title>About me | Jesper Rex</title>');
 html=html.replace(/<\/header>([^]*?)<\/main>/,(_,work)=>`</header>
 <div class="panels">
 <div class="panel" ${about?'hidden':''}>${work}</div>
 <div class="panel" ${about?'':'hidden'}><div class="story bio"><h2 class="about-title" tabindex="-1">About me</h2>${read('about.html')}</div></div>
 </div></main>`);
 html=html.replace('</body>','<script>'+read('switch.js')+'</script></body>');
}else{
 const title=page==='about'?'About me':'Privacy policy';
 html=html.replace(/<title>.*?<\/title>/,'<title>'+title+' | Jesper Rex</title>').replace(/<h1 class="work-intro">.*?<\/h1>/,'<p class="role">Senior Product Designer</p>').replace(/<\/header>[^]*?<\/main>/,'</header><div class="story"><h1>'+title+'</h1>'+read(page+'.html')+'</div></main>').replace(read('navigation.js'),'');
}
html=html.replace('href="./'+(home?'':page+'.html')+'">'+(home?'Work':page==='about'?'About me':'Privacy policy'), 'aria-current="page" $&');
html=html.replace('</header>','</header><div id="content" tabindex="-1">').replace('</main>','</div></main>')
const footer=html.match(/<div class="legal">.*?<\/div>/)[0];
html=html.replace('</main>','</main><footer>'+footer+'</footer>');
html=html.replace('</body>',banner+'<script>'+read('viewer.js')+'</script><script>'+read('contact.js')+'</script><script>'+read('clock.js')+'</script><script>'+read('consent.js')+'</script></body>')
writeFileSync('dist/'+page+'.html',html)
const slug=page==='preview-continia'?'continia-partnerzone':page.slice(5)
if(page==='index'||page==='about'||cases.has(page)){
  const dir=cases.has(page)?'cases/'+slug:home?'home':'about'
  mkdirSync('dist/'+dir,{recursive:true})
  const alias=html.replace('href="#content"','href="./'+dir+'/#content"').replace('<head>','<head><base href="'+(cases.has(page)?'../../':'../')+'">')
  writeFileSync('dist/'+dir+'/index.html',alias.replace('</body>',cases.has(page)?'<script type="module" src="./editor.mjs"></script></body>':'</body>'))
}
}
writeFileSync('dist/case-renderer.mjs',read('cases.mjs').split('export async function publishedCases')[0])
cpSync('src/editor.mjs','dist/editor.mjs')
writeFileSync('dist/cases.json',JSON.stringify(published.map(s=>[s.slug,s.published_at]).sort()))
