import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {getBuildJourneySteps,normalizeBuildProgress} from '../src/skills-experience.js';
const stages=getBuildJourneySteps();
assert.equal(stages.length,6);
assert.equal(new Set(stages.map(x=>x.id)).size,stages.length);
assert.deepEqual(stages.map(x=>x.id),['mission','roles','contracts','harness','grants','qualify']);
for(const stage of stages){
 assert.ok(stage.title&&stage.action&&stage.result&&stage.links.length>=2);
 for(const link of stage.links){
  assert.ok(link.label);
  if(link.path)assert.ok(existsSync(new URL('../content/source/'+link.path,import.meta.url)),link.path);
  else assert.match(link.route,/^#(?:organization|contracts|downloads|governance|simulation|solve|foundations|library|orchestration)$/);
 }
}
assert.match(stages.find(s=>s.id==='roles').action,/one agent/i);
assert.match(stages.find(s=>s.id==='roles').action,/approve.*before building/i);
assert.match(stages.find(s=>s.id==='grants').action,/permission|grant/i);
assert.match(stages.find(s=>s.id==='grants').action,/actual authorization/i);
assert.match(stages.find(s=>s.id==='qualify').action,/harmless|disposable/i);
assert.deepEqual(normalizeBuildProgress(['roles','roles','bogus','mission']),['mission','roles']);
assert.deepEqual(normalizeBuildProgress(null),[]);
assert.deepEqual(normalizeBuildProgress({roles:true}),[]);
console.log('PASS six source-grounded build steps, exact references and resilient local progress');
