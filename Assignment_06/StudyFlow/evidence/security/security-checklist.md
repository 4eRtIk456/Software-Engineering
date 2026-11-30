# StudyFlow Security Checklist

| Check | Status | Evidence |
|---|---|---|
| DOM-based XSS sink inspection | Pass - no sink confirmed | [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:30), [sast-report.md](sast-report.md) |
| Unsafe HTML rendering | Pass - no unsafe rendering found | [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:32) |
| Injection risk review | Pass - no injection sink confirmed | [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:30), [sast-report.md](sast-report.md) |
| Input length validation | Pass | [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:6) |
| Deadline validation | Pass | [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:19) |
| Invalid state preserved | Pass - browser verified | [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:39) |
| HTML-like input literal | Pass - browser verified | [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:59) |
| No injected elements | Pass - browser verified | [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:59) |
| Validation error recovery | Pass - browser verified | [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:73) |
| Hardcoded secrets | Pass - none found | [sast-report.md](sast-report.md) |
| External application requests | Pass - none found | [sast-report.md](sast-report.md) |
| Production dependencies | Pass - none declared | [package.json](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/package.json:1) |
| Development dependency audit | Pass - 0 vulnerabilities | [npm-audit.txt](npm-audit.txt) |
| Dependency lockfile | Pass - lockfile v3 present | [package-lock.json](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/package-lock.json:1) |
| Dependency install approval | Pass - prior install explicitly approved | [agent-security.md](agent-security.md) |
| Commit/push prohibited action | Pass - none performed | [remediation.md](../agentic-review/remediation.md) |
| Low-code `.aia` available | Pass - inventory performed | [StudyFlow_LowCode.aia](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/low-code/StudyFlow_LowCode.aia) |
| Low-code runtime verification | Not pass - runtime environment failed | [low-code README](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/low-code/README.md:10) |
| Low-code permissions/storage/services | Unverified - no runtime or complete visual logic inspection | [security-summary.md](security-summary.md) |
| Browser coverage beyond Chromium | Not verified | [dast-report.md](dast-report.md) |
| External deployment scan | Not performed | [sast-report.md](sast-report.md) |
