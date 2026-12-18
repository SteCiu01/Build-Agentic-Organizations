import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/learning.js',import.meta.url),'utf8');
const lib=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
assert.equal(typeof lib.recommendRouteAdvisor,'function','Advisor should expose deterministic recommendation');
const evaluate=lib.recommendRouteAdvisor;
const base={intent:'action',work:'single',ready:'yes',risk:'low',approval:'no'};
const cases=[
 ['Informational request',{intent:'question'},'Direct',false,false],
 ['Tooltip fix',base,'Fast path',false,false],
 ['Independent investigations',{...base,work:'parallel'},'Fast path',false,false],
 ['Dependent widget',{...base,work:'dependent',risk:'medium'},'Team',false,false],
 ['Scoped cross-team assistance',{...base,intent:'assistance',work:'single'},'Cross-team assistance',false,false],
 ['High-risk invitation design',{...base,work:'complex',risk:'high'},'Designed',true,false],
 ['New release preparation',{...base,work:'complex',risk:'release',approval:'yes',review:'no'},'Designed',true,true],
 ['Exact accepted deployment awaiting approval',{...base,work:'single',risk:'release',approval:'yes',review:'accepted'},'Fast path after approval',true,true],
 ['Release candidate review unknown',{...base,work:'single',risk:'release',approval:'yes',review:'unknown'},'Clarify / gated',true,true],
 ['Accepted candidate cannot override human gate',{...base,work:'single',risk:'release',approval:'no',review:'accepted'},'Fast path after approval',true,true],
 ['Known work with required approval',{...base,approval:'yes'},'Clarify / gated',false,true],
 ['Unclear intent',{intent:'unknown'},'Clarify / gated',false,false],
 ['Uncertain capabilities/acceptance',{...base,ready:'unknown'},'Clarify / gated',false,false],
 ['Uncertain risk',{...base,risk:'unknown'},'Clarify / gated',false,false],
 ['Mixed cross-team request',{...base,intent:'assistance',work:'complex'},'Designed',false,false],
 ['Unclear authorization',{...base,approval:'unknown'},'Clarify / gated',false,true],
 ['Omitted authorization for action',{...base,approval:undefined},'Clarify / gated',false,true],
 ['Unrecognized authorization value',{...base,approval:'maybe'},'Clarify / gated',false,true],
 ['Critical non-release action',{...base,risk:'critical',review:'accepted'},'Designed',true,true],
 ['High-risk assistance',{...base,intent:'assistance',risk:'high'},'Designed',true,false],
 ['Release cannot bypass missing review or approval',{...base,work:'single',risk:'release',approval:'no'},'Clarify / gated',true,true],
 ['Unready bounded request',{...base,ready:'no'},'Clarify / gated',false,false]
];
for(const [name,input,route,independent,human] of cases){
 const result=evaluate(input);
 assert.equal(result.route,route,name+' route'); assert.equal(result.independentQA,independent,name+' QA');
 assert.equal(result.humanGate,human,name+' human decision');assert.ok(result.why&&result.roles&&result.assurance&&result.authorization,name+' explanation and separate controls');
}
console.log('PASS '+cases.length+' deterministic route, assurance and authorization cases');
