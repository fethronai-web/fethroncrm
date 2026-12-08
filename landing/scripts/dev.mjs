/**
 * `npm run dev` = next dev (Turbopack) + background warm-up.
 * Turbopack compiles a route the first time it's requested; that's the "click → wait" delay.
 * This script requests every route once as soon as the server is up, so by the time you
 * click around, pages are already compiled. Add new routes to ROUTES.
 */
import { spawn } from "node:child_process";
import { createServer } from "node:net";

const PORT = process.env.PORT ?? "3002";
const ROUTES = ["/", "/features", "/features/admissions-crm", "/pricing", "/faq", "/blog", "/blog/facebook-ads-for-school-admissions", "/about", "/contact", "/security", "/privacy", "/terms", "/refund-policy", "/blog/how-to-increase-school-admissions", "/does-not-exist"];

// Fail fast with a clear message instead of silently warming someone else's server.
const free = await new Promise((resolve) => {
  const srv = createServer().once("error", () => resolve(false)).once("listening", () => srv.close(() => resolve(true)));
  srv.listen(Number(PORT));
});
if (!free) {
  console.error(`
  ✗ Port ${PORT} is already in use. Stop that app or run: PORT=<other> npm run dev
`);
  process.exit(1);
}

const next = spawn("npx", ["next", "dev", "--port", PORT], { stdio: "inherit", shell: true });
const stop = () => next.kill();
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
next.on("exit", (code) => process.exit(code ?? 0));

async function warm() {
  const base = `http://localhost:${PORT}`;
  for (let i = 0; i < 60; i++) {
    try {
      await fetch(base, { redirect: "manual" });
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  const started = Date.now();
  await Promise.all(ROUTES.map((r) => fetch(base + r).catch(() => {})));
  console.log(`\n  ✓ warmed ${ROUTES.length} routes in ${((Date.now() - started) / 1000).toFixed(1)}s — clicks are instant now\n`);
}
warm();
