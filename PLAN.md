# Clean-Room Implementation Plan

## Objective

Build an original public TypeScript web app for `jo-public` that demonstrates the public concept of a personal AI that "knows you" without using private data, proprietary source, restricted integrations, brand assets, logos, or copied product design.

## Scope

- Create a runnable Vite + TypeScript single-page app.
- Model a synthetic onboarding flow that captures fictional preferences, roles, routines, and boundaries.
- Provide a user memory/profile workspace using generated seed data only.
- Visualize a personal context graph connecting people, projects, tasks, preferences, and routines.
- Demonstrate synthetic interactions where the assistant explains which memories informed a suggestion.
- Include role-aware task and status management for work, home, health, and learning contexts.
- Add mocked integrations that never authenticate, scrape, or call third-party services.
- Include clear clean-room, privacy, and non-regulated-use disclaimers in the app and README.

## Implementation Steps

1. Initialize a minimal TypeScript/Vite project with scripts for development, build, and validation.
2. Add seed data under `src/data` containing only fictional user profile, memories, graph nodes, graph edges, tasks, interactions, and mock integration states.
3. Implement typed domain models in TypeScript.
4. Build accessible UI sections for onboarding, memory workspace, context graph, interactions, task/status dashboard, integrations, and safety boundaries.
5. Add validation tests that verify seed data integrity, privacy constraints, and graph/task consistency.
6. Document setup, clean-room limitations, and scope boundaries in README.
7. Run validation and production build, then commit and push to `origin/main`.

## Clean-Room Constraints

- Use only public descriptions and the user-provided scope.
- Do not copy proprietary text, code, visual design, logos, trademarks, screenshots, private data, or assets.
- Use synthetic data and mocked integrations only.
- Do not collect credentials, ingest private accounts, bypass access controls, or call real third-party APIs.
- Do not perform GitHub Project field sync.

## Validation

- `npm run validate` checks synthetic-data rules and relationship consistency.
- `npm run build` verifies the TypeScript application compiles for production.
