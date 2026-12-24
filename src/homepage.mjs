const projects = [
  ['Continia PartnerZone','Redesigned a partner portal','Platforms','230% more daily active users. Onboarding completion up 22%.'],
  ['Continia Price Calculator','Designed a pricing calculator','Tools','Partners can compare licence costs.'],
  ['Scankab','Redesigned project ordering','Platforms','One dashboard for orders of any size.'],
  ['MasterQMS','Redesigned a compliance dashboard','Platforms','Complaints and costs in one view.'],
  ['Elektro Isola','Designed a pipe configurator','Tools','Customers specify pipe requirements step by step.']
];
const num = n=>String(n).padStart(2,'0');
export function homepage(standalone=false,css,js){
 const count=num(projects.length);
 const icon=name=>'<i aria-hidden="true" class="iconoir-'+name+'"></i>';
 const mail='mailto:jesperex@gmail.com';
 return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="color-scheme" content="only dark"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Jesper Rex R&oslash;rk&aelig;r &middot; Senior Product Designer | B2B SaaS</title>
<meta name="description" content="Jesper Rex, Senior Product Designer with 8 years in B2B SaaS. Explore work on product adoption, partner onboarding, pricing and compliance.">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@500,600,700&display=swap">
${standalone?'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/iconoir@7.11.0/css/iconoir.css">':''}
<style>${css}</style></head>
<body id="top">
<a class="skip" href="#work">Skip to work</a>
<aside>
<a class="brand" href="#top"><b></b>Jesper Rex</a>
<h1>I&rsquo;m a <strong>Senior Product Designer</strong> with 8 years of experience making complex B2B software easier to learn and use.</h1>

<nav class="social" aria-label="Contact"><a href="https://www.linkedin.com/in/jesperrex/" title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><i aria-hidden="true" class="iconoir-linkedin"></i><span><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7.5 10v7m0-10v.2M11.5 17v-7m0 3a3 3 0 0 1 6 0v4"/></svg></span></a><a href="${mail}" title="Email" aria-label="Email"><i aria-hidden="true" class="iconoir-mail"></i><span><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg></span></a><a href="https://dribbble.com/JesperRex" title="Dribbble" aria-label="Dribbble" target="_blank" rel="noopener noreferrer"><i aria-hidden="true" class="iconoir-dribbble"></i><span><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M7 4q7 8 9 16M3 11q11 0 16-6M5 18q5-8 16-5"/></svg></span></a></nav>
<dl class="facts">
<div><dt>Location</dt><dd>Odense, Denmark</dd></div>
<div><dt>Experience</dt><dd>8 years</dd></div>
<div><dt>Email</dt><dd><a href="mailto:jesperex@gmail.com">jesperex@gmail.com</a></dd></div>
</dl>
</aside>
<main id="work">
<header><a class="connect" href="${mail}">Connect with me <span aria-hidden="true">&#8599;</span></a></header>
<h2 class="sr">Selected work</h2>
<div class="projects grid-4 gap-16" style="--row-gap:var(--space-24)">
${projects.map(([name,title,category,outcome],i)=>`
<article class="span-2 tablet-full" id="case-${i+1}" tabindex="-1">
<div class="frame" aria-hidden="true">${num(i+1)} / ${count}</div>
<h2>${title}</h2><p class="meta">${outcome}</p>
</article>`).join('')}
</div>
</main>

<script>${js}</script></body></html>`;
}
