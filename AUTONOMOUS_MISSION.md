# Two-Week Autonomous Product Experiment

## Product

Build **Not By Chance Outreach Operations Hub**, a polished, local-first,
open-source web application for planning and documenting homeless outreach.

This repository intentionally begins as an empty shell. The agent must turn it
into a genuinely useful, reliable, documented product through repeated,
single-improvement iterations.

## Intended users

The application is initially for a small nonprofit outreach team. It should
eventually be usable by additional authorized team members, but it must not
require sensitive client information.

## Core product direction

The product should help with workflows such as:

- planning outreach events
- estimating supplies based on expected attendance
- tracking inventory and donations
- producing packing and vehicle-loading checklists
- assigning volunteers
- recording expenses and mileage
- recording aggregate outreach outcomes
- producing printable and exportable reports
- supporting mobile and offline field use
- preserving data through backup and restore

These are product directions, not a mandatory upfront feature list.

## Autonomous development philosophy

At the beginning of every iteration:

1. Inspect the actual repository and running product.
2. Read the mission, current state, prior decisions, and recent Git history.
3. Identify the single highest-impact remaining improvement.
4. Complete that one improvement to a high standard.
5. Test, review, document, commit, and push it.
6. Exit so the next iteration begins with fresh model context.

Never plan dozens of future iterations upfront.

## Product constraints

- Use a maintainable, well-supported technology stack.
- Prefer a local-first architecture.
- Avoid paid APIs and unnecessary external dependencies.
- Do not collect names, exact camp locations, medical details, or other
  sensitive client information.
- Never place credentials or secrets in the repository.
- Maintain a responsive, accessible interface.
- Preserve working functionality.
- Include meaningful automated tests.
- Keep installation and operation understandable to a capable nonexpert.
- The application must remain open source.
