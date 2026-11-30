# StudyFlow Threat Model

## Assessment Scope

The code-based implementation, `requirements.md`, package metadata, Playwright tests, and previous agentic-review evidence were reviewed. The low-code export is assessed separately in this report set.

## Application Assets

1. User-entered task title and subject text.
2. Deadline values and calculated priority.
3. In-memory task list and counters.
4. Browser DOM and form state.
5. Source files, test files, and dependency lock data.
6. Assessment evidence and generated test artifacts.

## Trust Boundaries

1. **User to browser:** User text crosses from form fields into JavaScript.
2. **JavaScript to DOM:** Validated values cross into DOM text nodes and CSS classes.
3. **Application to local test server:** Playwright requests local static files from `127.0.0.1:4173`.
4. **Developer machine to npm registry:** Dependency installation previously crossed the approval and package-resolution boundary.
5. **AI agent to project:** Agent actions are limited by human instructions and human approval for dependency installation.
6. **Low-code export to platform:** `.aia` content crosses from the project archive into MIT App Inventor; this boundary is not runtime-scanned.

## Attack Surfaces

- Three form fields: title, subject, and deadline.
- Browser submit event and in-memory state mutation.
- Dynamically created DOM nodes.
- Static local HTTP server.
- npm package metadata and installed Playwright dependencies.
- `.aia` export archive.
- Agent prompt/tool environment and repository files.

## Potential Threat Actors

- A normal user submitting malicious or malformed text.
- A malicious page or script running in the same browser origin.
- A compromised dependency or package registry supply chain.
- An operator exposing the local static server beyond loopback.
- A prompt-injection file or repository instruction attempting to alter agent behavior.

## Likely Misuse Scenarios

1. HTML-like text is entered to test DOM injection.
2. Oversized title or subject text is submitted.
3. Negative, fractional, empty, or >365 deadline values are submitted.
4. Invalid input is submitted after valid tasks exist.
5. Browser automation or repeated submissions alter state unexpectedly.
6. A package or agent action introduces unintended writes or secrets.

## Existing Security Controls

- Title and subject are trimmed and length checked in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:1).
- Deadline is checked with an ASCII-digit-only regular expression in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:19).
- Invalid input returns before `tasks.push` in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:37).
- User title and subject are assigned with `textContent` in [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:32).
- The Playwright suite verifies literal rendering and absence of injected nodes in [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:59).
- Playwright is the only package dependency and is marked development-only in [package-lock.json](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/package-lock.json:14).
- The static test server is loopback-bound to `127.0.0.1` in [playwright.config.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/playwright.config.js:13).
- `npm audit` reported 0 vulnerabilities.

## Residual Risks

1. **Session-only availability:** tasks disappear on refresh; this is intentional, not a defect.
2. **No CSP:** the static page does not set a Content Security Policy, although no unsafe HTML sink was found.
3. **Third-party supply chain:** Playwright dependencies require ongoing audit and lockfile review.
4. **Local server misuse:** the test server is bound locally, but the README development server uses an unspecified bind address and could expose the page if an operator uses shared hosting or forwards ports.
5. **No authentication:** intentionally out of scope.
6. **Low-code runtime unverified:** visual inspection is not a substitute for runtime testing.
7. **Browser coverage:** Chromium-only; other browsers are untested.
