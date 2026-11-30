# StudyFlow — Assignment 06

**Student:** Kim Alina
**Student ID:** 24B031051
**Group:** Tuesday, 13:00-16:00
**Repository:** [4eRtIk456/Software-Engineering](https://github.com/4eRtIk456/Software-Engineering)

## Application overview

StudyFlow is a session-only student task tracker for creating academic tasks and calculating a priority from the number of days remaining until the deadline.

It accepts a task title, subject, and deadline, validates trimmed input, calculates one of four priorities, and displays the task in an in-memory list.

## Feature contract

The complete contract is in [requirements.md](requirements.md).

- Valid task title: 1–100 characters after trimming.
- Valid subject: 1–50 characters after trimming.
- Valid deadline: a whole ASCII-digit number from 0–365 inclusive.
- Priority: 0–1 Urgent, 2–3 High, 4–7 Medium, 8–365 Low.
- Invalid input displays an error without changing existing tasks.
- Repeated valid submissions append separate tasks.
- User text is displayed literally.
- Authentication, persistence, editing, deletion, notifications, and external services are out of scope.

## Architecture

- `code-based/index.html`: accessible form and task output.
- `code-based/style.css`: visual design.
- `code-based/logic.js`: validation, priority calculation, and in-memory mutation.
- `code-based/app.js`: form handling and safe DOM rendering.
- `code-based/tests.js`: 23 Node unit tests.
- `code-based/browser-tests/`: 5 existing browser regressions and 19 common acceptance cases.
- `low-code/StudyFlow_LowCode.aia`: MIT App Inventor export.

## Code-based run instructions

Open a terminal in this directory:

```powershell
cd code-based
python -m http.server 8000
```

Open `http://localhost:8000`.

For unit tests:

```powershell
npm.cmd test
```

For existing Playwright browser regressions:

```powershell
npm.cmd run test:browser
```

For the 19 common acceptance cases:

```powershell
npm.cmd run test:common
```

Chromium installation:

```powershell
npx playwright install chromium
```

## Low-code import instructions

In MIT App Inventor:

1. Open Projects.
2. Import project (.aia) from my computer.
3. Select `low-code/StudyFlow_LowCode.aia`.

The low-code implementation is not runtime-verified. The documented Test in Web Beta could not render labels, button text, and the task list correctly.

## Actual test results

- 23 Node unit tests: 23 passed, 0 failed.
- 5 existing Playwright browser regressions: 5 passed, 0 failed.
- 19 common acceptance cases: 19 passed, 0 failed in Chromium.
- npm audit: 0 vulnerabilities.
- Low-code runtime acceptance tests: not executed or passed.

These suites are separate and should not be summed as 47 unique tests.

## Security summary

No confirmed code-based application vulnerability was found. User text is rendered with `textContent`; no unsafe HTML sink was found. Invalid submissions preserve state, and Chromium tests confirmed literal HTML-like rendering. Playwright is development-only. Full details are in [evidence/security/security-summary.md](evidence/security/security-summary.md).

## Evidence

- [Common tests](evidence/common-tests.md)
- [Implementation comparison](evidence/comparison.md)
- [Final engineering decision](evidence/final-decision.md)
- [AI use record](evidence/ai-use-record.md)
- [Agentic review](evidence/agentic-review/remediation.md)
- [Security assessment](evidence/security/security-summary.md)
- [Security checklist](evidence/security/security-checklist.md)

## Known limitations

- Chromium-only browser evidence.
- Low-code Web Preview and Companion runtime testing remains incomplete.
- No external deployment or backend was scanned.
- Retrospective development-time estimates are not precise measurements.
- No authentication or persistent storage is implemented by design.

## Release decision

**Code-based:** release candidate with actual unit and Chromium browser evidence.
**Low-code:** not runtime-released or counted as passed until the 19 common cases are executed successfully.
