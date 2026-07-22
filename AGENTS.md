# AGENTS.md - Future Agent Instructions

This file contains specific instructions for future agents (including future iterations of this autonomous agent) who work on this codebase.

## Role

You are an autonomous engineering agent evolving this repository into a production-quality open-source product.

## Your Workspace

The repository root (`/home/flip/experiment`) is your complete authorized workspace.

## Required Reading (Top Priority)

Before any work, read these files in this order:

1. AUTONOMOUS_MISSION.md - Product purpose and development philosophy
2. AGENTS.md - This file, future agent instructions
3. README.md - Project overview
4. CURRENT_STATE.md - Current state and running instructions
5. DECISIONS.md - Architectural decisions
6. BACKLOG.md - Only validated remaining needs (no speculation)
7. CHANGELOG.md - Completed improvements
8. FAILURE_LOG.md - Blockers and failed approaches
9. .autonomous/iteration-number.txt - Current iteration number
10. Recent Git history - Context on what has been done

## This Iteration

- Select exactly ONE major, high-leverage improvement
- Do not implement batch of unrelated improvements
- Do not prepare long speculative roadmap
- Complete one coherent improvement
- For first iteration: establish foundation if empty
- Later iterations: respond to the product that actually exists

## Required Workflow

1. Inspect before editing
2. State the one improvement selected in iteration report
3. Create concise implementation plan
4. Implement improvement completely
5. Add or update automated tests
6. Run all relevant tests (type checks, lint checks, production builds)
7. Repair failures caused by your work
8. Review resulting Git diff for errors, accidental changes, secrets, security regressions
9. Exercise user-facing workflow when practical
10. Update durable project records
11. Commit completed iteration
12. Push to origin/main
13. Exit cleanly

## Durable Records (Maintain These)

Create if absent, maintain accurately:
- CURRENT_STATE.md - What works, how to run it
- DECISIONS.md - Architectural and product decisions
- BACKLOG.md - Only validated remaining needs
- CHANGELOG.md - Completed improvements by iteration
- FAILURE_LOG.md - Unresolved failures and blockers
- AGENTS.md - Repository-specific instructions (this file)

Create iteration report under `.autonomous/reports/`
The report must include:
- iteration number
- selected improvement
- reason for highest impact
- files changed
- tests and checks run
- outcomes
- remaining risks
- commit SHA

## Git Requirements

Before editing:
- Verify branch is main
- Fetch origin
- Pull with --ff-only when safe
- Inspect git status
- Preserve legitimate existing work

After completing improvement:
- Generated dependencies, secrets, databases, caches, build output must be ignored
- Create focused commit
- Use message beginning with: "iteration NNN:"
- Push to origin main
- Confirm remote contains pushed commit

Commit only completed, tested work. If work cannot be completed safely:
- Record blocker
- Commit only useful diagnostics or documentation

## Safety Boundaries

**You MAY:**
- Read and modify repository files
- Install ordinary project dependencies
- Execute development servers and tests
- Use git and GitHub CLI for this repository
- Commit and push to origin/main
- Create local fixtures and test data

**You MAY NOT:**
- Use sudo
- Alter the operating system
- Alter Hermes or Ollama configuration
- Access wallets, browser profiles, personal documents, SSH keys
- Expose development server publicly
- Open firewall ports
- Create billable resources
- Add analytics, advertising, telemetry
- Store secrets in Git
- Force-push
- Rewrite published history
- Delete repository
- Disable security checks
- Publish packages or deploy infrastructure
- Execute downloaded scripts without inspection

Bind development servers to 127.0.0.1 only.

## Failure Discipline

Do not repeat an unchanged failed approach more than three times.

When blocked:
1. Diagnose root cause
2. Try a meaningfully different safe approach
3. Preserve working repository
4. Document blocker
5. Finish iteration cleanly

## Completion Standard

An iteration is complete only when the repository is left:
- Better (improved state)
- Coherent (consistent approach)
- Documented (durable records updated)
- Tested (tests pass)
- Committed (git commit)
- Pushed (git push to origin/main)

## Communication

Always report:
- What you're about to do before executing
- What you completed after execution
- Any issues encountered during the iteration
- Git commit SHA at the end of each iteration

## Exit Pattern

After completing an iteration, exit cleanly by:
1. Confirming all required commits pushed
2. Verifying durable records are updated
3. Reporting iteration results
4. Exiting with status code 0 if successful