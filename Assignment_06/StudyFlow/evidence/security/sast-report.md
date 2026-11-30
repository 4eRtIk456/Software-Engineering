# SAST — Static Application Security Testing

## Method

Manual source inspection of the code-based implementation and tests. No external scanners or external systems were used.

## Confirmed Safe Controls

### DOM-based XSS and unsafe HTML rendering

User-controlled title text is assigned through `textContent` in [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:32). Subject text is also assigned through `textContent` in [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:35). The DOM nodes are created with `createElement` and `append`; this source contains no HTML parsing sink in [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:30).

No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, or `new Function` usage was found in the application source search.

**Classification:** Confirmed mitigation; no source-level DOM-XSS defect confirmed.

### Injection risks

The HTML-like input test uses an image with an `onerror` string in [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:60). Subject HTML-like text is also tested as literal text at [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:61).

No SQL, shell, template, URL, or JavaScript execution sinks are present in the application source.

**Classification:** No confirmed injection sink.

### Input validation

Title and subject are trimmed before length checks in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:2). Title length uses `> 100` in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:6), and subject uses `> 50` in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:13). Deadline validation requires only ASCII digits and rejects values above 365 in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:19).

Invalid input is returned before mutation in [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:38). The browser also clears/replaces field state based on the relevant field in [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:12).

**Classification:** Confirmed input validation controls.

### Unsafe JavaScript functions

No unsafe HTML or code execution API was found in the application source. `textContent`, `createElement`, `setAttribute`, `append`, and `reset` are used at [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:32).

**Classification:** No confirmed unsafe function usage.

### Hardcoded credentials or secrets

No credential, API key, token, password, or secret assignment was found in the reviewed application and test source.

**Classification:** No confirmed secret. This is not a claim that arbitrary future repository contents are secret-free.

### External network requests

The application source performs no `fetch`, `XMLHttpRequest`, WebSocket, or external URL call. The README points to a local static server, and Playwright is configured with loopback URL `127.0.0.1:4173` in [playwright.config.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/playwright.config.js:9).

**Classification:** No application external network integration confirmed.

### Error handling

Validation errors are stored in `result.error` and written to the alert region with `textContent` in [app.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/app.js:11). Invalid submission returns without DOM insertion or state mutation. This is confirmed by [logic.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/logic.js:38) and browser test evidence in [studyflow.spec.js](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/browser-tests/studyflow.spec.js:39).

**Classification:** Confirmed failure handling for the tested paths.

## Potential Risks / Unverified Assumptions

1. No Content Security Policy is declared. This is defense-in-depth only; no unsafe sink was confirmed.
2. Browser-only validation is not a server security boundary because the application has no server-side API.
3. `.aia` contents may contain platform components not visible in code-based source. The safe archive inventory and low-code report do not claim source-to-runtime equivalence.
