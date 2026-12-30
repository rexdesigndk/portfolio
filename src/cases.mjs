const escape = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function figure(block){
  const path=block.asset?.filename || block.asset;
  if(!/^(?:\.\/covers\/[\w.-]+|https:\/\/[\w.-]+\.storyblok\.com\/[^\s]+)$/i.test(path)) throw Error('Invalid case media');
  const src=escape(path), alt=escape(block.alt || block.asset?.alt);
  const media=/\.mp4($|\?)/i.test(path)
    ? '<video controls muted playsinline preload="metadata" aria-label="'+alt+'" src="'+src+'"></video>'
    : '<img loading="lazy" src="'+src+'" alt="'+alt+'">';
  return '<figure>'+media+(block.caption?'<figcaption>'+escape(block.caption)+'</figcaption>':'')+'</figure>';
}
const half=html=>'<div class="span-2 mobile-full">'+html+'</div>';
const row=(a,b)=>'<section class="grid-4">'+half(a)+half(b)+'</section>';
const copy=b=>'<p>'+escape(b.text)+'</p>';
const stat=(value,label)=>'<div class="stat"><strong>'+escape(value)+'</strong><p>'+escape(label)+'</p></div>';
const blocks={
  narrative:b=>row('<h2>'+escape(b.heading)+'</h2>',copy(b)),
  media:figure,
  pair:b=>{
    if(b.items?.length!==2)throw Error('A pair needs two media blocks');
    return '<div class="grid-4 pair">'+b.items.map(item=>half(figure(item))).join('')+'</div>';
  },
  split:b=>row('<h2>'+escape(b.heading)+'</h2><br>'+copy(b),figure(b)),
  results:b=>stat(b.value,b.label)+(b.second_value?stat(b.second_value,b.second_label):'')
};
export function renderCase(story){
  const c=story.content;
  if(!c.title || !c.body?.length) throw Error('Missing case title or body');
  const results=c.body.filter(b=>b.component==='results').map(blocks.results).join('');
  return {
    title:escape(c.title),description:escape(c.summary),
    sidebar:'<div class="case-summary"><a class="back" href="./"><span aria-hidden="true">←</span> Back to work</a>'+
      '<p class="project-name">'+escape(story.name)+'</p><h1>'+escape(c.title)+'</h1>'+
      '<p class="case-intro">'+escape(c.summary)+'</p>'+
      (results?'<h2>Results</h2><div class="case-results">'+results+'</div>':'')+'</div>',
    html:'<article class="case" aria-label="'+escape(story.name)+'">'+
      c.body.filter(b=>b.component!=='results').map(b=>{
        if(!Object.hasOwn(blocks,b.component))throw Error('Unknown case module '+b.component);
        return blocks[b.component](b);
      }).join('')+'</article>'
  };
}
export async function publishedCases(token){
  if(!token)return [];
  const url=new URL('https://api.storyblok.com/v2/cdn/stories');
  url.search=new URLSearchParams({token,version:'published',starts_with:'cases/',per_page:'100'});
  const response=await fetch(url,{signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error('Storyblok returned '+response.status);
  const {stories}=await response.json();
  return stories.filter(s=>s.content.component==='case_study');
}
