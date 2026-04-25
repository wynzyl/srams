# Docker Development

This Docker setup is for local SRAMS development only. It runs the Next.js dev server with hot reload and stores SQLite data in a Docker named volume.

## Requirements

- Docker Desktop or Docker Engine with Compose v2
- Port `3000` available on the host

## Start Development

```bash
npm run docker:dev
```

The app will be available at `http://localhost:3000`.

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
- Source files are bind-mounted into the container for hot reload.
- `/app/node_modules` is isolated inside the container so host dependencies do not overwrite Linux-native packages such as `better-sqlite3`.
