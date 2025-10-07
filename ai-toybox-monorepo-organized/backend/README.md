
# Backend (Node/Express)

## Local run
```bash
cp .env.example .env
npm install
node migrations/init-db.js
npm start  # http://localhost:5000
```

## Deploy on Render
- Root Directory: `backend`
- Build: `npm install`
- Start: `npm start`
- Env vars: see `.env.example`
- (Recommended) Add Disk → set `DATABASE_FILE=/var/data/toybox.db`

## Endpoints
- `GET /api/new-week`
- `GET /api/trending`
- `GET /api/most-shared`
- `POST /api/share` (body: { tool, platform })
- `GET /api/health`
