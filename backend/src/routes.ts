import { Router } from 'express';
import type { HealthResponse } from '@krikbuzz/contracts/matches';
export const routes = Router();
routes.get('/health', (_, res) =>
  res.json({ status: 'ok' } satisfies HealthResponse),
);
