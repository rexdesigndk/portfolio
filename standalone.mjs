import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {homepage} from "./src/homepage.mjs";
const read=file=>readFileSync('src/'+file,'utf8');
mkdirSync('dist',{recursive:true});
const base=homepage(true,read('style.css')+read('pages.css'),read('navigation.js'));
const banner=`<section class="choice" hidden aria-labelledby="cookie-title">
<h2 id="cookie-title" tabindex="-1">Analytics cookies</h2>
<p>May I use Google Analytics to see which pages people visit and how they use this portfolio? You can change your choice anytime. <a href="./privacy.html">Privacy policy</a></p>
<div><button id="reject">Reject</button><button id="accept">Accept</button></div></section>`;
for(const page of ['index','about','privacy']){
const home=page==='index';
let html=base.replace('href="#top"','href="./"').replace('</aside>',`<nav class="links" aria-label="Portfolio">
<a href="./">Work</a><a href="./about.html">About me</a></nav>
<div class="legal"><a href="./privacy.html">Privacy policy</a><button class="settings">Cookie settings</button></div></aside>`);
if(!home){
 const title=page==='about'?'About me':'Privacy policy';
 html=html.replace(/<title>.*?<\/title>/,'<title>'+title+' | Jesper Rex</title>').replace(/<h1>.*?<\/h1>/,'<p class="role">Senior Product Designer</p>').replace(/<\/header>[^]*?<\/main>/,'</header><div class="story"><h1>'+title+'</h1>'+read(page+'.html')+'</div></main>').replace(read('navigation.js'),'');
}
html=html.replace('href="./'+(home?'':page+'.html')+'">'+(home?'Work':page==='about'?'About me':'Privacy policy'), 'aria-current="page" $&');
const footer=html.match(/<div class="legal">.*?<\/div>/)[0];
html=html.replace('</main>','</main><footer>'+footer+'</footer>');
writeFileSync('dist/'+page+'.html',html.replace('</body>',banner+'<script>'+read('consent.js')+'</script></body>'));
}
