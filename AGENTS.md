# Agents: toranpu

- **Ports.** Only 8950 to 8974 (this repo's block): 8950 demo and dev server, 8951 browser tests, 8952 pictures, 8953 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
