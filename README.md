# Noteme

A small notes app. Sign up, log in, then add, edit and delete notes.

Built with TanStack Start, Drizzle ORM, PostgreSQL and Bun.

## Getting started

You need [Bun](https://bun.sh) and a running PostgreSQL server with an empty database named `noteme`.

```bash
cp .env.example .env     # then set DATABASE_URL to your database
bun install
bun run db:migrate
bun run dev
```

Open http://localhost:3000.

## Run the production build

```bash
bun run build
bun run start
```

## Change the database schema

Edit `src/db/schema.ts`, then:

```bash
bun run db:generate
bun run db:migrate
```
