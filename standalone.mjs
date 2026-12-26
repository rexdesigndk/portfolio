import {cpSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {homepage} from "./src/homepage.mjs";
const read=file=>readFileSync('src/'+file,'utf8');
mkdirSync('dist',{recursive:true});
cpSync('covers','dist/covers',{recursive:true});
const base=homepage(true,read('style.css')+read('pages.css'),read('navigation.js'));
const banner=`<section class="choice" hidden aria-labelledby="cookie-title">
<h2 id="cookie-title" tabindex="-1">Analytics cookies</h2>
<p>May I use Google Analytics to see which pages people visit and how they use this portfolio? You can change your choice anytime. <a href="./privacy.html">Privacy policy</a></p>
<div><button id="reject">Reject</button><button id="accept">Accept</button></div></section>`;
for(const page of ['index','about','privacy']){
const home=page==='index';
let html=base.replace('href="#top"','href="./"').replace('</aside>',`
<div class="legal"><a href="./privacy.html">Privacy policy</a><button class="settings">Cookie settings</button></div></aside>`);
if(page!=='privacy'){
 const about=page==='about';
 if(about)html=html.replace(/<title>.*?<\/title>/,'<title>About me | Jesper Rex</title>');
 html=html.replace(/<\/header>([^]*?)<\/main>/,(_,work)=>`</header>
 <div class="panels" aria-live="polite">
 <div class="panel" ${about?'hidden':''}>${work}</div>
 <div class="panel" ${about?'':'hidden'}><div class="story"><h2 class="about-title">About me</h2>${read('about.html')}</div></div>
 </div></main>`);
 html=html.replace('</body>','<script>'+read('switch.js')+'</script></body>');
}else{
 const title=page==='about'?'About me':'Privacy policy';
 html=html.replace(/<title>.*?<\/title>/,'<title>'+title+' | Jesper Rex</title>').replace(/<h1>.*?<\/h1>/,'<p class="role">Senior Product Designer</p>').replace(/<\/header>[^]*?<\/main>/,'</header><div class="story"><h1>'+title+'</h1>'+read(page+'.html')+'</div></main>').replace(read('navigation.js'),'');
}
html=html.replace('href="./'+(home?'':page+'.html')+'">'+(home?'Work':page==='about'?'About me':'Privacy policy'), 'aria-current="page" $&');
const footer=html.match(/<div class="legal">.*?<\/div>/)[0];
html=html.replace('</main>','</main><footer>'+footer+'</footer>');
writeFileSync('dist/'+page+'.html',html.replace('</body>',banner+'<script>'+read('consent.js')+'</script></body>'));
}
