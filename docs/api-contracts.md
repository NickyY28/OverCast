# HTTP contract

Only the health route is implemented. All remaining routes are planned. Use Authorization with a Bearer JWT for protected calls.

| Method | Path | Contract |
| --- | --- | --- |
| GET | /api/health | {"status":"ok"} |
| POST | /api/auth/signup | {email,password,name} returns {token,user} |
| POST | /api/auth/login | {email,password} returns {token,user} |
| GET | /api/matches | includes demo |
| GET | /api/matches/:id/balls?since=<seq> | {balls:[...]} with every subsequent delivery in order |
| POST | /api/matches/:id/predictions | {innings,over,bucket} where bucket is 0-5, 6-10 or 11+ |
| GET | /api/matches/:id/leaderboard | live rankings |
| POST | /api/matches/:id/chat | {text}, 5 per 10 seconds, HTTP 422 for abuse |
| POST | /api/matches/:id/ask | {question} returns {answer} |
| POST | /api/matches/:id/simulate | admin only |
