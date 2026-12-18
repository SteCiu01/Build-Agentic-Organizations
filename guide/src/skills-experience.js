/** Reader aids derived from the exact published source snapshot. They do not
 * install skills, change permissions, or replace the original skill content. */
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const docLink=path=>'#doc/'+encodeURIComponent(path);
const validDownload=path=>typeof path==='string'&&/^downloads\/skill-[\w.-]+\.zip$/.test(path)?path:null;
const skills=data=>(data?.docs??[]).filter(d=>d.skill&&/\/SKILL\.md$/.test(d.path));
const normalize=path=>{
 const parts=[];
 for(const segment of path.split('/')){
  if(segment==='..'){if(!parts.length)return null;parts.pop()}
  else if(segment&&segment!=='.')parts.push(segment);
 }
 return parts.join('/');
};
function frontmatter(doc){
 const raw=String(doc.search??'').replace(/\r\n?/g,'\n');
 const match=raw.match(/^---\s*\n([\s\S]*?)\n---(?:\s*\n|$)/);
 if(!match)return {name:'',description:''};
 const field=key=>{
  const lines=match[1].split('\n'),index=lines.findIndex(line=>line.startsWith(key+':'));
  if(index<0)return '';
  let value=lines[index].slice(key.length+1).trim();
  if(/^[>|][-+]?$/.test(value)){
   value=lines.slice(index+1).filter((line,i,all)=>i===0? /^\s/.test(line):/^\s/.test(line)&&all.slice(0,i).every(x=>/^\s/.test(x))).map(x=>x.trim()).join(' ');
  }else if((value.startsWith('"')&&value.endsWith('"'))||(value.startsWith("'")&&value.endsWith("'")))value=value.slice(1,-1);
  return value.trim();
 };
 return {name:field('name'),description:field('description')};
}
function linkedSkills(doc,data){
 const paths=new Set(skills(data).map(d=>d.path)),result=new Set();
 const parent=doc.path.split('/').slice(0,-1).join('/');
 // Only a supported relative Markdown link to an actual skill counts, not a
 // similarly named file or a guessed relationship. Ignore fenced examples.
 const body=String(doc.search??'').replace(/^---[\s\S]*?\n---/,'').replace(/(?:```|~~~)[\s\S]*?(?:```|~~~)/g,'');
 for(const match of body.matchAll(/\[[^\]\n]+\]\(([^)\s]+\/SKILL\.md)(?:#[^)\s]+)?\)/g)){
  const target=match[1];
  if(/^[a-z][a-z0-9+.-]*:|^\/|\\/i.test(target))continue;
  const path=normalize(parent+'/'+target);
  if(path&&path!==doc.path&&paths.has(path))result.add(path);
 }
 return result;
}
const isGeneral=d=>d.path.startsWith('general-skills/');
const isCopilot=d=>d.path.startsWith('harness-specific-skills/github-copilot/');
export function getSkillMeta(doc,data){
 if(!doc?.skill)return null;
 const {name,description}=frontmatter(doc),delimiter=description.match(/\bUse (?:when|before)\b/i),index=delimiter?.index;
 const purpose=index!==undefined?description.slice(0,index).trim():description;
 const useWhen=index!==undefined?((delimiter[0].toLowerCase().endsWith('before')?'Before ':'')+description.slice(index+delimiter[0].length).trim()):'';
 const all=skills(data),outgoing=linkedSkills(doc,data);
 const related=all.filter(other=>other.path!==doc.path&&((isGeneral(doc)&&isCopilot(other))||(isCopilot(doc)&&isGeneral(other)))&&(outgoing.has(other.path)||linkedSkills(other,data).has(doc.path))).map(other=>({path:other.path,title:other.title||frontmatter(other).name,category:isGeneral(other)?'General':'GitHub Copilot'}));
 return {path:doc.path,name:name||doc.path.split('/').at(-2),purpose,useWhen,description,scope:isGeneral(doc)?'General engineering':isCopilot(doc)?'GitHub Copilot':'Harness-specific',related};
}
function links(doc,label='Read full skill'){
 const zip=validDownload(doc.download);
 return '<div class="skill-link-actions"><a class="secondary" href="'+docLink(doc.path)+'">'+label+'</a>'+ (zip?'<a class="primary" href="'+esc(zip)+'" download>Download ZIP</a>':'')+'</div>';
}
export function renderSkillSummary(doc,data,{compact=false}={}){
 const meta=getSkillMeta(doc,data);
 if(!meta)return '';
 if(compact)return '<div class="skill-summary-compact">'+(meta.purpose?'<p>'+esc(meta.purpose)+'</p>':'')+(meta.useWhen?'<p><strong>Use when:</strong> '+esc(meta.useWhen)+'</p>':'')+'</div>';
 return '<section class="skill-summary" aria-label="Skill at a glance"><span class="skill-kicker">Skill at a glance · '+esc(meta.scope)+'</span><dl class="skill-summary-grid"><div><dt>Purpose</dt><dd>'+esc(meta.purpose||'Read the complete skill below.')+'</dd></div><div><dt>Use when</dt><dd>'+esc(meta.useWhen||'See the original description and guidance below.')+'</dd></div></dl>'+(meta.related.length?'<div class="skill-related"><strong>Related skills linked in the source</strong><ul>'+meta.related.map(r=>'<li><a href="'+docLink(r.path)+'">'+esc(r.title)+'</a><small>'+esc(r.category)+'</small></li>').join('')+'</ul></div>':'')+'</section>';
}
export function getSkillFinderItems(data){
 const general=skills(data).filter(isGeneral),byPath=new Map(general.map(doc=>[doc.path,doc])),used=new Set(),items=[];
 const source=(data?.docs??[]).find(d=>d.path==='general-skills/README.md');
 const body=String(source?.search??'').replace(/\r\n?/g,'\n');
 for(const line of body.split('\n')){
  const row=line.match(/^\|\s*([^|]+?)\s*\|\s*\[[^\]]+\]\(([^)]+\/SKILL\.md)\)\s*\|\s*$/);
  if(!row)continue;
  const path=normalize('general-skills/'+row[2]);
  if(!byPath.has(path)||used.has(path))continue;
  const doc=byPath.get(path);used.add(path);
  items.push({doc,meta:getSkillMeta(doc,data),symptom:row[1].replace(/\*\*/g,'').trim(),source:'Documented symptom'});
 }
 // Newly added skills remain available without inventing a curated symptom.
 for(const doc of general)if(!used.has(doc.path)){
  const meta=getSkillMeta(doc,data);
  items.push({doc,meta,symptom:meta.useWhen||doc.title,source:'From skill description'});
 }
 return items;
}
export function mountSkillFinder(container,data){
 const items=getSkillFinderItems(data),doc=container.ownerDocument;
 container.innerHTML='<section class="skill-finder" aria-labelledby="skill-finder-title"><div class="section-head"><p class="eyebrow">Practical troubleshooting</p><h1 id="skill-finder-title">Solve a problem</h1><p class="lead">Start with the symptom you see. Pick a situation below to find the relevant engineering skill, why it helps and the original files.</p></div><div class="skill-finder-filter"><label for="skill-symptom-search">Search problems or skills</label><input id="skill-symptom-search" type="search" placeholder="e.g. agents collide, approvals, cost" autocomplete="off"></div><p id="skill-finder-count" class="muted" role="status"></p><div class="skill-finder-list"></div><p class="skill-finder-foot">These recommendations follow the source handbook, not automated diagnosis. <a href="'+docLink('general-skills/README.md')+'">Read the original skill index</a> or <a href="#library?scope=general">browse all general skills</a>.</p></section>';
 const input=container.querySelector('#skill-symptom-search'),list=container.querySelector('.skill-finder-list'),count=container.querySelector('#skill-finder-count');
 let selected=null;
 const filter=()=>{const terms=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);return items.filter(item=>terms.every(term=>(item.symptom+' '+item.meta.name+' '+item.meta.description+' '+item.doc.title).toLowerCase().includes(term)))};
 function draw(){
  const shown=filter();
  if(!shown.some(item=>item.doc.path===selected))selected=null;
  count.textContent=shown.length+' of '+items.length+' situations';
  list.innerHTML=shown.length?shown.map(item=>{
   const id=items.indexOf(item),expanded=item.doc.path===selected;
   return '<div class="skill-finder-item'+(expanded?' selected':'')+'"><button class="skill-symptom" type="button" data-skill-symptom="'+esc(item.doc.path)+'" aria-expanded="'+expanded+'" aria-controls="skill-match-'+id+'"><span class="skill-symptom-no" aria-hidden="true">'+String(id+1).padStart(2,'0')+'</span><span>'+esc(item.symptom)+'</span><span class="skill-symptom-icon" aria-hidden="true">'+(expanded?'−':'+')+'</span></button><div class="skill-finder-result" id="skill-match-'+id+'" '+(expanded?'':'hidden')+'><span class="skill-kicker">Recommended skill · '+esc(item.source)+'</span><h2>'+esc(item.doc.title)+'</h2><p>'+esc(item.meta.purpose||'Read the source for guidance.')+'</p>'+(item.meta.useWhen?'<p><strong>Use when:</strong> '+esc(item.meta.useWhen)+'</p>':'')+links(item.doc)+'</div></div>';
  }).join(''):'<p class="skill-finder-empty">No matching situations. <button class="secondary" type="button" data-skill-clear>Clear search</button> or <a href="#library">search the complete knowledge center</a>.</p>';
 }
 function click(event){
  const button=event.target.closest('button');
  if(!button||!list.contains(button))return;
  if(button.hasAttribute('data-skill-clear')){input.value='';draw();input.focus();return}
  if(!button.dataset.skillSymptom)return;
  selected=selected===button.dataset.skillSymptom?null:button.dataset.skillSymptom;draw();
  // Preserve focus after rebuilding the list; recommendation immediately
  // follows the chosen control in the same card on every viewport.
  const replacement=[...list.querySelectorAll('[data-skill-symptom]')].find(el=>el.dataset.skillSymptom===button.dataset.skillSymptom);
  try{replacement?.focus({preventScroll:true})}catch{replacement?.focus()}
 }
 input.addEventListener('input',draw);list.addEventListener('click',click);draw();
 return ()=>{input.removeEventListener('input',draw);list.removeEventListener('click',click)};
}
const INSTALL={
 copilot:{name:'GitHub Copilot in VS Code',project:'.github/skills/',personal:'~/.copilot/skills/',sources:[{label:'VS Code · Agent Skills reference',url:'https://code.visualstudio.com/docs/agents/reference/agent-skills-reference'},{label:'VS Code · Use and verify Agent Skills',url:'https://code.visualstudio.com/docs/agent-customization/agent-skills'}],invoke:'Start a fresh chat with the Copilot harness selected. Open Agent Customizations → Skills, then choose the skill by typing its /name or ask a small task that matches the description.'},
 claude:{name:'Claude Code',project:'.claude/skills/',personal:'~/.claude/skills/',sources:[{label:'Claude Code · Extend Claude with skills',url:'https://code.claude.com/docs/en/skills'}],invoke:'Open Claude Code in the intended repository. Confirm your skill in /skills; invoke /skill-name or try a small task matching its description. Personal files apply locally, not automatically to cloud sessions.'},
 codex:{name:'OpenAI Codex (local CLI / IDE)',project:'.agents/skills/',personal:'~/.agents/skills/',sources:[{label:'OpenAI · Build skills and local discovery',url:'https://learn.chatgpt.com/docs/build-skills'}],invoke:'Open Codex in the intended repository, run /skills or type $ to choose the skill, and try a small task. Restart Codex if your updated skill is not discovered.'}
};
export function getInstallGuide(id,data){
 if(!Object.hasOwn(INSTALL,id))return null;
 const cfg=INSTALL[id],packs=data?.downloads??[];
 const generalPack=packs.find(x=>x.path==='downloads/general-skills.zip');
 const copilotPack=packs.find(x=>x.path==='downloads/harness-specific-skills--github-copilot.zip');
 const safePack=x=>x&&/^downloads\/[a-z0-9-]+\.zip$/.test(x.path)?x:null;
 const fallback=skills(data).find(x=>x.path==='general-skills/organization-design/SKILL.md')??skills(data).filter(isGeneral).find(x=>validDownload(x.download));
 return {...cfg,id,generalPack:safePack(generalPack),copilotPack:id==='copilot'?safePack(copilotPack):null,exampleSkill:fallback??null,steps:[
  {title:'Choose the skills you need',detail:id==='copilot'?'Start with the general collection; add Copilot-specific implementation guidance when relevant.':'Choose general engineering skills. The Copilot-specific collection describes Copilot’s runtime and is not an implementation guide for this harness.'},
  {title:'Extract and review the ZIP',detail:'Keep each skill folder intact, including SKILL.md and its references or other resources. Inspect instructions before using them; retain applicable licensing.'},
  {title:'Copy to the supported skill directory',detail:'Choose project scope for the repository or personal scope for your machine. Copy the skill folder itself, not the enclosing ZIP or archive category directory.'},
  {title:'Confirm discovery and test',detail:cfg.invoke},
  {title:'Qualify the behavior',detail:'Start with organization design: one role and a real request. Add roles only when the work needs them, then review the result and tool activity. Configure grants and approvals separately; skill guidance is not runtime enforcement. Qualify the organization before relying on it.'}
 ]};
}
export function mountInstallGuide(container,data){
 container.innerHTML='<section class="skill-install" aria-labelledby="skill-install-title"><div class="skill-install-heading"><div><p class="eyebrow">Use your downloads</p><h2 id="skill-install-title">Set up skills in your harness.</h2><p>Choose your local coding environment. These are instructions only; the site never installs files or grants access.</p></div><div class="skill-install-picker"><label for="skill-install-harness">Your harness</label><select id="skill-install-harness">'+Object.entries(INSTALL).map(([id,cfg])=>'<option value="'+id+'">'+esc(cfg.name)+'</option>').join('')+'</select></div></div><div class="skill-install-panel" aria-live="polite"></div></section>';
 const select=container.querySelector('#skill-install-harness'),panel=container.querySelector('.skill-install-panel');
 const render=()=>{
  const guide=getInstallGuide(select.value,data);
  if(!guide)return;
  const packageLink=(pack,label)=>pack?'<a class="secondary" href="'+esc(pack.path)+'" download>'+label+'</a>':'';
  panel.innerHTML='<div class="skill-install-choices">'+packageLink(guide.generalPack,'Download general skills')+packageLink(guide.copilotPack,'Download Copilot skills')+(guide.exampleSkill?'<a class="secondary" href="'+docLink(guide.exampleSkill.path)+'">Start with organization design</a>':'')+'<a class="secondary" href="#library?scope=general">Browse general skills</a><a class="secondary" href="'+docLink('general-skills/organization-validation/SKILL.md')+'">Qualify your organization</a></div><div class="skill-install-locations"><div><span class="skill-kicker">Project · shared</span><code>'+esc(guide.project)+'</code><small>Inside your repository</small></div><div><span class="skill-kicker">Personal · local</span><code>'+esc(guide.personal)+'</code><small>Inside your user home</small></div></div><ol class="skill-install-steps">'+guide.steps.map(step=>'<li><div><strong>'+esc(step.title)+'</strong><p>'+esc(step.detail)+'</p></div></li>').join('')+'</ol><div class="skill-install-example"><span class="skill-kicker">Expected layout (project example)</span><pre><code>'+esc(guide.project)+'\n  &lt;skill-name&gt;/\n    SKILL.md\n    references/  (when included)</code></pre></div><p class="skill-install-note"><strong>Official documentation:</strong> '+guide.sources.map(source=>'<a class="skill-install-source" href="'+esc(source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(source.label)+'</a>').join(' · ')+'<span>Checked 18 December 2026. Locations and activation vary by product/version; use the relevant documentation for your environment.</span></p>';
 };
 select.addEventListener('change',render);render();return ()=>select.removeEventListener('change',render);
}

/** Practical starter journey, not an installer or a qualification result.
 * Each step links to the original skill that grounds its reader-facing action. */
const BUILD_PROGRESS_KEY='ig-build-journey-v1';
const generalSkill=name=>'general-skills/'+name+'/SKILL.md';
export function getBuildJourneySteps(){
 return [
  {id:'mission',title:'Define the work',action:'Write down one real request, who owns the outcome, the files or systems it touches, and what success would look like. Start with a low-risk request you can reproduce.',result:'A short mission, explicit boundaries and an objective acceptance check.',links:[{label:'Organization design skill',path:generalSkill('organization-design')},{label:'Foundations',route:'#foundations'}]},
  {id:'roles',title:'Choose the smallest team',action:'Try one agent on the representative request first. Add another role only if separate permissions, context, independent judgment or genuinely parallel work earns its place. Assign one writer to each artifact. Ask the human owner to approve the proposed roster and ownership before building.',result:'An ownership map with a human decision-maker, roles and allowed routes.',links:[{label:'Organization architecture',route:'#organization'},{label:'Organization design skill',path:generalSkill('organization-design')},{label:'Adaptive orchestration skill',path:generalSkill('adaptive-orchestration')}]},
  {id:'contracts',title:'Make the rules explicit',action:'Define the shared organization rules, role boundaries and work-order/result format. Record who can ask the human, how to return blocked work, and what evidence counts as accepted.',result:'A short common contract, role instructions and a reusable work order.',links:[{label:'Contracts & communication',route:'#contracts'},{label:'Organization contracts skill',path:generalSkill('organization-contracts')},{label:'Inter-agent communication skill',path:generalSkill('inter-agent-communication')}]},
  {id:'harness',title:'Choose a harness and skills',action:'Pick the agent environment you actually use. Read and download the relevant general skills; retain their reference files and follow the supported locations and loading rules for your harness.',result:'A reviewed skill set and a verified local discovery path. A skill ZIP is guidance, not an installed team.',links:[{label:'Skill downloads & setup',route:'#downloads'},{label:'Solve a problem',route:'#solve'},{label:'Context engineering skill',path:generalSkill('context-engineering')}]},
  {id:'grants',title:'Set permissions and approval gates',action:'Configure real tool grants and runtime controls separately from the written rules, only within the human owner’s actual authorization. Identify what each role can read or change, what needs explicit owner approval, and how denied actions stop.',result:'A capability matrix, prohibited operations and an approval policy you can test.',links:[{label:'Governance & assurance',route:'#governance'},{label:'Capability and tool design skill',path:generalSkill('capability-and-tool-design')},{label:'Governance and authorization skill',path:generalSkill('governance-and-authorization')}]},
  {id:'qualify',title:'Qualify the first request',action:'Use a harmless fixture in a disposable workspace. Try a read-only request first, then a bounded change with an objective check. Include a denied action or invalid approval test that cannot affect a real system.',result:'Recorded expected/observed results, actual runtime and evidence, unresolved limitations and owner acceptance before relying on the organization.',links:[{label:'Case study simulator',route:'#simulation'},{label:'Organization validation skill',path:generalSkill('organization-validation')},{label:'Adaptive quality assurance skill',path:generalSkill('adaptive-quality-assurance')}]}
 ];
}
export function normalizeBuildProgress(value){
 if(!Array.isArray(value))return [];
 const selected=new Set(value);
 return getBuildJourneySteps().map(step=>step.id).filter(id=>selected.has(id));
}
export function mountBuildJourney(container,data){
 const stages=getBuildJourneySteps(),document=container.ownerDocument,win=document.defaultView;
 let completed=[];
 try{completed=normalizeBuildProgress(JSON.parse(win.localStorage.getItem(BUILD_PROGRESS_KEY)||'[]'))}catch{/* Storage blocked: this session still works. */}
 const available=new Set((data?.docs??[]).map(doc=>doc.path));
 const stageLinks=stage=>stage.links.filter(link=>link.route||(link.path&&available.has(link.path))).map(link=>'<a href="'+esc(link.route??docLink(link.path))+'" class="build-step-link">'+esc(link.label)+'</a>').join('');
 container.innerHTML='<section class="build-journey" aria-labelledby="build-journey-title"><div class="section-head"><p class="eyebrow">Practical starting point</p><h1 id="build-journey-title">Build your own organization</h1><p class="lead">Start small. Use these six steps to turn a real request into a deliberately designed, testable agent organization. Work through them at your own pace.</p></div><div class="build-progress-card"><div><span class="skill-kicker">Your setup checklist</span><strong id="build-progress-label" role="status" aria-live="polite"></strong><p>Mark each step when you have its output. Progress stays in this browser.</p></div><progress id="build-progress" max="'+stages.length+'" value="0" aria-label="Build journey progress"></progress><button class="secondary" type="button" id="build-reset">Reset checklist</button></div><ol class="build-steps">'+stages.map((step,i)=>'<li class="build-step" data-build-stage="'+esc(step.id)+'"><span class="build-step-index" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><div class="build-step-content"><h2>'+esc(step.title)+'</h2><p class="build-step-action">'+esc(step.action)+'</p><div class="build-step-output"><span class="skill-kicker">What to produce</span><p>'+esc(step.result)+'</p></div><div class="build-step-links">'+stageLinks(step)+'</div><label class="build-step-check"><input type="checkbox" data-build-check="'+esc(step.id)+'" aria-label="Mark '+esc(step.title)+' complete"><span>Mark step complete</span></label></div></li>').join('')+'</ol><aside class="build-finish"><div><span class="skill-kicker">Before you rely on it</span><h2>Evidence is the final gate.</h2><p>A completed checklist is your learning progress, not proof of a qualified organization. Verify its actual permissions, behavior and results in the intended environment.</p></div>'+(available.has(generalSkill('organization-validation'))?'<a class="primary" href="'+docLink(generalSkill('organization-validation'))+'">Read qualification guidance</a>':'')+'</aside></section>';
 const progress=container.querySelector('#build-progress'),label=container.querySelector('#build-progress-label'),reset=container.querySelector('#build-reset');
 const inputs=[...container.querySelectorAll('[data-build-check]')];
 function redraw(){
  progress.value=completed.length;
  label.textContent=completed.length+' of '+stages.length+' steps marked complete';
  reset.disabled=completed.length===0;
  for(const input of inputs){
   const done=completed.includes(input.dataset.buildCheck);
   input.checked=done;input.closest('.build-step').dataset.complete=String(done);input.setAttribute('aria-label',(done?'Mark incomplete: ':'Mark complete: ')+stages.find(step=>step.id===input.dataset.buildCheck).title);
   input.nextElementSibling.textContent=done?'Completed · Undo':'Mark step complete';
  }
 }
 function save(){try{win.localStorage.setItem(BUILD_PROGRESS_KEY,JSON.stringify(completed))}catch{/* No persistence available; current mount remains functional. */}}
 function change(event){
  const input=event.target;
  if(!inputs.includes(input))return;
  completed=normalizeBuildProgress(input.checked?[...completed,input.dataset.buildCheck]:completed.filter(id=>id!==input.dataset.buildCheck));save();redraw();
 }
 function clear(){completed=[];save();redraw()}
 container.addEventListener('change',change);reset.addEventListener('click',clear);redraw();
 return ()=>{container.removeEventListener('change',change);reset.removeEventListener('click',clear)};
}
