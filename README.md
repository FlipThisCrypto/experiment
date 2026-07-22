# Not By Chance Outreach Operations Hub

Autonomous, iteration-driven development of a production-quality operations platform for nonprofit outreach to individuals experiencing homelessness.

## Quick Start

```bash
cd ~/experiment

# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm run test

# Build for production
npm run build
```

## Development Status

Project is in initial development phase. Foundation documentation is complete. Core functionality implementation in progress.

See [CURRENT_STATE.md](./CURRENT_STATE.md) for up-to-date product state and running instructions.

## Project Structure

```
src/              # React source code
├── components/   # Reusable components
├── pages/        # Page-level components
├── assets/       # Static assets
├── App.tsx       # Main application
└── main.tsx      # Entry point

public/           # Static files

.autonomous/      # Iteration tracking and logs

docs/            # Additional documentation
```

## Autonomous Iterations

This project uses an autonomous iteration-driven approach. Each iteration:

1. Reads [AUTONOMOUS_MISSION.md](./AUTONOMOUS_MISSION.md) for product philosophy
2. Selects ONE high-leverage improvement
3. Implements, tests, and documents the change
4. Commits with `iteration NNN:` prefix
5. Pushes to origin/main
6. Creates iteration report in `.autonomous/reports/`

See [CHANGELOG.md](./CHANGELOG.md) for completed improvements.

## Documentation

- [CURRENT_STATE.md](./CURRENT_STATE.md) - Current product state
- [DECISIONS.md](./DECISIONS.md) - Architectural decisions
- [BACKLOG.md](./BACKLOG.md) - Validated remaining needs
- [FAILURE_LOG.md](./FAILURE_LOG.md) - Blockers and failed approaches
- [AGENTS.md](./AGENTS.md) - Future agent instructions
- [AUTONOMOUS_MISSION.md](./AUTONOMOUS_MISSION.md) - Product mission
- [CHANGELOG.md](./CHANGELOG.md) - Completed improvements

## Key Technology

- React 18.x with TypeScript
- Vite for build tooling
- Jest + React Testing Library
- ESLint + Prettier + oxlint

## License

This project is maintained as part of Not By Chance Outreach, Inc. nonprofit operations.

## Contact

Rick Aubrey - Rick@FlipThisCrypto.com