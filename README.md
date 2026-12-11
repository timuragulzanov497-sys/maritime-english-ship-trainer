# Maritime English

47 lessons for classroom teaching, with vocabulary audio, presentations, tasks and session results.

Run `npm ci` then `npm run check` (Node.js 22+) to validate all lessons and audio paths, build the Worker lesson bundle and run API security/scoring tests. Run `npx playwright test` for browser checks and `npx wrangler deploy --dry-run --config lessons/pilot/worker/wrangler.toml` to validate the deployment bundle. Install Chromium with `npx playwright install chromium` if no system Chromium is available.

Static entry: `lessons/pilot/index.html`. The Worker must be deployed separately; a Vercel deployment does not update Cloudflare.

## Deploy the protected session API

From the repository root run `npm run check` to generate the required lesson bundle, then `cd lessons/pilot/worker`. Repeat the build whenever lesson content changes.
Set a long random teacher key using `npx wrangler secret put TEACHER_SECRET` and deploy with `npx wrangler deploy`.
Set `ALLOWED_ORIGINS` in `wrangler.toml` to the exact frontend origins (comma-separated). The rate limiter binding in that file limits each client IP to 120 requests/minute; consider classroom shared IPs when tuning it.

The teacher enters the key when creating a session. The server issues a separate per-session management token saved in that browser. Student QR links contain only the classroom code. Existing sessions from the old API must be recreated. The frontend and Worker must be released together.

Scores are computed by the server from submitted answers. The public learning material still contains answer keys; this is a classroom learning tool, not a protected examination system. Student names are self-declared. Strong student identity and durable exam attempts would require a separate enrollment flow.

## Remaining work

External Wikimedia images are still used; offline media packaging and license attribution need a dedicated pass. Shared KV is eventually consistent, so new sessions/results can take time to appear across locations. Results expire with the session; export before ending a lesson if a permanent record is required.
