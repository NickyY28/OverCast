# Krikbuzz Live

This npm workspace contains a Next.js shell, an Express health endpoint and type-only shared contracts. The live match, database models, auth, chat, predictions, AI and WebSocket server are planned. Empty directories mark feature boundaries.

## Local development

Use Node 20.19.4 or a compatible newer LTS with npm. Run commands from the workspace root.

```powershell
npm ci
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env.local
npm run dev
```

Copy the examples only on first setup. Open [the app](http://localhost:3000) or [the health endpoint](http://localhost:4000/api/health). The shell works without credentials or database services.

For local infrastructure run `docker compose up -d`. The development credentials are for local use only. Set private keys in backend/.env before implementing auth and AI. Run `npm run generate` after changing the Prisma schema.

## Checks

Run `npm test`, `npm run typecheck`, `npm run lint` and `npm run build`. See [API contracts](docs/api-contracts.md), [architecture](docs/architecture.md), [replay](docs/websocket-events.md), [scaling](docs/scaling.md) and [test plan](docs/testing.md).
