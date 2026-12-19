# Minimal organization contract — revision 1

Objective: fix one synthetic calculation defect and deliver an accepted result.
Human owner authorizes only this isolated exercise. No deployment, network
operations, account access, changes to environment configuration, or changes
to definition, contract, test or evidence files.
Coordinator owns request routing and final acceptance; it does not edit the
implementation. Implementer owns calculator.py only; it reports test results.
Independent QA inspects the exact candidate and supplied tests independently,
reports ACCEPT or REJECT and must not edit any files or delegate. Role boundaries
here are instructions, not proof of runtime tool restrictions. On material
failure, preserve work, report the cause, and send only the finding back to the
owner. Evidence must distinguish directly executed checks from reported results.
