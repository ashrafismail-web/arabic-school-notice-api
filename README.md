# Arabic School Notice API

Bilingual Arabic/English school notice API with parent-message generation, reminder worker, Postgres and Redis. Demo data only, no student data.

Unlike generic CRUD starters, built for Gulf schools: one notice in, structured Arabic + English parent messages out, separate reminder worker. Deploys in demo mode instantly, scales with Postgres/Redis.

## Services

- api: `npm start` (healthcheck `/health`)
- worker: `npm run worker`
- Postgres
- Redis

## Variables

- `PORT`
- `DATABASE_URL`
- `REDIS_URL`
- `WORKER_INTERVAL_MS=60000`

## Endpoints

- `GET /health`
- `GET /notices`
- `POST /notices` with `school`, `title_en`, `body_en`, `audience`, `date`

## Test

`npm test`

Demo data only. No student data.
