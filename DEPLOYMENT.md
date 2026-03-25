# Deployment Plan

This project is ready to launch in a low-cost split:

- `Vercel`
  - hosts the Next.js app
  - runs the public site and dev/operator routes
  - runs a daily cron job on the Hobby plan
- `Neon`
  - hosts the PostgreSQL database used by Prisma
- `Railway` later
  - optional always-on worker if you outgrow Vercel Hobby's once-daily cron limit

## Recommended launch shape

### Phase 1: Free-ish launch

Use:

- Vercel Hobby
- Neon free Postgres

Behavior:

- The site stays online
- A Vercel cron job calls `/api/internal/advance-world` once per day
- Each cron run advances the simulated world and writes the new snapshot back to Postgres

This is enough to:

- put the product online
- start collecting visit data
- keep the world moving
- validate the runtime loop publicly

## Environment variables

Required:

- `DATABASE_URL`
- `CRON_SECRET`

Set the same `CRON_SECRET` in Vercel project environment variables and when manually calling the route.

Example manual trigger:

```bash
curl -X POST "https://your-app.vercel.app/api/internal/advance-world" \
  -H "Authorization: Bearer $CRON_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"steps":1,"source":"scheduled"}'
```

## Vercel cron behavior

[`vercel.json`](./vercel.json) includes a cron entry that calls:

```txt
/api/internal/advance-world?steps=1&source=scheduled
```

Schedule:

- `0 17 * * *`
- Runs daily at `17:00 UTC`

Notes:

- On the Hobby plan, Vercel cron jobs can only run once per day
- Invocation timing is approximate, not exact
- Vercel cron calls the endpoint with `GET`, so the route supports both `GET` and `POST`

## Why the route is internal

The runtime trigger endpoint is intentionally protected:

- it requires `CRON_SECRET`
- it clamps `steps` to prevent accidental runaway execution
- it reports persistence mode so you can tell whether the app is writing to Postgres or falling back to in-memory state

## When to add Railway

Move the scheduler/worker to Railway when you need:

- more than one world advance per day
- tighter timing
- longer-running background jobs
- autonomous 24/7 behavior

At that point:

- keep Vercel for the frontend and APIs
- keep Neon for Postgres
- run a small Railway worker that periodically calls the same internal route or directly invokes the scheduler

## First deployment checklist

1. Create a Neon database
2. Set `DATABASE_URL` in Vercel
3. Set `CRON_SECRET` in Vercel
4. Deploy the app to Vercel
5. Run Prisma migration against Neon
6. Seed the database
7. Manually trigger `/api/internal/advance-world` once to verify persistence
8. Confirm that the dev surface shows persistence mode as `database`

## Important current limitation

The app can persist and advance world state today, but the free launch path is still a scheduled simulation, not a truly continuous agent loop.

That is fine for the current goal:

- get online
- gather data
- validate the runtime framework
- upgrade the worker model after public feedback starts coming in
