# Docker Development

This Docker setup is for local SRAMS development only. It runs the Next.js dev server with hot reload and stores SQLite data in a Docker named volume.

## Requirements

- Docker Desktop or Docker Engine with Compose v2
- Docker Compose v2.22+ for `develop.watch`
- Port `3000` available on the host

## Start Development

```bash
npm run docker:dev
```

The app will be available at `http://localhost:3000`.

This starts Compose with watch mode:

```bash
docker compose up --watch
```

Source changes are synced into the container and picked up by the Next.js dev
server. Dependency or Dockerfile changes trigger a service rebuild.

If your Docker Compose version does not support watch mode, use the fallback:

```bash
npm run docker:dev:no-watch
```

## Rebuild The Dev Image

Run this after dependency or Dockerfile changes:

```bash
npm run docker:dev:build
```

## Stop Containers

```bash
npm run docker:down
```

## Run Database Migrations

With the dev container running:

```bash
docker compose exec srams-web npm run db:migrate
```

The container uses:

```bash
DATABASE_URL=/app/data/srams.sqlite
```

The `/app/data` directory is backed by the `srams-data` Docker named volume.
Run migrations inside the container when using Docker; migrating the host
`./data/srams.sqlite` file does not update the Docker named volume.

## View Logs

```bash
docker compose logs -f srams-web
```

## Reset The Development Database

This deletes the SQLite data stored in the named volume:

```bash
docker compose down -v
```

Then rebuild or restart the dev container:

```bash
npm run docker:dev
```

## Notes

- This is not a production image.
- The compose file sets development-only placeholder secrets.
- Do not use the development `AUTH_SECRET` outside local development.
- Source files are synced into the container through Docker Compose Watch.
- `/app/node_modules` is isolated inside the container so host dependencies do not overwrite Linux-native packages such as `better-sqlite3`.
- `WATCHPACK_POLLING=true` remains enabled so Next.js reliably detects synced file changes on Windows.
