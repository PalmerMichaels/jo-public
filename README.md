# jo-public

Clean-room public TypeScript demo for the requested YC 2026 company concept: a personal AI that "knows you." The app demonstrates onboarding, synthetic user memory, a personal context graph, role-aware tasks, assistant interactions, mocked integrations, and privacy boundaries.

## What This Is

- A runnable Vite + React + TypeScript web app.
- An original implementation based only on public descriptions and the requested scope.
- A local demo using fictional seed data for a synthetic person named Mara Chen.
- A product-concept prototype, not a production assistant.

## What This Is Not

- Not affiliated with, endorsed by, or connected to jo, askjo.ai, Y Combinator, or any related entity.
- Not copied from proprietary source, private data, logos, screenshots, brand assets, marketing copy, or product UI.
- Not connected to real calendars, documents, task managers, email, chat, or other third-party services.
- Not a tool for medical, legal, financial, employment, housing, credit, or other regulated decisions.

## Features

- Synthetic onboarding profile with roles, routines, operating principles, and boundaries.
- Memory workspace with confidence, source, and visibility labels.
- Personal context graph showing relationships among roles, projects, preferences, routines, and tasks.
- Synthetic assistant interactions that cite the memories used for each response.
- Role-aware task board with status, next step, and linked context.
- Mock integration cards that demonstrate integration states without credentials or network calls.
- Validation script for seed data consistency and clean-room privacy constraints.

## Run Locally

```bash
npm install
npm run dev
```

## Validate And Build

```bash
npm run validate
npm run build
```

## Synthetic Data

Seed data lives in `src/data/seed.ts`. It is entirely fictional and includes:

- User profile
- Memories
- Context graph nodes and edges
- Role-aware tasks
- Synthetic interactions
- Mock integrations

## Privacy And Clean-Room Scope

This implementation intentionally avoids account scraping, credential collection, private-data ingestion, real external API calls, access-control bypassing, proprietary assets, and GitHub Project field sync. All integrations are mocked and all data is synthetic.
