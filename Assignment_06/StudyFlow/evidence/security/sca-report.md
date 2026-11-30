# SCA — Software Composition Analysis

## Dependency Classification

[package.json](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/package.json:1) has no runtime `dependencies`. Its only dependency is:

- `@playwright/test` — development dependency
- Version range: `^1.65.1`

The package is used for browser testing, not application runtime behavior.

## Lockfile Evidence

[package-lock.json](/D:/KBTU/SE/Software-Engineering/Assignment_06/StudyFlow/code-based/package-lock.json:1) uses lockfile v3 and records:

- `@playwright/test@1.65.1` — `dev: true`
- `playwright@1.65.1` — `dev: true`
- `playwright-core@1.65.1` — `dev: true`

No production package entries are present.

## Actual `npm audit`

Command:

```powershell
npm.cmd audit --audit-level=low
```

Actual output:

```text
found 0 vulnerabilities
```

Complete captured output: [npm-audit.txt](npm-audit.txt).

## Actual `npm ls --all`

Command:

```powershell
npm.cmd ls --all
```

Actual tree:

```text
studyflow@0.1.0
`-- @playwright/test@1.65.1
    `-- playwright@1.65.1
        `-- playwright-core@1.65.1
```

Complete captured output: [dependency-tree.txt](dependency-tree.txt).

## Assessment

- **Confirmed:** 0 npm-audit vulnerabilities.
- **Confirmed:** Playwright and transitive packages are development-only.
- **Confirmed:** The application source itself has no runtime package dependency.
- **No automatic fixes:** `npm audit fix` was not run and dependencies were not upgraded.

## Limitations

1. `npm audit` reflects npm's advisory database at audit time and cannot prove absence of all vulnerabilities.
2. Chromium binaries downloaded outside the npm package tree are not inventory items of `npm ls --all`.
3. The audit does not assess application source or the low-code export.
4. Browser and package results should be rerun after dependency or lockfile updates.
