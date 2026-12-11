Roadmap 2 – AI-Driven Reusable Skills
Reference document: docs/reference/Roadmap-2-Reference.md

Objective: Create seven reusable AI skills to analyse requirements, design scenarios, implement automation, review code and execute tests using the existing framework.

Phase 1 – AI Skills Setup
1. Understand AI skills
Understand the difference between prompts, skills and agents.

Concept

Responsibility

Prompt

Tells AI what task to perform

Skill

Provides reusable instructions to perform a specific task

Agent

Selects and coordinates skills to complete a task

Prompt

Automate the Products page functionality
AI Agent

Understands the requirement and selects skills
Skill 1
Requirement Analysis

Skill 2
Test Design

Skill 3
BDD Generation

Skill 4
Impact Analysis

Skill 5
Implementation

Skill 6
Code Review

Skill 7
Execution and Debugging

2. Create skills folder structure
Create .agents/skills/ inside the project.

Each skill should have an individual folder containing a SKILL.md file.

text
.agents/
└── skills/
    ├── requirement-analysis/
    │   └── SKILL.md
    ├── test-scenario-design/
    │   └── SKILL.md
    ├── bdd-feature-generation/
    │   └── SKILL.md
    ├── framework-impact-analysis/
    │   └── SKILL.md
    ├── automation-implementation/
    │   └── SKILL.md
    ├── code-review/
    │   └── SKILL.md
    └── execution-and-debugging/
        └── SKILL.md
3. Define common skill standards
Every SKILL.md should follow a consistent structure.

Section

Purpose

Name and description

Identify the skill and when to use it

Purpose

Define skill responsibility

Input

Information required by the skill

Instructions

Steps the AI should follow

Rules

Restrictions and framework standards

Output

Expected result

Validation criteria

Conditions for successful completion

Define the skill name and description using YAML frontmatter.

Each skill should remain independent and reusable for future requirements.

Phase 2 – Requirement and Test Design Skills
4. Skill 1 – Requirement Analysis
Purpose: Understand the business requirement before starting automation.

Understand business requirements.

Identify acceptance criteria.

Identify missing information.

Identify assumptions and dependencies.

Request clarification for critical missing requirements.

Generate requirement analysis summary.

Input: Business requirement

Output: Requirement analysis summary

5. Skill 2 – Test Scenario Design
Purpose: Convert analysed requirements into meaningful test scenarios.

Design positive scenarios.

Design negative scenarios.

Identify relevant edge cases.

Map scenarios to acceptance criteria.

Verify requirement coverage.

Generate test scenarios.

Input: Requirement analysis summary

Output: Test scenarios

6. Skill 3 – BDD Feature Generation
Purpose: Convert test scenarios into readable Gherkin content.

Convert scenarios into Gherkin.

Use Feature and Scenario.

Use Background wherever required.

Use Scenario Outline and Examples wherever applicable.

Reuse existing BDD steps.

Avoid duplicate scenarios and ambiguous steps.

Generate proposed Gherkin feature content.

Input: Test scenarios

Output: Proposed Gherkin feature content

Actual feature file creation or modification happens during Skill 5.

Phase 3 – Framework Analysis and Implementation Skills
7. Skill 4 – Framework Impact Analysis
Purpose: Understand how the new requirement fits into the existing framework.

Analyse the existing framework.

Identify reusable components.

Identify new files required.

Identify existing files requiring modification.

Identify potential impact on existing functionality.

Generate an implementation plan.

Input: Proposed Gherkin content and existing framework

Output: Framework impact analysis and implementation plan

8. Skill 5 – Automation Implementation
Purpose: Implement automation using existing framework standards.

Create or update feature files.

Create or update page objects.

Create or update step definitions.

Create or update fixtures.

Reuse utilities and test data.

Follow framework standards.

Avoid duplicate code.

Implement only the validated and approved scope.

Input: Validated implementation plan and Gherkin content

Output: Implemented automation code

Phase 4 – Review and Execution Skills
9. Skill 6 – Code Review
Purpose: Validate automation code before test execution.

Verify coding standards.

Verify framework standards.

Identify code duplication.

Verify component reusability.

Review locator strategy.

Review assertions.

Validate TypeScript compilation.

Identify issues and suggest fixes.

bash
npx tsc --noEmit
Input: Implemented automation code

Output: Code review summary and identified issues

Resolve blocking review issues before test execution.

10. Skill 7 – Execution and Debugging
Purpose: Execute automation, analyse failures and resolve automation-related issues.

bash
npx bddgen
npx playwright test
Generate BDD tests.

Execute relevant scenarios.

Analyse execution failures.

Identify the root cause.

Fix automation-related issues.

Review modified code.

Re-execute tests.

Limit retries and report unresolved failures.

Generate execution summary.

Do not change valid assertions simply to make failing tests pass. Report application defects separately.

Input: Reviewed automation code

Output: Test execution and debugging summary

Phase 5 – Individual Skill Validation
11. Validate reusable skills
Test each skill independently before integrating them into a complete workflow.

Verify input and output.

Verify instruction clarity.

Verify framework compatibility.

Verify reusability.

Fix and improve skill instructions.

Finalize all seven skills.

Roadmap 2 – Skills input and output flow
Skill 1 – Requirement Analysis

Input
Business requirement

Output
Requirement analysis summary

Skill 2 – Test Scenario Design

Input
Analysed requirement

Output
Test scenarios

Skill 3 – BDD Feature Generation

Input
Test scenarios

Output
Proposed Gherkin content

Skill 4 – Framework Impact Analysis

Input
Gherkin and framework

Output
Implementation plan

Skill 5 – Automation Implementation

Input
Validated implementation plan

Output
Automation code

Skill 6 – Code Review

Input
Automation code

Output
Code review results

Skill 7 – Execution and Debugging

Input
Reviewed automation code

Output
Execution summary

Problem identified
Seven independent reusable skills are now available.

AI needs to understand which skill to use and when.

Skill execution sequence needs to be defined.

Output from one skill needs to be passed to the next skill.

Approval and validation rules need to be defined.

Failure handling and retry rules need to be established.

Complete requirement-to-execution workflow needs to be established.

Solution: Roadmap 3 – AI Agent Orchestration.

Outcome: Seven independently validated and reusable AI skills compatible with the existing Playwright BDD framework.