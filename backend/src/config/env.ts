import 'dotenv/config';
import { z } from 'zod';
export const env = z
  .object({
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),
    WEB_ORIGIN: z.url().default('http://localhost:3000'),
  })
  .parse(process.env);
