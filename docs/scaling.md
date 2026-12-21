# Scaling plan

Run one simulator and two ws hubs. Publish committed deliveries via Redis Pub/Sub and serialize once per hub. Use PostgreSQL to repair subscriber gaps. At 100,000 fans monitor egress, event loop delays, socket memory and reconnect spikes. Bound slow-client queues and recover through replay.
