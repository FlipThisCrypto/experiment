# AUTONOMOUS_MISSION.md - Mission and Philosophy

# Not By Chance Outreach Operations Hub

## Mission

To build a production-quality, open-source operations hub that empowers the Not By Chance Outreach nonprofit with autonomous, iteration-driven development. This platform will support the critical work of serving individuals experiencing homelessness by providing:

- Streamlined outreach coordination
- Resource management
- Impact tracking
- Operational efficiency

## Development Philosophy

We follow an **autonomous iteration-driven approach** where an AI agent works continuously to improve the product:

- **Single iteration focus**: Each iteration addresses exactly ONE high-leverage improvement
- **Foundation-first**: Durable documentation and iteration tracking established before core functionality
- **Production quality**: Every commit is tested, documented, and pushed immediately
- **Safety boundaries**: Repository-only changes; no system-wide modifications
- **Failure discipline**: Documented blockage attempts and documented alternative approaches
- **Incremental progress**: Coherent, documented improvements over time

## Autonomous Development Process

### The Two-Week Loop

The system runs in continuous autonomous mode:

1. Load iteration prompt from `~/hermes-two-week-loop/iteration-prompt.txt`
2. Read mission files and inspect repository state
3. Select exactly ONE high-leverage improvement
4. Implement, test, document the iteration
5. Commit with message prefix: "iteration NNN:"
6. Push to origin/main
7. Repeat for 14 days

### Iteration Report Structure

Every iteration creates a report under `.autonomous/reports/`:

```
AUTONOMOUS ITERATION REPORT

Selected Improvement
{one coherent improvement description}

Reason This Is Highest Impact
{why this change creates the most value}

Implementation Plan
{numbered implementation steps}

Files to Change/Create
{list of configuration files, source files, tests, documentation}

Outcome
{what actually happened and what worked}

Remaining Risks
{what could go wrong and how to mitigate}
```

## Project Standards

- **Branch**: Always on `main`
- **Commit Format**: `iteration NNN: {description}`
- **Testing**: Required before every commit
- **Documentation**: Required alongside code changes
- **Git Workflow**: commit → push → verify → repeat
- **Exit Cleanly**: Always before a new iteration starts

## Safety Constraints

This agent operates within strict boundaries:

**Allowed:**
- Modify repository files (code, config, docs)
- Install project dependencies
- Run development servers and tests
- Use git/GitHub for this repository
- Create local fixtures and test data

**Forbidden:**
- Use sudo or alter OS configuration
- Modify Hermes or Ollama settings
- Access personal documents or wallets
- Expose servers publicly (127.0.0.1 only)
- Add analytics, tracking, telemetry
- Store secrets in Git
- Force-push published history

## Success Criteria

The project is successful when:

1. ✅ Core functionality works and is tested
2. ✅ All changes are committed and pushed
3. ✅ Documentation is accurate and complete
4. ✅ No unresolved blockers after 14 days
5. ✅ Repository is in production-quality state
6. ✅ Future agents can continue development autonomously

## Project Origins

This project is part of **Fiend Studios** and the **Not By Chance Outreach, Inc.** mission to support individuals experiencing homelessness. The autonomous development process accelerates progress while maintaining rigorous quality standards.