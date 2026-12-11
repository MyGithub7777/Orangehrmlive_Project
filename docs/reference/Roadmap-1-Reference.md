Roadmap 1 – Playwright BDD Framework Development
Reference document: docs/reference/Roadmap-1-Reference.md

Objective: Develop a reusable and maintainable Playwright BDD automation framework using TypeScript, Page Object Model and fixtures.

Phase 1 – Basic Framework Setup
1. Prerequisites
Install the tools required for framework development.

Node.js and npm

Visual Studio Code

TypeScript

Playwright VS Code extension

Gherkin-supporting VS Code extension

2. Create a project
Initialize the Playwright project.

bash
npm init playwright@latest
Create the required folder structure.

Configure .gitignore.

Exclude environment secrets, generated tests and execution artifacts.

Example project: SauceDemoPlaywrightBDDFramework. Create it with mkdir SauceDemoPlaywrightBDDFramework, enter it with cd SauceDemoPlaywrightBDDFramework, then initialize Playwright using TypeScript and install browsers.

3. Add dependencies
Install the required framework dependencies.

bash
npm install -D playwright-bdd
npm install dotenv
npm install -D typescript @types/node
Dependency

Purpose

Playwright

Browser automation and test execution

Playwright BDD

Gherkin-based automation

TypeScript

Type-safe development

dotenv

Environment variable management

Node.js types

Node.js TypeScript support

Playwright is already installed during project initialization.

Keep feature files at the project root and implementation code under src/. Add src/config/fixtures.ts in Phase 2.

Project structure at this stage

SauceDemoPlaywrightBDDFramework/
├── features/                 # login.feature added in step 6
├── src/
│   ├── pages/                # LoginPage.ts added in step 7
│   ├── step-definitions/     # loginSteps.ts added in step 7
│   ├── hooks/                # reserved for later
│   ├── utils/                # reserved for later
│   └── config/               # fixtures.ts added in Phase 2
├── test-data/
├── reports/                  # generated reports; ignored by Git
├── screenshots/              # execution artifacts; ignored by Git
├── tests/                    # starter examples from Playwright initialization
├── .gitignore
├── playwright.config.ts
├── package.json
└── package-lock.json
These implementation folders are initially empty. Create .env next and tsconfig.json in step 4. Remove the starter tests/ examples when switching to BDD-generated tests.

dotenv

File: .env

BASE_URL=https://www.saucedemo.com/
SAUCE_USERNAME=standard_user
SAUCE_PASSWORD=secret_sauce
4. Configure tsconfig.json
Configure TypeScript for framework development.

Target and module settings

Module resolution

Node.js types

Type checking

Include and exclude paths

Use SAUCE_USERNAME and SAUCE_PASSWORD: Windows may already define USERNAME. Keep .env out of version control.

json

File: tsconfig.json

{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "types": ["node"],
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src/**/*.ts", "playwright.config.ts"],
  "exclude": ["node_modules", ".features-gen", "reports", "test-results"]
}
5. Configure playwright.config.ts
Retain playwright.config.ts as the central framework configuration file.

Browser configuration

BDD configuration using defineBddConfig

Feature and step definition paths

Base URL

Environment variables using .env

Report configuration

Validate with npx tsc --noEmit. If VS Code shows stale diagnostics, restart its TypeScript server.

Example — root playwright.config.ts, before custom fixtures. The Playwright runner uses this file for browser projects, timeouts, screenshots, traces and reporting; no separate Cucumber runner is needed.

File: playwright.config.ts

import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import 'dotenv/config';

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'src/step-definitions/**/*.ts',
});

export default defineConfig({
  testDir,
  timeout: 30_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com/',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
6. Create first feature file
File: features/login.feature. Use these exact steps with the implementations in step 7.

gherkin

Feature: SauceDemo Login Functionality

  @smoke
  Scenario: Login with valid credentials
    Given user navigates to SauceDemo login page
    When user enters valid username and password
    And user clicks on login button
    Then user should see the products page
Understand Feature, Scenario, Given, When, Then and And.

7. Automation implementation
Implement the first scenario using the Page Object Model.

Create the LoginPage class.

Define locators and reusable methods.

Create step definitions.

Create page objects directly inside step definitions.

Connect Gherkin steps with automation code.

Feature File

What needs to be tested?
Step Definitions

Connect Gherkin with automation code
Page Object Model

Locators and reusable methods
Playwright

Browser actions and assertions
typescript

Page object convention: use snake_case locator names and one browser action per method. Each input method accepts only its own value. Keep locators private and expose getter methods such as getProductsTitle() and getErrorMessage(). Steps call these methods and contain the assertions; page objects contain locator creation and browser actions, without assertion methods. Returning a Locator lets Playwright retry toHaveText and toBeVisible assertions automatically.

File: src/pages/LoginPage.ts

import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly username_input: Locator;
  private readonly password_input: Locator;
  private readonly login_button: Locator;
  private readonly products_title: Locator;
  private readonly error_message: Locator;

  constructor(private readonly page: Page) {
    this.username_input = page.locator('#user-name');
    this.password_input = page.locator('#password');
    this.login_button = page.locator('#login-button');
    this.products_title = page.locator('.title');
    this.error_message = page.locator('[data-test="error"]');
  }

  async navigate() {
    await this.page.goto('/');
  }

  async enterUsernameInInput(username: string) {
    await this.username_input.fill(username);
  }

  async enterPasswordInInput(password: string) {
    await this.password_input.fill(password);
  }

  async clickOnLogin() {
    await this.login_button.click();
  }

  getProductsTitle(): Locator {
    return this.products_title;
  }

  getErrorMessage(): Locator {
    return this.error_message;
  }
}
typescript

File: src/step-definitions/loginSteps.ts

import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

const { Given, When, Then } = createBdd();

Given('user navigates to SauceDemo login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
});

When('user enters valid username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = process.env.SAUCE_USERNAME;
  const password = process.env.SAUCE_PASSWORD;
  if (!username || !password) {
    throw new Error('Set SAUCE_USERNAME and SAUCE_PASSWORD in .env');
  }
  await loginPage.enterUsernameInInput(username);
  await loginPage.enterPasswordInInput(password);
});

When('user clicks on login button', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickOnLogin();
});

Then('user should see the products page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await expect(loginPage.getProductsTitle()).toHaveText('Products');
});
8. Execute first scenario
Generate BDD tests, execute the scenario and view the report.

bash
npx bddgen
npx playwright test
npx playwright show-report
Each step receives the built-in Playwright page and creates a LoginPage around that same scenario page. This matches the feature text in step 6 and the paths in step 5.

9. Add multiple scenarios
Extend the login feature.

Valid login

Invalid login

Locked-out user

Reuse existing page methods and step definitions wherever possible.

Run npx tsc --noEmit first, then npx bddgen and npx playwright test --project=chromium. Open the configured report with npx playwright show-report reports/html-report. Expected flow: SauceDemo → valid credentials → Login → Products. This describes the expected result; it does not claim a test execution.

Problem identified
As the number of scenarios increases, manually managing page objects becomes difficult.

Repeated object creation

Object initialization and management

Code duplication

Increased maintenance effort

Difficulty sharing page objects across steps

Solution: Introduce custom fixtures.

Extend features/login.feature with these scenarios. Implement the additional step definitions and error assertions before executing them:

  @regression
  Scenario: Login with invalid credentials
    Given user navigates to SauceDemo login page
    When user enters invalid username and password
    And user clicks on login button
    Then user should see an error message

  @regression
  Scenario: Login with locked out user
    Given user navigates to SauceDemo login page
    When user enters locked out user credentials
    And user clicks on login button
    Then user should see locked out error message
The valid login steps already match step 7. Add dedicated invalid and locked-out credential steps. Reuse enterUsernameInInput, enterPasswordInInput and clickOnLogin. Put error assertions in the corresponding Then steps: await expect(loginPage.getErrorMessage()).toBeVisible() for invalid login and a specific toHaveText assertion for the locked-out message.

Phase 2 – Fixtures and Reusability
10. Implement fixtures
Create custom Playwright fixtures to manage page objects.

Create a fixture file.

Initialize page objects inside fixtures.

Implement dependency injection.

Configure BDD to use the custom test instance.

Update step definitions.

Remove repeated object creation.

Without fixtures vs with fixtures

Fixtures centralize object initialization. Each scenario receives its own test-scoped page object instances.
Example — src/config/fixtures.ts:

typescript

import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export const { Given, When, Then } = createBdd(test);
Update only the BDD configuration in playwright.config.ts:

typescript

const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: [
    'src/config/fixtures.ts',
    'src/step-definitions/**/*.ts',
  ],
});
Replace src/step-definitions/loginSteps.ts with the fixture-based version; remove the old registrations to avoid duplicate steps:

typescript

import { expect } from '@playwright/test';
import { Given, When, Then } from '../config/fixtures';

Given('user navigates to SauceDemo login page', async ({ loginPage }) => {
  await loginPage.navigate();
});

When('user enters valid username and password', async ({ loginPage }) => {
  const username = process.env.SAUCE_USERNAME;
  const password = process.env.SAUCE_PASSWORD;
  if (!username || !password) {
    throw new Error('Set SAUCE_USERNAME and SAUCE_PASSWORD in .env');
  }
  await loginPage.enterUsernameInInput(username);
  await loginPage.enterPasswordInInput(password);
});

When('user clicks on login button', async ({ loginPage }) => {
  await loginPage.clickOnLogin();
});

Then('user should see the products page', async ({ loginPage }) => {
  await expect(loginPage.getProductsTitle()).toHaveText('Products');
});
Built-in page already provides per-test isolation. The custom loginPage fixture centralizes POM creation and lifecycle management. Login remains a normal scenario action; the fixture does not log in automatically.

11. Execute and fix
Validate the framework after implementing fixtures.

bash
npx tsc --noEmit
npx bddgen
npx playwright test
npx playwright show-report
Verify that all existing scenarios continue to work.

Use the configured HTML report path: npx playwright show-report reports/html-report. If login is rejected unexpectedly, check SAUCE_USERNAME, SAUCE_PASSWORD and dotenv/config; regenerate with npx bddgen. Do not print passwords.

Add generated files and secrets to the root .gitignore:

node_modules/
.env
reports/
screenshots/
test-results/
playwright-report/
.features-gen/
Next, extend the same pattern to Products, Cart and Checkout page objects and fixtures. Keep Gherkin Background for repeated business steps, fixtures for reusable dependencies, and hooks for cross-cutting setup or evidence. Prefer built-in screenshots and traces where possible.

Roadmap 1 – Expected folder structure
text
SauceDemoPlaywrightBDDFramework/
├── features/
│   └── login.feature
├── src/
│   ├── pages/
│   │   └── LoginPage.ts
│   ├── step-definitions/
│   │   └── loginSteps.ts
│   ├── hooks/
│   ├── utils/
│   └── config/
│       └── fixtures.ts        # added in Phase 2
├── test-data/
├── reports/                  # generated, ignored
├── screenshots/              # generated, ignored
├── playwright.config.ts
├── tsconfig.json
├── package.json
├── .env
└── .gitignore
Outcome: A working Playwright BDD framework with reusable page objects, step definitions, fixtures and centralized configuration.