# AI Agent Security Review

## Scope

This review describes the agent behavior demonstrated in previous StudyFlow evidence and does not assert unobserved private tool behavior.

## Agent Tool Permissions

The agent used file inspection, source editing, test execution, npm tooling, browser tooling, archive inventory, evidence creation, and git diff/status commands.

No commit or push was executed.

## Read-Only Versus Write-Enabled Access

The initial independent review was read-only and inspected source, requirements, tests, and evidence.

Remediation required write-enabled access only inside `Assignment_06/StudyFlow`. Application source was modified for approved remediation. This security assessment creates documentation under `evidence/security` and does not modify application source.

## Human Approval Before Dependency Installation

Playwright installation was initially not performed without approval. The Playwright implementation proceeded only after explicit human approval.

Human approval is an important control against unintended dependency changes.

## Prompt Injection Exposure

Repository files, low-code text, dependency metadata, and prior agent evidence are untrusted inputs to the agent workflow.

Residual risks include:

- Malicious instructions embedded in source comments or documentation.
- Malicious filenames or archive entries.
- Instructions in test artifacts or screenshots.
- Dependency README or package scripts influencing agent behavior.

Controls used:

- Instructions were treated as project context, not higher-priority system authority.
- No external system or secret access was authorized.
- No commit or push was performed.
- Dependency installation was limited to explicit scope and approval.

## Unauthorized Command Execution

The agent performed test, audit, archive inventory, and git commands within the project scope. No destructive command was used. No `npm audit fix`, no dependency upgrade, and no external security scan was run.

Potential risk remains if future tool calls ignore scope boundaries or execute unreviewed repository scripts.

## Secret Disclosure Risks

No credentials or secrets were used or requested. Reports reference only source locations, test counts, package names, and local URLs.

Residual risk:

- Future prompts or files may contain secrets.
- Agent artifacts should be reviewed before sharing outside the project.

## Human Verification Before Commit

No commit was created. The evidence states that human approval is required before committing or pushing.

Git status/diff review provides final human-visible verification of modified files.
