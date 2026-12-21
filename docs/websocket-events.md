# WebSocket plan

Connect to /ws?matchId=demo&since=120. Each ball has top-level {"type":"ball","seq":121} with an increasing integer sequence.

Register the socket in buffering mode before reading the committed high-water mark. Replay all subsequent deliveries through that mark in ascending order. Drain buffered events, discard duplicates and recover gaps from PostgreSQL before switching to live mode. Reconnect with jitter and the last contiguous sequence. Commentary, chat and leaderboard events never advance this cursor.
