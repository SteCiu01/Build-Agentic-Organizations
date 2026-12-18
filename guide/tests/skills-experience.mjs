import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {getSkillMeta,getSkillFinderItems,renderSkillSummary,getInstallGuide} from '../src/skills-experience.js';
const source=new URL('../content/source/',import.meta.url);
const fixture={docs:[],downloads:[{path:'downloads/general-skills.zip'},{path:'downloads/harness-specific-skills--github-copilot.zip'},{path:'downloads/all-skills.zip'}]};
function walk(dir,base=''){
 for(const item of readdirSync(dir,{withFileTypes:true})){
  const path=base+item.name,full=join(dir,item.name);
  if(item.isDirectory())walk(full,path+'/');
  else if(item.name.endsWith('.md'))fixture.docs.push({path,title:path.split('/').at(-2)||item.name,skill:item.name==='SKILL.md',search:readFileSync(full,'utf8'),download:item.name==='SKILL.md'?'downloads/skill-'+path.replace('/SKILL.md','').replaceAll('/','--')+'.zip':undefined});
 }
}
walk(fileURLToPath(source));
const general=fixture.docs.filter(d=>d.skill&&d.path.startsWith('general-skills/'));
const copilot=fixture.docs.filter(d=>d.skill&&d.path.startsWith('harness-specific-skills/github-copilot/'));
const items=getSkillFinderItems(fixture);
assert.equal(items.length,general.length);
assert.deepEqual(new Set(items.map(x=>x.doc.path)),new Set(general.map(x=>x.path)));
for(const d of [...general,...copilot]){
 const m=getSkillMeta(d,fixture);
 assert.ok(m.purpose&&m.useWhen,m.path);
 assert.ok(d.search.includes(m.purpose));
 for(const related of m.related){assert.ok(fixture.docs.some(x=>x.skill&&x.path===related.path));assert.notEqual(related.path,d.path);}
 const html=renderSkillSummary(d,fixture);
 assert.ok(html.includes('Use when'));assert.ok(html.includes('Purpose'));
 assert.ok(renderSkillSummary(d,fixture,{compact:true}).includes(m.purpose.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')));
}
const special=getSkillMeta(copilot.find(d=>d.path.includes('session-qualification')),fixture);
assert.ok(special.related.some(r=>r.path.includes('organization-validation')));
assert.ok(special.related.some(r=>r.path.includes('organization-lifecycle')));
const reverse=getSkillMeta(general.find(d=>d.path.includes('governance-and-authorization')),fixture);
assert.ok(reverse.related.some(r=>r.path.includes('copilot-hooks-and-governance')));
assert.ok(reverse.related.some(r=>r.path.includes('copilot-approvals-and-authorization')));
const unknown={path:'general-skills/future/SKILL.md',title:'Future',skill:true,search:'---\nname: future\ndescription: Purpose. Use when trying future workflows.\n---\n# Future'};
const extended={docs:[...fixture.docs,unknown]};
assert.ok(getSkillFinderItems(extended).find(x=>x.doc.path===unknown.path));
assert.ok(!getSkillFinderItems({docs:fixture.docs.filter(d=>!d.path.includes('organization-design/SKILL.md'))}).some(x=>x.doc.path.includes('organization-design/SKILL.md')));
assert.equal(getSkillMeta({path:'README.md',skill:false},fixture),null);
const hostile={path:'general-skills/hostile/SKILL.md',title:'<img onerror=alert()>',skill:true,search:'---\nname: foo\ndescription: <img src=x onerror=alert()> Use when <script>alert()</script>.\n---\n',download:'javascript:alert()'};
const hostileHtml=renderSkillSummary(hostile,{docs:[hostile]});
assert.ok(!hostileHtml.includes('<img')&&!hostileHtml.includes('<script')&&!hostileHtml.includes('href="javascript:'));
for(const [id,project,personal] of [['copilot','.github/skills/','~/.copilot/skills/'],['claude','.claude/skills/','~/.claude/skills/'],['codex','.agents/skills/','~/.agents/skills/']]){
 const guide=getInstallGuide(id,fixture);
 assert.equal(guide.project,project);assert.equal(guide.personal,personal);assert.equal(guide.generalPack.path,'downloads/general-skills.zip');assert.equal(guide.copilotPack?.path,id==='copilot'?'downloads/harness-specific-skills--github-copilot.zip':undefined);
 assert.ok(guide.sources.every(x=>x.url.startsWith('https://')));
 assert.ok(guide.steps.length>=3&&guide.steps.length<=5);
}
assert.equal(getInstallGuide('unknown',fixture),null);
console.log('PASS source-derived skill metadata for '+(general.length+copilot.length)+' skills, '+items.length+' symptoms, source cross-links, unknown/removal behavior, escaped rendering, three install guides');
