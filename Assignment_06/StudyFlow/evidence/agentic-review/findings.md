# Independent Evaluation of AI Code Review

**Project:** StudyFlow — Smart Student Task Tracker  
**Assignment:** Software Engineering Assignment #06  
**Student:** Kim Alina  
**Student ID:** 24B031051  
**Review date:** November 30, 2026  
**AI tools:** GitHub Copilot and ChatGPT (GPT-6.2)  
**Review mode:** Read-only

## 1. Baseline results

The AI coding assistant inspected the implementation, documentation, validation logic, rendering mechanism, and automated tests. The existing test suite reported 19 passed tests and 0 failed tests. No violation of the core functional acceptance criteria was confirmed.

## 2. Candidate findings

| ID | Finding | Classification | Engineering decision |
|---|---|---|---|
| SF-01 | Missing automated browser tests | Confirmed | Add browser regression tests. |
| SF-02 | Potential DOM-based XSS | Unsupported as a vulnerability | Retain textContent and verify safe rendering through browser tests. |
| SF-03 | Missing exact maximum-length tests | Confirmed | Add tests for 100-character titles and 50-character subjects. |
| SF-04 | Missing native numeric constraints | Plausible / unverified | Retain text input and strict custom validation. |
| SF-05 | Missing maxlength attributes | Plausible / unverified | Provide visible length guidance without silently truncating user input. |
| SF-06 | Missing accessible error associations | Confirmed | Add accessible error descriptions and invalid-field indicators. |
| SF-07 | Dense source formatting | Confirmed | Format source files without changing business rules. |

## 3. Independent engineering decisions

Not all AI recommendations were accepted. Replacing the deadline field with a native number input may introduce inconsistent handling of numeric representations across browsers. The existing text-based validation provides explicit and predictable behavior.

Adding maxlength attributes may prevent users from submitting invalid boundary values and receiving the required validation feedback. It may also conflict with validation after trimming. Visible input guidance is therefore preferred.

The potential XSS concern was rejected as a confirmed vulnerability because the implementation renders user-controlled content using textContent rather than interpreting it as HTML. A browser regression test is still appropriate to verify this behavior.

## 4. Approved remediation plan

- Expand automated boundary test coverage.
- Add browser-level regression tests.
- Improve accessible validation feedback.
- Add visible input constraints and guidance.
- Improve source formatting and maintainability.
- Preserve the original feature contract and priority thresholds.

## 5. Verification status

The baseline review reported 19 passing tests. Remediation results must be recorded separately after implementation and execution of the updated test suite.

The findings above represent an evaluation of the AI review evidence. Final approval requires inspection of the actual changes and reproducible verification.