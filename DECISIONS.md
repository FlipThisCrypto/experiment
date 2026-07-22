# DECISIONS.md - Architectural and Product Decisions

## Autonomous Development Philosophy

This project follows an autonomous, iteration-driven development approach where an AI agent runs continuously to improve the product. Key principles:

- Single iteration focus: Each iteration addresses exactly one high-leverage improvement
- Foundation-first: Durable records (CURRENT_STATE.md, DECISIONS.md, BACKLOG.md, CHANGELOG.md, FAILURE_LOG.md, AGENTS.md) are created before core functionality
- Production quality: Every commit is tested, documented, and pushed
- Safety boundaries: Repository-only changes; no system-wide modifications
- Failure discipline: Documented blockage attempts and alternative approaches

## Technology Stack

- Framework: React 18.x with TypeScript
- Build tool: Vite
- Testing: Jest + React Testing Library
- Linting: ESLint + Prettier
- Style guide: oxlint (configured)
- Node.js version: 20.x

## Project Structure

```
experiment/
├── src/                    # React source code
│   ├── components/        # Reusable React components
│   ├── pages/            # Page-level components
│   ├── assets/          # Static assets (images, svg)
│   ├── App.tsx          # Main application
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static files served directly
├── .autonomous/         # Iteration tracking and logs
├── CURRENT_STATE.md    # Current product documentation
├── DECISIONS.md        # Architectural decisions
├── BACKLOG.md          # Validated remaining needs
├── CHANGELOG.md        # Completed improvements
├── FAILURE_LOG.md      # Unresolved failures
├── AGENTS.md           # Future agent instructions
├── AUTONOMOUS_MISSION.md  # Product mission
└── README.md           # Project overview
```

## Git Workflow

- Main branch: main
- Commit prefix: iteration NNN:
- Commit message format: iteration {number}: {description}
- Auto-push: Every iteration commit is pushed immediately
- FF-only merges: Safe fetch and merge strategy

## Safety Constraints

- Development servers bind to 127.0.0.1 only
- No sudo usage
- No modifications to Hermes or Ollama configurations
- No access to wallets, browser profiles, or personal documents
- No telemetry, analytics, or advertising
- Secrets NEVER stored in Git
- No force-pushing published history
- No downloaded scripts without inspection