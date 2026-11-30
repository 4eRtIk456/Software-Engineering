# StudyFlow Final Engineering Decision

## Confirmed Findings

- Title and subject trimming and length validation match the acceptance contract.
- Deadline validation rejects negative, fractional, non-ASCII-digit, empty, and >365 values.
- Priority thresholds and repeated submissions were verified.
- Invalid submissions preserve the existing task list and counters.
- Chromium tests confirmed HTML-like text is rendered literally and no injected element or handler state is created.
- `npm audit` reported 0 vulnerabilities.
- Playwright is development-only and the application has no runtime package dependency.

## Implemented Fixes

- Added exact title/subject boundary tests and normalized whitespace coverage.
- Added field-specific `aria-invalid` state and `aria-describedby` associations.
- Added visible title, subject, and deadline guidance.
- Preserved `role="alert"`.
- Formatted HTML, CSS, and JavaScript for maintainability.
- Added Playwright browser regressions and 19 common acceptance cases.
- Added `.gitignore` rules and package-lock evidence.
- Added threat-model, SAST, DAST, SCA, agent-security, checklist, and summary documentation.

## Rejected AI Recommendations

- **Native `type="number"` for the deadline:** rejected because it could alter existing text-validation behavior across browsers; custom validation was retained.
- **`maxlength` attributes:** rejected because they could silently constrain input and interfere with explicit validation feedback.
- **Confirmed DOM-XSS finding:** rejected from the earlier review because source uses `textContent`; browser tests were added instead of an unnecessary source redesign.

## Remaining Limitations

- Low-code runtime testing remains incomplete due to Web Preview rendering failures.
- Browser evidence is Chromium-only.
- Development times are retrospective student estimates, not precise measurements.
- No external deployment, mobile runtime, or backend was scanned.
- Security and advisory evidence are point-in-time.

## Residual Security Risks

- No CSP was declared.
- The local development server must remain loopback-only.
- Future dependency changes require another lockfile and npm audit review.
- Low-code permissions, sharing, storage, and external services remain unverified.
- Agent prompts and repository files may contain prompt-injection content or secrets and require human review.

## Release Decisions

### Code-based implementation

**Decision:** Release candidate.

The code-based implementation is suitable for the assignment scope based on passing unit, browser, and common acceptance evidence. It should remain local/session-only and should not be presented as a server-side security boundary.

### Low-code implementation

**Decision:** Do not mark released or runtime-verified.

The `.aia` and screenshots are retained evidence, and visual implementation is documented, but the Web Preview rendering failure prevents acceptance testing. It should not be counted as passing runtime tests.

## Overall Engineering Recommendation

Use the code-based implementation as the primary implementation for the current assignment. The low-code implementation remains a comparison implementation and should be retained only as an incomplete alternative until MIT App Inventor runtime testing succeeds.

## Prioritized Future Improvement

Complete low-code runtime testing on a mobile/Companion environment or a functioning preview, then execute the same 19 common cases and document actual pass/fail counts.

## Draft Reflection (150–200 words)

AI assistance was useful for identifying test gaps, formatting source, generating repeatable Playwright cases, and organizing evidence. It also accelerated the review by producing a checklist of exact source locations and potential areas of concern. However, not every AI recommendation was correct or appropriate for this assignment. Converting the deadline field to a native number input could have changed browser behavior and bypassed the intentionally explicit text-based contract. Adding `maxlength` could have silently prevented users from receiving validation feedback. The initial concern about DOM-based XSS was not confirmed because the implementation uses textContent rather than HTML injection sinks.

Human review was necessary to accept or reject each suggestion. The final implementation preserved the feature scope and established which findings were confirmed, possible, or unsupported. Executed Node, Playwright, npm audit, and git checks provided reproducible evidence instead of assumptions. Static inspection of the low-code export was not treated as successful runtime testing. Overall, AI was most effective as an evidence-producing assistant when its output was verified by tests and clearly separated from unverified claims.
