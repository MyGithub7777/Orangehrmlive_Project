# Orangehrmlive_Project

Playwright BDD automation using TypeScript, Page Object Model, and test-scoped fixtures. Roadmap 1 targets the reference's SauceDemo login flows, despite the repository name.

## Prerequisites

- Node.js 26 and npm (validated with Node 26.13.1 and npm 11.20.0).
- VS Code with Playwright and Gherkin/Cucumber extensions recommended.
- Network access to SauceDemo and, during installation, npm and Playwright browser downloads.

## Local setup

Run from the repository root:

```powershell
npm ci
npx playwright install chromium
```

Create a local `.env` using the reference's SauceDemo demo credentials:

```dotenv
BASE_URL=https://www.saucedemo.com/
SAUCE_USERNAME=standard_user
SAUCE_PASSWORD=<SauceDemo demo password from docs/reference/Roadmap-1-Reference.md>
```

Replace the password placeholder before running. Use `SAUCE_USERNAME` rather than Windows' existing `USERNAME` variable. `.env` is ignored by Git; do not commit credentials or print them in logs.

## Validate and run

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

Regenerate with `npx bddgen` after changing features, steps, or fixture wiring. Test discovery should list three scenarios: valid login, invalid credentials, and locked-out user. Chromium runs headed, so a desktop session is required. Stop the report server with Ctrl+C when finished.

The HTML report is generated under `reports/html-report`. Failure screenshots and retained traces are attached to failed tests under `test-results`; view a trace with `npx playwright show-trace <path-to-trace.zip>`. Reports, generated tests, browser artifacts, dependencies, and `.env` are ignored by Git. A restricted Codex shell may require access to the normal installed Playwright browser cache to execute tests.

## Framework structure

| File | Responsibility |
| --- | --- |
| `features/login.feature` | Three Gherkin login scenarios |
| `src/pages/LoginPage.ts` | Private locators, browser actions, and locator getters |
| `src/step-definitions/loginSteps.ts` | Fixture-based step registrations, credentials, and assertions |
| `src/config/fixtures.ts` | A separate LoginPage instance for each scenario's Playwright page; exports the custom test and BDD functions |
| `playwright.config.ts` | BDD discovery, browser, environment loading, timeouts, and reporting |
| `tsconfig.json` | Strict TypeScript checks |

Fixtures supply dependencies; login stays an explicit scenario action. Assertions remain in step definitions. Hooks, utilities, and test-data folders are reserved for later work.

See the [implementation roadmap and validation progress](docs/roadmaps/Roadmap-1-Framework-Development.md) and [reference](docs/reference/Roadmap-1-Reference.md). Roadmaps 2 and 3 are outside this implementation.

## Validation status

Roadmap 1 Phases 1 and 2 are complete. On 11 December 2026, TypeScript checking and BDD generation passed, and all three fixture-based Chromium scenarios passed in 9.8 seconds. The generated HTML report served successfully. No unresolved framework failures remain; SauceDemo availability and valid local demo credentials are required for future runs.
