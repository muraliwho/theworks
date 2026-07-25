# CLAUDE.md

Guidance for AI assistants (and humans) working in this repository.

## Project overview

**theworks** is currently a sample/scaffold project. As of this writing the
repository contains no application source code — only:

- `README.md` — a one-line description ("This is the sample project called the works")
- `CLAUDE.md` — this file

There is no build system, dependency manifest, test suite, CI configuration, or
application code yet. Treat this repo as a blank slate that is expected to grow.

> **Keep this file honest.** The sections below describe the intended state once
> code lands. When you add real structure (a language, a build tool, tests, etc.),
> update the corresponding section to reflect what actually exists and remove any
> guidance that no longer applies. Do not document tooling that isn't present.

## Repository structure

```
theworks/
├── public/
│   └── index.html           # Frontend: responsive web app
├── server.js                # Express server with REST API
├── db.js                    # SQLite database layer
├── package.json             # Node.js dependencies
├── feedback.db              # SQLite database (auto-created)
├── README.md                # Project description
└── CLAUDE.md                # This file — guidance for AI assistants
```

Update this tree as directories and files are added.

## Development workflow

### Branching

- The default branch is `master`.
- Do all work on a dedicated feature branch — never commit directly to `master`.
- Use short, descriptive, kebab-case branch names (e.g. `add-http-server`,
  `fix-config-parsing`).

### Commits

- Write clear, imperative-mood commit subjects ("Add config loader", not
  "Added config loader" or "Adds config loader").
- Keep commits focused; group related changes together.
- Explain the *why* in the body when the change isn't self-evident.

### Pull requests

- Open a PR from your feature branch against `master`.
- Do not create a PR unless it's explicitly requested.
- Keep PRs scoped to a single concern so they're easy to review.

## Build, test, and run

**Team Feedback Tracker** is a Node.js web app with SQLite backend.

- **Install dependencies:** `npm install`
- **Run locally:** `npm start` (starts server on http://localhost:3000)
- **Watch mode (development):** `npm run dev` (auto-restarts on file changes)
- **Build:** Not needed; app runs from source
- **Run tests:** No test suite yet

The app auto-creates `feedback.db` on first run. All data is persisted to SQLite.

## Architecture

**Team Feedback Tracker** is a full-stack web application:

- **Frontend:** Vanilla HTML/CSS/JavaScript, responsive design, dark/light theme support
- **Backend:** Node.js with Express, REST API
- **Database:** SQLite with better-sqlite3, auto-initialized on startup
- **Data Model:**
  - `people` table: team member names with feedback count
  - `feedback` table: feedback entries with sentiment type, text, and timestamp
  - Foreign key constraints and indexes for performance

**API Endpoints:**
- `GET /api/people` — list all team members
- `POST /api/people` — add a team member
- `DELETE /api/people/:id` — remove a person and their feedback
- `GET /api/feedback/:personId` — get feedback for a specific person
- `POST /api/feedback` — add feedback entry
- `DELETE /api/feedback/:personId` — clear all feedback for a person
- `GET /api/feedback` — export all feedback (admin)

**Data Persistence:**
All feedback and team member data is stored in SQLite and persists across server restarts.
No data loss on refresh; data is server-side, not browser-dependent.

## Conventions

- **Match the surrounding code.** Once a language and style are established,
  follow the existing naming, formatting, and structural patterns rather than
  introducing new ones.
- **Prefer the project's own tooling** (formatter, linter, test runner) over ad
  hoc scripts once such tooling is added.
- **Keep documentation current.** Update `README.md` and this file whenever the
  project's structure or workflow changes.

## Notes for AI assistants

- The repository is nearly empty; don't assume hidden structure — verify with the
  filesystem before acting.
- When scaffolding new tooling, choose widely-used, well-supported defaults for
  the chosen language and explain the choices in the PR/commit.
- After any change that alters how the project is built, tested, run, or
  organized, update the relevant section of this file in the same change.
