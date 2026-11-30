# StudyFlow — Assignment 06
Student: Kim Alina | ID: 24B031051 | Group: pending
Repository: https://github.com/4eRtIk456/Software-Engineering
AI assistant: ChatGPT (GPT-6.2), 2026-11-30.

## Run on Windows
Open this folder in VS Code. In its terminal run `cd code-based`, then `python -m http.server 8000`. Open http://localhost:8000 in a browser. Stop with Ctrl+C. For tests run `npm.cmd test` from code-based (Node.js required). No npm dependencies are required.

## Test instructions

Run the Node.js unit test suite from `code-based`:

```powershell
npm.cmd test
```

The suite covers validation, priority transitions, repeated submissions, invalid-state preservation, and boundary values.

Browser tests use Playwright and a local static web server. Run them from `code-based`:

```powershell
npm.cmd run test:browser
```

Playwright's Chromium browser must be installed locally:

```powershell
npx playwright install chromium
```

Actual verification: 23 Node tests pass and 5 Chromium browser tests pass.

## Status
Initial code implementation and automated logic tests supplied. Chromium browser checks and independent review are now available through the Playwright suite. Low-code implementation, screenshots, and measured comparison remain outside the code-based implementation. The student must independently inspect and approve the work. See requirements.md for the contract.
