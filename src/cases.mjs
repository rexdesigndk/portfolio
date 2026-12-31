const escape = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function figure(block){
  const path=typeof block.asset==='string'?block.asset:block.asset?.filename;
  if(!path)return '<div class="media-slot" aria-hidden="true"></div>';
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
const lines=b=>String(b.lines||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
const heading=b=>b.heading?'<h2>'+escape(b.heading)+'</h2>':''
const list=tag=>b=>'<section class="case-list">'+heading(b)+'<'+tag+'>'+lines(b).map(line=>'<li>'+escape(line)+'</li>').join('')+'</'+tag+'></section>'
const blocks={
  case_chapter:b=>'<section class="chapter">'+heading(b)+copy(b)+'</section>',
  case_steps:list('ol'),
  case_findings:list('ul'),
  case_quote:b=>'<figure class="case-quote"><blockquote>'+escape(b.text)+'</blockquote>'+(b.credit?'<figcaption>'+escape(b.credit)+'</figcaption>':'')+'</figure>',
  case_facts:b=>'<dl class="case-facts">'+lines(b).map(line=>{
    const [label,...detail]=line.split('|')
    return '<div><dt>'+escape(label.trim())+'</dt><dd>'+(b.website==='https://www.continia.com/'&&label.trim()==='Company'?'<a href="https://www.continia.com/" target="_blank" rel="noopener noreferrer" aria-label="Continia (opens in a new tab or window)">'+escape(detail.join('|').trim())+'</a>':escape(detail.join('|').trim()))+'</dd></div>'
  }).join('')+'</dl>',
  case_compare:b=>'<div class="comparison">'+['left','right'].map(k=>'<section><h2>'+escape(b[k+'_heading'])+'</h2><p>'+escape(b[k+'_text'])+'</p></section>').join('')+'</div>',
  case_gallery:b=>'<div class="gallery '+(['wide','tall','three','stack'].includes(b.layout)?b.layout:'even')+'">'+(b.items||[]).map(figure).join('')+'</div>',
  case_media_left:b=>row(figure(b),heading(b)+copy(b)),
  case_metric:b=>'<div class="highlight">'+stat(b.value,b.label)+'</div>',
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
    sidebar:'<div class="case-summary"><a class="back" href="./"><svg width="16" height="16" aria-hidden="true" viewBox="0 0 1024 1024" fill="currentColor"><g transform="rotate(-135 512 512) translate(154 154) scale(.7)"><path transform="translate(0 938.667) scale(1 -1)" d="M51.008-85.333l-51.008 51.008 962.406 962.406 51.008-51.008zM1024 240.923h-72.18v625.564h-625.564v72.18h697.744z"/></g></svg> Back to work</a>'+
      '<h1>'+escape(c.title)+'</h1>'+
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
