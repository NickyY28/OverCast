# Test plan

Current smoke tests cover the HTTP health response and an accessible status message.

Add Vitest and Supertest coverage for roles, every route, cricket rules, racing predictions, duplicate settlement, chat limits and moderation, delayed commentary and unsupported statistics. Use k6 against the deployed link with 50 simultaneous clients. Compare each sequence against committed deliveries and check every receipt within one second using synchronized clocks. Disconnect during replay and test across two hubs. Verify the demo never exceeds three seconds between deliveries, including loop boundaries.
