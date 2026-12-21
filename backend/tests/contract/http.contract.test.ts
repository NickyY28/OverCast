import { test } from 'vitest';
import request from 'supertest';
import { app } from '../../src/app.js';
test('health response matches the public contract', async () => {
  await request(app).get('/api/health').expect(200, { status: 'ok' });
});
