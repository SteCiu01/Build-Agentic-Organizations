import {mountLearning} from './learning.12115626d2079ac0.js';
import {mountSkillFinder,mountInstallGuide,mountBuildJourney,renderSkillSummary} from './skills-experience.a81dcce3e8b394da.js';
import {mountSimulator} from './simulator.970189ebb095315e.js';
const $=s=>document.querySelector(s), main=$('#main');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sourceRepo='https://github.com/SteCiu01/Build-Agentic-Organizations';
const link=p=>'#doc/'+encodeURIComponent(p);
let data, cleanup, currentDoc=null, lastLibrary={q:"",category:"",only:false,scope:""};
$('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
const groups=[
 {title:'Start here',items:[['home','Overview'],['quickstart','Start the Quickstart'],['paths','Learning paths'],['solve','Solve a problem'],['build','Build your own organization']]},
 {title:'Learn the method',items:[['foundations','Foundations'],['organization','Organization architecture'],['orchestration','Request routing (orchestration)'],['contracts','Contracts & communication'],['governance','Governance & assurance'],['lifecycle','Organization lifecycle'],['copilot','GitHub Copilot in VS Code']]},
 {title:'See it in action',items:[['simulation','Case study simulator'],['evidence','Evidence & field lessons']]},
 {title:'Read & use',items:[['library','Knowledge center'],['illustrations','Diagram gallery'],['downloads','Skill downloads'],['contribute','Contribute']]}
];
const nav=groups.slice(0,3).flatMap(g=>g.items).filter(([key])=>key!=='home'&&key!=='quickstart'&&key!=='evidence'&&key!=='solve'&&key!=='build');
const navIcons={home:'⌂',quickstart:'↗',paths:'▤',solve:'◇',build:'⊞',foundations:'◫',organization:'⌘',orchestration:'⟲',contracts:'≋',governance:'◇',lifecycle:'⌁',copilot:'⌗',simulation:'▷',evidence:'✓',library:'▣',illustrations:'▧',downloads:'↓',contribute:'+'};
const navAliases={evidence:'Engineering observations field lessons benchmarks measured results',quickstart:'First organization practice fixture hands-on starter tutorial',build:'Design assemble qualify install organization step-by-step starter guide',solve:'Troubleshoot symptom finder skills solve problem',orchestration:'Adaptive orchestration routing requests',copilot:'GitHub Copilot harness implementation'};
function navLabel(key){return groups.flatMap(g=>g.items).find(([k])=>k===key)?.[1]||'Resource'}
function navigation(){ $('#nav').innerHTML=`<div class="nav-inner"><div class="nav-heading"><div class="nav-caption">HANDBOOK CONTENTS</div><button id="nav-close" type="button" class="nav-close" aria-label="Close contents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><button class="nav-quick-search" type="button" id="nav-quick-search">Search full handbook <span aria-hidden="true">⌕</span></button><div class="nav-search"><label for="nav-filter">Filter contents</label><input id="nav-filter" type="search" placeholder="Find a page…" autocomplete="off"></div><p class="nav-empty" hidden>No matching sections.</p><nav aria-label="Main">${groups.map(g=>`<section class="nav-group"><h2>${g.title}</h2>${g.items.map(([k,label])=>`<a href="#${k}" data-nav="${k}"><span class="nav-symbol" aria-hidden="true">${navIcons[k]}</span><span>${label}</span></a>`).join('')}</section>`).join('')}</nav><div class="nav-note"><strong>Original source</strong><a href="#doc/README.md">Read the complete handbook</a><a href="${sourceRepo}" target="_blank" rel="noopener">Source repository on GitHub</a></div></div>`;$("#nav-close").onclick=()=>closeMenu({focus:true});$("#nav-filter").addEventListener('input',filterNavigation);$("#nav-quick-search").onclick=()=>openQuickSearch($("#nav-quick-search"))}
function filterNavigation(){const q=$("#nav-filter").value.toLowerCase().trim();let count=0;for(const g of document.querySelectorAll('.nav-group')){let shown=0;for(const a of g.querySelectorAll('a[data-nav]')){const show=!q||(g.querySelector('h2').textContent+' '+a.textContent+' '+(navAliases[a.dataset.nav]||'')).toLowerCase().includes(q);a.hidden=!show;shown+=Number(show)}g.hidden=!shown;count+=shown}$(".nav-empty").hidden=!!count}
function resetNavFilter(){if($("#nav-filter")?.value){$("#nav-filter").value='';filterNavigation()}}
function updateNav(active){$("#current-section").textContent=navLabel(active);for(const a of document.querySelectorAll('#nav a[data-nav]')){if(a.dataset.nav===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}}
function contextBar(key){const g=groups.find(g=>g.items.some(([k])=>k===key));return `<nav class="route-context" aria-label="Breadcrumb"><a href="#home">Overview</a><span aria-hidden="true">/</span><span>${esc(g?.title||'Reference')}</span><span aria-hidden="true">/</span><strong aria-current="page">${esc(navLabel(key))}</strong></nav>`}
function subnav(active){return contextBar(active)}
const resourceKeys=['library','illustrations','downloads','contribute'];
function resourceHeader(active,doc=null){
 const isReader=!!doc&&active==='library';
 const crumb=isReader?'<nav class="route-context" aria-label="Breadcrumb"><a href="#home">Overview</a><span aria-hidden="true">/</span><span>Read &amp; use</span><span aria-hidden="true">/</span><a href="#library">Knowledge center</a><span aria-hidden="true">/</span><strong aria-current="page">'+esc(doc.title)+'</strong></nav>':contextBar(active);
 const links=resourceKeys.map(k=>'<a href="#'+k+'"'+(active===k?' aria-current="'+(isReader?'location':'page')+'"':'')+'>'+esc(navLabel(k))+'</a>').join('');
 return '<div class="resource-header">'+crumb+'<nav class="resource-switcher" aria-label="Reference sections">'+links+'</nav></div>';
}
function addCaseCompletion(){const box=document.createElement('section');box.className='ig-module-completion';box.innerHTML='<h2>Your learning progress</h2><p></p><button class="ig-complete-btn" type="button"></button>';const btn=box.querySelector('button'),msg=box.querySelector('p'),key='ig-study-progress-v1';const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}};function draw(){const done=!!read().simulation;btn.textContent=done?'Completed · Undo':'Mark case study complete';btn.setAttribute('aria-pressed',String(done));msg.textContent=done?'The case study is recorded in your learning paths.':'When you have explored the scenarios, mark this case study complete. Progress stays on this device.'}btn.onclick=()=>{const state=read();state.simulation=!state.simulation;try{localStorage.setItem(key,JSON.stringify(state))}catch{}draw()};draw();main.append(box)}
function chapterFooter(key){const i=nav.findIndex(([k])=>k===key);if(i<1)return '';let prev=nav[i-1],next=nav[i+1];return `<nav class="chapter-nav" aria-label="Adjacent learning modules"><a href="#${prev[0]}"><small>Previous in guide</small><strong>${prev[1]}</strong></a>${next?`<a href="#${next[0]}"><small>Next in guide</small><strong>${next[1]}</strong></a>`:'<a href="#library"><small>Continue exploring</small><strong>Knowledge center</strong></a>'}<a class="chapter-paths" href="#paths">View learning paths</a></nav>`}
const icons={
 solve:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4M10.5 7v7M7 10.5h7"/>',
 foundations:'<path d="M4 5h16v14H4zM4 10h16M9 10v9M15 10v9"/>',
 organization:'<path d="M12 5v4M5 15v-3h14v3M12 9v6"/><rect x="9" y="2" width="6" height="4" rx="1"/><rect x="2" y="15" width="6" height="5" rx="1"/><rect x="9" y="15" width="6" height="5" rx="1"/><rect x="16" y="15" width="6" height="5" rx="1"/>',
 simulation:'<path d="M5 4l14 8-14 8z"/>',
 library:'<path d="M4 4h6v16H4zM14 4h6v16h-6zM6 8h2M16 8h2"/>',
 governance:'<path d="M12 2l8 4v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM8 12l3 3 5-6"/>',
 downloads:'<path d="M12 3v12M8 11l4 4 4-4M4 16v5h16v-5"/>'};
function icon(k){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`}
function home(){
 const caseCount=data.docs.filter(d=>d.path==='case-study/README.md').length,copilotCount=data.docs.filter(d=>d.skill&&d.path.startsWith('harness-specific-skills/github-copilot/')).length;
 main.innerHTML=`
 <section class="hero"><div class="hero-copy"><p class="eyebrow"><span class="eyebrow-dot"></span>The interactive field handbook</p><h1>Build agentic<br class="hero-break"> organizations.</h1><p class="lead">An agentic organization is a team of AI agents with clear roles, shared rules, a way to assign work and a way to verify results. Learn when to use a team, how to coordinate it and how to keep it safe.</p><div class="purpose-links" aria-label="Choose your starting point">
 <a class="primary" href="#foundations"><span class="purpose-icon">${icon('foundations')}</span><span><strong>Learn the method</strong><small>Start with foundations</small></span></a>
 <a class="secondary" href="#solve"><span class="purpose-icon">${icon('solve')}</span><span><strong>Solve a problem</strong><small>Find relevant skills</small></span></a>
 <a class="secondary" href="#simulation"><span class="purpose-icon">${icon('simulation')}</span><span><strong>See it in action</strong><small>Interactive case study</small></span></a>
 <a class="secondary" href="#build"><span class="purpose-icon">${icon('downloads')}</span><span><strong>Build your own organization</strong><small>Design, assemble & qualify</small></span></a>
 </div><p class="hero-note">New to agentic engineering? ${data.quickstart?'<a href="#quickstart">Try the hands-on Quickstart</a>, then ':''}<a href="#paths">choose a learning path</a>. Start simple and add roles only when they help.</p></div><figure class="hero-figure"><img src="media/assets/cover.png" alt="Original Build Agentic Organizations handbook cover: an architectural network of owner, coordinator, architect, lead, QA and specialists"><figcaption>Original editorial artwork · Build Agentic Organizations</figcaption></figure></section>
 <div class="stats" aria-label="Handbook contents"><a href="#library?scope=general"><strong>${data.counts.general}</strong><span>General skills</span></a><a href="#library?scope=copilot"><strong>${copilotCount}</strong><span>GitHub Copilot skills</span></a><a href="#simulation"><strong>${caseCount}</strong><span>Interactive case study</span></a></div>
 <section class="reader-example" aria-labelledby="example-title"><div><p class="eyebrow">A concrete example</p><h2 id="example-title">One request. Clear ownership.</h2><p>An owner reports that an export tooltip (the hint that appears when you hover over Export) is misleading. The coordinator sends a bounded correction to the UX/content specialist, who edits the owned content and returns the copy-check evidence. The coordinator validates the result. A larger feature, such as a recent-activity widget, needs a delivery lead to coordinate backend and frontend dependencies.</p><a class="secondary" href="#simulation">See the studio case study</a></div><ol class="example-flow" role="list"><li><span class="example-num" aria-hidden="true">1</span><strong>Owner</strong><span>Requests a result</span></li><li><span class="example-num" aria-hidden="true">2</span><strong>Coordinator</strong><span>Routes work</span></li><li><span class="example-num" aria-hidden="true">3</span><strong>UX/content specialist</strong><span>Corrects wording and checks it</span></li><li><span class="example-num" aria-hidden="true">4</span><strong>Coordinator</strong><span>Accepts the result and evidence</span></li></ol></section>
 <section class="home-section"><div class="section-intro"><div><p class="eyebrow">Your learning sequence</p><h2>Understand, design, then practice.</h2></div><p>Follow the method in order or jump to the subject you need.</p></div><div class="reader-sequence">${[['01','Understand','The building blocks and engineering disciplines.','foundations'],['02','Design','Assign responsibilities, contracts and routing.','organization'],['03','Govern','Define approvals, verification and lifecycle.','governance'],['04','Practice','Explore the fictional software studio and its requests.','simulation']].map(([n,t,d,k])=>`<a href="#${k}" class="reader-step"><span>${n}</span><div><h3>${t}</h3><p>${d}</p></div></a>`).join('')}</div></section>
 <section class="home-section"><div class="section-intro"><div><p class="eyebrow">Reference &amp; implementation</p><h2>Find the material you need.</h2></div><p>Read the authoritative handbook, inspect the diagrams or download exact skill files.</p></div><div class="tiles journey-grid">${[['Knowledge center','Search complete source chapters, skills, references and diagrams.','library'],['GitHub Copilot harness','Technical implementation for the Copilot harness in VS Code.','copilot'],['Diagram gallery','Original methodology and case-study illustrations in full resolution.','illustrations'],['Skill downloads','Download actual skills and their references for your own harness.','downloads']].map(([t,d,k],i)=>`<a class="journey-card" href="#${k}"><span class="card-top"><span class="icon">${icon(k==='copilot'?'organization':k==='illustrations'?'foundations':k)}</span></span><h3>${t}</h3><p>${d}</p><span class="card-action">Open ${k==='library'?'library':k==='copilot'?'guide':k==='illustrations'?'gallery':'downloads'}</span></a>`).join('')}</div></section>
 <section class="methodology-band"><div><p class="eyebrow">One authoritative methodology</p><h2>Principles that hold across harnesses.</h2><p>A model reasons; the harness runs it and provides tools and permissions. An organization is the architecture you design on top. Explore the fictional Studio as a design example, then derive your own roles, grants and working-file rules from your requirements.</p><a class="secondary" href="#doc/README.md">Read the original handbook</a> ${data.docs.some(d=>d.path==='evidence/README.md')?'<a class="secondary" href="#evidence">Evidence &amp; field lessons</a>':''}</div><img src="media/assets/foundations.png" alt="Six agent building blocks and eight engineering disciplines"></section>${contributionCard()}`;
}
function contributionCard(){return `<section class="contribution-card" aria-label="Contribute on GitHub"><div><p class="eyebrow">Help extend the methodology</p><h2>Contribute on GitHub</h2><p>Open a pull request against the handbook’s main branch. The maintainer reviews and approves contributions there; accepted changes are then integrated into the guide separately.</p><ol class="contribution-steps"><li><strong>Choose a contribution.</strong> Fix a skill, add a reference example or propose another harness.</li><li><strong>Follow the contribution guide.</strong> Keep examples neutral; identify documented, observed or inferred behavior and cite sources.</li><li><strong>Open a small pull request.</strong> Describe what you changed and how the maintainer can verify it.</li></ol></div><div class="contribution-actions"><a class="primary" href="${sourceRepo}" target="_blank" rel="noopener">Open source repository</a><a class="secondary" href="${link('CONTRIBUTING.md')}">Read contribution guidance</a></div></section>`}
const categoryLabels={General:'General engineering',Harness:'Harness-specific skills',Handbook:'Handbook & project guidance',Quickstart:'Hands-on Quickstart',Evidence:'Evidence & field lessons','Case study':'Case study',Illustrations:'Diagrams & source files'};
const categoryName=c=>categoryLabels[c]||c;
function rankDoc(d,q){
 if(!q)return (d.skill?300:d.category==='Handbook'?200:d.category==='Case study'?100:0);
 const title=d.title.toLowerCase(),path=d.path.toLowerCase(),body=String(d.search||'').toLowerCase(),terms=q.trim().split(/\s+/);
 if(!terms.every(t=>title.includes(t)||path.includes(t)||body.includes(t)))return -1;
 if(title===q)return 600;
 if(title.includes(q))return 500;
 if(terms.every(t=>title.includes(t)))return 400;
 if(path.includes(q))return 300;
 if(terms.every(t=>path.includes(t)))return 200;
 return 100+terms.filter(t=>title.includes(t)).length*5+terms.filter(t=>path.includes(t)).length;
}
/* Quick search indexes the exact bundled content, never a remote service. */
const sectionSearchDescriptions={
 home:'Overview, definition and learning sequence',quickstart:'Build your first agentic organization, neutral fixture, three roles, tests and independent QA',paths:'Learning paths and progress',
 solve:'Find relevant engineering skills by symptom, problem or goal',
 build:'Follow a practical journey to design, assemble, install and qualify your own agentic organization',
 foundations:'Six building blocks, eight engineering disciplines, models, harnesses and tools',
 organization:'Organization architecture, roles, delegation and responsibilities',
 orchestration:'Adaptive orchestration and routing requests, direct, fast path, team, cross-team and designed routes',
 contracts:'Contracts, communication, work orders, work results and status',
 governance:'Governance, assurance, approvals, security, independent QA and risk',
 lifecycle:'Design, qualification, installation, upgrades, maintenance and rollback',
 copilot:'GitHub Copilot harness implementation in VS Code',
 simulation:'Web App Studio interactive scenarios, parallel work, playback and approvals',evidence:'Generalized historical engineering observations, limits and field lessons',
 library:'Complete knowledge center and full-text reference',
 illustrations:'Original diagrams, gallery and architecture illustrations',
 downloads:'Download, extract and install complete skill packages',
 contribute:'Contribute to the methodology, propose another harness and open pull requests on GitHub'
};
let quickIndex=[],quickActive=-1,quickScrollY=null,quickReturn=null;
function prepareQuickIndex(){
 quickIndex=groups.flatMap(g=>g.items.map(([k,title])=>({title,path:g.title,body:(sectionSearchDescriptions[k]||'')+' '+(navAliases[k]||''),displayBody:sectionSearchDescriptions[k]||'',href:'#'+k,category:'Guide section',kind:'section'})));
 const parser=new DOMParser();
 for(const doc of data.docs){
  const body=String(doc.search||'').replace(/\s+/g,' ').trim();
  const parsed=parser.parseFromString(doc.html||'','text/html');
  const displayBody=[...parsed.body.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,th,td')].filter(n=>!n.closest('pre,code')).map(n=>n.textContent).join(' ').replace(/\s+/g,' ').trim();
  quickIndex.push({title:doc.title,path:doc.path,body,displayBody,href:link(doc.path),category:categoryName(doc.category)+(doc.skill?' · Skill':''),kind:'doc'});
  // Only actual heading ids emitted by the generated reader can be deep-linked.
  for(const heading of parsed.querySelectorAll('h2[id],h3[id]')){
   const title=heading.textContent.trim();
   if(!title||!heading.id)continue;
   let detail='',next=heading.nextElementSibling;
   while(next&&!/^H[1-3]$/.test(next.tagName)&&detail.length<380){detail+=' '+next.textContent;next=next.nextElementSibling}
   quickIndex.push({title,path:doc.path,body:detail.replace(/\s+/g,' ').trim(),href:link(doc.path)+'!'+encodeURIComponent(heading.id),category:'Section in '+doc.title,kind:'heading'});
  }
 }
}
function quickRank(entry,q){
 const title=entry.title.toLowerCase(),path=entry.path.toLowerCase(),body=entry.body.toLowerCase(),parts=q.split(/\s+/);
 if(!parts.every(t=>title.includes(t)||path.includes(t)||body.includes(t)))return -1;
 if(title===q)return 1000+(entry.kind==='doc'?12:entry.kind==='section'?8:4);
 if(title.includes(q))return 850+(entry.kind==='doc'?12:entry.kind==='section'?8:4);
 if(parts.every(t=>title.includes(t)))return 750;
 if(entry.kind==='section'&&body.includes(q))return 680;
 if(entry.kind!=='heading'&&path.includes(q))return 625;
 if(entry.kind!=='heading'&&parts.every(t=>path.includes(t)))return 575;
 // A heading's path alone is not a useful match; show its parent document.
 if(entry.kind==='heading'&&!parts.some(t=>title.includes(t)||body.includes(t)))return -1;
 return 100+(body.includes(q)?60:0)+parts.filter(t=>title.includes(t)).length*30+(entry.kind==='heading'?0:10);
}
function quickSnippet(entry,q){
 const body=entry.displayBody===undefined?(entry.body||entry.path):(entry.displayBody||entry.title);const low=body.toLowerCase();
 const found=q?low.indexOf(q):-1;const positions=q?q.split(/\s+/).map(t=>low.indexOf(t)).filter(n=>n>=0):[];
 if(q&&entry.kind==='doc'&&found<0&&!positions.length&&!q.split(/\s+/).some(t=>entry.title.toLowerCase().includes(t))){return q.split(/\s+/).some(t=>entry.path.toLowerCase().includes(t))?'Matched source path · open the complete document.':'Matched source text · open the complete document.';}
 const at=found>=0?found:positions.length?Math.min(...positions):0;
 const start=Math.max(0,at-46),end=Math.min(body.length,start+150);
 return (start?'…':'')+body.slice(start,end)+(end<body.length?'…':'');
}
function quickHighlight(value,q){
 const input=String(value||'');if(!q)return esc(input);
 const words=[...new Set(q.split(/\s+/).filter(Boolean))].sort((a,b)=>b.length-a.length);
 const lower=input.toLowerCase();let out='',cursor=0;
 while(cursor<input.length){let at=-1,len=0;for(const word of words){const i=lower.indexOf(word,cursor);if(i!==-1&&(at===-1||i<at)){at=i;len=word.length}}if(at===-1){out+=esc(input.slice(cursor));break}out+=esc(input.slice(cursor,at))+'<mark>'+esc(input.slice(at,at+len))+'</mark>';cursor=at+len}
 return out;
}
function quickSelect(index,{scroll=false}={}){
 const rows=[...document.querySelectorAll('.quick-result')];
 quickActive=rows.length?(index+rows.length)%rows.length:-1;
 for(let i=0;i<rows.length;i++){rows[i].setAttribute('aria-selected',String(i===quickActive))}
 if(quickActive>=0){$('#quick-query').setAttribute('aria-activedescendant',rows[quickActive].id);if(scroll)rows[quickActive].scrollIntoView({block:'nearest'})}
 else $('#quick-query').removeAttribute('aria-activedescendant');
}
function updateQuickSearch(){
 const q=$('#quick-query').value.toLowerCase().trim().replace(/\s+/g,' ');
 const defaultRoutes=['foundations','solve','simulation','build','library'];
 const ranked=q?quickIndex.map(item=>({item,rank:quickRank(item,q)})).filter(x=>x.rank>=0).sort((a,b)=>b.rank-a.rank||a.item.title.localeCompare(b.item.title)||a.item.href.localeCompare(b.item.href)):[];
 // A matching heading is more useful than a second link to the top of
 // the same document when the document matches only through body text.
 const headingPaths=new Set(ranked.filter(({item,rank})=>item.kind==='heading'&&rank>=750).map(({item})=>item.path));
 const matches=q?ranked.filter(({item,rank})=>item.kind!=='doc'||rank>=200||!headingPaths.has(item.path)).map(({item})=>item):defaultRoutes.map(k=>quickIndex.find(item=>item.href==='#'+k)).filter(Boolean);
 const result=matches.slice(0,14),groups=new Map();
 for(const item of result){const group=item.kind==='section'?'Guide pages':'Source documents';if(!groups.has(group))groups.set(group,[]);groups.get(group).push(item)}
 $('#quick-status').textContent=q?(matches.length?matches.length+' matches'+(matches.length>14?' · showing the best 14':''):'No matching results'):'Popular destinations';
 $('#quick-empty').hidden=!!result.length;$('#quick-query').setAttribute('aria-expanded',String(!!result.length));
 let i=0;
 $('#quick-results').innerHTML=[...groups].map(([label,items])=>'<div class="quick-group" role="group" aria-label="'+label+'"><div class="quick-group-label" aria-hidden="true">'+label+'</div>'+items.map(item=>'<a class="quick-result" id="quick-result-'+i+++'" role="option" aria-selected="false" tabindex="-1" href="'+esc(item.href)+'"><span class="quick-kind">'+esc(item.kind==='section'?item.path:item.category)+'</span><strong>'+quickHighlight(item.title,q)+'</strong><span class="quick-snippet">'+quickHighlight(quickSnippet(item,q),q)+'</span>'+(item.kind==='doc'?'<span class="quick-path">'+esc(item.path)+'</span>':'')+'</a>').join('')+'</div>').join('');
 quickSelect(0);
}
function openQuickSearch(trigger){
 const dialog=$('#quick-search');if(dialog.open)return;
 if($('#nav').classList.contains('open')){closeMenu();trigger=$('#menu')}
 saveHistory();quickReturn=trigger||$('#quick-search-open');quickScrollY=window.scrollY;
 document.body.style.setProperty('--quick-lock-offset',(-quickScrollY)+'px');
 document.body.classList.add('quick-search-open');document.documentElement.classList.add('quick-search-lock');
 setQuickViewport();$('#quick-query').value='';updateQuickSearch();dialog.showModal();$('#quick-query').focus({preventScroll:true});
}
function setQuickViewport(){
 if(quickScrollY===null)return;
 document.documentElement.style.setProperty('--quick-height',(window.visualViewport?.height||window.innerHeight)+'px');
 document.documentElement.style.setProperty('--quick-top',(window.visualViewport?.offsetTop||0)+'px');
}
function closeQuickSearch({focus=true}={}){
 const dialog=$('#quick-search');if(!dialog?.open&&quickScrollY===null)return;
 if(dialog.open)dialog.close();
 const target=quickReturn,restore=quickScrollY;
 quickScrollY=null;quickReturn=null;document.body.classList.remove('quick-search-open');document.documentElement.classList.remove('quick-search-lock');
 document.body.style.removeProperty('--quick-lock-offset');document.documentElement.style.removeProperty('--quick-height');document.documentElement.style.removeProperty('--quick-top');
 if(restore!==null)window.scrollTo(0,restore);
 if(focus&&target?.isConnected)target.focus({preventScroll:true});
}
function initQuickSearch(){
 prepareQuickIndex();
 const dialog=$('#quick-search'),query=$('#quick-query');
 $('#quick-search-open').onclick=()=>openQuickSearch($('#quick-search-open'));
 $('#quick-close').onclick=()=>closeQuickSearch();
 $('#quick-clear').onclick=()=>{query.value='';updateQuickSearch();query.focus()};
 query.addEventListener('input',updateQuickSearch);
 query.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();quickSelect(quickActive+(e.key==='ArrowDown'?1:-1),{scroll:true})}
  else if(e.key==='Enter'){const curr=$('#quick-result-'+quickActive);if(curr){e.preventDefault();curr.click()}}
 });
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeQuickSearch()});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeQuickSearch()});
 dialog.addEventListener('close',()=>{if(!dialog.open&&quickScrollY!==null)closeQuickSearch()});
 document.addEventListener('keydown',e=>{
  const typing=e.target instanceof HTMLElement&&(e.target.matches('input,textarea,select')||e.target.isContentEditable);
  if((e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey))||(e.key==='/'&&!typing&&!e.altKey&&!e.ctrlKey&&!e.metaKey)){e.preventDefault();if(dialog.open)query.focus();else openQuickSearch($('#quick-search-open'))}
  if(dialog.open&&e.key==='Escape'){e.preventDefault();closeQuickSearch()}
 });
 window.visualViewport?.addEventListener('resize',setQuickViewport,{passive:true});
 window.visualViewport?.addEventListener('scroll',setQuickViewport,{passive:true});
 window.addEventListener('resize',setQuickViewport,{passive:true});
}

function library(){
 main.innerHTML=resourceHeader('library')+`<div class="section-head"><p class="eyebrow">Read the handbook and skills</p><h1>Knowledge center</h1><p class="lead">Find the complete engineering method, harness-specific guidance, examples and source references. Search the full text or narrow by category.</p></div>
 <div class="knowledge-starters"><a href="#doc/README.md"><strong>Original handbook</strong><span>Read the full methodology</span></a><a href="#library?scope=general"><strong>General engineering</strong><span>Principles for every harness</span></a><a href="#library?scope=copilot"><strong>GitHub Copilot</strong><span>Implementation skills</span></a><a href="#doc/case-study%2FREADME.md"><strong>Case study handbook</strong><span>Read the original Studio example</span></a></div>
 <div class="controls"><label class="sr" for="search">Search source documents</label><input id="search" type="search" placeholder="Search documents, skills and references"><label for="category">Category</label><select id="category"><option value="">All categories</option>${[...new Set(data.docs.map(d=>d.category))].map(c=>`<option value="${esc(c)}">${esc(categoryName(c))}</option>`).join('')}</select><label><input type="checkbox" id="onlyskill"> Skills only</label><button class="secondary" id="clear-filters" type="button">Clear filters</button></div><p id="result-count" role="status"></p><ul class="results" id="results"></ul><div class="knowledge-empty" hidden><h2>No matching resources</h2><p>Try a shorter query, remove a category or show all resources.</p><button class="secondary" type="button" id="recover-search">Show all resources</button></div>`;
 $('#search').value=lastLibrary.q;$('#category').value=lastLibrary.category;$('#onlyskill').checked=lastLibrary.only;
 const clear=()=>{lastLibrary.scope='';$('#search').value='';$('#category').value='';$('#onlyskill').checked=false;update()};
 const update=()=>{
  lastLibrary={...lastLibrary,q:$('#search').value,category:$('#category').value,only:$('#onlyskill').checked};
  const q=lastLibrary.q.toLowerCase().trim(),c=lastLibrary.category,only=lastLibrary.only;
  const list=data.docs.filter(d=>(lastLibrary.scope!=='copilot'||d.path.startsWith('harness-specific-skills/github-copilot/'))&&(!c||d.category===c)&&(!only||d.skill)).map(d=>({d,rank:rankDoc(d,q)})).filter(x=>x.rank>=0).sort((a,b)=>b.rank-a.rank||a.d.title.localeCompare(b.d.title)||a.d.path.localeCompare(b.d.path)).map(x=>x.d);
  $('#result-count').textContent=list.length+' resources'+(q?' · ranked by relevance':'');saveHistory();
  $('#results').innerHTML=list.map(d=>`<li class="result"><div><span class="badge">${esc(categoryName(d.category))}${d.skill?' · Skill':''}</span><p><a href="${link(d.path)}">${esc(d.title)}</a></p><span class="muted">${esc(d.path)}</span>${d.skill?renderSkillSummary(d,data,{compact:true}):''}</div>${d.download?`<a class="secondary result-download" href="${esc(d.download)}" download>ZIP</a>`:''}</li>`).join('');
  $('.knowledge-empty').hidden=!!list.length;
 };
 $('#clear-filters').onclick=clear;$('#recover-search').onclick=()=>{clear();$('#search').focus()};
 ['search','category','onlyskill'].forEach(id=>$('#'+id).addEventListener('input',()=>{if(id==='category')lastLibrary.scope='';update()}));update()
}
function illustrations(){
 const images=data.coverageImages||[], groups=[
  ['Foundations & methodology','Core concepts, roles, protocols and governance',p=>!p.includes('/case-study')&&!p.includes('copilot')&&!p.endsWith('/cover.png')],
  ['Harness & migration','GitHub Copilot implementation and migration',p=>p.includes('copilot')],
  ['Studio case study','The fictional organization and its example workflows',p=>p.includes('/case-study')],
  ['Handbook cover','The original artwork',p=>p.endsWith('/cover.png')]
 ];
 const names={'case-study-overview':'Case study overview','copilot-harness-map':'Copilot harness map','local-to-copilot-migration':'Local to Copilot migration','studio-roster':'Studio roster','approval-and-release':'Approval and release','models-at-work':'Models at work','full-feature':'Full feature workflow','team-and-parallel':'Team and parallel routes','when-things-go-wrong':'When things go wrong'};
 main.innerHTML=resourceHeader('illustrations')+`<div class="section-head"><p class="eyebrow">Original technical illustrations</p><h1>Diagram gallery</h1><p class="lead">Explore the figures by subject. Preview here, open at full resolution for detail, or inspect the original editable source.</p></div>`+groups.map(([name,detail,predicate])=>`<section class="gallery-section"><h2>${name}</h2><p>${detail}</p><div class="gallery-grid">${images.filter(predicate).map(p=>{const src=p.replace('assets/','assets/diagram-source/').replace(/\.png$/,'.html'),slug=p.split('/').pop().replace('.png',''),title=names[slug]||slug.replaceAll('-',' ').replace(/^./,c=>c.toUpperCase());return `<article class="gallery-card"><a class="gallery-preview" href="media/${esc(p)}" target="_blank" rel="noopener" aria-label="View ${esc(title)} full size"><img loading="lazy" src="media/${esc(p)}" alt="${esc(title)}"></a><div class="gallery-info"><h3>${esc(title)}</h3><div class="gallery-actions"><a class="primary" href="media/${esc(p)}" target="_blank" rel="noopener">View full size</a>${data.docs.some(d=>d.path===src)?`<a class="secondary" href="${link(src)}">View diagram source</a>`:''}</div></div></article>`}).join('')}</div></section>`).join('')
}
function archiveDependencies(pack){
 const missing=pack?.missingDependencies||[];
 if(!missing.length)return '';
 return `<details class="archive-dependencies"><summary>External references in this archive (${missing.length})</summary><p>Extract the complete handbook at its root to restore relative paths, or consult the pinned source below. Keep the original folder structure.</p><ul>${missing.map(ref=>`<li><code>${esc(ref.target)}${ref.fragment?'#'+esc(ref.fragment):''}</code><br><span class="muted">Referenced from ${esc(ref.source)}</span></li>`).join('')}</ul><a href="${esc(pack.sourceUrl||sourceRepo+'/tree/'+data.revision)}" target="_blank" rel="noopener">Open source at this revision</a></details>`
}
function completeHandbook(){
 const pack=data.completeHandbook;if(!pack)return '';
 return `<section class="handbook-download" aria-label="Complete handbook archive"><div><p class="eyebrow">Offline reference · complete source</p><h2>${esc(pack.name)}</h2><p>${esc(pack.description)}</p><p class="muted">${(pack.bytes/1048576).toFixed(2)} MiB · ZIP</p><p>Extract at the archive root and keep all folders together. Cross-skill, case-study and handbook references remain available without GitHub. External provider documentation still requires internet access.</p></div><div class="download-actions"><a class="primary" id="complete-handbook-download" download href="${esc(pack.path)}">Download complete handbook</a><a class="secondary" href="${esc(pack.sourceUrl)}" target="_blank" rel="noopener">View pinned source</a></div></section>`
}
function downloads(){
 const d=[...data.downloads].sort((a,b)=>b.skills-a.skills||a.name.localeCompare(b.name));const packs=d.filter(x=>x.skills>1||!x.path.startsWith('downloads/skill-')),individual=d.filter(x=>x.skills===1&&x.path.startsWith('downloads/skill-'));
 const info=x=>x.path.includes('all-skills')?['For the complete skill collection','README.md']:x.path.includes('github-copilot')?['For Copilot in VS Code','harness-specific-skills/github-copilot/README.md']:['For any agentic harness','general-skills/README.md'];
 main.innerHTML=resourceHeader('downloads')+`<div class="section-head download-intro"><p class="eyebrow">Take the engineering skills with you</p><h1>Skill downloads</h1><p class="lead">Download a collection or pick one skill.</p><div class="download-intro-actions"><button class="secondary" id="browse-individual" type="button">Find an individual skill ↓</button><p class="muted">Source <a href="${sourceRepo}/tree/${encodeURIComponent(data.revision)}" target="_blank" rel="noopener" aria-label="Source revision ${esc(data.revision)}"><code>${esc(data.revision.slice(0,12))}</code></a> · <a href="#doc/LICENSE">License terms</a></p></div></div>
 ${completeHandbook()}<h2 class="download-heading">Collections</h2><div class="tiles collection-grid">${packs.map(x=>`<article class="tile download-card"><div><span class="badge">${x.skills} skill${x.skills===1?'':'s'}</span><h3>${esc(x.name)}</h3><p><strong>${esc(info(x)[0])}</strong></p><p>${esc(x.description)}</p><p class="muted">${(x.bytes/1024).toFixed(1)} KiB · ZIP</p>${archiveDependencies(x)}</div><div class="download-actions"><a class="primary" download href="${esc(x.path)}">Download ZIP</a><a class="secondary" href="${link(info(x)[1])}">Read collection guide</a></div></article>`).join('')}</div><p class="muted download-cross-references">Each ZIP contains the selected original skill folders, their own reference files and the license. It is not an installed agent roster. For references outside the selected folders, use the complete handbook archive, the pinned source or the <a href="#library">knowledge center</a>.</p><div id="install-guide"></div><section class="individual-downloads"><div class="section-intro"><div><p class="eyebrow">Select individual skills</p><h2>Find the right skill.</h2></div><p>Filter by category or search by name. Read the original content before downloading.</p></div><div class="download-filters"><label for="download-search">Search skills<input id="download-search" type="search" placeholder="Skill name"></label><label for="download-category">Category<select id="download-category"><option value="">All skills</option><option value="general">General</option><option value="copilot">GitHub Copilot</option><option value="other">Other harnesses</option></select></label></div><p id="download-result-count" role="status" class="muted"></p><div id="individual-list" class="individual-list"></div></section>`;
 cleanup=mountInstallGuide($('#install-guide'),data);
 $('#browse-individual').addEventListener('click',()=>{$('#download-search').focus({preventScroll:true});$('#download-search').scrollIntoView({block:'center'})});
 const cat=x=>x.path.includes('skill-general-skills--')?'general':x.path.includes('github-copilot--')?'copilot':'other';
 const update=()=>{const q=$('#download-search').value.toLowerCase().trim(),c=$('#download-category').value;const rows=individual.filter(x=>(!q||x.name.toLowerCase().includes(q))&&(!c||cat(x)===c));$('#download-result-count').textContent=rows.length+' of '+individual.length+' individual skills';$('#individual-list').innerHTML=rows.map(x=>{const doc=data.docs.find(d=>d.download===x.path);return `<article class="individual-row"><div class="individual-icon">${icon('downloads')}</div><div><h3>${esc(x.name)}</h3><p class="muted">${cat(x)==='general'?'General engineering':cat(x)==='copilot'?'GitHub Copilot':'Harness-specific'} · ${(x.bytes/1024).toFixed(1)} KiB</p>${archiveDependencies(x)}</div><div class="download-actions">${doc?`<a class="secondary" href="${link(doc.path)}">Read skill</a>`:''}<a class="secondary" download href="${esc(x.path)}">Download ZIP</a></div></article>`}).join('')||'<p class="notice">No skills match this filter. Try a different name or category. <button class="secondary" type="button" id="clear-download-filters">Show all skills</button></p>';const clear=$('#clear-download-filters');if(clear)clear.onclick=()=>{$('#download-search').value='';$('#download-category').value='';update();$('#download-search').focus()}};
 ['download-search','download-category'].forEach(id=>$('#'+id).addEventListener('input',update));update()
}
// A compact educational replay of the source Quickstart's review cycle.
function mountQuickstartCycle(anchor){
 const stages=[
  {role:'Coordinator',title:'Establish the baseline',verdict:'Initial failure',tone:'neutral',detail:'Read the contract, run the supplied tests, and assign calculator.py to the Implementer.'},
  {role:'Implementer',title:'A plausible first candidate',verdict:'Supplied tests pass',tone:'neutral',detail:'The exercise deliberately seeds a multiplication fix that converts Decimal to float. This is a training defect, not an accidental implementation failure.'},
  {role:'Independent QA',title:'Challenge the candidate',verdict:'REJECT',tone:'reject',detail:'An independent precision check reveals that a passing supplied suite does not establish exact decimal arithmetic.'},
  {role:'Coordinator',title:'Return the finding',verdict:'REWORK',tone:'neutral',detail:'Route the evidence and the acceptance requirement back to the Implementer. The Coordinator does not edit the implementation.'},
  {role:'Implementer',title:'Correct the defect',verdict:'Ready for recheck',tone:'neutral',detail:'Use Decimal arithmetic directly and retain the original negative-quantity guard. Return the corrected file and test evidence.'},
  {role:'Independent QA',title:'Verify before accepting',verdict:'ACCEPT',tone:'accept',detail:'Recheck the supplied tests, precision case, and file ownership. The Coordinator reconciles the evidence before closing the work.'}
 ];
 const panel=document.createElement('section');
 panel.className='quickstart-cycle';
 panel.setAttribute('aria-label','Educational review cycle');
 panel.innerHTML=`<p class="eyebrow">Interactive walkthrough</p><h4>From a green test suite to an accepted result</h4>
 <p class="quickstart-cycle-intro">Explore a deliberately seeded training defect and the independent review loop. <a href="${link('quickstart/EVIDENCE.md')}">Read observed execution</a>.</p>
 <ol class="quickstart-cycle-progress" aria-label="Review stages">${stages.map((s,i)=>`<li><span class="sr">Stage ${i+1}: ${esc(s.title)}</span><span aria-hidden="true">${i+1}</span></li>`).join('')}</ol>
 <div class="quickstart-cycle-card" aria-live="polite" aria-atomic="true"></div>
 <div class="quickstart-cycle-controls"><button type="button" class="secondary" data-cycle-back>Previous</button><button type="button" class="secondary" data-cycle-reset>Restart</button><button type="button" class="primary" data-cycle-next>Next stage</button></div>`;
 anchor.after(panel);
 const card=panel.querySelector('.quickstart-cycle-card'),back=panel.querySelector('[data-cycle-back]'),next=panel.querySelector('[data-cycle-next]'),reset=panel.querySelector('[data-cycle-reset]');
 let index=0;
 function render(){
  const s=stages[index];
  panel.querySelectorAll('.quickstart-cycle-progress li').forEach((el,i)=>{
   el.classList.toggle('is-done',i<index);
   if(i===index)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
  });
  card.innerHTML=`<div class="quickstart-cycle-meta"><span>Stage ${index+1} of ${stages.length} · ${esc(s.role)}</span><strong class="quickstart-cycle-verdict ${s.tone}">${esc(s.verdict)}</strong></div><p class="quickstart-cycle-title">${esc(s.title)}</p><p>${esc(s.detail)}</p>`;
  back.disabled=index===0;next.disabled=index===stages.length-1;
 }
 back.addEventListener('click',()=>{if(index>0){index--;render();if(back.disabled)next.focus()}});
 next.addEventListener('click',()=>{if(index<stages.length-1){index++;render();if(next.disabled)reset.focus()}});
 reset.addEventListener('click',()=>{index=0;render();next.focus()});
 render();
}
// These are illustrative decisions; the evidence register records actual observations separately.
function mountEvidenceDecisions(header){
 const items=[
  {id:'effect',title:'A reply is lost after a mutation',question:'The response timed out after submission. What should the coordinator do first?',answers:['Retry immediately','Record OUTCOME UNKNOWN and reconcile the existing operation and target','Treat the effect as NOT STARTED'],correct:1,explain:'Communication failure does not establish execution failure. Recover authoritative evidence; only consider a safe retry under still-valid authority after reconciliation.',source:'general-skills/inter-agent-communication/SKILL.md'},
  {id:'collector',title:'A collector has the wrong receipt',question:'The receipt belongs to a different candidate revision. What product verdict follows?',answers:['PASS, because the receipt is successful','FAIL, because the collector is inconsistent','UNKNOWN until candidate-aligned evidence is qualified'],correct:2,explain:'A collector defect or missing evidence is not a product failure. Qualify attribution against a positive and negative oracle before accepting a verdict.',source:'general-skills/organization-validation/SKILL.md'},
  {id:'boundary',title:'A native dispatch grant is absent',question:'What does verified absence of this grant establish?',answers:['That native dispatch route is unavailable in the qualified scope','All execution mechanisms are impossible','A behavioral instruction becomes a sandbox'],correct:0,explain:'A native tool restriction applies to that mechanism and effective configuration. Separate other available capabilities, runtime controls and genuine security boundaries; do not infer a bypass.',source:'general-skills/capability-and-tool-design/SKILL.md'},
  {id:'resource',title:'Two independent readers use separate shells',question:'When is parallelism justified?',answers:['Always, if neither edits product files','Only one terminal may ever be used','When actual process, cache, port, connection and service conflicts are controlled'],correct:2,explain:'Serialize genuinely shared mutable resources or use a qualified concurrency protocol. Isolated processes can run in parallel; the single-writer rule still applies.',source:'general-skills/shared-workspace-hygiene/SKILL.md'}
 ];
 const panel=document.createElement('section');panel.className='evidence-decisions';
 panel.setAttribute('aria-label','Illustrative evidence and control decisions');
 panel.innerHTML=`<p class="eyebrow">Illustrative decision practice</p><h4>What would you accept?</h4><p>Choose a response to each synthetic situation. These are learning exercises, not test results or operational authorization.</p><div class="evidence-decision-grid">${items.map(item=>`<fieldset class="evidence-decision" data-decision="${item.id}"><legend>${esc(item.title)}</legend><p>${esc(item.question)}</p>${item.answers.map((answer,i)=>`<label class="evidence-choice"><input type="radio" name="evidence-${item.id}" value="${i}"><span>${esc(answer)}</span></label>`).join('')}<p class="evidence-feedback" role="status" aria-live="polite"></p><a href="${link(item.source)}">Read the related skill</a></fieldset>`).join('')}</div>`;
 header.after(panel);
 for(const item of items){const field=panel.querySelector('[data-decision="'+item.id+'"]');field.addEventListener('change',e=>{if(e.target.type!=='radio')return;const correct=Number(e.target.value)===item.correct,feedback=field.querySelector('.evidence-feedback');feedback.dataset.correct=String(correct);feedback.textContent=(correct?'Correct. ':'Not quite. ')+item.explain})}
}
function documentPage(raw,standaloneRoute=null){
 let p;try{[p]=raw.split('!').map(decodeURIComponent)}catch{main.innerHTML='<h1>Invalid resource address</h1><a href="#library">Return to knowledge center</a>';return}
 const d=data.docs.find(x=>x.path===p);
 if(!d){main.innerHTML='<h1>Resource not found</h1><a href="#library">Return to knowledge center</a>';return}
 currentDoc=p;
 main.innerHTML=(standaloneRoute?contextBar(standaloneRoute):resourceHeader(p==='CONTRIBUTING.md'?'contribute':'library',d))+`<div class="doc-layout"><article class="article"><header class="doc-heading"><p class="doc-source-path">${esc(d.path)}</p>${d.download?`<div class="actions"><a class="primary" download href="${esc(d.download)}">Download skill ZIP</a><a class="secondary" download href="${esc(d.raw)}">SKILL.md</a></div>`:''}</header>${d.html}</article><aside class="toc" aria-label="On this page"><details ${matchMedia('(min-width: 1251px)').matches?'open':''}><summary>On this page</summary><div class="toc-links"></div></details></aside></div>`;
 const article=$('.article'),toc=$('.toc-links'),header=$('.doc-heading');
 const sourceHasSections=!!article.querySelector('h2,h3');
 const sourceTitle=article.querySelector('h1');
 if(sourceTitle)header.prepend(sourceTitle);else header.insertAdjacentHTML('afterbegin','<h1>'+esc(d.title)+'</h1>');
 if(p==='quickstart/README.md'&&data.quickstart)header.insertAdjacentHTML('beforeend','<div class="actions"><a class="primary" download href="'+esc(data.quickstart.path)+'">Download Quickstart ZIP</a><a class="secondary" href="'+link('quickstart/EVIDENCE.md')+'">Observed execution</a></div>');
 if(p==='quickstart/README.md'&&data.quickstart){
  const sections=[...article.querySelectorAll(':scope > h2')];
  const optionalChecks=sections.find(h=>h.id==='run-the-python-checks-without-agents');
  // Lead with the real exercise. Keep the optional replay (with spoilers) below the four prompts.
  if(optionalChecks){const replayAnchor=optionalChecks.previousElementSibling;if(replayAnchor)mountQuickstartCycle(replayAnchor);}
  else mountQuickstartCycle(article.lastElementChild||header);
  if(data.docs.some(d=>d.path==='quickstart/BENCHMARK.md'))header.querySelector('.actions').insertAdjacentHTML('beforeend','<a class="secondary" href="'+link('quickstart/BENCHMARK.md')+'">Blind review and route comparison</a>');
 }
 if(p==='evidence/README.md'){
  if(data.docs.some(d=>d.path==='evidence/REGISTER.md'))header.insertAdjacentHTML('beforeend','<div class="actions"><a class="secondary" href="'+link('evidence/REGISTER.md')+'">Evidence register</a></div>');
  mountEvidenceDecisions(header);
 }
 if(d.skill)header.insertAdjacentHTML('afterend','<section class="skill-reader-summary" aria-label="Skill overview">'+renderSkillSummary(d,data,{compact:false})+'</section>');
 if(p==='CONTRIBUTING.md'){
  (article.querySelector(':scope > p')||header).insertAdjacentHTML('afterend',contributionCard());
  article.querySelector('.contribution-card a[href^="#doc/"]')?.remove();
 }
 for(const table of article.querySelectorAll('table')){const wrap=document.createElement('div');wrap.className='table-scroll';wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Scrollable reference table');table.before(wrap);wrap.append(table);const cols=Math.max(2,...Array.from(table.rows,r=>r.cells.length));table.style.setProperty('--table-min',Math.min(1100,Math.max(520,cols*175))+'px');const hint=document.createElement('p');hint.className='table-caption';hint.textContent='Scroll horizontally to read the complete table.';wrap.before(hint)}
 for(const h of article.querySelectorAll('h1,h2,h3')){if(h.closest('.contribution-card,.skill-reader-summary'))continue;if(!h.id)h.id=h.textContent.toLowerCase().replace(/[^a-z0-9]+/g,'-');let a=document.createElement('a');a.textContent=h.textContent;a.href=link(p)+'!'+encodeURIComponent(h.id);toc.append(a)}
 if(!sourceHasSections){toc.closest('.toc').remove();article.closest('.doc-layout').classList.add('doc-no-toc')}
 for(const pre of article.querySelectorAll('pre')){const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy code';b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.innerText);b.textContent='Copied'}catch{b.textContent='Select code to copy'}};pre.before(b)}
}
let renderedHash=null, routeSerial=0, scrollTimer=0, menuScrollY=null;
function setMenuViewport(){
 if(menuScrollY===null)return;
 const viewport=window.visualViewport;
 const height=viewport?.height??window.innerHeight,top=viewport?.offsetTop??0;
 document.documentElement.style.setProperty('--drawer-height',height+'px');
 document.documentElement.style.setProperty('--drawer-top',top+'px');
}
function closeMenu({focus=false}={}){
 const drawer=$('#nav');drawer.classList.remove('open');drawer.removeAttribute('role');drawer.removeAttribute('aria-modal');
 $('#menu').setAttribute('aria-expanded','false');$('#nav-backdrop').hidden=true;
 resetNavFilter();main.inert=false;document.querySelector('footer').inert=false;$('.mast').inert=false;$('.skip').inert=false;
 if(menuScrollY!==null){
   const restoreY=menuScrollY;menuScrollY=null;document.body.classList.remove('nav-open');
   document.documentElement.classList.remove('nav-locked');
   document.body.style.removeProperty('--nav-lock-offset');
   document.documentElement.style.removeProperty('--drawer-height');document.documentElement.style.removeProperty('--drawer-top');
   window.scrollTo(0,restoreY);
 }
 if(focus)$('#menu').focus({preventScroll:true});
}
function openMenu(){
 if(menuScrollY!==null)return;
 saveHistory();
 menuScrollY=window.scrollY;
 document.body.style.setProperty('--nav-lock-offset',(-menuScrollY)+'px');
 setMenuViewport();
 const drawer=$('#nav');drawer.classList.add('open');drawer.setAttribute('role','dialog');drawer.setAttribute('aria-modal','true');
 $('#menu').setAttribute('aria-expanded','true');$('#nav-backdrop').hidden=false;
 document.documentElement.classList.add('nav-locked');document.body.classList.add('nav-open');
 main.inert=true;document.querySelector('footer').inert=true;$('.mast').inert=true;$('.skip').inert=true;
 drawer.scrollTop=0;$('#nav-close').focus({preventScroll:true});
}
window.visualViewport?.addEventListener('resize',setMenuViewport,{passive:true});
window.visualViewport?.addEventListener('scroll',setMenuViewport,{passive:true});
window.addEventListener('resize',setMenuViewport,{passive:true});
$('#menu').onclick=()=>$('#nav').classList.contains('open')?closeMenu({focus:true}):openMenu();
$('#nav-backdrop').onclick=()=>closeMenu({focus:true});
document.addEventListener('keydown',e=>{
 if(!$('#nav').classList.contains('open'))return;
 if(e.key==='Escape'){e.preventDefault();closeMenu({focus:true});return}
 if(e.key==='Tab'){
  const order=[...$('#nav').querySelectorAll('button:not([disabled]),input,a[href]')].filter(el=>el.getClientRects().length),i=order.indexOf(document.activeElement);
  if(e.shiftKey&&i<=0){e.preventDefault();order.at(-1)?.focus()}else if(!e.shiftKey&&(i===order.length-1||i<0)){e.preventDefault();order[0]?.focus()}
 }
});
matchMedia('(min-width: 1001px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
function saveHistory(){if(renderedHash===null||(location.hash.slice(1)||'home')!==renderedHash)return;try{history.replaceState({...history.state,igHash:renderedHash,igY:menuScrollY??quickScrollY??window.scrollY,igLibrary:{...lastLibrary}},'')}catch{}}
function navigationHash(h){h=h.replace(/^#/,'')||'home';if(h===renderedHash){closeQuickSearch();closeMenu({focus:$('#nav').classList.contains('open')});return}saveHistory();history.pushState({igHash:h,igY:0},'', '#'+h);route({restore:false})}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||a.classList.contains('skip'))return;const h=a.getAttribute('href').slice(1);if(h==='main')return;e.preventDefault();navigationHash(h)});
window.addEventListener('scroll',()=>{if(menuScrollY!==null||quickScrollY!==null)return;clearTimeout(scrollTimer);scrollTimer=setTimeout(saveHistory,100)},{passive:true});
function anchorParts(hash){if(!hash.startsWith('doc/'))return null;try{const [path,fragment]=hash.slice(4).split('!').map(decodeURIComponent);return {path,fragment}}catch{return null}}
function route({restore=false,initial=false}={}){const hash=location.hash.slice(1)||'home';if(hash===renderedHash&&!initial)return;clearTimeout(scrollTimer);const serial=++routeSerial;const state=history.state?.igHash===hash?history.state:null;
 const parts=anchorParts(hash),sameDoc=!!(parts&&currentDoc===parts.path&&document.querySelector('.article'));
 if(!sameDoc&&cleanup){if(typeof cleanup==="function")cleanup();else cleanup.dispose?.();cleanup=null}
 closeQuickSearch({focus:false});closeMenu();
 if(!hash.startsWith('doc/'))currentDoc=null;
 if(hash.startsWith('doc/')){if(!sameDoc){currentDoc=null;documentPage(hash.slice(4))}}
 else if(hash==='home')home();
 else if(hash==='quickstart')documentPage(encodeURIComponent('quickstart/README.md'),'quickstart');
 else if(hash==='evidence')documentPage(encodeURIComponent('evidence/README.md'),'evidence');
 else if(hash==='contribute')documentPage(encodeURIComponent('CONTRIBUTING.md'));
 else if(hash==='library'||hash.startsWith('library?')){if(restore&&state?.igLibrary)lastLibrary={...state.igLibrary};else if(hash==='library?scope=general')lastLibrary={q:'',category:'General',only:true,scope:''};else if(hash==='library?scope=copilot')lastLibrary={q:'',category:'Harness',only:true,scope:'copilot'};else if(hash.startsWith('library?path=')){try{lastLibrary={q:decodeURIComponent(hash.slice(13)),category:'',only:false,scope:''}}catch{lastLibrary={q:'',category:'',only:false,scope:''}}}else if(hash==='library'){lastLibrary={q:'',category:'',only:false,scope:''}}library()}
 else if(hash==='solve'){main.innerHTML=subnav(hash)+'<div id="skill-finder"></div>';cleanup=mountSkillFinder($('#skill-finder'),data)}
 else if(hash==='build'){main.innerHTML=subnav(hash)+'<div id="build-journey"></div>';cleanup=mountBuildJourney($('#build-journey'),data)}
 else if(hash==='downloads')downloads();else if(hash==='illustrations')illustrations();
 else if(hash==='simulation'){main.innerHTML=subnav(hash)+'<div id="module"></div>';cleanup=mountSimulator($('#module'),data);const intro=$('.sim-intro h2');if(intro){const title=document.createElement('h1');title.className='sim-app-title';title.textContent=navLabel('simulation');intro.replaceWith(title)}addCaseCompletion();main.insertAdjacentHTML('beforeend',chapterFooter(hash))}
 else if(nav.some(x=>x[0]===hash)){main.innerHTML=subnav(hash)+'<div id="module"></div>';cleanup=mountLearning($('#module'),data,hash);main.insertAdjacentHTML('beforeend',chapterFooter(hash))}
 else main.innerHTML='<h1>Page not found</h1><p>Use the handbook contents to find a module.</p><a href="#home">Return home</a>';
 const active=hash==='contribute'||(parts?.path==='CONTRIBUTING.md')?'contribute':hash.startsWith('doc/')||hash==='library'||hash.startsWith('library?')?'library':hash;
 updateNav(active);renderedHash=hash;
 const pageDoc=parts&&currentDoc===parts.path?data.docs.find(x=>x.path===parts.path):null;
 const known=groups.some(g=>g.items.some(([k])=>k===active));
 const title=pageDoc?.title||(hash.startsWith('doc/')||!known?main.querySelector('h1')?.textContent:navLabel(active))||'Page not found';
 if(!known)$('#current-section').textContent=title;
 document.title=(hash==='home'?'':title+' · ')+'Build Agentic Organizations';
 requestAnimationFrame(()=>{if(serial!==routeSerial)return;const anchor=parts?.fragment&&document.getElementById(parts.fragment);
  if(anchor){anchor.scrollIntoView({block:'start'});if(!initial&&!restore){anchor.tabIndex=-1;anchor.focus({preventScroll:true})}}
  else {window.scrollTo(0,restore&&state?state.igY||0:0);if(!initial&&!restore)main.focus({preventScroll:true})}
  saveHistory();
 });}
try{data=await (await fetch('data.112975b97ed60731.json')).json();if(!data.quickstart)groups[0].items=groups[0].items.filter(([key])=>key!=='quickstart');if(!data.docs.some(d=>d.path==='evidence/README.md'))groups[2].items=groups[2].items.filter(([key])=>key!=='evidence');$('#version').textContent='Source '+data.revision.slice(0,12)+' · Independent methodology';navigation();initQuickSearch();if('scrollRestoration'in history)history.scrollRestoration='manual';route({initial:true,restore:true});window.addEventListener('popstate',()=>route({restore:true}));window.addEventListener('hashchange',()=>route({restore:true}))}catch(e){main.innerHTML='<h1>Unable to load handbook</h1><p>Serve the built site over HTTP and try again.</p>';console.error(e)}
