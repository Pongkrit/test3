# RunParn Demo: Notes (Backend + DB -> Frontend UI)

Minimal example repo:
- Node backend (Express)
- MySQL/MariaDB (via RunParn injected env vars)
- Auto-creates a `notes` table
- Serves an HTML UI that calls the API and shows DB data

## Folder structure (matches RunParn lite rules)
- `backend/` contains `package.json` with `scripts.start`
- `frontend/` contains `index.html` (optional; backend serves the UI at `/`)

## Run on RunParn
1) Submit the repo URL in RunParn
2) Click **Launch / Open Backend (with DB + public port)**
3) Open preview. You will see a Notes UI.
4) Add a note → saved to DB → UI reloads from DB.

Verify via DBeaver/Workbench using the DB access box on the preview page.

## Run locally (optional)
Provide your own DB and set:
DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS
