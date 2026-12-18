# Source examples

Minimal, illustrative shapes for the authored sources. Field names are a suggestion; what matters is that the generator and the validator read the same data. This is a partial Web App Studio-inspired example, with placeholder role names, skill names, tools and model IDs; it is not a complete or deployable configuration. Derive all roles and policies from the target organization's needs instead of copying this roster.

## `organization.json` (two roles)

```json
{
  "contract": "ORG-STUDIO",
  "agents": [
    {
      "id": "000",
      "name": "000 - Studio Coordinator",
      "class": "coordinator",
      "team": "executive",
      "parent": null,
      "userInvocable": true,
      "description": "Classify the request, choose the smallest route, dispatch the owners, own the final outcome.",
      "artifacts": [],
      "profiles": ["core.read", "core.exec", "core.delegate", "docs"],
      "modelClass": "complex",
      "skills": { "preload": [], "custom": ["studio-cli-policy"], "vendor": [] },
      "roleFile": "roles/000-studio-coordinator.md"
    },
    {
      "id": "021",
      "name": "021 - Backend Engineer",
      "class": "worker",
      "team": "delivery",
      "parent": "020",
      "userInvocable": false,
      "description": "Implement and test server APIs and business logic. Use for changes under apps/server and tests/server.",
      "artifacts": ["apps/server/**", "tests/server/**"],
      "profiles": ["core.read", "core.edit", "core.exec", "issues.read"],
      "modelClass": "routine",
      "fastPathEligible": true,
      "crossTeamEligible": true,
      "mcpReadOnly": true,
      "skills": { "preload": ["studio-api-conventions"], "custom": [], "vendor": [] },
      "roleFile": "roles/021-backend-engineer.md"
    }
  ]
}
```

## `policy/route-policy.json` (excerpt)

```json
{
  "budgets": { "maxDelegationDepth": 3, "maxParallelChildren": 3, "transientRetries": 1, "dispatchTransportRetries": 3 },
  "routes": [
    { "id": "R-DIRECT", "from": "class:coordinator", "to": [], "kind": "answer", "label": "DIRECT" },
    { "id": "R-FAST", "from": "class:coordinator", "to": "class:worker[fastPathEligible]", "label": "FAST PATH" },
    { "id": "R-TEAM", "from": "class:coordinator", "to": "class:lead", "label": "TEAM" },
    { "id": "R-TEAM-OWN", "from": "class:lead", "to": "own-team:class:worker", "label": "TEAM (own workers)" },
    { "id": "R-CROSS", "from": "class:lead", "to": "other-team:class:worker[crossTeamEligible]", "label": "CROSS-TEAM" },
    { "id": "R-DESIGN", "from": ["class:coordinator", "class:lead"], "to": "class:architect", "label": "DESIGNED" },
    { "id": "R-QA", "from": ["class:coordinator", "class:lead"], "to": "class:qa", "label": "QA" }
  ],
  "prohibited": [
    { "id": "P-WORKER-DISPATCH", "rule": "workers and QA hold no agent tool and never dispatch" },
    { "id": "P-LEAD-LEAD", "rule": "a lead never dispatches another lead" },
    { "id": "P-COORD-ARTIFACT", "rule": "the coordinator never authors specialist artifacts" },
    { "id": "P-SESSION-ORCHESTRATION", "rule": "no agent orchestrates through session-creation or cross-session message tools" }
  ]
}
```

## `policy/model-policy.json` (excerpt)

```json
{
  "principle": "Model ids live only in this file. The roster references classes.",
  "classes": {
    "routine":        { "rank": 1, "models": ["<routine model id>"] },
    "complex":        { "rank": 2, "models": ["<strong model id>", "<alternative>"] },
    "architecture":   { "rank": 2, "models": ["<strong model id>"], "effort": "high" },
    "high-assurance": { "rank": 3, "models": ["<strongest model id>"], "effort": "high" }
  },
  "frontmatter": {
    "userInvocableRoles": "no model field",
    "nonUserInvocableRoles": "model list of the role's default class"
  },
  "compatibility": { "verifiedRuntime": "<runtime version>", "verifiedAt": "<date>" }
}
```

## `capabilities/tool-profiles.json` (excerpt)

```json
{
  "builtin": {
    "core.read": ["read", "grep", "glob"],
    "core.edit": ["edit"],
    "core.exec": ["execute"],
    "core.delegate": ["agent"]
  },
  "mcp": {
    "docs":        { "server": "docs",   "tools": ["search_docs", "fetch_doc"] },
    "issues.read": { "server": "issues", "tools": ["list_issues", "get_issue"] },
    "issues.write": { "server": "issues", "tools": ["create_issue", "update_issue"] }
  }
}
```

## `capabilities/mcp-catalog.json` (one server)

```json
{
  "servers": {
    "issues": {
      "provisioning": "workspace",
      "namespace": { "default": "issues", "legacy": ["issue-tracker-mcp"] },
      "tools": [
        { "name": "list_issues",  "effect": "read" },
        { "name": "get_issue",    "effect": "read" },
        { "name": "create_issue", "effect": "write" },
        { "name": "update_issue", "effect": "overwrite" },
        { "name": "delete_issue", "effect": "delete", "token": "DELETE", "targetKeys": ["projectId", "issueId"] }
      ]
    }
  }
}
```

`legacy` lists names the server used to register under. The validator rejects a grant that uses one, because it resolves to nothing.
