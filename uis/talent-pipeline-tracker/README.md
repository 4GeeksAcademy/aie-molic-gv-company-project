# TrackFlow Talent Pipeline Tracker

A Spanish-language interface for browsing and managing candidate records through the 4Geeks Talent Tracker API. The application supports candidate search, status/stage filters, pagination, detail views, status/stage updates, candidate creation and editing, and notes within candidate details.

## Stack

- Next.js App Router 16, React 19, TypeScript (strict), Tailwind CSS 4
- Native `fetch` API client; no additional state-management library

## Requirements

Use Node.js and npm. Install the dependencies already declared by the project:

```bash
npm ci
```

Set the public API base URL in `.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=https://playground.4geeks.com/tracker/api/v1
```

`.env.example` contains the same non-secret default. Never put credentials or secrets in `NEXT_PUBLIC_*` variables. The app connects to the external 4Geeks API; availability, CORS and server-side access policies are controlled externally.

## Run locally

```bash
npm run dev
```

Open <http://localhost:3000>. Production commands:

```bash
npm run build
npm run start
```

## API and data handling

The client uses the API documented in [`docs/API-REFERENCE.md`](docs/API-REFERENCE.md). It reads candidate lists, details and notes with GET; candidate creation uses POST, profile edits use PUT, status/stage changes use PATCH, and note creation/deletion use POST/DELETE. Candidate deletion is not part of the product UI. Notes are shown only in a candidate detail. Status and stage labels are displayed in Spanish while API values and candidate position text are preserved.

OpenAPI does not fully type all list/note responses; observed shapes are parsed defensively and are not treated as stronger server guarantees.

## Checks

```bash
node --test lib/api/*.test.mjs lib/candidates/*.test.mjs
npx tsc --noEmit
npm run lint
npm run build
```

HTTP write tests use mocked `fetch`; they do not modify shared API data. For milestone validation evidence and known limitations, see [`specs/006-integration-and-validation/tasks.md`](specs/006-integration-and-validation/tasks.md). Requirements and design decisions are documented in [`docs/REQUIREMENTS.md`](docs/REQUIREMENTS.md) and the SDD files under `specs/`.

## Documentation

- [Español](README.es.md)
- [Requirements](docs/REQUIREMENTS.md)
- [API reference](docs/API-REFERENCE.md)
- [Design](docs/DESIGN.md)
