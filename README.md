# TicketApp — React Implementation

This folder contains the React/Vite implementation of the Multi-Framework Ticket Web App challenge.

## Summary

A single-page React app (Vite) that implements the required features:

- Landing page with wavy SVG hero and decorative circles
- Authentication (Register / Login) simulated with localStorage
- Protected Dashboard layout and Ticket Management (CRUD) using React Context
- Responsive layout (max-width: 1440px center container)

## Frameworks & Libraries

- React
- react-router
- Vite (build tooling)
- Plain CSS for styling (no external UI libraries)

## Prerequisites

- Node.js 16+ (recommended)
- npm or yarn

## Setup & Run (React)

1. Install dependencies

   npm install

2. Run development server

   npm run dev

3. Build for production

   npm run build

4. Preview production build

   npm run preview

## Project Structure (important files)

- `src/pages/Landing.jsx` — Landing / hero / wave
- `src/styles/landing.css` — landing styles (circles, wave)
- `src/pages/Login.jsx` — Login form (stores `ticketapp_session`)
- `src/pages/Register.jsx` — Register form (stores `user` in localStorage)
- `src/layout/DashboardLayout.jsx` — protected layout, logout
- `src/pages/Dashboard.jsx` — dashboard stats
- `src/components/TicketForm.jsx` — create / update ticket form
- `src/components/TicketList.jsx` — list, edit, delete tickets
- `src/context/TicketProvider.jsx` — TicketContext (CRUD, persists to localStorage)
- `src/routes/Routes.jsx` — route definitions
- `src/components/Toast.jsx` — toast notifications

## Session & Auth Details

- Session key in localStorage: `ticketapp_session`
- Stored session object: `{ token, expiry, name }`
- Login sets a session with expiry (15 minutes by default)
- Protected routes check `ticketapp_session` and expiry
- Logout clears `ticketapp_session` and returns to landing page (`/`)

## Validation & Business Rules

- Ticket `title` and `status` are mandatory.
- Allowed status values: `open`, `in_progress`, `closed`.
- Description optional but limited (validated for max length in `TicketForm`).
- Delete requires user confirmation (added in `TicketList`).

## Test User (example)

- Email: demo@example.com
- Username: demo
- Password: password123

(You can create this user via the Register page — it stores the user object in `localStorage` under `user`.)

## UI Components & State Structure

- Ticket data stored in `TicketProvider` (React Context)
  - shape: `{ id, title, description, status }`
  - persisted to localStorage key `tickets`
- `TicketForm` handles validation and calls `addTicket` / `updateTicket`
- `TicketList` renders cards with status badges colored per status:
  - open → green
  - in_progress → amber
  - closed → gray

## Accessibility & UX Notes

- Forms include `aria-required`, `aria-invalid`, and inline error messages.
- Toasts are ARIA-live and auto-dismiss.
- Hero SVG includes a title and aria-labelledby for screen readers.
- Focus styles for form controls are present in CSS.

## Known Issues & TODOs

- Edit-ticket route (`/dashboard/tickets/:id`) currently renders `TicketForm` but does not automatically load the ticket by id from the URL. To fully enable the edit workflow you should either:

  - update `TicketForm` to read `:id` via `useParams` and load the ticket from `TicketContext`, or
  - add a wrapper page that finds the ticket by id and passes `editTicket` to `TicketForm`.

- Session expiry timing text in some UI copy mentioned 5 minutes; code currently sets 15 minutes. Decide on a single expiry duration and make both text & code consistent.

## Changes applied in this branch

- Fixed register toast type typo (`scuuess` → `success`).
- Login now stores `name` in `ticketapp_session` so username displays in the Dashboard layout.
- Logout now navigates to the landing page (`/`).
- Added a second decorative circle on the landing hero and improved SVG accessibility.
- Added a confirmation prompt before deleting tickets.

## Next recommended improvements (I can implement)

- Fix the edit-ticket route so `/dashboard/tickets/:id` pre-fills the form from context.
- Unify session expiry value and update UI copy to match.
- Add consistent toasts for create/update/delete actions.
- Add a root README linking React, Vue, and Twig implementations.

## How to switch implementations (project root instructions)

If you plan to include Vue and Twig implementations, place them in separate top-level folders (example):

- `tk-react/` (this folder)
- `tk-vue/`
- `tk-twig/`

Each should include its own README and setup instructions. The repository root README should link to each implementation folder.

---

If you want, I can now implement the edit-ticket fix and update the root README. Reply with: "Do the edit fix and create root README" and I'll apply those changes.
