# Roadmap 1 — Framework Development

Reference: [Roadmap-1-Reference.md](../reference/Roadmap-1-Reference.md)

Status: Roadmap 1 complete. Phases 1 and 2 are implemented and validated. Later roadmaps have not started.

## Implementation progress — 11 December 2026

| Step | Status | Validation evidence |
| --- | --- | --- |
| 1 — Prerequisites | Complete | Node.js v26.13.1 and npm 11.20.0 run successfully. VS Code is installed with Playwright 1.1.19 and Cucumber 1.12.1 extensions; TypeScript support is built in. Node 26 is supported by the [current Playwright requirements](https://playwright.dev/docs/intro#system-requirements). Extension inventory was confirmed on disk after the CLI reported a restricted log-directory write. |
| 2 — Initialize Playwright | Complete | `npm init playwright@latest -- --quiet --lang TypeScript` created root configuration, manifest, lockfile, and starter test. `npx playwright --version` reports 1.66.0. Required folders exist; `git check-ignore` confirms all seven planned exclusions; README and references are preserved. Initializer browser downloads continue in the background and must finish before Step 8. |
| 3 — Dependencies and environment | Complete | `npm install -D playwright-bdd typescript @types/node` and `npm install dotenv` succeeded with zero audit vulnerabilities. `npm ls --depth=0`: Playwright 1.66.0, playwright-bdd 9.2.1, TypeScript 7.0.2, Node types 26.6.12, dotenv 18.0.10. Environment presence check passed without displaying values; `.env` and all artifacts are ignored. |
| 4 — TypeScript | Complete | Created reference-aligned `tsconfig.json`; `npx tsc --noEmit` exited 0. |
| 5 — BDD runner | Complete | Central config now uses the reference BDD globs, Chromium, dotenv, timeouts, headed mode, failure evidence, and HTML report path. `npx tsc --noEmit` exited 0. Confirmed initializer-generated `tests/example.spec.ts` and removed that file only. |
| 6 — First feature | Complete | Created the exact reference smoke scenario. Parsed it using the installed Gherkin parser: one scenario, four steps; text matches the Step 7 registrations. |
| 7 — POM and steps | Complete | Created reference-aligned POM and direct-construction step definitions. `npx tsc --noEmit`, `npx bddgen`, and `npx playwright test --list` exited 0; exactly one Chromium scenario is discovered with no missing or duplicate steps. |
| 8 — First execution | Complete | Browser initialization finished successfully. First sandbox run failed because its cache differs from the installed browser location; rerun with normal browser-cache access passed: 1/1 Chromium smoke test (32.9s total; Products assertion passed). The `show-report` CLI served the configured HTML report with HTTP 200 and embedded report data; temporary verification server stopped. |
| 9 — Additional scenarios | Complete | Added invalid and locked-out scenarios and their credential/error steps. `npx tsc --noEmit`, `npx bddgen`, and discovery passed (exactly three scenarios). Chromium execution: **3 passed in 7.0s**; `.last-run.json` reports passed with no failed tests. Final HTML report served with HTTP 200; verification server stopped. All seven secret/artifact exclusions remain effective. Repeated POM creation remains intentionally in steps for Phase 2 to refactor. |
| 10 — Custom fixture | Complete | Created typed, test-scoped `loginPage` fixture and migrated every step to its exported BDD functions. `npx tsc --noEmit`, `npx bddgen`, and `npx playwright test --list` exited 0; exactly three scenarios discovered. Generated tests import the custom test instance and inject loginPage. Source inspection confirms POM construction occurs only in the fixture, with no old registrations or automatic login. |
| 11 — Validation and closure | Complete | Repeated `npx tsc --noEmit` and `npx bddgen` successfully after Step 10. Fixture-based Chromium suite: **3 passed in 9.8s** (valid, invalid, locked-out). `.last-run.json` reports passed with no failed tests. HTML report CLI served HTTP 200 with embedded report data; temporary server stopped. Failure screenshot/trace policies remain configured; no failure artifacts were needed. All seven exclusions are effective and none of those paths are tracked. README now documents prerequisites, local setup, environment variables, fixture responsibilities, and all validation/report commands. No unresolved framework failures. |

Roadmap 1 handoff: run `npx tsc --noEmit`, `npx bddgen`, then `npx playwright test --project=chromium` from the root. View results with `npx playwright show-report reports/html-report`. In a restricted Codex shell, test execution required access to the normal installed browser cache; no application-code workaround was added. Each scenario receives its own test-scoped POM around its isolated Playwright page; login is explicit. README setup and execution documentation is complete. Existing unrelated untracked `output/` and `tmp/` directories were preserved. No unresolved framework failures remain.

## Objective and current project

Build a reusable Playwright BDD framework with TypeScript, Page Object Model (POM), and custom fixtures, following the reference's two phases.

Planning baseline: the repository initially contained `README.md` and three documents under `docs/reference/`, without dependencies, configuration, or framework source. Node.js `v26.13.1` and npm `11.20.0` were available. The progress table above records the implemented framework and validation; existing reference documents have been preserved.

Use `E:\Orangehrmlive_Project` as the project root; do not create the reference's example nested project. Although the repository is named Orangehrmlive_Project, Roadmap 1 explicitly uses SauceDemo. Keep that application, its credentials variable names, and its scenario text for this roadmap. An OrangeHRM application adaptation requires a separate scope decision before implementation.

Commands below run in PowerShell from the repository root. Actual execution and validation results are recorded in the progress table above.

## Phase 1 — Basic framework setup

### Step 1 — Verify prerequisites

- Check Node.js, npm, Visual Studio Code, the Playwright extension, and a Gherkin-supporting extension.
- During setup, confirm the installed Node.js version is supported by the selected Playwright version; use a supported Node.js LTS release if necessary.
- Required files: none.

```powershell
node --version
npm --version
```

Validation: both commands succeed; the editor can recognize TypeScript and Gherkin files.

### Step 2 — Initialize Playwright in the existing repository

```powershell
npm init playwright@latest
```

Choose TypeScript and browser installation. Keep configuration at the root. CI setup is outside this roadmap; preserve existing README and docs. Keep any generated starter examples only until Step 5 switches discovery to BDD tests.

Create the implementation folders:

```powershell
New-Item -ItemType Directory -Force -Path features,src/pages,src/step-definitions,src/hooks,src/utils,src/config,test-data,reports,screenshots | Out-Null
```

Required files: `package.json`, `package-lock.json`, `playwright.config.ts`, `.gitignore`. If browser installation was skipped, run `npx playwright install`.

Configure `.gitignore` to exclude:

```gitignore
node_modules/
.env
reports/
screenshots/
test-results/
playwright-report/
.features-gen/
```

Validation: `npx playwright --version` succeeds; required files and folders exist; existing documents are intact. Empty reserved folders do not need placeholder code.

### Step 3 — Install dependencies and configure environment variables

```powershell
npm install -D playwright-bdd
npm install dotenv
npm install -D typescript @types/node
```

Playwright initialization supplies `@playwright/test`. Keep `package-lock.json` for reproducible installations.

Create root `.env` locally, using the reference's demo values:

```dotenv
BASE_URL=https://www.saucedemo.com/
SAUCE_USERNAME=standard_user
SAUCE_PASSWORD=secret_sauce
```

Use `SAUCE_USERNAME`, because Windows can already define `USERNAME`. Do not commit `.env` or print passwords.

Required files: update `package.json` and `package-lock.json`; create `.env`.

```powershell
npm ls --depth=0
git check-ignore .env node_modules/ reports/ screenshots/ test-results/ playwright-report/ .features-gen/
```

Validation: dependencies resolve without missing or invalid packages, and Git ignores all listed paths.

### Step 4 — Configure TypeScript

Create `tsconfig.json` using the reference settings:

- `target: ES2022`, `module: ESNext`, `moduleResolution: Bundler`.
- Enable `strict`, `esModuleInterop`, `resolveJsonModule`, `skipLibCheck`, and `noEmit`; set `types: ["node"]`.
- Include `src/**/*.ts` and `playwright.config.ts`.
- Exclude `node_modules`, `.features-gen`, `reports`, and `test-results`.

```powershell
npx tsc --noEmit
```

Validation: type checking succeeds. Restart VS Code's TypeScript server only if editor diagnostics remain stale after the command succeeds.

### Step 5 — Configure the Playwright BDD runner

Update root `playwright.config.ts`:

- Load `dotenv/config` and use `defineBddConfig` from `playwright-bdd`.
- Discover `features/**/*.feature` and `src/step-definitions/**/*.ts`; assign its returned path to Playwright `testDir`.
- Use `BASE_URL`, with `https://www.saucedemo.com/` as the fallback.
- Configure Chromium with `Desktop Chrome`, a 30-second test timeout, and a 10-second assertion timeout.
- Match the reference: `headless: false`, screenshots only on failure, traces retained on failure.
- Configure list reporting and HTML reporting to `reports/html-report`, with automatic opening disabled.
- Use Playwright as the runner; no separate Cucumber runner is required.

Remove only generated starter tests under `tests/` (and `tests-examples/` if created) after confirming they are scaffolding. Preserve any user-created files. BDD-generated tests become the runner's test source.

```powershell
npx tsc --noEmit
```

Validation: configuration type-checks, BDD paths match the planned structure, and starter tests are no longer used. Validate BDD discovery after Step 7 supplies the first feature and steps.

### Step 6 — Create the first feature

Create `features/login.feature` with the reference's exact scenario text:

```gherkin
Feature: SauceDemo Login Functionality

  @smoke
  Scenario: Login with valid credentials
    Given user navigates to SauceDemo login page
    When user enters valid username and password
    And user clicks on login button
    Then user should see the products page
```

Validation: Gherkin syntax is recognized and the four step texts match the implementations planned in Step 7.

### Step 7 — Implement the first POM and step definitions

Create `src/pages/LoginPage.ts`:

- Accept the scenario's Playwright `Page` in the constructor.
- Keep private snake_case locators: `username_input`, `password_input`, `login_button`, `products_title`, and `error_message`.
- Use the reference selectors: `#user-name`, `#password`, `#login-button`, `.title`, and `[data-test="error"]`.
- Add `navigate()`, `enterUsernameInInput(username)`, `enterPasswordInInput(password)`, and `clickOnLogin()`; each method performs one browser action.
- Expose `getProductsTitle()` and `getErrorMessage()` returning `Locator`. Keep assertions in steps.

Create `src/step-definitions/loginSteps.ts`:

- Register steps with `createBdd()` and create a `LoginPage` directly inside each step using its built-in `page` fixture.
- Read `SAUCE_USERNAME` and `SAUCE_PASSWORD`; fail clearly if either is missing.
- Call the separate input and click methods; assert the title with `toHaveText('Products')`.

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
```

Validation: type checking and generation succeed, no steps are missing or duplicated, and exactly one Chromium scenario is discovered.

### Step 8 — Execute the first scenario

```powershell
npx bddgen
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

Required files: no additional authored files; execution generates ignored `.features-gen/`, `test-results/`, and report artifacts.

Validation: the valid login passes, SauceDemo reaches Products, and the configured HTML report shows the result. Report actual execution evidence; an expected result alone is not a pass.

### Step 9 — Add invalid and locked-out login scenarios

Extend `features/login.feature` with the reference's two `@regression` scenarios:

- Invalid credentials: reuse navigation and login click steps; add `user enters invalid username and password` and `user should see an error message`.
- Locked-out user: reuse navigation and login click steps; add `user enters locked out user credentials` and `user should see locked out error message`.

Update `src/step-definitions/loginSteps.ts` with dedicated credential steps and Then assertions. Use deliberately invalid demo credentials and the SauceDemo `locked_out_user` account with its demo password. Reuse the existing POM input methods and getters. Assert invalid-login error visibility and the specific locked-out error text (`Epic sadface: Sorry, this user has been locked out.`).

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium
npx playwright show-report reports/html-report
```

Validation: exactly three scenarios are discovered and pass with their intended outcomes. Confirm repeated POM creation is the refactoring target for Phase 2.

## Phase 2 — Fixtures and reusability

### Step 10 — Introduce the custom loginPage fixture

Create `src/config/fixtures.ts`:

- Import `test as base` and `createBdd` from `playwright-bdd`.
- Extend the base test with a typed, test-scoped `loginPage: LoginPage` fixture.
- Construct it using the scenario's `page`, then supply it through `await use(loginPage)`.
- Export the extended `test` and `Given`, `When`, `Then` from `createBdd(test)`.

Update `playwright.config.ts` so BDD `steps` includes both `src/config/fixtures.ts` and `src/step-definitions/**/*.ts`.

Update **all three scenarios'** registrations in `src/step-definitions/loginSteps.ts`: import BDD functions from `../config/fixtures`, receive `loginPage`, and remove direct POM construction and the old `createBdd()` registration. Keep assertions and credential checks in the steps.

The fixture manages POM creation, while the built-in page provides isolation. Login remains an explicit scenario action; do not add automatic login to the fixture.

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
```

Validation: the custom fixture resolves, exactly three scenarios remain discoverable, and no duplicate step registrations or direct `new LoginPage(...)` calls remain in step definitions.

### Step 11 — Validate and close Roadmap 1

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --project=chromium
npx playwright show-report reports/html-report
git status --short
```

Validation:

- All three scenarios pass after the fixture refactor with independent scenario pages and POM instances.
- The report is available under `reports/html-report`; screenshot and trace policies are configured for failures. Inspect them if a failure occurs.
- No credentials, generated tests, dependencies, or execution artifacts appear as files to commit.
- If login fails unexpectedly, check environment loading and variable names without printing passwords, regenerate BDD tests, and rerun affected validation.
- Update `README.md` with prerequisites, local environment setup, generation, execution, type-check, and report commands. Record actual validation outcomes and unresolved issues.

## Expected authored structure

```text
Orangehrmlive_Project/
├── docs/
│   ├── reference/
│   └── roadmaps/
│       └── Roadmap-1-Framework-Development.md
├── features/
│   └── login.feature
├── src/
│   ├── pages/LoginPage.ts
│   ├── step-definitions/loginSteps.ts
│   ├── config/fixtures.ts
│   ├── hooks/                 # reserved
│   └── utils/                 # reserved
├── test-data/                 # reserved
├── .env                       # local, ignored
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

Generated directories (`node_modules/`, `.features-gen/`, `test-results/`, `reports/`, and any screenshots) remain ignored. Reserved empty folders may not appear in Git.

## Completion boundary

Roadmap 1 is complete when the three login scenarios pass through the fixture-based framework, type checking and BDD generation succeed, and setup and execution are documented. Products, Cart, and Checkout POMs, additional fixtures, business-step Backgrounds, and cross-cutting hooks are later extensions. Do not add them or work from Roadmaps 2 and 3 as part of this plan.
