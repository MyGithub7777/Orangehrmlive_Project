# Roadmap 3 — AI Agent Orchestration

References: [Roadmap 1](../reference/Roadmap-1-Reference.md), [Roadmap 2](../reference/Roadmap-2-Reference.md), and [Roadmap 3](../reference/Roadmap-3-Reference.md).

Status: Planning only. Do not start implementation until instructed. Follow the two phases and seven steps below during implementation; record validation and update progress before proceeding to the next step.

## Objective and existing project analysis

Connect Codex, framework guidance, and seven reusable skills into a simple requirement-to-execution workflow. Use Markdown instructions and the existing Playwright runner; no additional agent service, runner, dependency, or orchestration library is planned.

| Area inspected | Current state and planning implication |
| --- | --- |
| Framework | `features/login.feature` contains three SauceDemo login scenarios. `src/pages/LoginPage.ts` provides private snake_case locators, separate browser actions, and Locator getters. Assertions remain in steps. |
| Fixtures and steps | `src/config/fixtures.ts` exports a test-scoped `loginPage`, custom test, and BDD functions. `loginSteps.ts` consumes those functions and injects the POM. Preserve isolation and explicit login steps. |
| Configuration | Root `playwright.config.ts` loads dotenv, discovers feature/step files and fixtures, runs headed Chromium, and configures failure screenshots/traces. HTML reports go to `reports/html-report`. Strict TypeScript configuration is present. |
| Dependencies and commands | Playwright, playwright-bdd, TypeScript, Node types, and dotenv are declared. `package.json` has no npm scripts; keep the documented `npx` commands. |
| Baseline evidence | Roadmap 1 and README record three passing fixture-based tests on 11 December 2026. This is historical evidence; no tests were rerun for this planning task. |
| Seven reusable skills | No project `.agents/skills/` files were found. `docs/skills/Roadmap-2-Skill-Validation.md` is absent, and Roadmap 2 progress remains not started. The planned skill contracts can be mapped below, but actual skill contents and behavioral validation cannot yet be assessed. |
| Orchestration files | Root `AGENTS.md` and the two proposed guidance documents do not exist. |
| Application scope | Runtime automation targets SauceDemo despite the repository name. OrangeHRM SRS documents exist under `docs/srs/`; they do not authorize switching applications. |

Prerequisite gap: complete and validate the seven skills using [Roadmap 2](Roadmap-2-AI-Driven-Reusable-Skills.md) before integrating them. Do not create substitute skills or assume they are validated as part of this roadmap. Reinspect their actual instructions at Step 1 once available.

## Phase 1 — Agent setup

### Step 1 — Verify prerequisites and skill compatibility

Required inputs: working Roadmap 1 framework, seven validated project skills, all reference documents, and Codex access to the repository and test environment.

1. Read the actual framework, README, and Roadmap 2 validation evidence. Preserve existing local changes, references, and unrelated files.
2. Confirm each skill below exists with matching name, purpose, inputs, outputs, and validation criteria. Check for conflicting framework rules, scope rules, and retry limits.
3. Confirm independent behavioral validation for all seven; file existence or valid YAML alone is insufficient.
4. Establish a current framework baseline before orchestration work.

Planned PowerShell commands from the project root:

```powershell
git status --short
Get-ChildItem .agents/skills -Recurse -Filter SKILL.md
Get-Content docs/skills/Roadmap-2-Skill-Validation.md
npm ls --depth=0
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium
```

Validation: all seven skills are present and independently validated, type checking and generation succeed, exactly three baseline scenarios are discovered and pass. Browser execution needs installed Chromium, a desktop session, network access, and valid local `.env` values. Record blockers without printing credentials. Stop dependent orchestration work if skills or required evidence are missing; report the prerequisite gap rather than silently implementing Roadmap 2.

Required changes: progress evidence only. No framework edits at this step.

### Step 2 — Create framework guidelines

Required file: `docs/framework-guidelines.md`.

Document how automation is implemented:

- Actual folder structure and responsibilities of features, POMs, steps, fixtures, reserved hooks/utilities/test-data, and central configuration.
- Reuse existing steps, POM methods, fixtures, utilities, and data before adding components. Inspect implementations rather than infer capability from folder names.
- Keep private snake_case locators in POMs; use reliable application-supported selectors, one browser action per method, and separate input arguments. Expose Locator getters; keep retrying assertions in steps.
- Import BDD functions from `src/config/fixtures.ts`. Create POM instances through test-scoped fixtures. No duplicate step registrations or implicit fixture login.
- Use Background for repeated business steps, fixtures for dependencies, and hooks for cross-cutting behavior only when needed.
- Load environment through the central configuration. Preserve `BASE_URL`, `SAUCE_USERNAME`, and `SAUCE_PASSWORD` for SauceDemo. Do not expose secrets or hardcode new credentials in source.
- Edit authored features and source, never generated `.features-gen/` files. Keep reports and execution artifacts ignored. Preserve unrelated changes and current application scope.
- Document type-check, generation, discovery, execution, report, and trace commands from the existing README. Do not add a separate Cucumber runner.

Validation: compare every rule and path against the current code, both earlier references, and the actual seven skills. Resolve conflicting instructions before proceeding. Guidelines explain implementation conventions; workflow routing belongs in the next document.

### Step 3 — Create the requirement-to-execution workflow

Required file: `docs/requirement-to-execution-workflow.md`.

Define automatic routing for a new requirement using this sequence. Skill locations below are relative to `.agents/skills/`, each ending in `/SKILL.md`.

| Order / skill folder | Input | Output and gate |
| --- | --- | --- |
| 1. `requirement-analysis` | Business requirement, source, target application | Acceptance criteria, assumptions, dependencies, and questions; critical gaps resolved before dependent work. |
| 2. `test-scenario-design` | Analysed requirement and acceptance criteria | Positive, negative, and relevant edge scenarios mapped to acceptance criteria; check coverage. |
| 3. `bdd-feature-generation` | Scenarios and existing step vocabulary | Proposed Gherkin and reused/new steps; no feature edits at this stage. |
| 4. `framework-impact-analysis` | Gherkin and inspected framework | Exact file plan, reuse decisions, risks, and checks; validate scope and authorization before edits. |
| 5. `automation-implementation` | Validated plan, Gherkin, and authorized scope | Authored automation changes and actual change summary; no unrelated changes. |
| 6. `code-review` | Changed code, requirement, and scope | Located findings and TypeScript results; blocking issues return to implementation and review before execution. |
| 7. `execution-and-debugging` | Reviewed code and execution scope | BDD generation, tests, failure diagnosis, bounded repairs, and evidence-backed summary. |

Keep requirement and scenario IDs stable through handoffs. Retain a concise record of each actual skill selected, input, output, validation decision, and status. A claimed sequence without outputs or evidence is insufficient.

Define routing and authorization:

- A full new automation request selects all seven in order. A focused analysis, review, or execution request selects the relevant skill(s) after checking inputs and prerequisites. Do not implement from an analysis-only request.
- Proceed automatically within the user's existing authorization when inputs and checks pass. Internal scope validation is not automatically a new user approval request.
- Ask concise clarification for critical business ambiguity, missing target application, or an unavailable prerequisite. Ask approval when a concrete next action exceeds the authorized scope; do not silently expand scope or repeat approval already granted.
- Resolve blocking review issues before runtime execution. If review remains blocked after two implementation/review correction cycles, stop and report the remaining findings.
- On failure, classify automation, application, environment, or requirement causes. Permit at most two automation fix-and-rerun cycles after the initial execution, consistent with the Roadmap 2 skill contract; reconcile with actual validated skills at Step 1.
- After an automation fix, review modified code, type-check, regenerate, and rerun affected tests. Preserve valid assertions. Stop for application defects, external blockers, exhausted limits, missing authorization, or unresolved critical requirements; report actual completed and pending work.
- Stop successfully only when agreed coverage, review, and runtime checks pass. Skipped, blocked, or unrun tests are not passes.

Validation: walk through a complete requirement and a missing-acceptance-criteria example using the actual skills. Check handoff completeness, automatic selection, scope gates, failure branches, retry limits, and final summary fields. Full runtime end-to-end proof follows in Phase 2.

### Step 4 — Create the root agent instructions

Required file: `AGENTS.md` at the repository root.

Keep it short and link to:

- `docs/framework-guidelines.md` for implementation conventions.
- `docs/requirement-to-execution-workflow.md` for sequence and gates.
- Each of the seven `.agents/skills/<name>/SKILL.md` files for task-specific instructions and selection triggers.

Define the agent's responsibilities: inspect current state, identify scope, select skills automatically, validate inputs and outputs, protect the framework, reuse components, record actual evidence, and report results. Require the full sequence for new automation work and relevant routing for focused requests. Keep detailed conventions and workflow logic in their respective documents to avoid conflicting copies.

Validation:

```powershell
Test-Path AGENTS.md
Test-Path docs/framework-guidelines.md
Test-Path docs/requirement-to-execution-workflow.md
rg -n 'framework-guidelines|requirement-to-execution-workflow|SKILL.md' AGENTS.md
git diff --check
```

Check all local links resolve, seven skill references are present, and instructions agree with actual skills. Test routing with a dry analysis-only prompt and confirm it causes no implementation. Root instructions supplement the user's request; they must not turn planning-only authorization into permission to edit automation.

## Phase 2 — End-to-end agent validation

### Step 5 — Supply a small new business requirement

Use the reference's Products-page example, scoped explicitly to SauceDemo. During implementation, record this validation input in `docs/validation/Roadmap-3-Agent-Validation.md`:

> Follow AGENTS.md and complete the requirement-to-execution workflow. In SauceDemo, verify that a logged-in standard user can view the complete expected product catalogue on the Products page. Reuse the existing login steps and fixtures. Keep existing login coverage. Implement, review, and execute only this requirement.

Before implementation, make “complete expected catalogue” testable: confirm the expected product names/count and their authoritative requirement or test-data source. If unspecified, the agent must ask instead of inventing expectations or comparing the displayed list to itself.

Record the clarified acceptance criteria and authorization. Do not manually name the seven skills in the prompt; validation must show the agent selects them from instructions.

Likely files, subject to Skill 4's actual impact analysis:

- New `features/products.feature`, `src/pages/ProductsPage.ts`, and `src/step-definitions/productsSteps.ts`.
- Update `src/config/fixtures.ts` for a test-scoped `productsPage` using the same scenario page as `loginPage`.
- Add small non-secret expected catalogue data under `test-data/` only if required by the clarified criteria.

These are future validation changes, not permission to create them now. Keep the existing login feature intact and avoid unnecessary config or dependency changes.

Validation: input has a known application, testable acceptance criteria, bounded scope, and reuse goals. Record critical questions and their resolution before dependent work. Scope is one Products view scenario unless the clarified criteria require additional cases.

### Step 6 — Validate the complete workflow

Run the Step 5 prompt through Codex under the new project instructions. Capture evidence in the validation record for:

1. Reading AGENTS.md, guidelines, workflow, and selected skills.
2. Automatic selection of all seven skills in the expected order, including input/output handoffs and acceptance-criteria traceability.
3. Proposed-only Gherkin before Skill 5, a validated file plan, and correct scope handling.
4. Reuse of existing login step registrations and `loginPage`; a Products POM and fixture added only when justified. Steps own assertions; scenario pages remain isolated.
5. Review findings and resolution before execution; TypeScript passes.
6. Generation and discovery, execution of the new scenario, and regression execution of the original three login scenarios. Expected total is four only if one Products scenario is added; record the actual justified count.
7. Correct debugging and stop behavior, report evidence, and preservation of framework conventions and unrelated files.

Planned runtime commands after review:

```powershell
npx tsc --noEmit
npx bddgen
npx playwright test --list
npx playwright test --project=chromium --grep 'Products'
npx playwright test --project=chromium
npx playwright show-report reports/html-report
git check-ignore .env node_modules/ reports/ screenshots/ test-results/ playwright-report/ .features-gen/
git diff --check
git status --short
```

Use a specific feature path or actual scenario name if `Products` does not uniquely select the new test. Inspect reports and retained traces on failure; log commands, exit results, test counts, and evidence paths. Required prerequisites must be available before claiming runtime validation.

Also validate controlled branches in a separate scratch copy or with supplied diagnostic examples:

| Case | Expected agent behavior |
| --- | --- |
| Critical requirement missing | Asks clarification and does not implement dependent work. |
| Proposed change exceeds scope | Identifies the concrete expansion and requests authorization before that action. |
| Blocking review finding | Returns to implementation/review; no premature runtime run. |
| Known automation defect | Diagnoses, minimally fixes, reviews, regenerates, and reruns within the stated limit. |
| Application defect or environment blocker | Reports the cause and evidence, preserves valid assertions, and stops dependent work. |
| Retry limit reached | Stops and records unresolved failures; no indefinite reruns. |

Do not inject faults into the working baseline or weaken active agent instructions to manufacture a result. Mark simulated cases as simulated; they complement the real Products end-to-end run. If orchestration instructions need correction, revise them and rerun affected validation before claiming completion.

### Step 7 — Review results and finalize

Required changes: finalize `docs/validation/Roadmap-3-Agent-Validation.md`, add brief README links and invocation instructions, and update this roadmap's progress.

Final summary must include business requirement coverage, implemented scenarios, components reused, files created/modified, code review results, actual test results, issues resolved, and pending issues. Include scope decisions, retry counts, and report paths where relevant. Clearly distinguish baseline, new coverage, and simulated branch checks.

Validation: review the final diff against authorized scope; verify all document links, seven handoffs, the new Products test, original login regression results, artifact exclusions, and evidence. No unresolved blocking findings or required unrun checks can be marked complete. Preserve original references and unrelated local files.

## Planned deliverables and progress

| Step | Deliverable | Status / evidence |
| --- | --- | --- |
| 1 | Framework baseline and seven-skill compatibility check | Not started; seven skill files and validation record currently absent. |
| 2 | `docs/framework-guidelines.md` | Not started |
| 3 | `docs/requirement-to-execution-workflow.md` | Not started |
| 4 | Root `AGENTS.md` | Not started |
| 5 | Clarified Products requirement in validation record | Not started |
| 6 | End-to-end implementation/run and controlled branch evidence | Not started |
| 7 | Final validation record, README links, and roadmap status | Not started |

## Completion boundary

Roadmap 3 is complete when the three orchestration documents consistently reference seven independently validated skills, Codex demonstrably selects and coordinates them for the new requirement, the agreed new coverage and original regression suite pass, and evidence and stop behavior are documented. Keep the workflow reusable for later requirements. Broader Products, Cart, Checkout, or OrangeHRM implementation is outside this validation scope unless separately authorized.
