import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { routes } from './routes.js';
export const app = express();
app.use(cors({ origin: env.WEB_ORIGIN }), express.json());
app.use('/api', routes);
