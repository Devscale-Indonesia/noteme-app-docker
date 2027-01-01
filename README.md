# Noteme

A small notes app for learning Docker and Docker Compose. Sign up, log in, then add, edit and delete notes.

Built with TanStack Start, Drizzle ORM, PostgreSQL and Bun.

## Run everything with Docker Compose

```bash
docker compose up --build
```

Open http://localhost:3000.

This starts three services, in order:

1. `db`: PostgreSQL, with its data stored in the `db-data` volume
2. `migrate`: creates the tables, then exits
3. `app`: the web app

```bash
docker compose down      # stop, keep the data
docker compose down -v   # stop, delete the data
```

## Run the app locally, with only the database in Docker

```bash
cp .env.example .env
bun install
docker compose up -d db
bun run db:migrate
bun run dev
```

The app connects to `localhost:5432` here, because it runs outside Docker. Inside Compose it connects to `db:5432`, because services reach each other by service name.

## Change the database schema

Edit `src/db/schema.ts`, then:

```bash
bun run db:generate
bun run db:migrate
```
