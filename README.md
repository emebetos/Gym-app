# Gym-app

Offline-first PWA gym tracker: 3-day full-body plan, exercise how-to guides
with diagrams, per-week checklists + weight/reps logging, progress charts,
rest timer, and JSON/CSV backup.

## Files
- `index.html` — markup & styles
- `guides.js` — workout plan + exercise guide data
- `app.js` — app logic (state, rendering, timer, backup)
- `sw.js` — service worker (offline cache)
- `smoke.js` — DOM-stub smoke test: `node smoke.js`

Install: serve over HTTP(S) and "Add to Home Screen".
