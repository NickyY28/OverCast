# Implementation plan

1. Define Prisma models for users, players, matches, innings, balls, predictions and chat. Seed demo and provision admins separately. Signups always create fans. Use bcrypt and verify JWT roles server-side.
2. Implement pure cricket rules, then persist score and delivery atomically. Count legal balls for overs and run rate. Loop demo forever on a two-second target with at most three seconds between balls. Keep seq increasing across cycles.
3. Connect replay and fan-out to the mobile scorecard. Include loading, empty, offline and error states, keyboard support and accessible announcements.
4. Lock next-over predictions at the first delivery under the same row lock as submissions. Enforce uniqueness by user, match, cycle, innings and over. Settle once after completion for 10 exact, 3 adjacent or 0 points and publish rankings.
5. Apply an atomic Redis sliding window before request-time AI moderation. Broadcast approved chat only.
6. Generate one line per ball through an independent Redis queue using only that delivery. Recover missing commentary on restart. Answer questions with verified database facts, render numbers from those facts and refuse unsupported questions.
7. Exercise two hubs and consider three grounded innings highlights, wicket notifications, offline scorecards and voice questions.

Keep validation, HTTP controllers, services and Prisma repositories within each backend module. The engine has no infrastructure dependencies. Import shared contracts with import type.
