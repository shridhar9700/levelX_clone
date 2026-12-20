# PACE Static Copy (Public Snapshot)

This folder is a static, public-only snapshot of assets served by `https://pace.nxtwave.academy/` for local inspection and educational architecture analysis.

## What this is
- A local copy of publicly accessible HTML/CSS/JS assets.
- Intended for UI/architecture inspection.

## Limits
- No backend included. Features that call `/api/*` require the live backend and will not work fully on localhost.
- Authentication/data flows are not functional in this static copy.
- Not affiliated with or endorsed by NxtWave.

## Run locally
```bash
python -m http.server 4173
```
Then open http://localhost:4173/
