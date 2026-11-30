# StudyFlow AI Use Record

## Scope

This record uses documented prompts, responses, remediation records, test output, and security evidence. Undocumented tool actions are not reconstructed as facts.

## Documented Tools

- GitHub Copilot / Copilot SDK in VS Code
- ChatGPT (GPT-6.2), as listed in existing documentation
- Node.js test runner
- npm
- Playwright and Chromium
- Python local HTTP server
- PowerShell
- Git read-only diff/status commands

## Prompt and Output Summary

### Independent code review

Documented prompt: [review-prompt.md](agentic-review/review-prompt.md)

AI response: [review-response.md](agentic-review/review-response.md)

Use: identified candidate findings SF-01 through SF-07, including browser-test coverage, boundary tests, text rendering, accessibility, and formatting.

Human decisions:

- Reject native number input.
- Reject `maxlength`.
- Retain textContent and verify XSS-safe behavior with browser tests.
- Approve remediation for source, tests, accessibility, and guidance.

### Read-only remediation and browser approval

Remediation record: [remediation.md](agentic-review/remediation.md)

Problems found:

- Boundary tests omitted exact title/subject maximum and minimum values.
- Browser behavior was not automatically tested.
- Validation fields lacked field associations and invalid state.
- HTML/CSS/JavaScript formatting was dense.

Changes:

- Added T20–T23 boundary tests.
- Added field-specific validation metadata and accessibility attributes.
- Added visible input guidance.
- Added Playwright configuration and Chromium browser tests.
- Added package lock and `.gitignore`.

Verification:

- 23 Node tests passed.
- 5 existing Playwright tests passed.
- `git diff --check` passed after formatting.

### Security assessment

Source: [security documentation](security/security-summary.md)

AI output used:

- Threat model
- SAST, DAST, SCA, agent-security, checklist, and summary

Actual verification:

- Chromium Playwright suite: 5 passed.
- npm audit: 0 vulnerabilities.
- npm ls: only Playwright development dependencies.
- `.aia` archive inventory confirmed the documented project structure.

### Human-provided common tests and estimates

Prompt request: execute CT01–CT19 and compare implementation approaches.

Added output:

- Parameterized Playwright common acceptance suite.
- Actual 19-case Chromium execution.
- Retrospective estimates: code-based 125 minutes; low-code 170 minutes.

## Changes Made

AI/remediation activity changed documentation and test/configuration files; application source was modified only in earlier approved remediation tasks. This documentation pass did not modify application source.

## Verification Sources

- [requirements.md](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/requirements.md)
- [unit tests](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/tests.js)
- [Playwright regressions](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js)
- [common tests](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/evidence/common-tests.md)
- [security summary](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/evidence/security/security-summary.md)
- [remediation record](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/evidence/agentic-review/remediation.md)
