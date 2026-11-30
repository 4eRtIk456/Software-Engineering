# StudyFlow Common Test Suite

## Scope and Execution

The 19 CT cases were executed against the code-based StudyFlow implementation using Playwright and Chromium through the existing local test server.

- Command: `npx playwright test browser-tests/common.spec.js`
- Actual result: 19 passed, 0 failed
- Browser: Chromium
- Server: `http://127.0.0.1:4173`
- Actual output: [common-tests-output.txt](common-tests-output.txt)

The low-code implementation was not executed. Static inspection and screenshots are recorded as `Not verified`, not as passes.

## Common Test Matrix

| ID | Input / action | Code-based actual result | Low-code result |
|---|---|---|---|
| CT01 | Deadline 0, valid title and subject | Passed — Urgent; state/counter checked | Not verified |
| CT02 | Deadline 1 | Passed — Urgent | Not verified |
| CT03 | Deadline 2 | Passed — High | Not verified |
| CT04 | Deadline 3 | Passed — High | Not verified |
| CT05 | Deadline 4 | Passed — Medium | Not verified |
| CT06 | Deadline 7 | Passed — Medium | Not verified |
| CT07 | Deadline 8 | Passed — Low | Not verified |
| CT08 | Deadline 365 | Passed — Low | Not verified |
| CT09 | Deadline 366 | Passed — validation error; task count/counters unchanged | Not verified |
| CT10 | Deadline -1 | Passed — validation error; task count/counters unchanged | Not verified |
| CT11 | Deadline 2.5 | Passed — validation error; task count/counters unchanged | Not verified |
| CT12 | Deadline abc | Passed — validation error; task count/counters unchanged | Not verified |
| CT13 | Empty title | Passed — validation error; task count/counters unchanged | Not verified |
| CT14 | Empty subject | Passed — validation error; task count/counters unchanged | Not verified |
| CT15 | Title length 101 | Passed — validation error; task count/counters unchanged | Not verified |
| CT16 | Subject length 51 | Passed — validation error; task count/counters unchanged | Not verified |
| CT17 | Title 100 characters; subject 50 characters | Passed — valid Low task | Not verified |
| CT18 | Repeated identical valid submissions | Passed — two appended tasks | Not verified |
| CT19 | HTML-like title and subject | Passed — literal text; no injected nodes or handler state | Not verified |

## Invalid Submission Evidence

The Playwright suite creates an existing task before each invalid CT09–CT16 case, snapshots task count and total/urgent counters, submits the invalid case, and compares the snapshot. All eight invalid cases passed.

Relevant implementation:

- Validation order and length/range rules: [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:1)
- Mutation occurs only after validation: [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:37)
- Browser assertions: [common.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/common.spec.js:56)

## Test Suite Distinction

- **Unit tests:** 23 Node tests passed.
- **Existing browser regressions:** 5 Playwright tests passed.
- **Common acceptance tests:** 19 Playwright cases passed against the code-based implementation.

These are distinct suites and should not be summed as 47 unique application checks.
