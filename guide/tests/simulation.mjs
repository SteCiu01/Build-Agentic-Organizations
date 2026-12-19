import assert from 'node:assert/strict';
import {Simulation,scenarios,roles,roleRuntimeState} from '../src/simulator.js';
assert.equal(scenarios.length,6);
assert.equal(roles.length,8);
assert.deepEqual(scenarios.map(s=>s.dispatches),[0,1,3,3,10,1]);
assert.deepEqual(scenarios.map(s=>s.agents),[1,2,3,4,7,2]);
const ids=new Set(roles.map(r=>r.id));
for(const s of scenarios){
 for(const step of s.steps){
  for(const id of [...step.active,...step.waiting??[]])assert(ids.has(id));
  assert.equal(step.active.filter(id=>step.waiting?.includes(id)).length,0);
  for(const event of step.events){assert(ids.has(event.from));assert(ids.has(event.to));}
 }
 assert.equal(s.steps.filter(t=>t.gate).length,s.id==='deploy'?1:0);
}
for(const s of scenarios.filter(s=>s.id!=='deploy')){
 const m=new Simulation(s.id);let n=0;
 while(m.next()){assert.ok(++n<100)}
 assert.equal(m.index,s.steps.length-1);assert(m.terminal);
 assert(!m.next());assert(m.back());assert(!m.terminal);assert(m.next());
 m.restart();assert.equal(m.index,0);assert(!m.back());
}
let m=new Simulation('deploy');
assert(!m.decide('APPROVE REQ-001')); // approval only at gate
assert(m.next());assert(!m.next());
for(const reply of ['ok','APPROVE REQ-002','Approve everything','REVOKE REQ-001']){
 assert(!m.decide(reply));assert(!m.next());
}
assert(m.decide('APPROVE REQ-001'));assert(!m.decide('ok'));assert(!m.decide('APPROVE REQ-001'));
assert(m.next()); // Dispatch is not execution or consumption.
assert.equal(m.approval,'approved');
assert(!m.decide('APPROVE REQ-001'));
assert(!m.decide('REJECT REQ-001'));
assert(!m.decide('REVOKE REQ-002'));
assert(m.decide('REVOKE REQ-001'),'the owner can revoke a dispatched order before its simulated effect');
assert.equal(m.approval,'revoked');assert.equal(m.index,2);assert(m.terminal);
assert(!m.next());assert(!m.decide('REVOKE REQ-001'));assert(!m.decide('APPROVE REQ-001'));
assert(m.back());assert.equal(m.index,1);assert.equal(m.approval,'pending');assert(!m.next());
assert(m.decide('APPROVE REQ-001'));assert(!m.decide('REJECT REQ-001'));assert(m.next());assert(m.next());
assert.equal(m.approval,'consumed');assert(!m.next());assert(!m.decide('REVOKE REQ-001'));
assert(m.back());assert.equal(m.approval,'pending');assert(!m.next());
assert(m.decide('REJECT REQ-001'));assert(!m.next());
assert(m.back());assert.equal(m.approval,'pending');assert(m.next());assert(!m.next());
m.restart();m.next();m.decide('APPROVE REQ-001');assert(m.decide('REVOKE REQ-001'));assert(!m.next());
m.select('checkout');assert.equal(m.approval,'pending');assert.equal(m.index,0);
assert(m.next());assert(m.step.parallel);assert(m.step.active.includes('backend-engineer'));assert(m.step.active.includes('frontend-engineer'));
assert.equal(m.step.events.filter(e=>e.from==='coordinator').length,2);
assert(m.next());assert(m.step.parallel);assert.equal(m.step.events.filter(e=>e.to==='coordinator').length,2);
assert(m.next());assert(!m.step.parallel);assert(m.step.active.includes('backend-engineer'));assert(!m.step.active.includes('frontend-engineer'));
m.select('widget');assert(m.next());assert(m.step.waiting.includes('frontend-engineer'));assert(m.next());assert(m.step.waiting.includes('frontend-engineer'));assert(m.next());assert(m.step.active.includes('frontend-engineer'));
const intake=new Simulation('onboarding');
assert.equal(roleRuntimeState(intake,'human-owner','playing'),'involved','sending a message does not imply processing');
assert.equal(roleRuntimeState(intake,'coordinator','playing'),'processing');
assert.equal(roleRuntimeState(intake,'backend-engineer','playing'),'idle');
const gate=new Simulation('deploy');gate.next();
assert.equal(roleRuntimeState(gate,'human-owner','awaiting-approval'),'approval');
assert.equal(roleRuntimeState(gate,'coordinator','awaiting-approval'),'waiting');
assert(gate.decide('APPROVE REQ-001'));assert(gate.next());
assert.equal(roleRuntimeState(gate,'backend-engineer','paused'),'paused');
assert.equal(roleRuntimeState(gate,'human-owner','paused'),'idle');
assert(gate.decide('REVOKE REQ-001'));
assert.equal(roleRuntimeState(gate,'backend-engineer','stopped'),'stopped');
console.log('PASS all six scenario routes, role/dispatch counts, coherent step dependencies, parallel fan-out and join, terminal/restart, approval/invalid/revoke/reject/consume, strict replay and scenario reset.');
import {planMessageRoutes} from '../src/simulator.js';
function layout(width, height=440){
 const left=12,gap=18,card=(width-left*2-gap*2)/3,n=74,v=32;
 const rect=(col,row)=>({left:left+col*(card+gap),right:left+col*(card+gap)+card,top:12+row*(n+v),bottom:12+row*(n+v)+n});
 return {'human-owner':rect(1,0),'coordinator':rect(1,1),'architect':rect(0,2),'delivery-lead':rect(1,2),'reviewer':rect(2,2),'backend-engineer':rect(0,3),'frontend-engineer':rect(1,3),'ux-content-specialist':rect(2,3)};
}
function intersects(a,b,r){const e=.0001;if(Math.abs(a.x-b.x)<e)return a.x>r.left+e&&a.x<r.right-e&&Math.min(a.y,b.y)<r.bottom-e&&Math.max(a.y,b.y)>r.top+e;if(Math.abs(a.y-b.y)<e)return a.y>r.top+e&&a.y<r.bottom-e&&Math.min(a.x,b.x)<r.right-e&&Math.max(a.x,b.x)>r.left+e;return true}
let checked=0;
for(const width of [340,500,700,980]){
 const rectangles=layout(width);
 for(const scenario of scenarios)for(const step of scenario.steps){
  const paths=planMessageRoutes(rectangles,step.events,width,440);assert.equal(paths.length,step.events.length);
  for(const [i,path] of paths.entries()){
   assert(path?.length>=2,scenario.id+' '+step.title+' '+width);const event=step.events[i];
   for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j];
    assert([a.x,a.y,b.x,b.y].every(Number.isFinite));
    for(const [id,r] of Object.entries(rectangles))assert(!intersects(a,b,r),scenario.id+' '+step.title+' crosses '+id+' width '+width);
   }
   const first=path[0],last=path.at(-1),start=rectangles[event.from],end=rectangles[event.to];
   const port=(p,r)=>Math.abs(p.x-r.left)<.001||Math.abs(p.x-r.right)<.001||Math.abs(p.y-r.top)<.001||Math.abs(p.y-r.bottom)<.001;
   assert(port(first,start)&&port(last,end));checked++;
  }
 }
 const checkout=scenarios.find(x=>x.id==='checkout');
 const fan=planMessageRoutes(rectangles,checkout.steps[1].events,width,440);
 assert.notDeepEqual(fan[0][0],fan[1][0],'parallel departure ports must be separate');
}
console.log('PASS '+checked+' directed orthogonal edge routes at 340/500/700/980px: no segment intersects a node interior; exact event endpoints and separate parallel ports.');
// Actual compact phone graph geometry (3 columns, 54 px cards, 18 px
// column gutters, 22 px row gutters, 10 px exterior routing lanes).
// Prior V3 hid all SVG edges below 651 CSS pixels; this test proves the
// replacement narrow layout can route every message without overlap.
let mobileChecked=0;
for(const width of [244,272,300,322,350,380,500]){
 const gap=18,pad=10,card=(width-2*pad-2*gap)/3,h=54,height=4*h+3*22+20;
 const row=(i,j)=>({left:pad+i*(card+gap),right:pad+i*(card+gap)+card,top:pad+j*(h+22),bottom:pad+j*(h+22)+h});
 const rects={'human-owner':row(1,0),'coordinator':row(1,1),'architect':row(0,2),'delivery-lead':row(1,2),'reviewer':row(2,2),'backend-engineer':row(0,3),'frontend-engineer':row(1,3),'ux-content-specialist':row(2,3)};
 for(const scenario of scenarios)for(const step of scenario.steps){
  const paths=planMessageRoutes(rects,step.events,width,height);assert.equal(paths.length,step.events.length);
  for(const [i,path] of paths.entries()){
   assert(path?.length>=2,`mobile route absent: ${scenario.id}/${step.title}/${width}`);
   for(let j=1;j<path.length;j++)for(const [id,r] of Object.entries(rects))assert(!intersects(path[j-1],path[j],r),`mobile route intersects ${id}`);
   const event=step.events[i],start=rects[event.from],end=rects[event.to],port=(p,r)=>Math.abs(p.x-r.left)<.001||Math.abs(p.x-r.right)<.001||Math.abs(p.y-r.top)<.001||Math.abs(p.y-r.bottom)<.001;
   assert(port(path[0],start)&&port(path.at(-1),end));mobileChecked++;
  }
 }
 const branch=planMessageRoutes(rects,scenarios.find(s=>s.id==='checkout').steps[1].events,width,height);
 assert.notDeepEqual(branch[0][0],branch[1][0]);
}
console.log(`PASS ${mobileChecked} compact directed edge routes at 244–500px with exact source and destination, no card intersections and distinct parallel ports.`);
// V7 wide, five-station industrial canvas: explicit lane layout and exact
// rounded path endpoints. Radius at most 4px preserves 6px route clearance.
import {roundedFlowPath} from '../src/simulator.js';
let landscapeChecks=0;
for(const width of [960,1150,1440]){
 const pad=14,gap=32,card=(width-2*pad-4*gap)/5,height=358,h=92,g=24;
 const rect=(col,row)=>({left:pad+col*(card+gap),right:pad+col*(card+gap)+card,top:pad+row*(h+g),bottom:pad+row*(h+g)+h});
 const map={'human-owner':rect(0,1),'coordinator':rect(1,1),'architect':rect(2,0),'delivery-lead':rect(2,1),'backend-engineer':rect(3,0),'frontend-engineer':rect(3,1),'ux-content-specialist':rect(3,2),'reviewer':rect(4,1)};
 for(const scenario of scenarios)for(const step of scenario.steps){
  const paths=planMessageRoutes(map,step.events,width,height);
  for(const [i,path] of paths.entries()){
   assert(path?.length>=2,'industrial route missing '+scenario.id+'/'+width);
   for(let j=1;j<path.length;j++)for(const r of Object.values(map))assert(!intersects(path[j-1],path[j],r));
   const first=path[0],last=path.at(-1),d=roundedFlowPath(path);
   assert(d.startsWith('M'+first.x+' '+first.y));assert(d.endsWith('L'+last.x+' '+last.y));assert(!d.includes('NaN'));landscapeChecks++;
  }
 }
}
console.log('PASS '+landscapeChecks+' industrial station routes including rounded path endpoint fidelity');
