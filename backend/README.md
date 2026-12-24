# DataWiz Events Backend

Zero-dependency Node.js HTTP server for the DataWiz Events page (`/events`).

## Run

```bash
npm start
```

Runs on `http://localhost:4000` (override with `PORT`).

## Endpoints

- `GET /api/health` — liveness check
- `GET /api/events` — list all events
- `GET /api/events/:id` — fetch one event
- `GET /uploads/:filename` — serve uploaded event photos

## Data policy

Read-only with CORS enabled. Contains no admin keys and no invented dates, venues, numbers, highlights, or winners.
