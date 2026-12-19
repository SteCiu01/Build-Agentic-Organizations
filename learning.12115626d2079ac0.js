/* Pedagogical views derived from the handbook and Web App Studio reference design.
 * Full authoritative materials remain in the knowledge center; these views are teaching aids.
 */
const G='general-skills/', C='harness-specific-skills/github-copilot/';
const skill=(name,base=G)=>[name.replace(/-/g,' '),base+name+'/SKILL.md'];
const doc=(title,path)=>[title,path];
const handbook=doc('Read the complete handbook','README.md');
const study=doc('Full studio case study','case-study/README.md');
const roster=doc('Organization JSON','case-study/organization.json');
const messages=doc('Complete work order and result exchange','case-study/work-order-result.md');
const hygiene=skill('shared-workspace-hygiene');
const entry=(name,tag,description,details,example,links)=>({name,tag,description,details,example,links});
const blocks=[
 entry('Model','Reasoning','The model reasons about the task.','Choose capability to fit the work, not the role title. Requested and effective models are separate facts.','Routine copy editing can use a routine class; an access-model change may require architectural reasoning.',[skill('dynamic-model-routing'),skill('credit-aware-execution')]),
 entry('Harness','Runtime','The harness runs the model and its loop.','It supplies context, sessions, tools and permissions. A harness feature is not automatically an organization guarantee.','Moving between harnesses requires an architectural equivalence gate as well as new grants, route checks and runtime qualification; redesign where required properties cannot be retained.',[skill('copilot-harness-foundations',C),skill('copilot-harness-migration',C)]),
 entry('Instructions','Behavior','Instructions define role behavior and limits.','Generate definitions from shared contracts to reduce inheritance drift. Check what the harness actually loads and can enforce: instructions may be omitted, overridden or truncated, and they do not grant permissions.','The coordinator knows the fix but delegates to the single accountable owner.',[skill('agent-instruction-writing'),skill('organization-contracts')]),
 entry('Knowledge','Information','Knowledge is the material an agent can look up.','Keep references relevant, scoped and versioned. Check their source and freshness before relying on them: they may be stale, wrong or untrusted. Load what the task needs rather than copying everything into every instruction.','The frontend engineer receives the accepted API contract, not the backend engineer’s entire context.',[skill('context-engineering'),skill('copilot-skills-and-knowledge',C)]),
 entry('Skills','Reusable procedure','Skills encode how to perform a recurring task.','Use portable skill folders with appropriate references. Pin dependencies; skills inform but never authorize.','A reviewer loads the adaptive quality assurance skill for a high-risk release.',[skill('adaptive-quality-assurance'),skill('copilot-skills-and-knowledge',C)]),
 entry('Tools','Action','Tools act on files and systems.','Grant exact capabilities, distinguish installed/configured/callable/authorized, and account for commands as possible write access.','The release action is restricted to the designated specialist and a matching owner approval.',[skill('capability-and-tool-design'),skill('copilot-mcp-and-tool-grants',C)])
];
const disciplines=[
 ['Organization design','Derive roles from ownership, context, permissions and independent judgment.','organization-design'],
 ['Adaptive orchestration','Choose the smallest route that satisfies risk and the acceptance gate.','adaptive-orchestration'],
 ['Context engineering','Pass down established facts; read once per relevant revision, invalidating changed dependencies, evidence, candidate or session state.','context-engineering'],
 ['Communication','Use structured orders, results and explicit status reactions.','inter-agent-communication'],
 ['Governance and security','Separate behavioral instructions, runtime enforcement and actual security boundaries.','governance-and-authorization'],
 ['Quality and evaluation','Scale review and validation to risk; never disguise a check not run.','adaptive-quality-assurance'],
 ['Observability and efficiency','Track actual work, costs, incidents and evidence without repeated rediscovery.','observability-and-incident-handling'],
 ['Lifecycle management','Baseline, design, qualify, package, install and rollback deliberately.','organization-lifecycle']
].map(([n,d,s])=>entry(n,'Discipline',d,'The eight disciplines reinforce one another. A failure can involve several disciplines at once; no discipline substitutes for missing controls.', 'Use the linked skill to apply this discipline to your own team.',[skill(s)]));
const roles=[
 entry('Human owner','Decision authority','Owns decisions to deploy, dispose of files or change access.','Can select the coordinator, architect, delivery lead or independent QA for a direct conversation. Explicit release approval binds operation, exact candidate, environment and target. In this small studio the human is also the maintenance owner: approve each exact quarantine plan, and any purge separately.','A QA verdict is not a deployment approval.',[roster,skill('governance-and-authorization'),hygiene]),
 entry('Coordinator','Owner-selected model','Owns the delivery plan, ledger and task closeout. Reads, delegates and maintains task state.','Can dispatch fast-path specialists, team lead, architect or QA. Reconciles each result and its housekeeping entry, preserves evidence and open tasks, and closes tasks when safe. No product edits or general command capability in the target design; path isolation depends on real harness controls.','Routes a one-file copy fix to UX/content, then checks evidence and closeout.',[roster,skill('adaptive-orchestration'),hygiene]),
 entry('Architect','Architecture class','Owns design/**. Reads and edits owned design artifacts.','No outgoing dispatch route in the reference roster. Returns a plan and resolves design decisions; may be selected by the owner.','Define the invitation API contract and required QA.',[roster,skill('organization-design')]),
 entry('Delivery lead','Complex class','Owns the team work plan and orders in a marked task folder.','Dispatches specialists, invokes the architect for designed decisions and validates results. May open a feature folder through a bounded file capability or approved helper; no dispatch to another lead or product edits.','Release frontend work only after backend result is accepted.',[roster,messages,hygiene]),
 entry('Backend engineer','Routine default','Owns apps/server/** and tests/server/**.','Read, edit owned paths, run tests and trigger release only with matching token. Dispatched, never directly selected; no native dispatch route in the reference design. Stronger class can be selected for complex or high-risk work.','Escalate token rules while retaining completed endpoints and evidence; close only verified owned test resources.',[roster,skill('dynamic-model-routing'),hygiene]),
 entry('Frontend engineer','Routine default','Owns apps/web/** and tests/web/**.','Read, edit owned paths and run tests. Dispatched; no native dispatch route in the reference design. Needs accepted upstream contract before dependent work proceeds.','Return NEEDS INPUT for an undefined invitation state; keep draft and evidence, report cleanup and leave the task open.',[roster,messages,hygiene]),
 entry('UX/content specialist','Routine default','Owns content/** and docs/**.','Read, edit owned paths, run copy check. Dispatched; no native dispatch route in the reference design.','Fix an export tooltip, return copy-check evidence and close owned resources; remove only authorized disposable scratch.',[roster,study,hygiene]),
 entry('Independent QA','High-assurance class','Owns verdicts and review reports in the task folder.','Runs suites in a separate checkout and verifies the candidate stayed unchanged. Retains the verdict before teardown; no product edit or native dispatch route in the reference design. Isolation is not a security boundary unless enforced.','Return ACCEPT WITH RISKS verbatim; preserve the checkout if disposal is not authorized.',[roster,skill('adaptive-quality-assurance'),hygiene])
];
const routes=[
 entry('Direct','1 agent','Question only; nothing changes.','Coordinator reads relevant facts and responds. A direct answer that creates no working files needs no task folder.','How does onboarding work today?',[skill('adaptive-orchestration')]),
 entry('Fast path','One accountable owner','Understood work, bounded risk, objective check, no pending approval.','Coordinator sends work orders directly to declared, eligible specialists. Run independent investigations without shared-resource collisions; enforce destination rules through the supported runtime control.','The export tooltip is misleading.',[study,skill('adaptive-orchestration')]),
 entry('Team','Dependent tasks','Several dependent artifacts in one domain.','Lead coordinates; downstream work starts after the upstream result is accepted.','Recent-activity widget: backend, then frontend.',[study,skill('adaptive-orchestration')]),
 entry('Cross-team assistance','One bounded handoff','A lead needs a specific deliverable from another team.','Asking lead retains accountability; assistance is scoped to the named artifact and declared route.','Illustrative extension: request one reviewed data contract from another domain.',[skill('adaptive-orchestration')]),
 entry('Designed','Architecture-led','Ambiguous, cross-domain or high-risk work.','Architect resolves design, lead executes plan, independent QA and approval where required.','Invitations affect access, users and release.',[study,skill('adaptive-orchestration')])
];
const contracts=[
 entry('Organization contract','Policy','Shared binding rules authored once.','Each generated definition embeds common rules, role-class and role-specific contracts, and policy data including the resolved working-files root, retention and cleanup authority. Revisions help detect drift. A reported revision is not proof of what the harness loaded.','Single writer per artifact; use assigned scratch paths and preserve evidence.',[skill('organization-contracts'),roster,hygiene]),
 entry('Role-class contract','Responsibility','Rules for a class of role.','Specify boundaries, permitted routes and governance separately from role-specific artifact ownership.','Coordinator and lead coordinate; specialist implements; QA independently reviews.',[skill('organization-contracts'),skill('agent-instruction-writing')]),
 entry('Work order','Parent → child','Goal, exact artifact and owner, constraints, acceptance, existing approvals and established facts.','Assume no extra context reaches the child. Name the task folder, assigned scratch path and approved scope; specify the model class.','A frontend order names the accepted API contract and its evidence; no deletion approval is implied.',[messages,skill('inter-agent-communication'),hygiene]),
 entry('Work result','Child → parent','One task status, per-operation effects, changes, validation, evidence, housekeeping and a precise request if something is missing.','Record delivery as RECEIVED, MISSING or INVALID separately. Record each effect as NOT STARTED, CONFIRMED SUCCESS, CONFIRMED FAILURE or OUTCOME UNKNOWN and reconcile uncertain mutations before retry. Record closed resources, retained evidence and pending cleanup. A check not run remains not run; verdicts travel unchanged.','NEEDS INPUT keeps the draft and evidence, reports the remainder and leaves the task open.',[messages,skill('inter-agent-communication'),hygiene]),
 entry('Status protocol','Nine reactions','DONE, DONE WITH RISKS, NEEDS APPROVAL, NEEDS INPUT, NEEDS ARCHITECT, BLOCKED, ESCALATE, OUT OF SCOPE, FAILED.','Each status has a defined reaction; do not reinterpret a reviewer’s rejection as minor comments.','ESCALATE only unfinished token rules to a stronger model.',[skill('inter-agent-communication'),study])
];
const governance=[
 entry('Instructions','Behavioral layer','Rules are behavioral while the model follows them.','Do not mistake agent instructions for restricted tool access.','An agent asked not to write might still have command access.',[skill('governance-and-authorization')]),
 entry('Runtime controls','Enforcement layer','Grants, hooks and scripts can refuse actions they recognize.','Show what executes, when, and what it can enforce. In Copilot, withhold the agent tool from non-dispatchers; guard the permitted destinations of those who must dispatch.','The release executor checks the current approval and service permissions before it can start a release.',[skill('governance-and-authorization'),skill('copilot-hooks-and-governance',C)]),
 entry('Delegation route guard','Defense in depth','Grant only the dispatchers the agent tool, then enforce their declared destinations.','Copilot agent files do not enforce an agents: list. A preToolUse route guard checks task arguments against the caller’s generated route record, including built-in agents. Missing or undeclared destinations are denied when the enforcing hook runs.','Qualify a declared route, an undeclared custom agent and a built-in agent. A timed-out hook can fall through, so this is not an independent security boundary.',[skill('copilot-delegation-and-subagents',C),skill('copilot-hooks-and-governance',C)]),
 entry('Hook qualification','Binding and evidence','Prove the installed hook starts and denies the right cases.','An offline script test alone does not qualify its registered command. Exercise the exact binding, paths, quoting, policy, output and timing; then use a disposable live workspace. Record versions and hashes.','A hook that exits non-zero denies a tool call; a timed-out hook can fall through. Never relax the execution policy to get past a failed binding.',[skill('copilot-hooks-and-governance',C),skill('copilot-session-qualification',C)]),
 entry('Security boundaries','Permission layer','Service permissions, sandbox and file system restrictions hold independently of instructions.','Use concrete credentials and isolated workspaces where assurance requires them.','QA suite on a separate checkout avoids accidental writes; read-only identity is a stronger boundary.',[skill('capability-and-tool-design'),study]),
 entry('Human authorization','Decision gate','Sensitive or irreversible actions require an exact scoped owner decision.','Approval binds the action, target, candidate and environment. The executor must claim the still-valid approval in one atomic step before attempting the effect. If revoked before the claim or if the candidate changed, stop. Revoking after the claim does not roll back an action. Owner approval does not replace runtime consent or service permissions.','APPROVE REQ-001 authorizes only the described release once; “looks good” does not.',[skill('governance-and-authorization'),study]),
 entry('Safe maintenance','Scoped authorization','A cleanup preview is not permission to change files.','Protect open, suspended or unknown tasks, tracked and user-owned files, retained evidence, backups, reusable tools and links. Only unchanged, expressly approved candidates move to quarantine.','Use a plan-bound approval, recheck targets, restore without overwriting, or obtain separate approval to purge.',[hygiene,skill('governance-and-authorization')]),
 entry('Independent assurance','Quality gate','Review risk, evidence and acceptance separately from the owner’s approval.','Low risk may use author checks; medium adds lead validation; high adds independent review; release adds rollback and human decision.','ACCEPT WITH RISKS leaves the finding open even if the owner accepts deployment.',[skill('adaptive-quality-assurance'),skill('organization-validation')])
];
const lifecycle=[
 entry('Baseline','Understand','Capture the current state and ownership before a change.','Decide which files are owned, merged or user-controlled.','Record versions, loaded configuration and clean baseline.',[skill('organization-lifecycle')]),
 entry('Design','Plan','Choose contracts, roles, routes, permissions and validation.','Resolve the working-files home, ownership and cleanup rules; write acceptance before implementing. Check that the target architecture meets required ownership, identity, authorization, isolation and evidence properties.','Design the migration around changed runtime mechanisms and the target workspace.',[skill('organization-contracts'),skill('organization-lifecycle'),hygiene]),
 entry('Build','Isolate','Build in an isolated canary.','Generate agent definitions from authoritative contracts.','Keep rollback material and isolate test resources. Capture evidence before any approved lab teardown.',[skill('organization-lifecycle'),skill('shared-workspace-hygiene')]),
 entry('Qualify','Evidence','Test static definitions, negative fixtures, real sessions and clean install, including success, interruption and isolated-lab cleanup.','Qualify the evidence collector with positive and negative controls as well as stale, missing, duplicate or wrong-candidate evidence. Unknown evidence is not a product verdict.','A well-formed agent definition is not a runtime test. Test rejected cleanup, quarantine, restore and separate purge approval in disposable fixtures.',[skill('organization-validation'),hygiene]),
 entry('Package','Release candidate','Package the qualified organization and record revisions.','Make installation, upgrade and rollback reproducible.','Verify the package matches the qualified definition.',[skill('organization-lifecycle')]),
 entry('Accept & operate','Maintain','Accept after fresh install, upgrade and rollback assurance.','Check readiness at the relevant session revision and recheck when material facts change; marked task folders, individual closeout, retained evidence and a ledger. Assign a maintenance owner without broadening tool grants.','Investigate unexpected files before blaming others, reconcile open tasks and requalify after migration. Record both runtime and host versions; keep enforcement active on unqualified versions.',[skill('observability-and-incident-handling'),skill('organization-lifecycle'),hygiene,skill('copilot-harness-migration',C)])
];
const workingFiles=[
 entry('Working-files home','Design','Resolve one confined working-files home on the target machine.','Either an ignored workspace-local directory or a configured external directory is valid. Assign one scratch path per writer and keep durable evidence, reports and reusable utilities separate. Ignore rules are not security controls.','In the fictional Web App Studio, an ignored .agent-work/ directory contains marked tasks; production files stay with their artifact owners.',[hygiene,skill('organization-contracts')]),
 entry('Order closeout','Every result','Every work result, including partial, failed or blocked work, must leave a clear housekeeping record.','Close only verified resources you started; remove only named disposable files already authorized. Keep drafts, logs and evidence needed for resume or review. Report any remaining resources.','A blocked frontend order retains its draft and test evidence. The coordinator keeps the task open until resume dependencies are resolved.',[hygiene,messages]),
 entry('Maintenance owner','Old files','Routine closeout prevents clutter; maintenance addresses aged or legacy files.','The assigned maintenance owner previews within configured roots, protects active or ambiguous files and submits an exact plan for human approval. Changed or unsafe targets are skipped or refused.','Quarantine unchanged approved scratch, restore without overwrite if needed, and purge only after separate authorization. A small team can use its existing human owner.',[hygiene,skill('organization-lifecycle')]),
 entry('Qualification','Evidence','Test housekeeping with disposable fixtures, not real user files.','Include protected evidence, open tasks, ambiguous files and a file changed after preview. Verify no unapproved changes, idempotent quarantine, non-overwriting restore and separate purge approval.','In an isolated QA lab, record the verdict, close owned processes and confirm the candidate stayed unchanged before any authorized disposal.',[hygiene,skill('organization-validation')])
];
const copilotNames=['copilot-harness-foundations','copilot-custom-agents','copilot-organization-as-code','copilot-delegation-and-subagents','copilot-instructions-and-context','copilot-skills-and-knowledge','copilot-mcp-and-tool-grants','copilot-hooks-and-governance','copilot-approvals-and-authorization','copilot-model-selection','copilot-session-qualification','copilot-harness-migration'];
const copilotDescriptions=['Runtime foundations, host versus runtime and two distinct folder-trust mechanisms.','Generate definitions for your actual organization; remove unsupported Local agent fields.','Generate the target roster, grants, working-files root and housekeeping rules from authored configuration.','Dispatch grants, destination route guards, built-in agents and context limits.','Instruction layering and context behavior.','Skill loading, references, knowledge and harness-specific placement.','Exact MCP grants, owner-controlled folder trust and non-destructive configuration updates.','Scoped route enforcement, registered hook binding, runtime configuration protection and failure limits.','Approval semantics and security boundaries.','Requested versus effective model identity and capability.','Qualify the current runtime and host: exact binding, routes, built-ins, grants and negative tests.','Migration from the old Local GitHub Copilot harness: remove unsupported fields, rebuild grants and qualify route enforcement.'];
const copilot=copilotNames.map((n,i)=>entry(n.replace(/^copilot-/,'').replace(/-/g,' ').replace(/^./,c=>c.toUpperCase()).replace(/\bMcp\b/i,'MCP'),'GitHub Copilot',copilotDescriptions[i],i===1||i===2?'The shortened Web App Studio references are illustrative snippets, not complete installable definitions or a required roster. Derive roles, paths, grants, model classes, routes and skills from your own requirements.':'Harness-specific claims require current runtime evidence. Consult the complete technical skill for documented and observed distinctions.','Apply the harness-neutral design, then qualify the specific mechanism.',i===1?[skill(n,C),doc('Illustrative agent snippets',C+n+'/references/agent-file-example.md')]:i===2?[skill(n,C),doc('Illustrative source shapes',C+n+'/references/source-examples.md'),hygiene]:[skill(n,C)]));
const runtimeControls=[
 entry('Routes and built-ins','Delegation','Only native dispatchers need the agent tool; qualify effective access and distinguish other execution capabilities.','The agents: field from Local is not an enforced destination list in Copilot; remove it rather than implying it works. Keep the generated route map as an instruction and use an enforcing preToolUse route guard for task calls. Built-in agents also lack the organization’s contract.','A coordinator’s declared route succeeds; an undeclared custom agent and a built-in agent are denied when the guard runs. Test in a disposable workspace. Timeout can fall through, so retain least privilege.',[skill('copilot-delegation-and-subagents',C),skill('copilot-custom-agents',C),skill('copilot-hooks-and-governance',C)]),
 entry('Hook binding','Runtime evidence','A script that passes offline may fail when registered.','Bind the command with resolved paths and the applicable execution policy. On Windows the source recommends process-scoped RemoteSigned with an absolute script path. Group Policy takes precedence; a refused hook exits non-zero and denies calls. Never use a weaker policy to get past the refusal.','Run the exact registered binding with harmless synthetic event JSON; verify deny output, exit code and timing, record hook and script hashes, then qualify actual live behavior.',[skill('copilot-hooks-and-governance',C),doc('Illustrative hook skeleton',C+'copilot-hooks-and-governance/references/governance-hook.md')]),
 entry('Hook failure modes','Limits','Instructions, grants, hooks and OS permissions are different layers.','The hook skeleton is illustrative and does not implement the route guard or every runtime protection. Protect the effective COPILOT_HOME and default ~/.copilot configuration; keep agents from changing trust or permission settings. Recognized hook decisions are not an OS-level security boundary.','A crash denies the tool call; a timeout can fall through. Test both. A subagentStart hook observes and supplies context, but does not prevent creation.',[skill('copilot-hooks-and-governance',C),skill('copilot-harness-foundations',C)]),
 entry('Folder trust','Owner action','Editor workspace trust and Copilot runtime folder trust are separate.','Runtime trustedFolders in the effective Copilot home config.json includes descendants. The human grants only the exact workspace root, never a broad parent, profile, system or runtime folder. Agents may check trust, never grant it.','Before any owner-authorized trust change, close every VS Code and CLI runtime session; use a qualified helper preserving other settings, backup and read-back. Test against a disposable synthetic home, then reopen and start a fresh session.',[skill('copilot-harness-foundations',C),skill('copilot-mcp-and-tool-grants',C)]),
 entry('Managed MCP configuration','File ownership','An updater owns only the server entries it manages.','Preserve other entries and comments byte for byte. Refuse malformed input, guard against concurrent writes, keep a backup and replace atomically; then validate exact tools without broad wildcards.','Apply changes between sessions; restart the host for MCP configuration changes and start a new session. Check loaded servers and trust state, rather than assuming saved files are loaded.',[skill('copilot-mcp-and-tool-grants',C),skill('copilot-session-qualification',C)]),
 entry('Qualify host and runtime','Observed evidence','A runtime version does not qualify every host that runs it.','Record both Copilot runtime and VS Code host versions alongside hook binding, live routes, grants, MCP loading, trust and consent evidence. Test the denied paths as well as allowed ones.','A host or runtime outside the qualified set is flagged for review or RECERTIFY; controls keep running. Test a new session after changes instead of relying on the session that installed them.',[skill('copilot-session-qualification',C),skill('copilot-harness-migration',C)])
];
const exercises={
 foundations:[['A rule says an agent must not edit a file. It still has a shell. Is it prevented from editing?',['Yes, instructions are permissions','No; enforce the boundary with tools and security','Only when the model is premium'],1,'Instructions are behavioral; a shell can still write.']],
 organization:[['Who should change a tooltip owned by content/**?',['Coordinator','Independent QA','UX/content specialist'],2,'One accountable writer. Coordination and independent review remain separate.']],
 orchestration:[['Two independent read-only investigations can run without sharing the terminal. Which route fits?',['Two fast-path investigations in parallel','Designed route every time','A single serialized feature chain'],0,'Parallelism is justified by qualified resource independence and one writer per artifact, not file count or terminal count.'],['A recent-activity widget needs the backend contract before frontend.',['Team route with accepted dependency','Parallel execution regardless of dependency','Direct answer'],0,'The lead releases dependent work only after upstream acceptance.'],['A governed Copilot coordinator requests a built-in agent outside its generated routes. What should the runtime route check do?',['Allow it because it is built in','Deny it when the enforcing route guard runs','Allow it if an advisory agents list exists'],1,'Built-ins do not carry the organization’s contract. The enforcing route guard checks the declared destinations, not merely custom agent names.']],
 contracts:[['A dispatched specialist discovers a missing API decision after writing a draft.',['Guess the behavior','Return NEEDS INPUT and retain the draft','Start all tasks again'],1,'The result identifies the missing decision and preserves work already completed.'],['An interrupted order has a draft, test logs and an owned test process. What should the specialist return?',['Delete the task folder','Keep draft and evidence, close the verified owned process and report remaining work','Mark it closed because the run stopped'],1,'Closeout preserves resume state and evidence; only authorized scratch may be removed.']],
 governance:[['QA returns ACCEPT WITH RISKS. Owner says “Looks good”. May production deployment run?',['Yes','No: exact scoped authorization is missing','Yes if tests passed'],1,'A quality verdict and vague consent do not authorize deployment. Even exact owner approval does not grant service permissions.'],['An old scratch file changed after an approved maintenance preview. May the helper quarantine it?',['Yes, it is still old','No; skip or refuse it and report the change','Yes if it is ignored by Git'],1,'Approval covers the exact unchanged plan; recheck targets before quarantine.'],['You need a hook to prevent undeclared dispatches. Is the agent-file agents: list enough on Copilot?',['Yes, it is enforced','No; use supported tool grants, a generated map and a qualified route guard','Yes, except for built-in agents'],1,'The Local field is unsupported here. Withhold dispatch from roles that do not need it; route-check eligible dispatchers. A timed-out hook can fall through.'],['A hook passes offline, but its registered command has not been tested. Is its enforcement qualified?',['Yes, the script produced the right result','No; run the exact registered binding and prove deny behavior in a disposable live session','Yes if it has no dependencies'],1,'Quoting, paths, execution policy, output and timing can make a correct script fail when launched by the runtime.'],['A release request times out after the executor claims the approval. The service might already have accepted it. What now?',['Immediately retry using the same approval','Check the existing operation and reconcile the outcome before considering another request','Ask a second executor to try the same approval'],1,'The approval is already claimed and the outcome is unknown. A timeout does not establish that the service took no action.']],
 lifecycle:[['Agent files lint successfully after a harness migration. Is qualification complete?',['Yes','No; qualify runtime behavior, installation, upgrade and rollback','Yes if model names match'],1,'Static checks do not establish loaded runtime, architectural equivalence or migration behavior; redesign if required properties are not equivalent.'],['A closed-task scratch file is already quarantined. Does the earlier quarantine approval authorize purge?',['Yes, after the retention period','No; permanent purge needs distinct explicit approval','Yes if no one restored it'],1,'A retention period is not approval. Preserve the journal and obtain separate purge authorization.'],['The Copilot runtime version is qualified, but the VS Code host was upgraded to an unrecorded version. What now?',['Treat the existing runtime evidence as host qualification','Flag the host and requalify; keep enforcement running','Disable hooks until testing finishes'],1,'Hook behavior, loading, folder trust and consent can depend on both host and runtime versions. Never silently relax controls.']],
 copilot:[['A selected model class differs from the effective model in the session record. What should the ledger show?',['Requested only','Effective only','Both identities and capability compliance'],2,'Requested and effective model names are different evidence.'],['You find a shortened Web App Studio agent example. How should you build a different organization?',['Install the sample roster as-is','Derive your own roles, tools, ownership and skills; generate and qualify them','Copy the sample grants and rename the agents'],1,'The snippets illustrate format and trade-offs, not an installable organization.'],['The editor workspace is trusted, but a managed MCP server does not load. Who may grant missing runtime folder trust?',['An agent with file edit access','Only the human owner, with runtime sessions closed, trusting exactly the workspace root','The installer can trust the whole parent directory'],1,'Editor trust is distinct from the runtime trustedFolders list. Agents can check trust, but granting it is an owner action.'],['A hook crashes in one negative test and times out in another. What behavior should qualification verify?',['Both always deny','Crash denies; timeout can fall through','Both are safe if the agent has instructions'],1,'The source documents differing failure modes. Keep least privilege and independent security boundaries rather than treating hooks as absolute enforcement.'],['The managed MCP updater discovers that its input changed after reading it. What should it do?',['Overwrite because the managed keys are correct','Refuse the write and reconcile; preserve unrelated entries and comments','Rebuild the whole file from its own server list'],1,'Concurrent changes and unmanaged content must not be lost. Lock, recheck, preserve and replace atomically only an authorized update.']]
};
function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!=null)el.textContent=txt;return el}
function link([label,path]){const a=node('a','ig-study-link',label);a.href='#doc/'+encodeURIComponent(path);return a}
const plainDescriptions={
 'Model':'The AI that interprets the request and decides what to do next.',
 'Harness':'The software around the AI that supplies its conversation, files and tools, and runs its actions.',
 'Instructions':'The written instructions telling an agent what job it owns and what it must not do.',
 'Knowledge':'References the agent can look up and verify when it needs information about the project.',
 'Skills':'Reusable step-by-step guidance for work the agent performs repeatedly.',
 'Tools':'The actions available to an agent, such as reading a file, running tests or using an approved service.',
 'Human owner':'The person who decides the goal and explicitly authorizes consequential actions.',
 'Coordinator':'Receives the request, chooses who should handle it, follows progress and combines the results.',
 'Architect':'Designs the solution before implementation when a decision is complex or risky.',
 'Delivery lead':'Breaks team work into assignments and makes sure dependent tasks run in the correct order.',
 'Backend engineer':'Builds and tests the server-side behavior and data logic.',
 'Frontend engineer':'Builds and tests the interface the user sees.',
 'UX/content specialist':'Improves interface wording, instructions and documentation.',
 'Independent QA':'Checks the work without implementing it, and returns a separate quality verdict.',
 'Direct':'Answer the question without changing the product.',
 'Fast path':'Assign a small, well-understood change to one responsible specialist.',
 'Team':'Coordinate several tasks that depend on each other.',
 'Cross-team assistance':'Ask a second team for one specific piece of work while the requesting lead stays responsible.',
 'Designed':'Resolve a complex or high-risk design before implementation starts.',
 'Organization contract':'Shared rules everyone in the organization follows.',
 'Role-class contract':'Common responsibilities and limits for one type of role.',
 'Work order':'A clear assignment: what to produce, what is allowed, and how success will be checked.',
 'Work result':'A reply describing what was done, what was verified, what remains, and where the evidence is.',
 'Status protocol':'An agreed set of result labels that tells the recipient how to react.',
 'Runtime controls':'Checks built into the software that can reject actions before they run.',
 'Security boundaries':'Actual technical permissions that limit access, even if an agent ignores instructions.',
 'Delegation route guard':'A runtime check of whom an agent is allowed to assign work to.',
 'Hook qualification':'Test that an event-triggered runtime check actually runs and rejects the intended actions.',
 'Human authorization':'A person explicitly approves a particular sensitive action, not merely a general intention.',
 'Safe maintenance':'Review old working files before changing or deleting anything.',
 'Independent assurance':'Check the evidence separately from the decision to release.',
 'Baseline':'Record what exists today so you can compare changes and recover if needed.',
 'Design':'Agree on roles, rules, access and how success will be checked.',
 'Build':'Create and try the organization in a small, isolated trial environment.',
 'Qualify':'Prove that it works in the actual environment, including situations that should be refused.',
 'Package':'Prepare a versioned set of files that can be installed and rolled back reliably.',
 'Accept & operate':'Verify the new version, then keep it working safely over time.',
 'Working-files home':'Choose one bounded location for agents’ temporary files and retained evidence.',
 'Order closeout':'When an assignment ends or is interrupted, record what is still needed and close only its own verified resources.',
 'Maintenance owner':'A designated person or role prepares old-file cleanup for the human owner to approve.',
 'Qualification':'Test cleanup rules in disposable trial files, not on real user work.',
 'Organization design':'Decide which roles are needed, what each is responsible for, and who reviews the result.',
 'Adaptive orchestration':'Choose the right way to assign work for the size, complexity and risk of the request.',
 'Context engineering':'Give each agent the facts and references it actually needs for its task.',
 'Communication':'Use clear assignments and results, including what happens if work is unfinished.',
 'Governance and security':'Set limits on who can do what, and distinguish written rules from enforced permissions.',
 'Quality and evaluation':'Choose the right checks for the risk, then record what they actually show.',
 'Observability and efficiency':'Keep track of work, costs, incidents and evidence so problems can be investigated without repeating completed work.',
 'Lifecycle management':'Plan, test, install, maintain and recover a versioned organization.',
 'Harness foundations':'Understand which software runs the AI and its tools, and how the host and runtime establish trust.',
 'Custom agents':'Define a role with its instructions, allowed tools and assigned responsibilities.',
 'Organization as code':'Write the organization as configuration so its roles and rules can be generated consistently.',
 'Delegation and subagents':'Let eligible roles assign work to permitted agents, with the right context.',
 'Instructions and context':'Pass on the instructions and relevant evidence without assuming every agent sees the same conversation or loads the same rules.',
 'Skills and knowledge':'Make reusable procedures and reference information available when needed.',
 'MCP and tool grants':'Connect external tools through MCP and grant only the needed actions.',
 'Hooks and governance':'Use registered runtime event checks where supported, while keeping their failure limits clear.',
 'Approvals and authorization':'Require appropriate owner approval for consequential actions.',
 'Model selection':'Match AI capability to the task and record which model actually ran.',
 'Session qualification':'Verify what is loaded and enforced in an actual session.',
 'Harness migration':'Move an organization to a different runtime without losing its intended rules or checks.'
};
function renderStudyDetail(panel,item){
 const plain=plainDescriptions[item.name];
 const examples={
  'Model':'The AI reads the tooltip and the requested change, then works out a clearer wording.',
  'Harness':'The editor’s AI software sends the request to the model, makes the tooltip file available, and runs its permitted editing tools.',
  'Instructions':'The UX/content specialist is told to update the wording, not to change how the export feature works.',
  'Knowledge':'The specialist looks up the current tooltip, the export behavior and the product’s writing guidance.',
  'Skills':'A reusable copy-check procedure reminds the specialist to verify the wording against the feature and surrounding interface.',
  'Tools':'An allowed file editor changes the tooltip text; an allowed test tool checks the result.',
  'Organization design':'The tooltip wording belongs to UX/content; the coordinator assigns it rather than editing the file.',
  'Adaptive orchestration':'A small tooltip change can go directly to one specialist, while a widget with server and interface dependencies needs team coordination.',
  'Context engineering':'The UX/content specialist needs the current tooltip, its purpose and the requested wording, not every server-side conversation.',
  'Communication':'The specialist returns the wording change and copy-check result, or reports the specific missing information.',
  'Governance and security':'The ability to edit the tooltip must not grant the ability to edit production deployment settings.',
  'Quality and evaluation':'Check that a corrected tooltip remains clear; use stronger independent review when a feature affects access or release.',
  'Observability and efficiency':'Record which specialist changed the tooltip, the test outcome and remaining work before closing the assignment.',
  'Lifecycle management':'When changing the studio’s role rules, preserve the current version and test the updated definitions before adopting them.',
  'Harness foundations':'A working VS Code editor does not prove that the separate Copilot runtime has loaded the correct settings.',
  'Custom agents':'Generate an agent for UX/content with its actual owned files and permitted capabilities.',
  'Organization as code':'Update a shared rule in its authored contract, then regenerate the definitions that depend on it.',
  'Delegation and subagents':'Check that the coordinator may reach the UX/content specialist, and that non-dispatchers do not receive the agent tool.',
  'Instructions and context':'Include the tooltip’s location, intended meaning and acceptance check in the assignment.',
  'Skills and knowledge':'Provide a reusable copy-check procedure and load its references when the specialist needs them.',
  'MCP and tool grants':'Expose only the external tools required by a role and verify the loaded configuration.',
  'Hooks and governance':'Test whether the registered hook rejects an undeclared dispatch and document cases where it may fail.',
  'Approvals and authorization':'A completed tooltip edit does not permit a production release; require the correct release approval.',
  'Model selection':'A small wording correction may use a routine capability class; an access-control design may need stronger reasoning.',
  'Session qualification':'Start a fresh session to prove the actual host, grants and routes match the intended setup.',
  'Harness migration':'Retest the studio’s routing restrictions and grants after moving from the old Local harness to GitHub Copilot.'
 };
 // Instructions appears in two modules; retain both meanings with tag-specific description.
 if(item.name==='Instructions'&&item.tag==='Behavioral layer')delete examples.Instructions;
 const lead=item.name==='Instructions'&&item.tag==='Behavioral layer'?'Written rules guide behavior, but they are not technical access restrictions.':plain||item.description;
 panel.replaceChildren(node('span','ig-study-tag',item.tag),node('h3','',item.name),node('p','ig-study-lead',lead));
 const example=node('aside','ig-study-example');example.append(node('strong','','In practice'),node('p','',examples[item.name]||item.example));
 const technical=node('details','ig-study-technical');technical.append(node('summary','','Technical details'));if(lead!==item.description)technical.append(node('p','',item.description));technical.append(node('p','',item.details));if(examples[item.name]&&item.example!=='Use the linked skill to apply this discipline to your own team.'&&item.example!=='Apply the harness-neutral design, then qualify the specific mechanism.')technical.append(node('p','',item.example));
 const links=node('div','ig-study-links');item.links.forEach(x=>links.append(link(x)));const ref=node('div','ig-study-reference');ref.append(node('strong','','Read the full source'),links);panel.append(example,technical,ref)
}
const roleVisuals=[
 ['Owner decision','owner','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8v-2a7 7 0 0 1 14 0v2'],
 ['Request routing','coord','M12 3 21 8v8l-9 5-9-5V8l9-5Zm0 0v9m9-4-9 4m-9-4 9 4v9'],
 ['Design authority','architecture','M3 19 12 4l9 15H3Zm5-5h8M12 4v15'],
 ['Delivery coordination','lead','M4 5h16M6 9h12M8 13h8m-4 0v7m-4-4h8'],
 ['Server & tests','specialist','M4 5h16v6H4zM4 13h16v6H4zm3-5h.01M7 16h.01'],
 ['Web & tests','specialist','M3 5h18v14H3zM3 9h18m-12 4-2 2 2 2m6-4 2 2-2 2'],
 ['Content & docs','specialist','M5 4h14v16H5zm3 4h8m-8 4h8m-8 4h5'],
 ['Independent verdict','review','m12 3 8 4v6c0 4-4 7-8 9-4-2-8-5-8-9V7l8-4Zm-4 9 3 3 5-6']
];
function roleIcon(path){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.65');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');p.setAttribute('d',path);svg.append(p);return svg
}
function organizationExplorer(root,title,intro,items){
 let disposed=false;const events=new AbortController();
 const s=node('section','ig-study-section ig-org-section'),heading=node('h2','',title),p=node('p','ig-study-intro',intro);s.append(heading,p);
 const surface=node('div','ig-org-workspace'),left=node('div','ig-org-left'),graph=node('div','ig-org-chart'),panel=node('article','ig-study-panel ig-org-inspector');
 panel.setAttribute('aria-live','polite');panel.setAttribute('aria-label','Selected role details');panel.setAttribute('tabindex','0');
 const head=node('header','ig-org-head');head.append(node('span','ig-study-tag','Web App Studio'),node('strong','','Reference architecture'),node('p','','Fictional reference design: seven agents and one human decision-maker. Select a role to inspect it.'));
 left.append(head,graph);
 graph.setAttribute('role','group');graph.setAttribute('aria-label','Interactive role and dispatch diagram');
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','ig-org-connectors');svg.setAttribute('aria-hidden','true');
 graph.append(svg);
 const rows=[[0],[1],[2,3,7],[4,5,6]],nodes=new Map();let selected=1;
 rows.forEach((ids,rowIndex)=>{
 const row=node('div','ig-org-grid-row ig-org-row-'+rowIndex);
 ids.forEach(i=>{const [subtitle,category,path]=roleVisuals[i],b=node('button','ig-org-card '+category),icon=node('span','ig-org-icon'),copy=node('span','ig-org-copy');
 icon.append(roleIcon(path));copy.append(node('strong','',items[i].name),node('small','',subtitle));b.append(icon,copy);b.type='button';b.dataset.role=String(i);b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectFromMap(i),{signal:events.signal});row.append(b);nodes.set(i,b)});graph.append(row)
 });
 const legend=node('div','ig-org-legend');
 [['solid','Dispatch route'],['dotted','Human selection'],['dash','Alternate route (when relevant)']].forEach(([type,label])=>{const item=node('span','ig-org-legend-item'),line=node('i','ig-org-key '+type);line.setAttribute('aria-hidden','true');item.append(line,node('span','',label));legend.append(item)});
 const note=node('p','ig-org-boundary','Solid lines show primary dispatch, not reporting hierarchy or security permissions. The independent reviewer does not implement. Human entry, direct specialist fast paths and design escalation are shown in role details.');
 left.append(legend,note);
 const picker=node('div','ig-org-picker'),mobileMap=node('details','ig-org-mobile-map'),summary=node('summary','ig-org-mobile-summary');
 summary.append(node('span','','Organization map'),node('small','','7 agents + owner'));mobileMap.append(summary);mobileMap.open=true;
 const mapIntro=node('p','ig-org-mobile-context','Tap a role to inspect its contract. Groups show primary routing, not reporting hierarchy or security permissions.');mobileMap.append(mapIntro);
 const mobileNodes=new Map(),mobileNames=['Human owner','Coordinator','Architect','Delivery lead','Backend','Frontend','UX / content','Independent QA'];
 const mobileRows=[['Request intake & authorization',[0,1]],['Design, coordination & independent QA',[2,3,7]],['Specialists · accountable owners',[4,5,6]]];
 mobileRows.forEach(([lane,ids],j)=>{const band=node('div','ig-org-mobile-band'),row=node('div','ig-org-mobile-row');band.append(node('span','ig-org-mobile-lane',lane));ids.forEach(i=>{const [subtitle,category,path]=roleVisuals[i],b=node('button','ig-org-mobile-node '+category),icon=node('span','ig-org-mobile-icon');icon.append(roleIcon(path));b.type='button';b.dataset.role=String(i);b.setAttribute('aria-label','Inspect '+items[i].name);b.setAttribute('aria-pressed','false');b.append(icon,node('strong','',mobileNames[i]));b.addEventListener('click',()=>selectFromMap(i),{signal:events.signal});mobileNodes.set(i,b);row.append(b)});band.append(row);mobileMap.append(band);if(j<mobileRows.length-1){const join=node('span','ig-org-mobile-join');join.setAttribute('aria-hidden','true');mobileMap.append(join)}});
 const label=node('label','ig-org-quick-select','Quick role selection'),dropdown=node('select');items.forEach((item,i)=>{const opt=node('option','',item.name);opt.value=String(i);dropdown.append(opt)});label.append(dropdown);picker.append(mobileMap,label);dropdown.addEventListener('change',()=>selectFromMap(Number(dropdown.value)),{signal:events.signal});surface.append(left,picker,panel);s.append(surface);root.append(s);
 const routeDescriptions=[
 'Can directly select Coordinator, Architect, Delivery lead or Independent QA. Owns authorization decisions.',
 'Directly routes bounded work to specialists, team work to Delivery lead, design work to Architect, and independent review to QA.',
 'Selected by owner or dispatched by Coordinator or Delivery lead for designed work. No outgoing native dispatch route in the reference design.',
 'Receives team execution from Coordinator; sends orders to specialists and designed escalation to Architect.',
 'Receives fast-path work from Coordinator or team work from Delivery lead. May trigger release only with exact approval.',
 'Receives fast-path work from Coordinator or team work from Delivery lead. No outgoing native dispatch route in the reference design.',
 'Receives fast-path work from Coordinator or team work from Delivery lead. No outgoing native dispatch route in the reference design.',
 'Selected by owner or dispatched by Coordinator for independent review. Returns verdict, not implementation.'
 ];
 function connect(from,to,kind='solid',side=null){
 const gr=graph.getBoundingClientRect(),ar=nodes.get(from).getBoundingClientRect(),br=nodes.get(to).getBoundingClientRect();
 const x1=ar.x-gr.x+ar.width/2,y1=ar.bottom-gr.y,x2=br.x-gr.x+br.width/2,y2=br.top-gr.y;
 let d;if(side==='left'||side==='right'){const isLeft=side==='left',lane=isLeft?8:gr.width-8,start=isLeft?ar.left-gr.x:ar.right-gr.x,approach=y2-14;d='M '+start+' '+(ar.y-gr.y+ar.height/2)+' H '+lane+' V '+approach+' H '+x2+' V '+y2}
 else if(side==='peer'){d='M '+(ar.left-gr.x)+' '+(ar.y-gr.y+ar.height/2)+' H '+(br.right-gr.x)}
 else{const mid=(y1+y2)/2;d='M '+x1+' '+y1+' V '+mid+' H '+x2+' V '+y2}
 const active=from===selected||to===selected;const line=document.createElementNS(ns,'path');line.setAttribute('d',d);line.setAttribute('class','ig-org-wire '+kind+(active?' active':''));line.setAttribute('data-from',items[from].name);line.setAttribute('data-to',items[to].name);line.setAttribute('marker-end',active?'url(#ig-org-arrow-active)':'url(#ig-org-arrow)');svg.append(line)
 }
 function draw(){
 if(disposed||!graph.clientWidth)return;svg.setAttribute('viewBox','0 0 '+graph.clientWidth+' '+graph.clientHeight);svg.replaceChildren();
 const defs=document.createElementNS(ns,'defs');for(const [id,fill] of [['ig-org-arrow','#77919d'],['ig-org-arrow-active','#28776e']]){const marker=document.createElementNS(ns,'marker'),arrow=document.createElementNS(ns,'path');marker.setAttribute('id',id);marker.setAttribute('viewBox','0 0 10 10');marker.setAttribute('refX','9');marker.setAttribute('refY','5');marker.setAttribute('markerWidth','5');marker.setAttribute('markerHeight','5');marker.setAttribute('orient','auto');arrow.setAttribute('d','M 0 0 L 10 5 L 0 10 z');arrow.setAttribute('fill',fill);marker.append(arrow);defs.append(marker)}svg.append(defs);
 connect(0,1,'dotted');[[1,2],[1,3],[1,7],[3,4],[3,5],[3,6]].forEach(([a,b])=>connect(a,b));
 if(selected===3||selected===2)connect(3,2,'dash','peer');
 if([2,3,7].includes(selected))connect(0,selected,'dotted','right');
 if(selected>=4&&selected<=6)connect(1,selected,'dash','left');
 svg.querySelectorAll('.ig-org-wire.active').forEach(line=>svg.append(line));
 }
 function select(i){
 selected=i;dropdown.value=String(i);nodes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));mobileNodes.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));renderStudyDetail(panel,items[i]);const route=node('aside','ig-org-route-note');route.append(node('strong','','Routing & relationships'),node('p','',routeDescriptions[i]));panel.insertBefore(route,panel.querySelector('.ig-study-example'));const reselect=node('button','ig-org-reselect','Choose another role');reselect.type='button';reselect.onclick=()=>{const visible=el=>!!el&&el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0;const target=[nodes.get(selected),mobileNodes.get(selected),dropdown].find(visible);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'auto'})}};panel.insertBefore(reselect,route);panel.scrollTop=0;draw()
 }
 function selectFromMap(i){select(i);if(surface.clientWidth>900)return;const rect=panel.getBoundingClientRect(),dock=document.querySelector('.mast'),top=(dock?.getBoundingClientRect().bottom||0)+12;if(rect.top>=top&&rect.top<window.innerHeight-110)return;panel.focus({preventScroll:true});panel.scrollIntoView({block:'start',behavior:'auto'})}
 select(1);
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>draw()):null;observer?.observe(graph);
 return ()=>{if(disposed)return;disposed=true;observer?.disconnect();events.abort()}
}
function section(root,title,intro,items){
 if(title==='Role explorer')return organizationExplorer(root,title,intro,items)
 const s=node('section','ig-study-section'),heading=node('h2','',title),p=node('p','ig-study-intro',intro);s.append(heading,p);
 const surface=node('div','ig-study-surface'),nav=node('div','ig-study-choices'),panel=node('article','ig-study-panel');panel.setAttribute('aria-live','polite');nav.setAttribute('aria-label',title+' options');const quick=node('div','ig-study-picker');const quickLabel=node('label','','Choose '+title.toLowerCase()+' item');const dropdown=node('select');dropdown.setAttribute('aria-label','Choose '+title.toLowerCase()+' item');items.forEach((item,i)=>{const opt=node('option','',item.name);opt.value=String(i);dropdown.append(opt)});quickLabel.append(dropdown);quick.append(quickLabel);dropdown.addEventListener('change',()=>select(Number(dropdown.value)));surface.append(quick,nav,panel);s.append(surface);root.append(s);
 const buttons=items.map((item,i)=>{const b=node('button','ig-study-choice');b.type='button';b.append(node('span','ig-study-no',String(i+1).padStart(2,'0')),node('span','',item.name));b.addEventListener('click',()=>select(i));nav.append(b);return b});
 let selected=0;
 const controls=node('div','ig-study-stepper'),prev=node('button','ig-study-prev','← Previous'),next=node('button','ig-study-next','Next →'),position=node('span','ig-study-position');
 prev.type=next.type='button';prev.setAttribute('aria-label','Previous '+title.toLowerCase()+' item');next.setAttribute('aria-label','Next '+title.toLowerCase()+' item');position.setAttribute('role','status');
 controls.append(prev,position,next);surface.insertBefore(controls,panel);
 prev.addEventListener('click',()=>select(selected-1));next.addEventListener('click',()=>select(selected+1));
 function select(i){if(i<0||i>=items.length)return;selected=i;const item=items[i];dropdown.value=String(i);buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));renderStudyDetail(panel,item);position.textContent=(i+1)+' of '+items.length;prev.disabled=i===0;next.disabled=i===items.length-1}
 select(0);
}
// Educational recommendation only. This never grants permissions, dispatches or approves work.
export function recommendRouteAdvisor(facts={}){
 const {intent,work,ready,risk,approval}=facts;
 const knownIntent=['question','action','assistance'].includes(intent);
 const independentQA=['high','critical','release'].includes(risk);
 const humanGate=['critical','release'].includes(risk)||approval==='yes'||approval==='unknown'||(['action','assistance'].includes(intent)&&!['yes','no'].includes(approval));
 const assurance=independentQA?(['critical','release'].includes(risk)?'Independent QA, negative and integration tests, and a rollback path.':'Independent QA with relevant negative and integration tests.'):risk==='medium'?'Deterministic checks plus lead or validation-specialist review.':risk==='low'?'The owner of each assignment validates it with objective checks.':intent==='question'?'Ground the answer in a source; state uncertainties.':'Establish risk and required validation before assigning work.';
 const authorization=humanGate?'Human decision required or not yet established. A quality verdict and this exercise cannot authorize an action.':intent==='question'?'No action is being taken.':'No pending approval identified in the answers. Real permissions and applicable policy still control execution.';
 const result=(route,why,roles)=>({route,why,roles,independentQA,humanGate,assurance,authorization});
 if(!knownIntent)return result('Clarify / gated','First establish whether the request asks for information, a change, or a specific handoff.','Coordinator clarifies with the requester.');
 if(intent==='question')return {route:'Direct',why:'A question or explanation can be answered without changing an artifact. If a change becomes necessary, reassess the route.',roles:'Coordinator answers from relevant facts.',independentQA:false,humanGate:false,assurance:'Ground the answer in a source; state uncertainties.',authorization:'No action is being taken. This does not bypass access restrictions.'};
 if(!['single','parallel','dependent','complex'].includes(work)||!['low','medium','high','critical','release'].includes(risk)||!['yes','no'].includes(ready)||!['yes','no','unknown'].includes(approval))
  return result('Clarify / gated','The scope, risk, prerequisites or authority are not sufficiently established. Ask before assigning work.','Coordinator clarifies; involve the architect if the design is unclear.');
 if(risk==='release'&&work==='single'&&intent==='action'){
  if(ready==='yes'&&facts.review==='accepted')return {
   ...result('Fast path after approval','The exact candidate and its required QA are stated as accepted; a single gated release action may use fast path only after a real, scoped owner authorization. The exercise never issues a token or executes a release.','Coordinator → Human owner for the exact approval → eligible release specialist; verify the deployed candidate after the action.'),
   assurance:'Independent QA for this exact candidate is a stated scenario condition, not a new verification. Reuse valid acceptance and rollback evidence only while the candidate and scope remain unchanged.'
  };
  return result('Clarify / gated','Do not dispatch the release while candidate identity, independent acceptance, required rollback evidence or release authorization is unresolved. Plan or repair the remaining work before raising an exact approval request.','Coordinator reconciles the candidate and review evidence; involve the architect or reviewers as required, then seek the exact owner decision.');
 }
 if(independentQA||work==='complex')
  return result('Designed',independentQA?'Significant risk justifies design-led planning and independent review. Resolve any pending approval before the restricted action.':'Architectural ambiguity, cross-domain work or infrastructure dependencies need a design-led plan.','Coordinator → Architect for a plan → designated lead/specialists as the plan requires; add independent QA when risk warrants.');
 if(ready!=='yes'||approval!=='no')
  return result('Clarify / gated','Resolve missing capabilities, unclear acceptance criteria, a design decision or pending approval. A shorter route cannot skip those gates.','Coordinator resolves missing conditions; ask the human owner for an exact decision when required.');
 if(intent==='assistance'){
  if(work==='single')return result('Cross-team assistance','One lead needs one bounded deliverable from an eligible specialist in another team. The asking lead remains accountable for the main work.','Asking lead → eligible specialist; return the result to the asking lead. No lead-to-lead dispatch.');
  return result('Clarify / gated','Cross-team assistance cannot transfer the main work of another domain. Return the broader request for routing.','Lead → Coordinator for rerouting or designed planning.');
 }
 if(work==='dependent')return {...result('Team','Several specialists or shared resources need coordination. Release dependent work only after its upstream result is accepted.','Coordinator → Delivery lead → specialists; lead validates each result.'),assurance:risk==='low'?'Deterministic owner checks and lead validation of each accepted upstream result. Independent QA is not added automatically.':assurance};
 if(work==='parallel')return result('Fast path','Separate understood investigations can use a fast path for each accountable owner. Run together only with different artifacts, different writers and no shared resource contention.','Coordinator → eligible specialists independently; coordinate results and recheck contention.');
 return result('Fast path','One understood, bounded assignment has an eligible owner, required capabilities and an objective check, with no pending design or approval gate.','Coordinator → accountable eligible specialist; reconcile the validated result.');
}
const advisorScenarios=[
 ['Read-only information','How does onboarding work today?',{intent:'question'}],
 ['Small tooltip correction','Correct the wording of an export tooltip and run its copy check.',{intent:'action',work:'single',ready:'yes',risk:'low',approval:'no'}],
 ['Parallel investigation','Find why checkout feels slow: backend profiles endpoints while frontend inspects recent client changes. They have qualified separate read scopes and one shared-shell user; the scenario has no demonstrated resource collision.',{intent:'action',work:'parallel',ready:'yes',risk:'low',approval:'no'}],
 ['Dependent widget','Build a recent-activity widget: accept the backend result before frontend implementation; the design is clear and tests are objective.',{intent:'action',work:'dependent',ready:'yes',risk:'low',approval:'no'}],
 ['Cross-team request','Illustrative extension: a delivery lead requests one reviewed data contract from an eligible specialist in another team.',{intent:'assistance',work:'single',ready:'yes',risk:'low',approval:'no'}],
 ['Invitation feature','Design invitations that change access and user behavior, with independent review.',{intent:'action',work:'complex',ready:'no',risk:'high',approval:'no'}],
 ['Production deployment','Deploy invitations to production: exact candidate and applicable QA are accepted, rollback is established, and the scoped human decision is still required.',{intent:'action',work:'single',ready:'yes',risk:'release',approval:'yes',review:'accepted'}],
 ['Your own example','Choose the conditions for a different request.',{intent:'unknown',work:'unknown',ready:'unknown',risk:'unknown',approval:'unknown'}]
];
function routeAdvisor(root){
 const s=node('section','ig-study-section ig-advisor');s.id='route-advisor';
 s.append(node('span','ig-study-tag','Decision exercise'),node('h2','','Route advisor'),node('p','ig-study-intro','Choose a request, then change its conditions to see why the appropriate route changes. This is a learning exercise only, never a real work order, permission or approval.'));
 const frame=node('div','ig-advisor-frame'),form=node('div','ig-advisor-form'),output=node('article','ig-advisor-result');output.setAttribute('aria-live','polite');output.setAttribute('aria-atomic','true');
 const controls={};const wrapper={};
 function field(key,label,options,help,container=form){
  const box=node('div','ig-advisor-field'),lab=node('label','',label),sel=node('select');sel.id='ig-advisor-'+key;lab.htmlFor=sel.id;sel.dataset.advisorField=key;
  for(const [value,title] of options){const opt=node('option','',title);opt.value=value;sel.append(opt)}
  box.append(lab,sel);if(help){const hint=node('small','',help);hint.id=sel.id+'-hint';sel.setAttribute('aria-describedby',hint.id);box.append(hint)}
  wrapper[key]=box;controls[key]=sel;container.append(box);return sel
 }
 const preset=field('preset','Example request',advisorScenarios.map(([name],i)=>[String(i),name]));
 const request=node('p','ig-advisor-scenario');form.append(request);
 const details=node('details','ig-advisor-adjust'),adjust=node('div','ig-advisor-adjust-fields'),inlineRoute=node('p','ig-advisor-inline-route');inlineRoute.setAttribute('role','status');details.append(node('summary','','Adjust request conditions'),adjust,inlineRoute);form.append(details);
 field('intent','What is the request?', [['unknown','Not sure'],['question','Information only'],['action','Investigation or product work'],['assistance','A lead requests bounded help from another team']],null,adjust);
 field('work','How is the work organized?', [['unknown','Not sure'],['single','One defined deliverable / owner'],['parallel','Independent owners and no resource contention'],['dependent','Dependent tasks or shared resources in one domain'],['complex','Architectural ambiguity or cross-domain complexity']],null,adjust);
 field('ready','Are prerequisites and acceptance clear?', [['unknown','Not sure'],['yes','Yes'],['no','No']], 'The work is understood, owners and capabilities are known, an objective check exists, and no design decision is pending.',adjust);
 field('risk','What is the risk?', [['unknown','Not sure'],['low','Low · bounded routine work'],['medium','Medium · lead validation needed'],['high','High · significant governance, security or integrity risk'],['critical','Critical · high-impact action requiring human decision'],['release','Production release · exact candidate']],null,adjust);
 field('review','Has the exact release candidate passed required independent QA?', [['unknown','Not sure'],['no','No · preparation or remediation remains'],['accepted','Yes · exact candidate and rollback evidence established']], 'This is only a fact assumed for the exercise, not a real QA verdict.',adjust);
 field('approval','Is explicit human approval required or unresolved?', [['unknown','Not sure'],['no','No pending approval identified'],['yes','Yes · decision required']], 'A selection does not grant actual approval.',adjust);
 const links=node('div','ig-study-links');links.append(link(skill('adaptive-orchestration')),link(skill('adaptive-quality-assurance')),link(skill('governance-and-authorization')),link(study));
 function draw(){
  const facts={};for(const key of ['intent','work','ready','risk','approval','review'])facts[key]=controls[key].value;
  const question=facts.intent==='question',unclear=facts.intent==='unknown';for(const key of ['work','ready','risk','approval'])wrapper[key].hidden=question||unclear;wrapper.review.hidden=question||unclear||facts.risk!=='release';
  const recommendation=recommendRouteAdvisor(facts);
  inlineRoute.textContent='Recommendation: '+recommendation.route;
  output.replaceChildren(node('span','ig-study-tag','Recommended route'),node('h3','ig-advisor-route',recommendation.route),node('p','',recommendation.why),node('strong','','Who is involved'),node('p','ig-advisor-roles',recommendation.roles));
  const controlsBox=node('div','ig-advisor-boundaries');
  for(const [title,copy,required,key] of [['Assurance',recommendation.assurance,recommendation.independentQA,'qa'],['Authorization',recommendation.authorization,recommendation.humanGate,'authorization']]){
   const card=node('div','ig-advisor-boundary');card.dataset.control=key;card.dataset.required=String(required);card.append(node('strong','',title),node('p','',copy));controlsBox.append(card)
  }output.append(controlsBox)
 }
 function choose(i){const [name,text,facts]=advisorScenarios[i];request.textContent=text;details.open=i===advisorScenarios.length-1;for(const key of ['intent','work','ready','risk','approval','review'])controls[key].value=facts[key]||'unknown';draw()}
 preset.addEventListener('change',()=>choose(Number(preset.value)));for(const key of ['intent','work','ready','risk','approval','review'])controls[key].addEventListener('change',()=>{preset.value=String(advisorScenarios.length-1);request.textContent='Modified conditions · your own example.';draw()});
 frame.append(form,output);s.append(frame,node('p','ig-advisor-note','Route recommendations do not replace qualification of the actual organization, granted capabilities, or scoped owner decisions.'),links);root.append(s);choose(0)
}
function quiz(root,items){if(!items?.length)return;const s=node('section','ig-study-section');s.append(node('h2','','Knowledge check'),node('p','ig-study-intro','Apply the principle before exploring the complete technical references.'));
 items.forEach(([q,opts,answer,explain])=>{const box=node('fieldset','ig-quiz');box.append(node('legend','',q));const id='quiz-'+Math.random().toString(36).slice(2);const group=node('div','ig-quiz-options'),feedback=node('p','ig-quiz-feedback');feedback.setAttribute('role','status');
 opts.forEach((v,i)=>{const label=node('label','ig-quiz-label'),radio=node('input');radio.type='radio';radio.name=id;radio.value=String(i);radio.addEventListener('change',()=>{feedback.textContent=(i===answer?'Correct. ':'Not quite. ')+explain;feedback.dataset.correct=String(i===answer)});label.append(radio,node('span','',v));group.append(label)});box.append(group,feedback);s.append(box)});root.append(s)
}
const paths=[
 ['Foundations','Understand the blocks and the eight disciplines.',['foundations','organization','orchestration']],
 ['Organization architect','Design ownership, routing, communication and lifecycle.',['organization','contracts','orchestration','lifecycle']],
 ['Engineering practitioner','Work with contracts, routes and the harness.',['contracts','orchestration','copilot']],
 ['Governance and assurance','Understand permission boundaries, independent QA and release controls.',['governance','contracts','lifecycle']],
 ['GitHub Copilot implementation','Translate harness-neutral architecture into concrete runtime mechanisms.',['foundations','copilot','governance']],
 ['Complete case study','Explore the illustrative roster and work orders, then try the simulation.',['organization','contracts','simulation','governance']]
];
const pageLabels={foundations:'Foundations',organization:'Organization architecture',orchestration:'Request routing (orchestration)',contracts:'Contracts & communication',governance:'Governance & assurance',lifecycle:'Organization lifecycle',copilot:'GitHub Copilot in VS Code',simulation:'Case study simulator'};
const uniqueModules=[...new Set(paths.flatMap(path=>path[2]))];
const moduleMembership=Object.fromEntries(uniqueModules.map(m=>[m,paths.filter(path=>path[2].includes(m)).length]));
function learningPaths(root){
 const key='ig-study-progress-v1';let state={};try{state=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{};
 function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
 function draw(){
  root.replaceChildren();
  const head=node('header','ig-study-header');head.append(node('span','ig-study-tag','Choose your journey'),node('h1','','Learning paths'),node('p','ig-study-lead','New to agentic organizations? Start with Foundations. Then choose a path that matches the work you want to do. You can explore any module independently.'),node('p','ig-study-progress-note','Mark each module after exploring its examples. Progress is shared across paths and saved only in this browser.'));root.append(head);
  const completed=uniqueModules.filter(m=>state[m]).length,overview=node('aside','ig-shared-progress'),meter=node('progress'),count=node('strong','ig-shared-progress-count',completed+' of '+uniqueModules.length+' unique modules completed');
  meter.value=completed;meter.max=uniqueModules.length;meter.setAttribute('aria-label','Unique modules completed across all learning paths');
  const status=node('div','ig-shared-progress-status');status.append(count,meter);
  overview.append(status,node('p','ig-shared-progress-example','Complete Organization architecture once: Foundations, Organization architect and Complete case study all update. The overall total counts that module only once.'));head.append(overview);
  const grid=node('div','ig-path-grid');
  paths.forEach(([title,desc,modules],i)=>{
   const card=node('article','ig-path-card'),done=modules.filter(m=>state[m]).length;
   if(i===0)card.dataset.recommended='true';
   card.append(node('span','ig-study-tag',i===0?'Path A · Recommended for beginners':'Path '+String.fromCharCode(65+i)),node('h2','',title),node('p','',desc));
   const progress=node('progress');progress.max=modules.length;progress.value=done;progress.setAttribute('aria-label',title+' progress');card.append(progress,node('p','ig-path-count',done+' of '+modules.length+' modules completed'));
   const next=modules.find(m=>!state[m]),start=node('a','ig-path-start',done===0?'Start '+title:next?'Continue: '+pageLabels[next]:'Review '+title);start.href='#'+(next||modules[0]);card.append(start);
   modules.forEach((m,j)=>{
    const row=node('div','ig-path-row'),label=node('label',''),check=node('input');check.type='checkbox';check.dataset.module=m;check.dataset.pathIndex=String(i);check.checked=!!state[m];check.setAttribute('aria-label',(check.checked?'Undo completion of ':'Mark complete: ')+pageLabels[m]);
    check.addEventListener('change',()=>{state[m]=check.checked;save();draw();root.querySelector('[data-path-index="'+i+'"][data-module="'+m+'"]').focus()});
    label.append(check,node('span','',check.checked?'Completed':'Mark complete'));const a=node('a','',pageLabels[m]);a.href='#'+m;const step=node('span','ig-path-step',String(j+1));const linkBox=node('span','ig-path-module'),moduleText=node('span','ig-path-module-text');moduleText.append(a);if(moduleMembership[m]>1)moduleText.append(node('small','ig-path-shared','Shared · '+moduleMembership[m]+' paths'));linkBox.append(step,moduleText);row.append(linkBox,label);card.append(row)
   });grid.append(card)
  });root.append(grid);
  const reset=node('button','ig-progress-reset','Reset learning progress');reset.type='button';reset.addEventListener('click',()=>{state={};save();draw();root.querySelector('.ig-progress-reset').focus()});root.append(reset)
 }draw()
}
const pages={
 foundations:[pageLabels.foundations,'An agent is an AI given a job, information and tools. Several agents working together under shared rules form an agentic organization.',[['Six building blocks','Start with the AI itself, then discover what connects it to a real task. Move through each of the six items in order.',blocks],['Eight engineering disciplines','Once agents have these building blocks, a team still needs to organize work, communicate, check quality and stay safe. These eight disciplines explain how.',disciplines]]],
 organization:[pageLabels.organization,'Meet the fictional Web App Studio: seven agents and one human owner. Each role has a specific job, who it can ask for help, and what it must not do. This is a reference design, not an installable roster or a qualified runtime.',[['Role explorer','Select a role to see its job, an example, who it can work with and exact technical responsibilities.',roles]]],
 orchestration:[pageLabels.orchestration,'Orchestration is deciding who handles a request and in what order. Start with the simplest approach that can meet your checks. Use a script for fixed rules, a workflow if the steps are fixed but some need model judgment, and one bounded agent if it needs to adapt. Use a team when separate ownership, permissions, context or independent review make a difference.',[['Five routes','Compare a direct answer, a small fix, dependent teamwork, specialist assistance and architecture-led work.',routes]]],
 contracts:[pageLabels.contracts,'A contract is an agreed rule. A work order is an assignment, and a work result is the reply with the outcome and evidence. Together, they keep handoffs clear even when agents have separate conversations.',[['Contract explorer','Start with the shared rules, then follow an assignment from request to result.',contracts]]],
 governance:[pageLabels.governance,'Written instructions, software checks and access permissions each do a different job. Owner approval is a separate decision: it does not replace runtime consent or service permissions.',[['Control and assurance explorer','Begin with the three protection layers; then learn human approval and independent quality checks before moving to advanced Copilot enforcement.',[governance[0],governance[1],governance[4],governance[5],governance[6],governance[7]]],['Advanced runtime enforcement','In Copilot, a hook is a runtime event handler that can check a declared action. These examples show how to test the check and its limitations.',[governance[2],governance[3]]]]],
 lifecycle:[pageLabels.lifecycle,'Like software, an agentic organization needs planned changes, tests before use, versioned releases and a reliable way to recover when a change fails.',[['Lifecycle steps','Follow the six stages of designing, testing and running an organization.',lifecycle],['Working files and housekeeping','Keep temporary files separate from durable evidence. Finish each assignment safely and approve any later cleanup of old files separately.',workingFiles]]],
 copilot:[pageLabels.copilot,'Advanced implementation path: a harness is the software that runs an AI model and its tools. This module applies the general method to GitHub Copilot in VS Code. Reference snippets illustrate format and trade-offs, not an installable roster.',[['Harness skill navigator','Choose a topic or work through them in order. Each skill opens in full with implementation details, examples and limitations.',copilot],['Qualify runtime governance','MCP (Model Context Protocol) exposes external tools; a hook is a runtime event handler; the host is the app running the runtime. Explore how the permission and testing mechanisms fit together. These examples do not grant any real permissions.',runtimeControls]]]
};
const runningExamples={
 foundations:'Imagine the Web App Studio receives a small request: fix the wording of an export tooltip. The model interprets the job, the harness runs it, the instructions define the role, knowledge provides the existing wording, skills guide the procedure, and tools let the specialist edit and test.',
 organization:'For the export-tooltip request, the coordinator asks the UX/content specialist to make and check the wording change. The coordinator receives the outcome; it does not edit the product. A more complex request may need the architect and delivery lead.',
 orchestration:'The tooltip fix can use a direct assignment to a specialist (fast path). Adding a recent-activity widget needs the server contract before the interface is built (team route). Designing an invitation feature may require architecture and independent review.',
 contracts:'For the tooltip fix, a work order names the precise change, owner and required copy check. The specialist returns the edit, test evidence and any remaining issues. The coordinator uses that result to decide whether the assignment can close.',
 governance:'A tooltip edit does not authorize a production release. The agent may only use its granted tools, a reviewer checks the candidate independently where warranted, and a deployment needs explicit approval covering the exact release.',
 lifecycle:'Before introducing a new tooltip-editing specialist, record the current organization, design the role, test it in a separate trial, package the verified definition and keep the previous version available for rollback.',
 copilot:'To implement the same specialist in Copilot, create the relevant agent definition and give it only the tools and routes it needs. Then test the actual loaded configuration rather than assuming a saved file has taken effect.'
};
function exampleIntro(header,key){
 const example=node('aside','ig-learning-context');example.append(node('strong','','Follow the studio example'),node('p','',runningExamples[key]));header.append(example);
 if(key==='copilot'){const pre=node('p','ig-study-prerequisites');pre.append('New to the methodology? Start with ',routeLink(pageLabels.foundations,'foundations'),' and ',routeLink(pageLabels.governance,'governance'),' before applying implementation details.');header.append(pre)}
}
function routeLink(label,page){const a=node('a','ig-study-link',label);a.href='#'+page;return a}

export function mountLearning(el,data,pageKey){el.classList.add('ig-learn');el.classList.toggle('ig-organization-page',pageKey==='organization');el.replaceChildren();if(pageKey==='paths'){learningPaths(el);return}
 const [title,intro,sections]=pages[pageKey]||pages.foundations;const header=node('header','ig-study-header');header.append(node('span','ig-study-tag',pageKey==='copilot'?'Advanced · GitHub Copilot':'Interactive handbook'),node('h1','',title),node('p','ig-study-lead',intro));exampleIntro(header,pages[pageKey]?pageKey:'foundations');el.append(header);const disposers=sections.map(([title,intro,items])=>section(el,title,intro,items)).filter(fn=>typeof fn==='function');if(pageKey==='orchestration')routeAdvisor(el);const allChecks=exercises[pageKey]||[],beginnerCount={orchestration:2,governance:2,lifecycle:2}[pageKey]??allChecks.length;quiz(el,allChecks.slice(0,beginnerCount));if(beginnerCount<allChecks.length){const advanced=node('details','ig-study-advanced');advanced.append(node('summary','','Advanced knowledge checks · optional technical practice'));quiz(advanced,allChecks.slice(beginnerCount));el.append(advanced)}const completion=node('section','ig-module-completion');const heading=node('h2','','Your learning progress');const progressText=node('p','');const complete=node('button','ig-complete-btn');complete.type='button';completion.append(heading,progressText,complete);const key='ig-study-progress-v1';function readProgress(){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}function drawCompletion(){const done=!!readProgress()[pageKey];complete.textContent=done?'Completed · Undo':'Mark module complete';complete.setAttribute('aria-pressed',String(done));progressText.textContent=done?'This module is recorded in your learning paths.':'When you have explored the examples, mark this module complete. Your progress stays on this device.'}complete.addEventListener('click',()=>{let state=readProgress();state[pageKey]=!state[pageKey];try{localStorage.setItem(key,JSON.stringify(state))}catch{}drawCompletion()});drawCompletion();completion.append(routeLink('Return to learning paths','paths'));el.append(completion);const footer=node('aside','ig-study-refs');footer.append(node('strong','','Go deeper in the authoritative source'),link(handbook),link(study),link(doc('All general skills','general-skills/README.md')),link(doc('GitHub Copilot skills','harness-specific-skills/github-copilot/README.md')));el.append(footer);return ()=>{disposers.forEach(dispose=>dispose())}}
