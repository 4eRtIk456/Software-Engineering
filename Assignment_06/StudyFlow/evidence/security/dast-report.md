# DAST — Dynamic Application Security Testing

## Scope

Local Chromium tests only, against `http://127.0.0.1:4173` using the existing Playwright suite.

## Actual Result

The Playwright suite was executed successfully:

- Tests run: 5
- Passed: 5
- Failed: 0
- Browser: Chromium
- Server: local loopback static server

The full actual output is in [browser-tests.txt](browser-tests.txt).

## Security-Related Verifications

### HTML-like input rendered literally

Test evidence: [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:59).

The test submitted an `<img ... onerror=...>` title and `<b>...` subject, then asserted literal title text and literal subject text.

**Actual result:** Passed.

### No injected HTML elements

Test evidence: [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:59).

The browser suite asserted zero `img` and `b` descendants under task rows.

**Actual result:** Passed.

### No injected event handler execution

The test inspected `window.__injected` after rendering HTML-like input.

**Actual result:** Passed; value was undefined.

### Invalid input preserves state

Test evidence: [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:39).

After a valid task existed, the test submitted an empty title and asserted that task count, total counter, and urgent counter remained unchanged.

**Actual result:** Passed.

### Validation and error recovery

The suite verified:

- The title error appears and sets `aria-invalid="true"` in [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:39).
- A later valid submission clears the error and invalid-field indicators.
- A deadline error identifies the deadline field and sets its `aria-invalid` state in [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:73).

**Actual result:** Passed.

## DAST Limitations

- Chromium-only.
- Local test server and test fixture only.
- No external scanner or external target.
- No authentication or network API to test.
- No persistent storage or server-side endpoint to test.
- Browser tests do not replace source review for novel application changes.
