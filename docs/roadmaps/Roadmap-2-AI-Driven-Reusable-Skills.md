# Roadmap 2 — AI-Driven Reusable Skills

References: [Roadmap 1](../reference/Roadmap-1-Reference.md) and [Roadmap 2](../reference/Roadmap-2-Reference.md).

Status: Planning only. Do not start implementation until instructed. During implementation, follow these steps in order, validate each step, and record evidence in the progress table before proceeding.

## Objective and project analysis

Create seven independent AI skills for requirement analysis, scenario design, Gherkin proposals, framework impact analysis, implementation, review, and execution/debugging. Keep the five phases and eleven steps from the reference.

Current framework inspected:

| Existing files | Reuse and constraints |
| --- | --- |
| `features/login.feature` | Three SauceDemo scenarios: valid, invalid, and locked-out login; tags are `@smoke` and `@regression`. Reuse existing step text where its meaning matches. |
| `src/pages/LoginPage.ts` | Private snake_case locators, one browser action per method, separate input values, and public Locator getters. Assertions belong in steps. |
| `src/config/fixtures.ts` | Typed, test-scoped `loginPage`; exports custom `test`, `Given`, `When`, and `Then` using `createBdd(test)`. No automatic login. |
| `src/step-definitions/loginSteps.ts` | Imports BDD functions from the fixture module; injects `loginPage`; keeps credentials checks and retrying assertions in steps. |
| `playwright.config.ts` | Central BDD globs include fixtures and steps. Chromium is headed; failure screenshots and traces are enabled. HTML output is `reports/html-report`. |
| `tsconfig.json`, `package.json`, `package-lock.json` | Strict, no-emit TypeScript; installed stack is Playwright, playwright-bdd, TypeScript, Node types, and dotenv. No npm scripts are defined; use existing `npx` commands. |
| `.gitignore`, `README.md` | Local `.env`, dependencies, generated tests, and reports are ignored. Setup and execution are documented. |
| `docs/srs/` | OrangeHRM requirements exist alongside the SauceDemo framework. They can supply independent text-based validation inputs; they do not authorize changing the application under test. |

No project `.agents/skills/` directory was found. Roadmap 1 records a previous fixture-based run of three passing tests; no framework tests were rerun for this planning task. Reserved hooks, utilities, and test-data folders do not yet provide implemented components. Preserve existing unrelated files and local changes.

Skills must read the actual target application and requirement instead of assuming SauceDemo or OrangeHRM. Runtime validation uses the existing SauceDemo baseline unless another application is explicitly in scope. Do not reuse SauceDemo locators or credential names blindly for OrangeHRM.

## Phase 1 — AI skills setup

### Step 1 — Define responsibilities and establish a baseline

- A prompt requests a task; a skill supplies reusable task instructions; an agent selects and coordinates skills.
- Keep each skill callable independently with explicit inputs. Do not make it automatically invoke another skill.
- Read the two references, README, feature, POM, fixture, step definitions, and configuration before authoring skills.
- At implementation time, apply the available skill-creator authoring guidance and use its validator where available.
- Capture baseline results before changing any automation during skill validation.

Planned commands, from the repository root in PowerShell:

```powershell
git status --short
npm ls --depth=0
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium
```

Validation: dependencies resolve, type checking and generation pass, exactly three baseline scenarios are discovered and pass. Record environment failures separately; never label a command as passed without running it. Browser execution needs an interactive desktop, installed Chromium, valid local environment values, and SauceDemo access. If required prerequisites fail, record the blocker before dependent validation.

Required changes: only progress evidence in this roadmap. No new runtime packages or framework migration are planned.

### Step 2 — Create the seven skill folders

Create exactly this structure during implementation:

```text
.agents/skills/
├── requirement-analysis/SKILL.md
├── test-scenario-design/SKILL.md
├── bdd-feature-generation/SKILL.md
├── framework-impact-analysis/SKILL.md
├── automation-implementation/SKILL.md
├── code-review/SKILL.md
└── execution-and-debugging/SKILL.md
```

```powershell
$skillNames = @(
  'requirement-analysis', 'test-scenario-design', 'bdd-feature-generation',
  'framework-impact-analysis', 'automation-implementation',
  'code-review', 'execution-and-debugging'
)
foreach ($skillName in $skillNames) {
  New-Item -ItemType Directory -Force -Path ".agents/skills/$skillName" | Out-Null
}
```

Validation: seven correctly named folders exist. Create the files through the following authoring steps; an empty folder or placeholder does not count as a completed skill.

### Step 3 — Define the common skill contract

Each `SKILL.md` must have YAML frontmatter containing `name` (matching its folder) and `description` (responsibility and when to use it), followed by Purpose, Input, Instructions, Rules, Output, and Validation criteria sections.

Apply these shared rules in each relevant skill:

- State required inputs, optional context, missing-input behavior, and a concrete output format. Use stable requirement/scenario IDs for traceability where relevant.
- Ask about critical unknowns before dependent work; clearly label assumptions rather than inventing requirements, locators, or results.
- Reuse existing steps, POMs, fixtures, utilities, and data after inspecting them. Keep each skill useful outside the login example.
- Preserve POM conventions, assertion placement, fixture injection, scenario isolation, and central configuration. Use Gherkin Background for repeated business steps, fixtures for dependencies, and hooks only for cross-cutting work when needed.
- Never print secrets, edit generated `.features-gen/` tests, weaken valid assertions to obtain passes, or overwrite unrelated changes.
- Distinguish proposed content, actual edits, static checks, and executed test results. Mark blocked or unrun validation explicitly.
- Work within the user's authorized scope. Skill 5 requires a validated plan and scope authorization; do not infer approval from elapsed time or require a second approval for work already authorized.

Validation: review the contract against both references. Skills 1–4 produce analysis/proposals, Skill 5 implements authorized changes, Skill 6 reviews, and Skill 7 executes and performs bounded automation fixes. Keep outputs concise and usable as explicit inputs without requiring a previous chat.

## Phase 2 — Requirement and test design skills

### Step 4 — Skill 1: Requirement Analysis

Required file: `.agents/skills/requirement-analysis/SKILL.md`.

- Input: business requirement with source and target application when known.
- Instructions: identify business rules, acceptance criteria, scope, assumptions, dependencies, and critical gaps. Request clarification where required before proposing dependent work.
- Output: requirement summary with acceptance criterion IDs, in/out of scope items, assumptions, dependencies, and open questions.
- Validation: use a complete login requirement and an incomplete OrangeHRM requirement excerpt independently. Confirm stated rules are traceable to the input, critical gaps are flagged, and no automation files are created.

### Step 5 — Skill 2: Test Scenario Design

Required file: `.agents/skills/test-scenario-design/SKILL.md`.

- Input: a self-contained analysed requirement with acceptance criteria.
- Instructions: design positive, negative, and relevant edge scenarios; avoid redundant cases and unsupported expectations. Map each scenario to acceptance criteria and identify uncovered criteria.
- Output: scenario table with scenario ID, acceptance criterion IDs, preconditions, actions, expected outcome, and suggested tag where useful.
- Validation: supply prepared login analysis directly, without invoking Skill 1. Confirm valid, invalid, and locked-out behavior is covered when specified. Repeat with a different requirement to check reusability. No feature or source edits.

### Step 6 — Skill 3: BDD Feature Generation

Required file: `.agents/skills/bdd-feature-generation/SKILL.md`.

- Input: scenario table and existing feature/step vocabulary.
- Instructions: propose readable Feature/Scenario content; use Background and Scenario Outline/Examples only when useful. Reuse matching existing steps; identify necessary new steps and avoid ambiguous registrations and duplicate scenarios.
- Output: proposed Gherkin content, scenario traceability, and reused/new step list. **Do not create or modify feature files**; Skill 5 owns those changes.
- Validation: use prepared scenarios directly. Check Gherkin syntax with the installed parser using a temporary validation input; check text against existing steps. Repeat with a small parameterized example to assess Outline/Examples. Any necessary new step is marked as proposed, not falsely reported as bound. Verify framework files remain unchanged.

## Phase 3 — Framework analysis and implementation skills

### Step 7 — Skill 4: Framework Impact Analysis

Required file: `.agents/skills/framework-impact-analysis/SKILL.md`.

- Input: proposed Gherkin, requirement scope, and the existing framework.
- Instructions: inspect actual files; identify reusable pieces, exact new/modified paths, fixture and BDD wiring, regression impact, dependencies, and validation commands.
- Output: implementation plan listing reuse decisions, file changes with reasons, ordered implementation steps, risks, open questions, and checks.
- Validation: provide an existing login proposal and confirm reuse of `LoginPage`, `loginPage`, and existing step definitions. Provide a hypothetical new-page proposal and confirm only necessary POM/steps/fixture changes are proposed; unknown selectors remain unresolved. No feature or source edits.

### Step 8 — Skill 5: Automation Implementation

Required file: `.agents/skills/automation-implementation/SKILL.md`.

- Input: validated implementation plan, proposed Gherkin, and authorized scope.
- Instructions: implement only the listed scope; create/update authored feature files, POMs, steps, and fixtures as needed. Use existing data/utilities when present. Keep assertions in steps, private snake_case POM locators, one action per POM method, and fixture-based page objects. Avoid a new runner or unnecessary configuration changes.
- Output: actual changed-file summary, reuse decisions, checks performed, and outstanding work. Do not claim full test success from type checking alone.
- Validation: invoke directly with a prepared plan in an isolated scratch copy of the framework. Use one small scoped login enhancement that requires authored feature and step changes while reusing the POM and fixture. Check the diff against the plan; run type checking, generation, and discovery. Missing authorization or critical implementation information must stop dependent edits. Preserve the working repository's three baseline scenarios.

## Phase 4 — Review and execution skills

### Step 9 — Skill 6: Code Review

Required file: `.agents/skills/code-review/SKILL.md`.

- Input: implemented code/diff, requirement, and intended scope.
- Instructions: inspect correctness, duplication, reuse, locator quality, assertions, fixture lifecycle, BDD registrations, and scope. Run `npx tsc --noEmit`. Identify issues with file locations, severity, reason, and suggested fixes. Keep review read-only except for generated checking artifacts.
- Output: findings, type-check result, blocking issues, and readiness for execution. Clean code can have no findings; do not invent issues.
- Validation: review the clean framework and a separate scratch example containing known defects such as direct POM construction in steps, an assertion in a POM, duplicate registrations, or a type error. Confirm findings identify the defects and blocking issues prevent execution readiness. Fixes return to implementation and are reviewed again.

### Step 10 — Skill 7: Execution and Debugging

Required file: `.agents/skills/execution-and-debugging/SKILL.md`.

- Input: reviewed code with no blocking findings, intended test scope, and execution prerequisites.
- Instructions: generate BDD tests, execute relevant scenarios, inspect reports/screenshots/traces on failure, and classify the cause as automation, application, environment, or requirement ambiguity.
- For an evidenced automation defect within authorized scope, make the smallest fix, review the modified code, type-check, regenerate, and rerun affected tests. Allow at most two fix-and-rerun cycles after the initial run; stop earlier for an external blocker. Record all attempts.
- Preserve valid assertions. Report application defects separately; never change expected behavior solely to make a test pass. Do not expose credentials or silently change base URLs, browser mode, or application scope.
- Output: commands, scope, passed/failed/skipped counts, evidence paths, root cause, fixes, review/check results, retry count, and unresolved failures.

Planned commands:

```powershell
npx bddgen
npx playwright test --project=chromium
npx playwright show-report reports/html-report
# For a retained failure trace:
npx playwright show-trace <path-to-trace.zip>
```

Validation: invoke directly on the reviewed three-scenario baseline and verify actual counts. In a separate scratch case, introduce a known automation locator defect, then confirm diagnosis, reviewed repair, and rerun. Use a supplied application-failure example to verify reporting without weakening assertions. Confirm the retry limit and environment-blocker behavior with controlled examples, without repeatedly hitting the live site.

## Phase 5 — Individual skill validation

### Step 11 — Validate, refine, and finalize all seven skills

Create `docs/skills/Roadmap-2-Skill-Validation.md` during implementation to hold short, sanitized sample inputs, expected outcomes, actual results, and evidence for independent invocations. This is a validation record, not an orchestration engine.

1. Check all seven skill files structurally: valid YAML frontmatter, unique names matching folders, useful descriptions, all required sections, valid paths, and no unresolved placeholders. Use the skill-creator validator available at implementation time; record its exact command and result.
2. Invoke each skill independently with prepared inputs. Do not depend on outputs from an earlier skill invocation to make the test runnable. Test normal, incomplete/blocked, and alternate-requirement inputs where applicable.
3. Record input, expected output, actual output, framework compatibility, files changed, commands/results, and pass/fail for each skill. Evaluate behavior as well as Markdown structure.
4. Keep temporary implementation/debugging exercises in a separate scratch copy, outside normal BDD discovery. Remove only exercise-owned files after recording evidence. Do not modify active skill instructions or existing baseline code merely to simulate a fault.
5. Refine failing instructions and rerun the affected cases. A structural check alone does not establish that a skill is reusable.
6. Confirm the original framework still type-checks, generates BDD tests, discovers exactly three unchanged baseline scenarios, and passes them. Confirm ignored artifacts remain ignored and references/unrelated files are preserved.
7. Update README with the seven names, locations, responsibilities, and a simple independent invocation example. Record validation completion in this roadmap.

Useful planned structural checks:

```powershell
Get-ChildItem .agents/skills -Directory
Get-ChildItem .agents/skills -Recurse -Filter SKILL.md
rg -n '^(name:|description:|## )' .agents/skills
git check-ignore .env node_modules/ reports/ screenshots/ test-results/ playwright-report/ .features-gen/
git diff --check
git status --short
```

Re-run Step 1's framework commands for final validation; view the configured HTML report. No package installation is required solely for these Markdown skills. If dependencies or browsers are missing, use the existing README setup commands rather than introduce new infrastructure.

## Planned deliverables and progress

Required deliverables are the seven `.agents/skills/<name>/SKILL.md` files, one validation record under `docs/skills/`, a README skill usage section, and progress updates to this roadmap. Supporting scripts or examples are optional only when needed for repeatable validation; keep the skill files independently understandable.

| Phase | Steps | Status | Evidence |
| --- | --- | --- | --- |
| 1 — Setup | 1–3 | Not started | Planning only |
| 2 — Requirement and design | 4–6 | Not started | |
| 3 — Impact and implementation | 7–8 | Not started | |
| 4 — Review and execution | 9–10 | Not started | |
| 5 — Individual validation | 11 | Not started | |

During implementation, add a result for each numbered step before proceeding. Track the seven independent validation results separately in the validation record, including any blocked cases.

## Completion boundary

Complete Roadmap 2 when all seven skill definitions pass structural and independent behavioral validation, the framework baseline remains green, and usage/evidence are documented. The input/output relationships described here are contracts for reuse. Automatic skill selection, chained execution, agent routing, and a complete requirement-to-execution orchestration workflow belong to Roadmap 3.
