import type { Ball } from './balls.js';
export type BallEvent = Ball & { type: 'ball' };
export type Subscription = { matchId: string; since: number };
