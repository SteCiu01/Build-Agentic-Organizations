/** Web App Studio educational simulation. No execution tools, network or deployment. */
const C='coordinator', A='architect', L='delivery-lead', B='backend-engineer', F='frontend-engineer', U='ux-content-specialist', Q='reviewer', H='human-owner';
export const roles = [
 [H,'Human owner','Owner','Authorizes releases and maintenance plans','owner-selected'],
 [C,'Coordinator','Coordinator','Routes requests; owns delivery plan, ledger and task closeout','owner-selected'],
 [A,'Architect','Architect','Owns design/**','architecture'],
 [L,'Delivery lead','Lead','Owns team work plan, work orders and feature task folder','complex'],
 [B,'Backend engineer','Specialist','Owns apps/server/** and tests/server/**','routine'],
 [F,'Frontend engineer','Specialist','Owns apps/web/** and tests/web/**','routine'],
 [U,'UX/content specialist','Specialist','Owns content/** and docs/**','routine'],
 [Q,'Independent QA','QA','Owns verdicts; tests separate checkout and retains evidence','high-assurance']
].map(([id,name,kind,owns,model])=>({id,name,kind,owns,model}));
const name = id=>roles.find(r=>r.id===id)?.name||id;
const M=(from,to,kind,body,model='')=>({from,to,kind,body,model});
const S=(title,summary,active,events=[],opts={})=>({title,summary,active,events,...opts});
const approvalRequest='REQ-001 · DEPLOY · web-studio/workspace-invitations · 1.4.0+9c4e1b7 · PROD. Open risk: invitation emails are not rate-limited.';
export const scenarios = [
{ id:'onboarding',title:'How does onboarding work today?',route:'Direct',dispatches:0,agents:1,source:'case-study/README.md#5-small-requests-stay-small',why:'A question, not a change. No delegation, task folder or review is needed.',steps:[
 S('Request intake','The coordinator sees an informational request.',[C],[M(H,C,'REQUEST','How does onboarding work today?')]),
 S('Read the existing design','The coordinator reads the onboarding design and named screens.',[C],[]),
 S('Return the answer','Answer with the file references used. If a change were required, this would no longer be direct.',[C],[M(C,H,'ANSWER','Onboarding explanation with supporting file references.')],{outcome:'Answered without delegation or product changes.'})
]},
{ id:'tooltip',title:'The export tooltip is misleading.',route:'Fast path',dispatches:1,agents:2,source:'case-study/README.md#5-small-requests-stay-small',why:'One known owner, bounded risk, objective copy check; no pending approval.',steps:[
 S('Route the request','Do not edit another role’s content. Choose fast path.',[C],[M(H,C,'REQUEST','The export tooltip is misleading.')]),
 S('One bounded work order','The UX/content specialist owns the text.',[C,U],[M(C,U,'WORK ORDER','Correct the export tooltip within owned content; run the copy-check script.','routine')]),
 S('Validate and return','The specialist edits only owned content and provides script output.',[U],[M(U,C,'WORK RESULT · DONE','Illustrative result: copy check passed; evidence supplied. Closeout confines scratch and reports any remaining resources.')]),
 S('Confirm evidence','Coordinator checks evidence and housekeeping before closing the task and reporting to the owner.',[C],[M(C,H,'REPORT','Correction accepted. No additional review needed for this bounded request.')],{outcome:'One dispatch; accepted copy correction.'})
]},
{ id:'checkout',title:'Checkout feels slow since yesterday. Why?',route:'Two parallel fast paths',dispatches:3,agents:3,source:'case-study/README.md#6-part-of-the-team',why:'In this illustrative scenario, separate qualified read scopes and controlled shared-shell use permit parallel investigations.',steps:[
 S('Investigate before fixing','Cause is unknown; neither specialist writes product files.',[C],[M(H,C,'REQUEST','Checkout feels slow since yesterday. Why?')]),
 S('Fan out in parallel','Backend profiles endpoints; frontend reads recent client changes. Only backend uses the shared terminal in this example.',[C,B,F],[M(C,B,'WORK ORDER','Read-only endpoint profiling; diagnose the regression.','complex'),M(C,F,'WORK ORDER','Read-only investigation of recent client changes.','routine')],{parallel:true}),
 S('Join both results','Both results and housekeeping entries must return before the coordinator concludes.',[B,F,C],[M(B,C,'WORK RESULT','Missing index identified.'),M(F,C,'WORK RESULT','Client change investigation returned.')],{parallel:true}),
 S('Dispatch the cause owner','Pass the finding down; do not make the engineer rediscover it.',[C,B],[M(C,B,'WORK ORDER','Fix the identified missing index in owned scope; validate.','routine')]),
 S('Accept the fix','Coordinator accepts the returned evidence and reconciles closeout; retain useful evidence and report pending cleanup.',[C,B],[M(B,C,'WORK RESULT · DONE','Index correction and validation evidence.'),M(C,H,'REPORT','Parallel investigation isolated a missing index.')],{outcome:'Three dispatches; independent branches joined before corrective work.'})
]},
{ id:'widget',title:'Add a recent-activity widget.',route:'Team',dispatches:3,agents:4,source:'case-study/README.md#6-part-of-the-team',why:'Two dependent artifacts in one domain. Frontend starts only after backend acceptance.',steps:[
 S('Route to a lead','Design is settled; risk is bounded. The lead opens a marked feature task with one scratch path per order.',[C,L],[M(H,C,'REQUEST','Add a recent-activity widget.'),M(C,L,'WORK ORDER','Sequence the backend and frontend deliverables; validate each.','complex')]),
 S('Backend first','Frontend is blocked by the backend dependency.',[L,B],[M(L,B,'WORK ORDER','Implement backend widget support and return validation evidence.','routine')],{waiting:[F]}),
 S('Accept backend result','Returned is not the same as accepted. Lead validates evidence against the order.',[L,B],[M(B,L,'WORK RESULT · DONE','Backend implementation and tests.')],{waiting:[F]}),
 S('Release frontend dependency','Backend has been accepted; frontend can now start.',[L,F],[M(L,F,'WORK ORDER','Implement frontend widget against accepted backend interface; run browser checks.','routine')]),
 S('Accept and consolidate','Lead validates frontend and consolidates both results; evidence stays accessible, cleanup is reported before task closure.',[L,F,C],[M(F,L,'WORK RESULT · DONE','Frontend implementation and evidence.'),M(L,C,'WORK RESULT · DONE','Both dependent artifacts accepted.')],{outcome:'Three dispatches; correctly sequenced feature without an unnecessary architect or independent QA.'})
]},
{ id:'invitations',title:'Let users invite teammates to a workspace.',route:'Designed, with QA',dispatches:10,agents:7,source:'case-study/README.md#7-everyone-at-work',why:'Access model, user management and release: plan first; independent review and human approval are mandatory.',steps:[
 S('Architecture request','High-risk user-management feature. Coordinator selects designed route.',[C,A],[M(H,C,'REQUEST','Let users invite teammates to a workspace.'),M(C,A,'WORK ORDER','Confirm the access model; design the invitation feature.','architecture')]),
 S('Plan accepted; lead activated','Architect returns a five-step plan. The lead opens a marked task folder with separate order scratch and named evidence; QA required.',[A,C,L],[M(A,C,'PLAN','WEB-01 backend → WEB-02 frontend → WEB-03 copy → WEB-04 QA → WEB-05 owner decision.'),M(C,L,'WORK ORDER','Execute the reviewed plan and validate each dependency.','complex')]),
 S('WEB-01 · Backend starts','Endpoints are completed using the routine model. Token rules turn out to be harder.',[L,B],[M(L,B,'WORK ORDER','Invitation API and token rules; documented API, expiry behavior and server tests.','routine')],{waiting:[F,U,Q]}),
 S('Escalate only remainder','Do not redo endpoints. Re-dispatch the unresolved token rules on a stronger model.',[L,B],[M(B,L,'WORK RESULT · ESCALATE','Endpoints kept; token expiry and reuse rules need stronger reasoning.'),M(L,B,'WORK ORDER','Complete only token rules.','complex')],{waiting:[F,U,Q]}),
 S('WEB-02 · Dependency accepted','Lead accepts WEB-01; frontend starts. Existing API contract misses already-pending invitation behavior.',[L,F],[M(B,L,'WORK RESULT · DONE','Token rules and server test evidence.'),M(L,F,'WORK ORDER','Create invitation dialog and result states; browser tests. Use assigned scratch, retain named evidence; no deletion approval granted.','routine')],{waiting:[U,Q]}),
 S('NEEDS INPUT · Preserve draft','Frontend returns a precise missing decision. Preserve draft and evidence; task stays open. Reopen only the API gap.',[L,B,F],[M(F,L,'WORK RESULT · NEEDS INPUT','Already-pending invitation behavior unspecified. Type check PASS; browser tests NOT RUN (illustrative). Housekeeping: draft and type-check evidence kept; no disposable files produced; task open for resume.'),M(L,B,'WORK ORDER WEB-01b','Clarify already-pending invitation result.','routine')],{waiting:[U,Q]}),
 S('Contract owner updates design','Only architect changes the owned contract line.',[L,A,B],[M(B,L,'WORK RESULT','Server duplicate-case test and proposed API wording: status 409, code INVITATION_PENDING.'),M(L,A,'WORK ORDER','Update the single affected API contract line.','architecture')],{waiting:[F,U,Q]}),
 S('Resume WEB-02','Frontend resumes preserved draft against the clarified contract.',[L,F,A],[M(A,L,'WORK RESULT · DONE','Owned API contract line updated to revision 4: 409 with code INVITATION_PENDING.'),M(L,F,'WORK ORDER','Resume earlier draft; match clarified result states.','routine')],{waiting:[U,Q]}),
 S('WEB-03 · Copy after UI','Only after frontend acceptance does the copy specialist run.',[L,F,U],[M(F,L,'WORK RESULT · DONE','Illustrative receipt: browser tests PASS (14/14), type check PASS. Housekeeping: both receipts retained, owned test process stopped; no disposable files produced. Lead checks evidence before WEB-03.'),M(L,U,'WORK ORDER','Labels and help text match the final interaction.','routine')],{waiting:[Q]}),
 S('WEB-04 · Independent QA','All three implementation results accepted; reviewer does not edit the candidate.',[L,U,Q],[M(U,L,'WORK RESULT · DONE','Copy and validation evidence.'),M(L,Q,'WORK ORDER','Re-run candidate suites; try expiry and duplicate invitations; return verdict.','high-assurance')]),
 S('QA verdict · Open risk','Relay verdict word for word. QA acceptance is not permission to ship. Verdict retained; owned test process stopped; checkout retained pending scoped disposal approval.',[Q,L,C],[M(Q,L,'VERDICT · ACCEPT WITH RISKS','Invitation emails are not rate-limited. Candidate 1.4.0+9c4e1b7; expiry and duplicate-invitation checks pass in the worked example. Independent reviewer owns verdict; medium security finding, backend owner.'),M(L,C,'WORK RESULT','Implementation accepted with QA finding preserved. Maintenance follow-up recorded separately; no release or deletion authorized.')]),
 S('WEB-05 · Human decision','Coordinator reconciles housekeeping and preserves the release ledger and open QA finding. Release remains NOT EXECUTED; task closure requires resolved dependencies. The human owner separately approves maintenance. Continue to deployment scenario for release authorization.',[C,H],[M(C,H,'NEEDS APPROVAL',approvalRequest)],{outcome:'Candidate ready for owner decision; no release performed. Rate-limit risk remains open.'})
]},
{ id:'deploy',title:'Deploy invitations to production.',route:'Approval, then fast path',dispatches:1,agents:2,source:'case-study/README.md#9-approval-and-release',why:'A gated action: operation, exact candidate, environment and target are bound by single-use approval.',steps:[
 S('Request production deployment','Coordinator cannot authorize or execute release by itself.',[C],[M(H,C,'REQUEST','Deploy invitations to production.')]),
 S('Human approval gate','Use the exact request identifier. Generic assent is insufficient. Approval records intent; it does not grant runtime permissions or close the rate-limit finding.',[C,H],[M(C,H,'NEEDS APPROVAL',approvalRequest)],{gate:true}),
 S('One exact release order','Dispatch does not execute or consume approval. The owner can still revoke before the executor claims the approval. A changed candidate requires new QA and approval.',[C,B],[M(C,B,'WORK ORDER','Verify the action, target, PROD environment and candidate 1.4.0+9c4e1b7. Check runtime authorization and claim the single-use approval for REQ-001 before running.','routine')],{preEffect:true}),
 S('Claim, execute and verify','Illustrative success path: the executor claims approval exactly once before the effect, runs the release once and reads back the deployed version. If submission leaves the effect OUTCOME UNKNOWN, reconcile the original operation and target before considering any retry.',[B,C],[M(B,C,'WORK RESULT · DONE','Simulated deployed version: 1.4.0+9c4e1b7. Approval was consumed before execution.'),M(C,H,'REPORT','Simulated deployment verified; rate-limit finding remains open.')],{outcome:'Simulation only: deployment completed once, approval consumed, unresolved finding preserved.'})
]}];
export class Simulation {
 constructor(id=scenarios[0].id){this.select(id)}
 select(id){this.scenario=scenarios.find(x=>x.id===id)||scenarios[0];this.index=0;this.approval='pending';this.feedback='';return this}
 get step(){return this.scenario.steps[this.index]}
 get terminal(){return this.approval==='rejected'||this.approval==='revoked'||this.index===this.scenario.steps.length-1}
 get requiresApproval(){return Boolean((this.step.gate||this.step.preEffect)&&this.approval!=='approved')}
 get canDecide(){return Boolean(this.step.gate&&!this.terminal&&this.approval==='pending')}
 get canRevoke(){return Boolean((this.step.gate||this.step.preEffect)&&!this.terminal&&this.approval==='approved')}
 next(){
  if(this.terminal||this.requiresApproval)return false;
  // This synchronous simulation transition represents the executor's claim
  // before the effect; it is not a real authorization or deployment control.
  if(this.step.preEffect)this.approval='consumed';
  this.index++;return true
 }
 back(){if(this.index===0)return false;this.index--;if(this.scenario.id==='deploy' && this.index<=1){this.approval='pending';this.feedback='Rewind resets the simulated authorization.'}else if(this.approval==='consumed'){this.index=1;this.approval='pending';this.feedback='Rewind resets the simulated authorization. Approve again to replay release.'}return true}
 restart(){return this.select(this.scenario.id)}
 decide(reply){
  const exact=String(reply).trim();
  if(exact==='REVOKE REQ-001'&&this.canRevoke){this.approval='revoked';this.feedback='Revoked before the executor claimed approval. No deployment runs.';return true}
  if(!this.canDecide)return false;
  if(exact==='APPROVE REQ-001'){this.approval='approved';this.feedback='Approved for this simulated build and PROD target once. You can revoke until the executor claims it. The finding remains open.';return true}
  if(exact==='REJECT REQ-001'){this.approval='rejected';this.feedback='Rejected. No dependent action runs.';return true}
  this.feedback='Invalid or insufficient authorization. Release remains blocked.';return false
 }
}
const esc = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(id,label,extra='')=>`<button type="button" data-action="${id}" ${extra}>${label}</button>`;
const blocked = sim => sim.requiresApproval;
export function roleRuntimeState(sim,id,phase,finalDelivery=false){
 const assigned=sim.step.active.includes(id),waiting=sim.step.waiting?.includes(id),participant=sim.step.events.some(e=>e.from===id||e.to===id);
 if((finalDelivery||sim.terminal||phase==='complete'||phase==='stopped')&&(assigned||waiting||participant))return phase==='stopped'?'stopped':'completed';
 if(phase==='awaiting-approval'&&id===H)return 'approval';
 if((phase==='awaiting-approval'&&assigned)||waiting)return 'waiting';
 if(assigned)return phase==='playing'?'processing':'paused';
 return participant?'involved':'idle';
}
const icons = {[H]:'<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/>',[C]:'<circle cx="12" cy="12" r="3"/><path d="M12 9V3m3 9h6m-9 3v6m-3-9H3"/>',[A]:'<path d="M3 19h18L12 3 3 19zm5-5h8"/>',[L]:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 15h6"/>',[B]:'<rect x="4" y="3" width="16" height="7" rx="2"/><rect x="4" y="14" width="16" height="7" rx="2"/><path d="M8 6.5h.01M8 17.5h.01"/>',[F]:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-12 4-2 2 2 2m6-4 2 2-2 2"/>',[U]:'<path d="M4 20l5-1 11-11-4-4L5 15l-1 5zM14 6l4 4"/>',[Q]:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6l8-3zM8 12l3 3 5-6"/>'};
const kindText={[H]:'Decision authority',[C]:'Request routing',[A]:'Design ownership',[L]:'Delivery coordination',[B]:'Server & tests',[F]:'Client & tests',[U]:'Experience & copy',[Q]:'Independent verdict'};
const nodeIcon=id=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`;
const svgNS='http://www.w3.org/2000/svg';
const flowPalette={request:'#436c98',order:'#2878c6',result:'#087d6c',decision:'#b37722',verdict:'#8b5cab'};
const canvasPalette={request:'#547b9f',order:'#2279a8',result:'#239b83',decision:'#bf862b',verdict:'#8d6fb1'};
export const STAGE_DWELL_MS=5000,FINAL_DELIVERY_MS=2500,MANUAL_PREVIEW_MS=2400;
export const TRACE_PIXELS_PER_SECOND=54;
export function traceSpacing(length){
 const count=Math.max(1,Math.min(3,Math.floor(length/30)));
 return Array.from({length:count},(_,i)=>i*length/count);
}
const lanes={[H]:'intake',[C]:'command',[A]:'design',[L]:'design',[B]:'execution',[F]:'execution',[U]:'execution',[Q]:'assurance'};
/** Round bends inside the already-reserved routing clearance; endpoints stay exact. */
export function roundedFlowPath(points){
 if(!points?.length)return '';
 let d='M'+points[0].x+' '+points[0].y;
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],b=points[i],c=points[i+1],ab=Math.hypot(b.x-a.x,b.y-a.y),bc=Math.hypot(c.x-b.x,c.y-b.y);
  const r=Math.min(4,ab/2,bc/2);
  if(!r||(a.x===b.x&&b.x===c.x)||(a.y===b.y&&b.y===c.y)){d+='L'+b.x+' '+b.y;continue}
  const q={x:b.x+(a.x-b.x)*r/ab,y:b.y+(a.y-b.y)*r/ab},z={x:b.x+(c.x-b.x)*r/bc,y:b.y+(c.y-b.y)*r/bc};
  d+='L'+q.x+' '+q.y+'Q'+b.x+' '+b.y+' '+z.x+' '+z.y;
 }
 const end=points.at(-1);return d+'L'+end.x+' '+end.y;
}
export function flowTone(kind){
 if(kind.startsWith('NEEDS APPROVAL'))return 'decision';
 if(kind.startsWith('VERDICT'))return 'verdict';
 if(kind.startsWith('WORK ORDER'))return 'order';
 if(kind.startsWith('WORK RESULT')||kind==='REPORT'||kind==='PLAN'||kind==='ANSWER')return 'result';
 return 'request';
}
/**
 * Deterministic Manhattan routing on a visibility grid of measured card
 * boundaries and ports. Every expanded node rectangle is an obstacle, even
 * the endpoints: only the short port stubs touch their own card. Routes are
 * visual aids, not extra semantic dispatches; the message list is authoritative.
 * If the layout lacks an obstacle-free route, omit that edge rather than drawing
 * a misleading line over another role.
 */
export function planMessageRoutes(rectangles, events, width, height){
 const margin=6, eps=0.0001, edges=[];
 const entries=Object.entries(rectangles);
 if(!entries.length||width<=0||height<=0)return edges;
 const obstacles=entries.map(([id,r])=>({id,left:r.left-margin,right:r.right+margin,top:r.top-margin,bottom:r.bottom+margin}));
 const inside=(p,r)=>p.x>r.left+eps&&p.x<r.right-eps&&p.y>r.top+eps&&p.y<r.bottom-eps;
 const clear=(a,b)=>!obstacles.some(r=>{
  if(Math.abs(a.x-b.x)<eps)return a.x>r.left+eps&&a.x<r.right-eps&&Math.min(a.y,b.y)<r.bottom-eps&&Math.max(a.y,b.y)>r.top+eps;
  if(Math.abs(a.y-b.y)<eps)return a.y>r.top+eps&&a.y<r.bottom-eps&&Math.min(a.x,b.x)<r.right-eps&&Math.max(a.x,b.x)>r.left+eps;
  return true;
 });
 const ports=(r,shift)=>{
  const x=(r.left+r.right)/2,y=(r.top+r.bottom)/2,dx=Math.sign(shift)*Math.min(Math.abs(shift),(r.right-r.left)/3),dy=Math.sign(shift)*Math.min(Math.abs(shift),(r.bottom-r.top)/3);
  return [
   {x:x+dx,y:r.top-margin,stub:{x:x+dx,y:r.top},dir:1},
   {x:r.right+margin,y:y+dy,stub:{x:r.right,y:y+dy},dir:0},
   {x:x-dx,y:r.bottom+margin,stub:{x:x-dx,y:r.bottom},dir:1},
   {x:r.left-margin,y:y-dy,stub:{x:r.left,y:y-dy},dir:0}
  ];
 };
 const xs=new Set([2,width-2]),ys=new Set([2,height-2]);
 for(const r of obstacles){xs.add(r.left);xs.add(r.right);ys.add(r.top);ys.add(r.bottom)}
 // Keep mid-gutter lanes as well as obstacle boundaries; separate parallel
 // routes are cheaper than reusing a segment of an already routed message.
 const routes=events.map((event,j)=>{
  const a=rectangles[event.from],b=rectangles[event.to];if(!a||!b||event.from===event.to)return null;
  const offset=events.length===1?0:(j%2===0?-8:8);
  const from=ports(a,offset),to=ports(b,-offset);
  for(const p of [...from,...to]){xs.add(p.x);ys.add(p.y)}
  return{event,from,to};
 });
 function axes(set,max){
  const values=[...set].filter(v=>v>=1&&v<=max-1).sort((a,b)=>a-b);
  const out=[];values.forEach((v,i)=>{if(i&&v-values[i-1]>12)out.push((v+values[i-1])/2);out.push(v)});return out;
 }
 const X=axes(xs,width),Y=axes(ys,height);
 const key=(x,y)=>x+'|'+y;
 const vertices=[],grid=new Map();
 for(const x of X)for(const y of Y){const p={x,y};if(obstacles.some(r=>inside(p,r)))continue;grid.set(key(x,y),vertices.length);vertices.push({...p,adj:[]})}
 const connect=(a,b,dir)=>{if(a===undefined||b===undefined||!clear(vertices[a],vertices[b]))return;const distance=Math.abs(vertices[a].x-vertices[b].x)+Math.abs(vertices[a].y-vertices[b].y);vertices[a].adj.push({index:b,dir,distance});vertices[b].adj.push({index:a,dir,distance})};
 for(const x of X)for(let y=1;y<Y.length;y++)connect(grid.get(key(x,Y[y-1])),grid.get(key(x,Y[y])),1);
 for(const y of Y)for(let x=1;x<X.length;x++)connect(grid.get(key(X[x-1],y)),grid.get(key(X[x],y)),0);
 const used=[];
 const shared=(a,b)=>used.reduce((sum,[c,d])=>{
  if(Math.abs(a.x-b.x)<eps&&Math.abs(c.x-d.x)<eps&&Math.abs(a.x-c.x)<eps)return sum+Math.max(0,Math.min(Math.max(a.y,b.y),Math.max(c.y,d.y))-Math.max(Math.min(a.y,b.y),Math.min(c.y,d.y)));
  if(Math.abs(a.y-b.y)<eps&&Math.abs(c.y-d.y)<eps&&Math.abs(a.y-c.y)<eps)return sum+Math.max(0,Math.min(Math.max(a.x,b.x),Math.max(c.x,d.x))-Math.max(Math.min(a.x,b.x),Math.min(c.x,d.x)));
  return sum;
 },0);
 // Binary min-heap for Dijkstra, where state includes previous direction so
 // bends can be penalized without invalidating shortest-path optimality.
 function heap(){const data=[];return{push(v){data.push(v);for(let i=data.length-1;i>0;){const p=(i-1)>>1;if(data[p][0]<=data[i][0])break;[data[p],data[i]]=[data[i],data[p]];i=p}},pop(){const head=data[0],last=data.pop();if(data.length){data[0]=last;for(let i=0;;){let j=i*2+1;if(j>=data.length)break;if(j+1<data.length&&data[j+1][0]<data[j][0])j++;if(data[i][0]<=data[j][0])break;[data[i],data[j]]=[data[j],data[i]];i=j}}return head},get length(){return data.length}}}
 for(const route of routes){
  if(!route){edges.push(null);continue}
  const dist=new Float64Array(vertices.length*2).fill(Infinity),prev=new Int32Array(vertices.length*2).fill(-1),start=new Map(),end=new Map(),queue=heap();
  for(const p of route.from){const n=grid.get(key(p.x,p.y));if(n===undefined)continue;const state=n*2+p.dir;dist[state]=0;start.set(state,p);queue.push([0,state])}
  for(const p of route.to){const n=grid.get(key(p.x,p.y));if(n!==undefined)end.set(n,p)}
  let best=Infinity,finish=-1,finishPort=null;
  while(queue.length){
   const [cost,state]=queue.pop();if(cost!==dist[state])continue;if(cost>best)break;
   const node=state>>1,dir=state%2,goal=end.get(node);
   if(goal){const score=cost+(goal.dir===dir?0:16);if(score<best){best=score;finish=state;finishPort=goal}}
   for(const edge of vertices[node].adj){
    const next=edge.index*2+edge.dir,a=vertices[node],b=vertices[edge.index];
    const score=cost+edge.distance+(dir===edge.dir?0:16)+shared(a,b)*3;
    if(score+eps<dist[next]){dist[next]=score;prev[next]=state;queue.push([score,next])}
   }
  }
  if(finish<0){edges.push(null);continue}
  const points=[];let state=finish;
  while(state>=0){points.push({x:vertices[state>>1].x,y:vertices[state>>1].y});if(prev[state]<0)break;state=prev[state]}
  points.reverse();
  if(!start.has(state)){edges.push(null);continue}
  points.unshift(start.get(state).stub);points.push(finishPort.stub);
  for(let i=1;i<points.length;i++)used.push([points[i-1],points[i]]);
  // Remove redundant collinear points, but don't collapse a reversal.
  const compact=[];
  for(const p of points){if(compact.length>=2){const a=compact[compact.length-2],b=compact[compact.length-1];if((a.x===b.x&&b.x===p.x&&(b.y-a.y)*(p.y-b.y)>=0)||(a.y===b.y&&b.y===p.y&&(b.x-a.x)*(p.x-b.x)>=0)){compact[compact.length-1]=p;continue}}compact.push(p)}
  edges.push(compact);
 }
 return edges;
}

/** A single mounted player owns all listeners, timers, and geometry observers. */
export function mountSimulator(element, data={}){
 const sim=new Simulation('onboarding');let timer=null, generation=0, speed=1, inspected=C, selectedMessage=null, disposed=false, shownStage='',finalDelivery=false,deliveryRemaining=0,transportStartedAt=0,transportStartedSpeed=1,zoom=1,traceEnabled=true;
 const doc=element.ownerDocument, win=doc.defaultView;
 // Explicit listener cleanup also works in WebKit versions that accept but ignore
 // the signal option on addEventListener.
 const listeners=[];
 const listen=(target,type,handler)=>{target.addEventListener(type,handler);listeners.push(()=>target.removeEventListener(type,handler))};
 const messageStates=new Map(), decisionLog=[];
 element.classList.add('studio-simulator');
 element.innerHTML=`
  <header class="sim-intro"><div><p class="sim-eyebrow">FICTIONAL WEB APP STUDIO · SIMULATOR</p><h2>Watch an organization work</h2></div></header>
  <div class="sim-scenarios"><label for="sim-scenario">Choose a request</label><select id="sim-scenario">${scenarios.map(x=>`<option value="${x.id}" ${x.id===sim.scenario.id?'selected':''}>${esc(x.title)}</option>`).join('')}</select><div class="sim-scenario-meta"><strong class="sim-route"></strong><span class="sim-count" aria-label="Scenario scope"><strong data-count="agents"></strong> <span data-label="agents">agents</span><span aria-hidden="true">·</span><strong data-count="dispatches"></strong> <span data-label="dispatches">dispatches</span></span></div></div>
  <div class="sim-toolbar" role="group" aria-label="Scenario playback controls"><div class="sim-transport">${button('restart','↺','aria-label="Restart" title="Restart"')}${button('back','‹','aria-label="Previous" title="Previous stage"')}<span class="sim-primary-control">${button('play','▶ Play','aria-label="Play"')}${button('pause','Ⅱ Pause','aria-label="Pause" hidden')}${button('replay','↺ Replay','hidden aria-label="Replay scenario from the beginning"')}</span>${button('next','›','aria-label="Next" title="Next stage"')}</div><label>Stage speed <select id="sim-speed" aria-label="Stage playback speed">${[0.5,1,1.5,2].map(n=>`<option value="${n}" ${n===1?'selected':''}>${n}×</option>`).join('')}</select></label><span class="sim-status-group"><span class="sim-playback-status" role="status" aria-live="polite"></span>${button('decision','Open decision ↓','aria-controls="sim-approval-gate" hidden')}</span><span class="sim-controls-step" aria-live="polite"></span></div>
  <section class="sim-workspace" aria-label="Scenario workspace">
    <div class="sim-board"><header class="sim-board-header"><div><p class="sim-stage-counter"></p><h3 class="sim-stage-title" aria-live="polite"></h3></div><div class="sim-board-tools"><span class="sim-parallel" hidden>Parallel branches</span>${button('map','Focus map','aria-label="Focus whole flow map"')}</div></header>
    <div class="sim-console-state" aria-live="polite"><span class="sim-console-status"><strong></strong><span class="sim-console-hint"></span></span></div>
    <div class="sim-progress-row"><progress max="1" value="0" aria-label="Scenario progress"></progress><span class="sim-progress-text"></span></div><p id="sim-stage-navigation" class="sim-stage-navigation" hidden>Scroll to see all stages. Previous and Next move one stage at a time.</p><ol class="sim-process-strip" aria-label="Scenario stages"></ol>
    <div class="sim-legend"><span><i class="legend-active"></i> Processing</span><span><i class="legend-involved"></i> Involved</span><span><i class="legend-waiting"></i> Waiting</span><span><i></i> Idle</span><span class="sim-arrow-key">Message trace</span></div><div class="sim-route-key" aria-label="Message types">${Object.entries({request:'Request',order:'Work order',result:'Result',decision:'Decision',verdict:'QA'}).map(([tone,label])=>`<span style="--flow-tone:${flowPalette[tone]}">${label}</span>`).join('')}</div>

    <div class="sim-lane-labels" aria-hidden="true"><span>Intake</span><span>Coordination</span><span>Design &amp; delivery</span><span>Implementation</span><span>Assurance</span></div>
    <div class="sim-map-tools"><span class="sim-map-tool-label"><span class="sim-map-title">Organization flow</span> <span class="sim-map-zoom-hint" hidden> · Pan to inspect</span></span>${button('trace','Trace on','aria-label="Toggle illustrative message trace" aria-pressed="true"')}<div class="sim-zoom-controls" role="group" aria-label="Diagram zoom controls">${button('zoom-out','−','aria-label="Zoom out"')}<span class="sim-zoom-value" role="status" aria-live="polite">100%</span>${button('zoom-in','+','aria-label="Zoom in"')}${button('zoom-fit','Fit','aria-label="Fit diagram"')}</div></div>
    <div class="sim-map-viewport" data-zoom="1" role="region" aria-label="Scrollable organization diagram" tabindex="0"><div class="sim-map-sizer"><div class="sim-diagram" role="group" tabindex="-1" aria-label="Organization role explorer">
     <svg xmlns="http://www.w3.org/2000/svg" class="sim-edges" aria-hidden="true" focusable="false"><g class="sim-edge-lines"></g></svg>
     ${roles.map(r=>`<button type="button" data-role="${r.id}" data-lane="${lanes[r.id]}" aria-pressed="false" class="sim-node node-${r.id}"><span class="sim-node-icon">${nodeIcon(r.id)}</span><span class="sim-node-copy"><strong>${esc(r.name)}</strong><small>${esc(kindText[r.id])}</small></span><span class="sim-role-state">Idle</span></button>`).join('')}
    </div></div></div>
    <div class="sim-flow-rail" aria-label="Inspect current message routes"></div>
    <p class="sim-map-note">The moving beads show message direction, not execution. Involved roles take part in the stage but are not processing. Play advances automatically; Trace only animates the messages. Zoom in to pan, or Fit to reset.</p>
    <section class="sim-inspector" aria-live="polite" aria-atomic="true"><div><p class="sim-eyebrow">SELECTED ROLE</p><h4></h4></div><div><p class="sim-role-owns"></p><p class="sim-role-model"></p><p class="sim-role-activity"></p></div></section>
    </div>
    <div class="sim-context"><section class="sim-player" aria-label="Current stage"><div class="sim-stage" aria-live="polite" aria-atomic="true"><h3>What is happening?</h3><p></p></div><details class="sim-route-details"><summary>Why this route?</summary><p class="sim-why"></p></details></section>
    <section id="sim-approval-gate" class="sim-gate" aria-labelledby="sim-approval-heading" hidden><h3 id="sim-approval-heading" tabindex="-1">Decision required · REQ-001</h3><p>${esc(approvalRequest)}</p><div>${button('invalid','Looks good, go ahead')}${button('approve','APPROVE REQ-001')}${button('reject','REJECT REQ-001')}${button('revoke','REVOKE REQ-001')}</div><p role="status" class="sim-feedback"></p></section>
    <div class="sim-messages"><header><h3>Message flow</h3><p class="sim-message-caption"></p></header><div class="sim-message-list"></div></div></div>
  </section>
  <div class="sim-outcome" hidden role="status"><strong>Final outcome</strong><p></p></div>
  <details class="sim-history"><summary>Event history <span></span></summary><ol></ol></details>
  <p class="sim-source"></p>
  <p class="sim-disclaimer">Educational simulation only. The fictional roster is not an installable organization. This simulation never dispatches an agent, modifies a file, or deploys a real build. See <a href="#doc/general-skills%2Fshared-workspace-hygiene%2FSKILL.md">shared workspace hygiene</a> for task closeout and maintenance.</p>`;
 const $=sel=>element.querySelector(sel);
 const nodes=new Map([...element.querySelectorAll('[data-role]')].map(n=>[n.dataset.role,n]));
 const controls=new Map([...element.querySelectorAll('[data-action]')].map(n=>[n.dataset.action,n]));
 const diagram=$('.sim-diagram'), mapViewport=$('.sim-map-viewport'), mapSizer=$('.sim-map-sizer'), svg=$('.sim-edges'), lines=$('.sim-edge-lines'), list=$('.sim-message-list'), history=$('.sim-history ol');
 const reducedMotion=win.matchMedia('(prefers-reduced-motion: reduce)');
 let motionTimer=null,flowElapsed=0,previousFrame=null,motionRoutes=[],motionStage='',drawSignature='';
 const motionAllowed=()=>traceEnabled&&motionRoutes.length>0&&!disposed&&element.isConnected&&!reducedMotion.matches;
 // One animation clock, independent of geometry generation. Positions are
 // sampled along the rendered SVG paths themselves, so the packet travels
 // from the actual source port to its exact destination, including bends.
 function paintPackets(){
  for(const route of motionRoutes){
   const distance=flowElapsed*TRACE_PIXELS_PER_SECOND/1000;
   const beads=[route.packet,...route.echoes];
   for(let j=0;j<beads.length;j++){
    const at=(distance+route.offsets[j])%route.length;
    const point=route.path.getPointAtLength(at);
    const bead=beads[j];
    bead.setAttribute('cx',String(point.x));bead.setAttribute('cy',String(point.y));
    // Ease entry/exit across a short physical interval; no backward sweep.
    const fade=Math.min(5,route.length/4),alpha=Math.min(1,at/fade,(route.length-at)/fade);
    bead.style.opacity=String(Math.max(.12,alpha));
   }
  }
 }
 function animateFlow(){
  motionTimer=null;
  if(!motionAllowed()){previousFrame=null;return}
  const now=win.performance.now();
  if(previousFrame!==null)flowElapsed+=Math.min(now-previousFrame,100);
  previousFrame=now;paintPackets();motionTimer=win.setTimeout(animateFlow,33);
 }
 function syncFlowMotion(){
  const allowed=motionAllowed();svg.dataset.motion=allowed?'running':'paused';element.dataset.traceEnabled=String(traceEnabled);
  const trace=controls.get('trace');trace.setAttribute('aria-pressed',String(traceEnabled));trace.textContent=reducedMotion.matches?'Trace static':traceEnabled?'Trace on':'Trace off';trace.disabled=reducedMotion.matches;
  if(allowed&&motionTimer===null){previousFrame=win.performance.now();motionTimer=win.setTimeout(animateFlow,33)}
  else if(!allowed&&motionTimer!==null){win.clearTimeout(motionTimer);motionTimer=null;previousFrame=null}
 }
 listen(reducedMotion,'change',updateControls);
 function text(sel,v){$(sel).textContent=v}
 function setDisabled(id,value){controls.get(id).disabled=Boolean(value)}
 function stop(){
  generation++;
  if(timer!==null){
   if(finalDelivery)deliveryRemaining=Math.max(0,deliveryRemaining-(win.performance.now()-transportStartedAt)*transportStartedSpeed);
   win.clearTimeout(timer);timer=null;
  }
 }
 function focusSafe(node){try{node.focus({preventScroll:true})}catch{node.focus()}}
 function revealMapIfNeeded(force=false){
  const map=mapViewport.getBoundingClientRect(),boardHeader=$('.sim-board-header').getBoundingClientRect(),mast=doc.querySelector('.mast')?.getBoundingClientRect(),toolbar=$('.sim-toolbar').getBoundingClientRect();
  const sticky=win.getComputedStyle($('.sim-toolbar')).position==='sticky',top=Math.max(0,mast?.bottom??0,sticky?toolbar.bottom:0),bottom=win.innerHeight;
  // Only deliberate Play/Resume/Replay or Focus map moves the page. Position
  // the diagram below both sticky bars, rather than scrolling a parent iframe
  // or using transient pre-sticky toolbar coordinates.
  if(force||boardHeader.top<top||map.bottom>bottom){
   const reserved=(mast?.height??0)+(sticky?toolbar.height:0)+10;
   const target=reserved;
   const scrollTop=Math.max(0,win.scrollY+boardHeader.top-target);
   try{win.scrollTo({top:scrollTop,behavior:'instant'})}catch{win.scrollTo(0,scrollTop)}
  }
 }
 function sizeMap(fit=false){
  const baseWidth=mapViewport.clientWidth;if(!baseWidth)return;
  mapViewport.dataset.zoom=String(zoom);$('.sim-map-zoom-hint').hidden=zoom===1;
  if(zoom===1){
   diagram.style.removeProperty('width');diagram.style.removeProperty('transform');
   mapSizer.style.removeProperty('width');mapSizer.style.removeProperty('height');mapViewport.style.removeProperty('max-height');
  }else{
   diagram.style.width=baseWidth+'px';diagram.style.transform='scale('+zoom+')';
   mapSizer.style.width=Math.ceil(baseWidth*zoom)+'px';mapSizer.style.height=Math.ceil(diagram.offsetHeight*zoom)+'px';
   mapViewport.style.maxHeight=Math.ceil(diagram.offsetHeight*Math.min(zoom,1))+8+'px';
  }
  if(fit){mapViewport.scrollLeft=0;mapViewport.scrollTop=0}
  const percent=Math.round(zoom*100)+'%';if($('.sim-zoom-value').textContent!==percent)text('.sim-zoom-value',percent);
  setDisabled('zoom-in',zoom>=1.6);setDisabled('zoom-out',zoom<=.8);setDisabled('zoom-fit',zoom===1);
 }
 function changeZoom(next){
  const old=zoom,x=(mapViewport.scrollLeft+mapViewport.clientWidth/2)/old,y=(mapViewport.scrollTop+mapViewport.clientHeight/2)/old;
  zoom=Math.max(.8,Math.min(1.6,Math.round(next*10)/10));
  sizeMap(zoom===1);
  if(zoom!==1){mapViewport.scrollLeft=x*zoom-mapViewport.clientWidth/2;mapViewport.scrollTop=y*zoom-mapViewport.clientHeight/2}
  drawEdges();
 }
 let drag=null;
 listen(mapViewport,'pointerdown',e=>{
  if(zoom<=1||e.pointerType!=='mouse'||e.button!==0||e.target.closest('button'))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:mapViewport.scrollLeft,top:mapViewport.scrollTop};
  mapViewport.setPointerCapture?.(e.pointerId);mapViewport.dataset.panning='true';e.preventDefault();
 });
 listen(mapViewport,'pointermove',e=>{if(drag?.id===e.pointerId){mapViewport.scrollLeft=drag.left+drag.x-e.clientX;mapViewport.scrollTop=drag.top+drag.y-e.clientY}});
 function endPan(e){if(drag?.id===e.pointerId){drag=null;mapViewport.dataset.panning='false'}}
 listen(mapViewport,'pointerup',endPan);listen(mapViewport,'pointercancel',endPan);listen(mapViewport,'lostpointercapture',endPan);
 function updateRailControls(){
  for(const btn of element.querySelectorAll('[data-step-jump]')){
   const index=Number(btn.dataset.stepJump);
   btn.disabled=index===sim.index+1&&(sim.terminal||blocked(sim));
  }
 }
 function updateControls(){
  const blockedNow=blocked(sim),terminal=sim.terminal&&!finalDelivery;
  const playing=timer!==null&&!terminal&&!blockedNow&&!disposed, animating=playing;
  // If keyboard activation gave focus to Pause, preserve keyboard position
  // when natural playback halts at a gate or final outcome. Touch does not
  // programmatically focus Pause and therefore never triggers this transfer.
  const transferPause=!animating&&doc.activeElement===controls.get('pause');
  element.dataset.playing=String(playing);element.dataset.previewActive="false";element.dataset.deliveryPhase=String(finalDelivery);
  syncFlowMotion();
  controls.get('play').hidden=animating||terminal;
  controls.get('pause').hidden=!animating;
  setDisabled('restart',sim.index===0&&sim.approval==='pending'&&!animating);
  setDisabled('back',sim.index===0);
  setDisabled('play',terminal||blockedNow||animating);
  setDisabled('pause',!animating);
  const needsDecision=blockedNow&&!terminal;
  const reviewApproval=sim.step.preEffect&&sim.canRevoke,decision=controls.get('decision');
  decision.hidden=!(needsDecision||reviewApproval);
  decision.textContent=reviewApproval?'Review approval ↓':'Open decision ↓';
  element.dataset.decisionRequired=String(needsDecision);
  element.dataset.decisionVisible=String(!decision.hidden);
  const stopped=sim.approval==='rejected'||sim.approval==='revoked';
  element.dataset.runState=stopped?'stopped':terminal?'complete':needsDecision?'awaiting-approval':playing?'playing':'paused';
  controls.get('replay').hidden=!terminal;
  renderRuntimeState();
  text('.sim-playback-status',terminal?(sim.approval==='rejected'?'Rejected':sim.approval==='revoked'?'Revoked':'Complete'):needsDecision?'Decision needed':finalDelivery?(playing?'Delivering':'Delivery paused'):playing?'Playing':reviewApproval?'Approved · not executed':sim.step.gate&&sim.approval==='approved'?'Approved · Play or Next':traceEnabled?'Manual':'Paused');
  setDisabled('next',sim.terminal||blockedNow);updateRailControls();
  setDisabled('invalid',!sim.canDecide);setDisabled('approve',!sim.canDecide);setDisabled('reject',!sim.canDecide);setDisabled('revoke',!sim.canRevoke);
  if(transferPause)focusSafe(controls.get(needsDecision?'decision':terminal?'replay':'play'));
 }
 const runtimeLabels={processing:'Processing',paused:'Paused',involved:'Involved',waiting:'Waiting',approval:'Decision due',completed:'Complete',stopped:'Stopped',idle:'Idle'};
 const runtimeLabel=state=>state==='paused'&&traceEnabled?'Involved':runtimeLabels[state]??'Idle';
 function renderRuntimeState(){
  const phase=element.dataset.runState;
  const traceDescription=reducedMotion.matches?'Static message direction':traceEnabled?'Message direction only':'Trace off';
  const titles={
   playing:['Simulation running','Active roles processing · simulated progression'],
   paused:[traceEnabled?'Viewing stage':'Simulation paused',sim.step.gate&&sim.approval==='approved'?'Approved · continue with Play or Next':traceDescription+' · Play advances automatically'],
   'awaiting-approval':['Waiting for owner',traceEnabled?(reducedMotion.matches?'Static request trace · decision required':'Illustrative request trace · decision required'):'Trace off · decision required'],
   complete:['Scenario complete',sim.scenario.id==='invitations'?'Candidate awaiting owner decision · no release':traceEnabled?(reducedMotion.matches?'Static final trace · no processing':'Showing final message trace · no processing'):'Trace off · no processing'],
   stopped:['Scenario stopped','Decision prevented deployment · no processing']
  };
  const [title,hint]=finalDelivery?(phase==='playing'?['Final message in transit','Animating the final trace · no ongoing execution']:['Final delivery paused','Resume flow to finish the visual handoff']):(titles[phase]??titles.paused);
  text('.sim-console-status strong',title);text('.sim-console-hint',hint);
  nodes.forEach((node,id)=>{
   const state=roleRuntimeState(sim,id,phase,finalDelivery);
   node.dataset.runtimeState=state;
   node.querySelector('.sim-role-state').textContent=runtimeLabel(state);
   node.setAttribute('aria-label',name(id)+', '+runtimeLabel(state)+', inspect role');
  });
  selectRole(inspected);
 }
 function selectRole(id){
  if(!nodes.has(id))return;inspected=id;
  nodes.forEach((node,key)=>node.setAttribute('aria-pressed',String(key===id)));
  const r=roles.find(role=>role.id===id);
  text('.sim-inspector h4',r.name);
  text('.sim-role-owns',r.owns);
  text('.sim-role-model','Default model: '+r.model);
  const sent=sim.step.events.filter(e=>e.from===id).length, received=sim.step.events.filter(e=>e.to===id).length;
  const state=runtimeLabel(nodes.get(id).dataset.runtimeState);
  text('.sim-role-activity',state+' · '+sent+' sent · '+received+' received in shown stage');
 }
 function selectMessage(index){
  selectedMessage=index===selectedMessage?null:index;
  const stageKey=sim.scenario.id+'-'+sim.index;
  for(const chip of element.querySelectorAll('[data-flow]'))chip.setAttribute('aria-pressed',String(Number(chip.dataset.flow)===selectedMessage));
  for(const edge of lines.children)edge.dataset.focus=selectedMessage===null?'all':Number(edge.dataset.edge)===selectedMessage?'selected':'muted';
  nodes.forEach((node,id)=>node.dataset.trace=selectedMessage===null?'none':sim.step.events[selectedMessage].from===id?'sender':sim.step.events[selectedMessage].to===id?'recipient':'other');
  if(selectedMessage!==null){
   const details=list.querySelector('[data-message="'+stageKey+'-'+selectedMessage+'"]');
   if(details){details.open=true;messageStates.set(details.dataset.message,true)}
   selectRole(sim.step.events[selectedMessage].to);
   const payload=$('.sim-flow-payload'),event=sim.step.events[selectedMessage];
   payload.hidden=false;payload.textContent=(event.model?'Model: '+event.model+' · ':'')+event.body;
  }else if($('.sim-flow-payload'))$('.sim-flow-payload').hidden=true;
 }
 function renderFlowRail(){
  const rail=$('.sim-flow-rail'),events=sim.step.events;
  rail.innerHTML=events.length?`<div class="sim-flow-rail-heading">Current messages <span>${events.length} · select to inspect</span></div><div class="sim-flow-options">${events.map((event,j)=>`<button type="button" class="sim-flow-chip" data-flow="${j}" aria-pressed="false" style="--flow-tone:${flowPalette[flowTone(event.kind)]}"><span class="sim-flow-chip-no">${j+1}</span><span class="sim-flow-chip-copy"><strong>${esc(name(event.from))} → ${esc(name(event.to))}</strong><small>${esc(event.kind)}</small></span></button>`).join('')}</div><p class="sim-flow-payload" hidden aria-live="polite"></p>`:'<div class="sim-flow-empty">No message in this stage. Work stays with the active role.</div>';
 }
 function drawEdges(){
  if(disposed||!diagram.isConnected)return;
  const area=diagram.getBoundingClientRect(),width=area.width/zoom,height=area.height/zoom;
  if(!width||!height)return;
  svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
  const rectangles=Object.fromEntries([...nodes].map(([id,node])=>{const r=node.getBoundingClientRect();return[id,{left:(r.left-area.left)/zoom,right:(r.right-area.left)/zoom,top:(r.top-area.top)/zoom,bottom:(r.bottom-area.top)/zoom}]}));
  const stage=sim.scenario.id+'-'+sim.index,geometry=planMessageRoutes(rectangles,sim.step.events,width,height);
  const signature=JSON.stringify([stage,geometry,width,height]);
  if(signature===drawSignature)return;
  drawSignature=signature;
  if(stage!==motionStage){flowElapsed=0;previousFrame=null;motionStage=stage}
  const paths=geometry.flatMap((points,j)=>{
   if(!points)return[];
   const path=doc.createElementNS(svgNS,'path');
   path.setAttribute('d',roundedFlowPath(points));
   const tone=flowTone(sim.step.events[j].kind),color=canvasPalette[tone],d=path.getAttribute('d');
   path.style.setProperty('--flow-tone',color);
   path.dataset.edge=String(j);path.dataset.focus=selectedMessage===null?'all':selectedMessage===j?'selected':'muted';
   const length=path.getTotalLength(),offsets=traceSpacing(length);
   const beads=offsets.map((offset,k)=>{
    const bead=doc.createElementNS(svgNS,'circle');
    bead.setAttribute('r',k?'3.5':'4.4');bead.setAttribute('class',k?'sim-flow-echo':'sim-flow-packet');
    bead.style.setProperty('--flow-tone',color);bead.dataset.edge=String(j);bead.dataset.focus=path.dataset.focus;
    const point=path.getPointAtLength(offset);bead.setAttribute('cx',point.x);bead.setAttribute('cy',point.y);
    return bead;
   });
   beads[0].dataset.path=d;beads[0].dataset.duration=String(length/TRACE_PIXELS_PER_SECOND*1000);
   path.setAttribute('class','sim-flow-edge');path.setAttribute('data-from',sim.step.events[j].from);path.setAttribute('data-to',sim.step.events[j].to);path.style.setProperty('--edge-offset',String(j));
   return[path,...beads];
  });
  lines.replaceChildren(...paths);
  motionRoutes=[...lines.querySelectorAll('.sim-flow-edge')].map(path=>{
   const packet=lines.querySelector('.sim-flow-packet[data-edge="'+path.dataset.edge+'"]');
   const length=path.getTotalLength();return {path,packet,echoes:[...lines.querySelectorAll('.sim-flow-echo[data-edge="'+path.dataset.edge+'"]')],length,offsets:traceSpacing(length)};
  });
  motionRoutes=motionRoutes.filter(route=>route.length>0);paintPackets();syncFlowMotion();
 }
 function renderHistory(){
  const s=sim.scenario;
  text('.sim-history summary span',`· ${sim.index+1} stage${sim.index===0?'':'s'}`);
  history.innerHTML=s.steps.slice(0,sim.index+1).map((t,j)=>`<li><strong>${j+1}. ${esc(t.title)}</strong><p>${esc(t.summary)}</p>${t.events.map(e=>`<div>${esc(name(e.from))} → ${esc(name(e.to))}: <b>${esc(e.kind)}</b> · ${esc(e.body)}</div>`).join('')}${decisionLog.filter(d=>d.stage===j).map(d=>`<div class="sim-history-decision"><b>Owner decision</b> · ${esc(d.reply)} — ${esc(d.feedback)}</div>`).join('')}</li>`).join('');
 }
 function renderStage(){
  if(disposed)return;
  const {scenario:s,step:t,index:i}=sim, stageKey=s.id+'-'+i;
  const changed=stageKey!==shownStage;
  text('[data-count="agents"]',s.agents);text('[data-count="dispatches"]',s.dispatches);
  text('[data-label="agents"]',s.agents===1?'agent':'agents');text('[data-label="dispatches"]',s.dispatches===1?'dispatch':'dispatches');
  text('.sim-route',s.route);text('.sim-why',s.why);
  const progress=$('progress');progress.max=s.steps.length;progress.value=i+1;text('.sim-progress-text',`${i+1} / ${s.steps.length}`);text('.sim-controls-step',`Stage ${i+1} / ${s.steps.length}`);
  if(changed){
   $('.sim-process-strip').innerHTML=s.steps.map((stage,j)=>{
    const content=`<span class="sim-step-number">${j+1}</span><span class="sim-step-name">${esc(stage.title)}</span>`,adjacent=Math.abs(j-i)===1;
    return `<li data-step="${j<i?'complete':j===i?'current':'pending'}" ${j===i?'aria-current="step"':''}>${adjacent?`<button type="button" class="sim-step-jump" data-step-jump="${j}" aria-label="${j<i?'Previous':'Next'} stage: ${esc(stage.title)}">${content}</button>`:content}</li>`
   }).join('');
   // Keep the stage tracker current without ever scrolling the page or graph.
   const strip=$('.sim-process-strip'),current=strip.querySelector('[aria-current=step]'),outer=strip.getBoundingClientRect(),inner=current.getBoundingClientRect();
   if(inner.right>outer.right)strip.scrollLeft+=inner.right-outer.right+4;else if(inner.left<outer.left)strip.scrollLeft-=outer.left-inner.left+4;
   const longScenario=s.steps.length>6;
   $('.sim-stage-navigation').hidden=!longScenario;
   if(longScenario){strip.tabIndex=0;strip.setAttribute('aria-describedby','sim-stage-navigation')}
   else{strip.removeAttribute('tabindex');strip.removeAttribute('aria-describedby')}
   text('.sim-stage-counter','STAGE '+String(i+1).padStart(2,'0')+' OF '+String(s.steps.length).padStart(2,'0')+(t.parallel?' · SIMULTANEOUS WORK':''));
   text('.sim-stage-title',t.title);text('.sim-stage p',t.summary);
   $('.sim-parallel').hidden=!t.parallel;
   nodes.forEach((node,id)=>{
    const state=t.active.includes(id)?'active':t.waiting?.includes(id)?'waiting':'idle';
    node.dataset.state=state;
    node.dataset.participating=String(t.events.some(e=>e.from===id||e.to===id));
    node.querySelector('.sim-role-state').textContent=state[0].toUpperCase()+state.slice(1);
    node.setAttribute('aria-label',name(id)+', '+state+', inspect role');
   });
   text('.sim-message-caption',t.parallel?'Independent branches run together in this stage.':t.events.length?'Open a message to inspect its payload.':'No delegation at this stage.');
   list.innerHTML=t.events.map((e,j)=>{
    const key=stageKey+'-'+j,open=messageStates.has(key)?messageStates.get(key):j===0;
    return `<details data-message="${key}" ${open?'open':''}><summary><span class="sim-message-kind">${esc(e.kind)}</span><span class="sim-message-route"><span>${esc(name(e.from))}</span><b aria-label="to">→</b><span>${esc(name(e.to))}</span></span></summary><div class="sim-message-body">${e.model?`<p class="sim-model-tag">Requested model: ${esc(e.model)}</p>`:''}<p>${esc(e.body)}</p></div></details>`;
   }).join('');
   selectedMessage=null;nodes.forEach(node=>node.dataset.trace='none');
   renderFlowRail();selectRole(inspected);
   shownStage=stageKey;
   renderHistory();drawEdges();
  }
  $('.sim-gate').hidden=!(t.gate||t.preEffect);
  text('#sim-approval-heading',t.preEffect?'Release authorization · REQ-001':'Owner decision · REQ-001');
  for(const id of ['invalid','approve','reject'])controls.get(id).hidden=Boolean(t.preEffect);
  text('.sim-feedback',sim.feedback||'Not authorized. Select an exact simulated response.');
  $('.sim-outcome').hidden=!sim.terminal||finalDelivery;
  if(sim.terminal)text('.sim-outcome p',sim.approval==='rejected'?'Owner rejected the release; no deployment.':sim.approval==='revoked'?'Authorization revoked; no deployment.':t.outcome||'Scenario finished.');
  text('.sim-source','Source: '+s.source);
  updateControls();
 }
 function manualStep(delta){
  if(delta!==-1&&delta!==1)return;
  stop();finalDelivery=false;deliveryRemaining=0;
  let changed=false;
  if(delta<0){
   changed=sim.back();
   if(changed)for(let k=decisionLog.length-1;k>=0;k--)if(decisionLog[k].stage>=sim.index)decisionLog.splice(k,1);
  }else changed=sim.next();
  if(changed){renderStage();revealMapIfNeeded()}else renderStage();
 }
 function schedule(){
  traceEnabled=true;stop();
  if(disposed||(sim.terminal&&!finalDelivery)||blocked(sim)||!element.isConnected){updateControls();return}
  const ticket=generation;
  transportStartedAt=win.performance.now();transportStartedSpeed=speed;
  timer=win.setTimeout(()=>{
   if(disposed||generation!==ticket||!element.isConnected)return;
   timer=null;
   if(finalDelivery){finalDelivery=false;deliveryRemaining=0;renderStage();return}
   if(sim.next()){
    // The model's terminal index is already authoritative. Autoplay may
    // illustrate its final outbound message for one bounded visual dwell,
    // without initiating an action or re-consuming an approval token.
    if(sim.terminal&&sim.step.events.length){finalDelivery=true;deliveryRemaining=FINAL_DELIVERY_MS;schedule()}
    else if(!sim.terminal&&!blocked(sim))schedule();
   }
   renderStage();
  },(finalDelivery?deliveryRemaining:STAGE_DWELL_MS)/speed);
  updateControls();
 }
 function reset(id){
  traceEnabled=true;stop();finalDelivery=false;deliveryRemaining=0;sim.select(id);decisionLog.length=0;messageStates.clear();shownStage='';motionStage='';drawSignature='';selectRole(C);renderStage();
 }
 listen(element,'change',e=>{
  if(e.target.id==='sim-scenario')reset(e.target.value);
  else if(e.target.id==='sim-speed'){speed=Number(e.target.value);if(timer!==null)schedule();else updateControls();drawEdges()}
 });
 listen(element,'click',e=>{
  const btn=e.target.closest('button');
  if(!btn||!element.contains(btn)||btn.disabled)return;
  if(btn.dataset.role){if(timer!==null){stop();renderStage()}if(selectedMessage!==null)selectMessage(selectedMessage);selectRole(btn.dataset.role);return}
  if(btn.dataset.flow!==undefined){if(timer!==null){stop();renderStage()}selectMessage(Number(btn.dataset.flow));return}
  if(btn.dataset.stepJump!==undefined){manualStep(Number(btn.dataset.stepJump)-sim.index);return}
  const action=btn.dataset.action;if(!action)return;
  // Touch activation must not shift focus or scroll the diagram. Keyboard
  // activation transfers focus to the visible counterpart; older engines may
  // not support focus options, so playback never relies on that call.
  const keyboard=e.detail===0&&doc.activeElement===btn;
  function refocus(id){if(keyboard)focusSafe(controls.get(id))}
  if(action==='trace'){traceEnabled=!traceEnabled;updateControls();return}
  if(action==='zoom-in'){changeZoom(zoom+.2);return}
  if(action==='zoom-out'){changeZoom(zoom-.2);return}
  if(action==='zoom-fit'){changeZoom(1);return}
  if(action==='map'){if(keyboard)focusSafe(diagram);revealMapIfNeeded(true);return}
  if(action==='decision'){
   if(sim.step.preEffect&&timer!==null){stop();renderStage()}
   const heading=$('#sim-approval-heading');focusSafe(heading);heading.scrollIntoView({block:'start',behavior:'auto'});return
  }
  if(action==='replay'){if(!sim.terminal||finalDelivery)return;reset(sim.scenario.id);schedule();refocus('pause');revealMapIfNeeded();return}
  if(action==='play'){schedule();refocus('pause');revealMapIfNeeded();return}
  if(action==='pause'){traceEnabled=false;stop();renderStage();if(keyboard)focusSafe(controls.get(blocked(sim)&&!sim.terminal?'decision':sim.terminal&&!finalDelivery?'replay':'play'));return}
  if(action==='back'||action==='next'){manualStep(action==='back'?-1:1);return}
  stop();
  switch(action){
   case'restart':reset(sim.scenario.id);return;
   default:{
    const reply=({invalid:'Looks good, go ahead.',approve:'APPROVE REQ-001',reject:'REJECT REQ-001',revoke:'REVOKE REQ-001'})[action];
    if(!reply)return;
    sim.decide(reply);
    decisionLog.push({stage:sim.index,reply,feedback:sim.feedback});renderHistory();
   }
  }
  renderStage();
  if(keyboard&&action==='approve'&&sim.approval==='approved')focusSafe(controls.get('play'));
  if(keyboard&&sim.terminal&&(action==='reject'||action==='revoke'))focusSafe(controls.get('replay'));
 });
 // Details themselves are stable within each stage. Save disclosure choices when the user clicks a summary.
 listen(element,'click',e=>{
  const summary=e.target.closest('.sim-message-list summary');
  if(summary){const item=summary.parentElement;messageStates.set(item.dataset.message,!item.open);if(timer!==null){stop();renderStage()}}
 });
 let observer=null;
 if(win.ResizeObserver){observer=new win.ResizeObserver(()=>{sizeMap();drawEdges()});observer.observe(diagram);observer.observe(mapViewport)}
 else listen(win,'resize',()=>{sizeMap();drawEdges()});
 listen(win,'pagehide',()=>{traceEnabled=false;stop();updateControls()});
 sizeMap();selectRole(C);renderStage();
 return{simulation:sim,dispose(){if(disposed)return;disposed=true;stop();element.dataset.playing='false';syncFlowMotion();listeners.splice(0).forEach(remove=>remove());observer?.disconnect()}};
}
