# Draft Manager — Experiment 1.1.2

A standalone React app for creating, editing, viewing, and deleting drafts
entirely on the frontend, persisted with `localStorage` and backed by a
mock async API layer that simulates real backend request/response timing.

## Aim
To implement a draft management system that allows users to save, retrieve,
and manage post drafts within the frontend, with optional simulation of
backend interactions.

## Objectives
- Manage draft data using frontend state
- Implement CRUD operations for draft handling
- Understand asynchronous workflows in UI applications
- Optionally simulate backend communication using mock APIs

## Setup

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build      # production build
npm run preview    # preview the production build
```

## Project structure

```
draft-manager-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx / App.jsx / index.css
    ├── utils/
    │   ├── storage.js         # localStorage read/write helpers
    │   └── mockApi.js         # simulated async CRUD API (delay + failure-shaped)
    ├── hooks/
    │   └── useDrafts.js       # draft state + loading/saving/deleting/error flags
    └── components/
        ├── DraftManager.jsx   # top-level: wires form + list + hook together
        ├── DraftForm.jsx      # create/edit form (same form, two modes)
        ├── DraftList.jsx      # list with edit/delete, loading/empty states
        └── Toast.jsx          # reusable feedback banner
```

## How it maps to the required procedure

| Step | Implementation |
|---|---|
| Draft data structure via React state | `useDrafts.js` — `drafts` array, each `{ id, title, content, createdAt, updatedAt }` |
| Save post content as a draft | `DraftForm` → `DraftManager.handleSubmit` → `useDrafts().addDraft()` |
| Display list of saved drafts | `DraftList.jsx` |
| Edit drafts | Clicking "Edit" loads the draft into `DraftForm`; submitting calls `useDrafts().editDraft()` |
| Delete drafts | `DraftList` delete button → `useDrafts().removeDraft()`, with a per-item "Deleting…" state |
| Persist via localStorage | `utils/storage.js` |
| Simulate API calls | `utils/mockApi.js` — `fetchDrafts`, `createDraft`, `updateDraft`, `deleteDraft`, each `async` with a 500ms artificial delay |
| Loading / feedback states | `loading` (initial fetch spinner), `saving` (form button label/disable), `deletingId` (per-item), `error` (Toast) — all from `useDrafts.js` |

## Async workflow

```
User submits the form (create or edit)
        │
        ▼
DraftManager.handleSubmit() calls useDrafts().addDraft() / editDraft()
        │
        ▼
useDrafts.js sets saving = true, clears error
        │
        ▼
await mockApi.createDraft(...) / updateDraft(...)   ← 500ms simulated delay
        │
        ├── success → localStorage updated, drafts state updated, saving = false
        └── failure → error set, saving = false
        │
        ▼
UI re-renders: form clears/resets, list updates, toast confirms — all
driven by state, no manual DOM manipulation
```

Because `useDrafts.js` and the components only depend on `mockApi.js`'s
function signatures (each returning a Promise), swapping in a real backend
later — plain `fetch()` calls, or pointing at a JSON Server instance — only
requires editing `mockApi.js`.

## Expected outcome

- Users can create and manage drafts within the frontend
- Drafts are displayed, editable, and removable
- Application demonstrates proper state handling (all state lives in the
  `useDrafts` hook — no prop drilling, single source of truth)
- Mock API simulation provides API-like (async, delayed, fallible) behavior
