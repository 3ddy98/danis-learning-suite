---
name: verify-and-ship
description: >-
  Use before committing or redeploying any change to Dani's Learning Suite:
  runs TypeScript build, oxlint, unit tests, SQLite and PostgreSQL smoke tests,
  isolated browser verification, and safe live server restarts.
---

# Verify and Ship Changes

Never commit or redeploy without running the full verification gate. Always protect local learner records (`data/app.db` and the `danis_learning_suite` PostgreSQL database) by running tests and browser previews strictly against throwaway databases.

## 1. Mandatory Code & SQLite Gate

```bash
npm run build && npm run lint && npm test
```

- `npm run build` — `tsc -b && vite build` (must exit 0 with zero TypeScript errors). **Check chunk sizes:** `dist/assets/index-*.js` should stay lean (~250 KB, not regressing into a multi-MB eager bundle).
- `npm run lint` — `oxlint` across all `src/` files (0 errors).
- `npm test` — all `tests/*.test.mjs` unit, authoring, lab, module-parity (`tests/modules.test.mjs`), Bamboo Canes (`tests/bamboo.test.mjs`), and tutor suites + `tests/smoke.mjs` (44+ API checks) against a temporary isolated SQLite database.

## 2. PostgreSQL End-to-End Smoke Test (Required for Backend/DB Changes)

When touching `server/db.mjs`, `server/index.mjs`, `scripts/migrate-sqlite-to-pg.mjs`, or persistence logic, run the smoke suite against a **throwaway PostgreSQL database** on the `dls-postgres` Podman container (never touch `danis_learning_suite`):

```bash
podman exec dls-postgres psql -U dls -d postgres \
  -c "DROP DATABASE IF EXISTS dls_smoke_test;" \
  -c "CREATE DATABASE dls_smoke_test;"

SMOKE_PORT=8798 \
SMOKE_DATABASE_URL="postgresql://dls:dls_local_dev@127.0.0.1:5432/dls_smoke_test" \
  node tests/smoke.mjs
RC=$?

podman exec dls-postgres psql -U dls -d postgres \
  -c "DROP DATABASE IF EXISTS dls_smoke_test;"
exit $RC
```

Confirm `PASS  health ok + postgres db=postgres` and `ALL SMOKE TESTS PASSED`.

## 3. Isolated Browser Verification (Required for UI/Module Changes)

Never test signups or throwaway data against the production database on port `8787`. Spin up an isolated preview server on a spare port:

- **Isolated SQLite preview** (note: `server/db.mjs` writes SQLite to `<cwd>/data/app.db`, so always `cd` into a temp directory with `dist` symlinked):
  ```bash
  rm -rf /tmp/dls-preview && mkdir -p /tmp/dls-preview
  ln -s "$PWD/dist" /tmp/dls-preview/dist
  (cd /tmp/dls-preview && PORT=8796 node "$PWD/server/index.mjs")
  ```
- **Isolated PostgreSQL preview (with real AI streaming):** Create a throwaway DB (`dls_browser_preview`), launch with `PORT=8795 DATABASE_URL="postgresql://dls:dls_local_dev@127.0.0.1:5432/dls_browser_preview" node --env-file-if-exists=.env server/index.mjs`, and drop `dls_browser_preview` when finished.

Check at **desktop (`1440×900` or `1280×900`)** and **mobile (`390×844`)** in **Light and Dark mode**, **EN and ES**:
- Zero uncaught console/page errors and zero failed `/api/` requests
- Zero horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`)
- Clean MathJax rendering (zero `.mjx-merror`, zero raw TeX delimiters)
- Clean contrast and dark-mode legibility across cards, tables, schematics, and the AI Tutor sidebar

Clean up the preview process and temp directory/database immediately after verification.

## 4. Commit Hygiene & Safe Live Redeploy

1. Check `git status -s`: confirm `.env`, `data/`, and any temporary artifacts are never staged.
2. Commit with a clear, scoped commit message.
3. **Frontend-only rebuilds:** `server/index.mjs` reads `dist/` from disk per request, so `npm run build` updates the live UI immediately — verify the new bundle hash via `curl -fsS http://localhost:8787/ | grep -o 'assets/index-[^"]*'`.
4. **Server / `.env` changes:** Restart the live process safely by explicit PID (**never** run `pkill -f "server/index.mjs"` in the same shell command that launches `server/index.mjs` — `pkill` will match and kill its own command line):
   ```bash
   pgrep -af "server/index.mjs"
   kill <OLD_PID>
   sleep 0.5
   setsid nohup node --env-file-if-exists=.env server/index.mjs > /tmp/dls-server.log 2>&1 < /dev/null &
   sleep 1.5
   curl -fsS http://localhost:8787/api/health
   ```
5. Confirm `/api/health` returns `{"ok":true,"db":"postgres",...}` (or `"sqlite"` if `DATABASE_URL` is unset) and `podman ps --filter name=dls-postgres` shows `Up` when using PostgreSQL.
