# StudyFlow Implementation Comparison

## Scope

This comparison uses actual code-based test evidence and the low-code implementation/export plus its documented Web Preview limitation. Development time values below are retrospective student estimates, not precise measurements.

## Development-Time Estimates

| Stage | Code-based | Low-code |
|---|---:|---:|
| Setup | 30 min | 60 min |
| Implementation | 30 min | 30 min |
| Debugging | 45 min | 60 min |
| Testing | 20 min | 20 min |
| Total | 125 min | 170 min |

These values are retrospective student estimates. The code-based approach required approximately 45 fewer minutes, representing a 26.5% reduction relative to the low-code estimate. The low-code testing time includes attempted Web Preview execution and troubleshooting, not successful completion of acceptance tests.

## Comparison

| Area | Code-based | Low-code |
|---|---|---|
| Setup time | 30 min estimate | 60 min estimate |
| Implementation time | 30 min estimate | 30 min estimate |
| Debugging time | 45 min estimate | 60 min estimate |
| Testing time | 20 min estimate | 20 min estimate; Web Preview troubleshooting only |
| Actual test pass counts | 23 Node unit tests passed; 5 existing browser regressions passed; 19 common acceptance cases passed | 0 runtime acceptance cases passed; low-code runtime testing not verified |
| Customization | Direct HTML/CSS/JavaScript control | Designer and visual blocks; platform-constrained |
| Maintainability | Readable source, function boundaries, automated tests | Visual blocks and `.aia` export; less convenient source diff review |
| Security controls | Length/range validation, `textContent`, no unsafe HTML sink confirmed, loopback Playwright server | README states visual validation and in-memory storage; runtime controls unverified |
| Portability | Runs in standard browser plus local static server | MIT App Inventor export/platform account and runtime prerequisites |
| Version control | Plain text files and lockfile are directly diffable | `.aia` archive plus screenshots; source review is less direct |
| Cost | No paid dependency identified | No paid subscription purchased |
| Platform limitations | Chromium-only browser evidence; no server-side/backend feature | Test in Web Beta failed to render labels, button text, and task list |

## Security Comparison

The code-based implementation has source-level evidence for safe text rendering, validation, and in-memory state behavior. Chromium tests confirmed HTML-like input remained literal and no injected element or handler state was created. `npm audit` reported 0 vulnerabilities.

The low-code implementation has documented visual validation and in-memory storage, but no runtime acceptance tests or security evidence can currently confirm its behavior.

## Recommendation

**Recommend the code-based implementation for the current release decision.**

Reasons supported by actual evidence:

- 23 unit tests, 5 existing browser tests, and 19 common acceptance cases passed in Chromium.
- Source and tests are inspectable and diffable.
- Literal text rendering and invalid-state preservation were dynamically verified.
- The retrospective estimate recorded 45 fewer development minutes than low-code.
- The low-code implementation remains blocked by the Web Preview rendering issue.

Low-code remains a viable platform alternative if runtime testing can be completed and evidence matches the acceptance contract.
