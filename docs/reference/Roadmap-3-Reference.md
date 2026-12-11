Roadmap 3 – AI Agent Orchestration
Reference document: docs/reference/Roadmap-3-Reference.md

Objective: Integrate the existing Playwright BDD framework and seven reusable AI skills into a complete AI-driven requirement-to-execution workflow using Codex.

Phase 1 – Agent Setup
1. Prerequisites
Roadmap 1 – Working Playwright BDD framework

Roadmap 2 – Seven validated reusable AI skills

Roadmap reference documents

Codex

2. Create framework guidelines
File: docs/framework-guidelines.md

Define how AI should work with the existing automation framework.

Existing framework structure

Coding standards

Page objects, step definitions and fixtures

Locator and assertion standards

Component reusability

Environment and test data management

Execution commands

Responsibility: Defines how automation should be implemented.

3. Create requirement-to-execution workflow
File: docs/requirement-to-execution-workflow.md

Define how AI should process a new business requirement.

Seven skills execution sequence

Automatic skill selection

Skill input and output mapping

Validation and approval rules

Conditions for automatic execution

Conditions requiring user clarification

Failure handling and limited retries

Conditions for stopping the workflow

Final execution summary

Responsibility: Defines what should happen and in which sequence.

4. Create AGENTS.md
File: AGENTS.md

Create the central instruction file for the AI agent at the project root.

Agent responsibilities

Framework guidelines reference

Workflow document reference

Reusable skills reference

Automatic skill selection instructions

Framework protection and reusability rules

Responsibility: Defines how the AI agent should operate inside the project.

Relationship between orchestration files
Codex

AI agent
AGENTS.md

Central agent instructions

Framework guidelines

How to implement
Workflow document

What to do and when

Seven reusable AI skills

Instructions to perform individual tasks
Existing Playwright BDD Framework

Where automation is implemented and executed
Phase 2 – End-to-End Agent Validation
5. Provide a new business requirement
Provide a simple business requirement to Codex.

Example:

Verify that a logged-in user can view all products on the Products page.

Instruct the agent to follow AGENTS.md and complete the requirement-to-execution workflow.

6. Validate the complete workflow
Verify that the AI agent correctly coordinates the existing skills.

Verify automatic skill selection.

Verify seven skills execution sequence.

Verify input and output transfer between skills.

Verify framework component reusability.

Verify approval and validation rules.

Verify automation implementation.

Verify code review, execution and debugging.

Complete requirement-to-execution flowchart
New Business Requirement

AGENTS.md

Read framework guidelines and workflow
Skill 1 – Requirement Analysis


Skill 2 – Test Scenario Design

Skill 3 – BDD Feature Generation

Skill 4 – Framework Impact Analysis

Scope Validation and Approval

Proceed automatically when permitted. Request approval when required.
Skill 5 – Automation Implementation

Skill 6 – Code Review

Resolve blocking issues and validate TypeScript
Skill 7 – Execution and Debugging


7. Review final results
The AI agent should provide a final summary containing:

Business requirement coverage

Scenarios implemented

Existing components reused

Files created or modified

Code review results

Test execution results

Issues identified and resolved

Pending issues, if any

Outcome: A reusable AI-driven Playwright BDD framework capable of processing new business requirements through a defined requirement-to-execution workflow.