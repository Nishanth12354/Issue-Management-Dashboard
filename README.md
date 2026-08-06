# Issueflow

Issueflow is a production-style issue management workspace that adapts to each user. New accounts begin with guided setup rather than a prefilled demo, and every dashboard metric, project card, team workload, activity item, and Kanban issue comes from information entered by that workspace owner.

## Visual direction

Issueflow uses an editorial operations-control-room aesthetic: a compact horizontal command bar, warm paper surfaces, crisp borders, offset shadows, and high-signal lime and coral accents. The interface is intentionally distinct from conventional blue-sidebar dashboards while remaining responsive and accessible.

## Personal by design

Each user enters their own:

- name, email, role, and organization
- workspace name
- projects, descriptions, and target dates
- teammates and roles
- issues, priorities, types, labels, assignments, and deadlines

No sample identities, company names, or issues are presented as the user’s data. Every database query is scoped to the current authenticated workspace owner.

## Features

- Guided workspace onboarding
- Personalized dashboard metrics and charts
- Project creation and progress calculation
- Team-member management and workload totals
- Searchable issues and “My issues” filtering
- Drag-and-drop four-stage Kanban board
- Priority, label, type, assignment, and due-date tracking
- Workspace activity feed and helpful empty states
- Responsive desktop and mobile layouts
- User-scoped REST APIs backed by Cloudflare D1

## Local development

Requires Node.js 22.13 or later.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Build the deployable worker with:

```bash
npm run build
```

## Data and API

The relational schema is in `db/schema.ts`. Generate migrations after schema changes with `npm run db:generate`.

Personalized endpoints include:

- `GET /api/workspace`
- `POST /api/workspace/setup`
- `POST /api/workspace/projects`
- `POST /api/workspace/members`
- `POST /api/workspace/issues`
- `PUT /api/workspace/issues/:id`

All write endpoints validate required fields, use prepared statements, and return JSON errors with appropriate status codes.

## Deployment

The full Cloudflare-compatible worker deploys with the included Sites configuration and D1 binding. This is the recommended deployment for durable multi-user data.

### Netlify portfolio demo

The repository also includes `netlify.toml` and `npm run build:netlify`. Netlify uses `dist/client` as its publish directory. This static version is suitable as an interactive portfolio demo; durable multi-user data requires the full worker deployment or adapting the API to a Netlify-supported function and database runtime.

## Project structure

- `app/` — personalized product interface and REST routes
- `db/` — relational schema and database helper
- `drizzle/` — generated migrations
- `worker/` — Cloudflare-compatible deployment entry point
- `public/` — static assets
- `screenshots/` — product captures
- `tests/` — automated checks
