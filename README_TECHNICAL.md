# KAPLAG Technical Guide

## System status

KAPLAG is currently a **static React frontend**. There is no backend application, API server, database, or server-side authentication/authorization in this repository. The website displays local sample data and stores some user interactions in the browser.

No source files under `src/` call a KAPLAG backend API, make `fetch`/Axios requests, or initialize Firebase. The Firebase package is listed as a dependency but is not currently used by the application. Do not treat a client-side route guard, Google sign-in UI, or browser storage as a security boundary.

## Runtime and data flow

```text
index.html
  └─ src/main.jsx
       ├─ Bootstrap and src/styles/theme.css
       ├─ TranslationProvider
       └─ src/App.jsx
            ├─ React Router routes
            ├─ ProtectedRoute (demo-only browser session check)
            ├─ shared portal layout and navigation
            └─ page components
                 ├─ static data modules in src/data/
                 └─ sessionStorage / localStorage
```

The current data flow ends in the browser:

1. Page components import local records from `src/data/`.
2. User interactions update React component state.
3. Selected records are optionally serialized to `sessionStorage`.
4. The language preference is stored in `localStorage`.
5. No user or page data is sent to a KAPLAG backend because none exists.

The browser does load third-party resources in some views, including the Google Identity Services script, OpenStreetMap tiles, and facility images or source links. These resources do not provide KAPLAG with a backend or persist portal submissions.

## Source structure

| Location | Responsibility |
|---|---|
| `src/main.jsx` | Creates the React root, loads styles, wraps the app in the translation provider and error boundary. |
| `src/App.jsx` | Declares routes, demo session state, route protection, and the standalone error-page route. |
| `src/components/` | Shared header, sidebar, tab bar, layout, footer, loading screen, error page, and React error boundary. |
| `src/pages/` | Portal screens such as Dashboard, Registration, Grades, Fees, Evaluations, Student Information, School Facilities, and Student Housing. |
| `src/data/` | Local sample records for students, schedules, grades, announcements, facilities, fees, and the academic calendar. |
| `src/context/TranslationContext.jsx` | English/Taglish dictionary, language preference, and translation context. |
| `src/utils/pageTranslator.js` | DOM text translation utility used by the translation provider. |
| `src/styles/theme.css` | Global theme, responsive layout, page styles, and error-page presentation. |
| `public/` | Static images and icons copied into the production build. |
| `.github/workflows/deploy-pages.yml` | GitHub Pages build and deployment workflow. |

## Routing and demo authentication

- `/login` is the public demo sign-in screen.
- Portal routes are grouped under a `ProtectedRoute`.
- `ProtectedRoute` only checks whether a user object is present in React state. `src/App.jsx` initializes this value from `sessionStorage`.
- The sign-in page contains a visible demo account and a demo credential comparison in client-side code.
- The Google sign-in flow decodes a credential in the browser; it does not send the credential to a server for signature or claim verification.
- `/error-page` is an authenticated standalone preview: it intentionally renders without the regular portal header, sidebar, or footer.
- Unknown paths show the standalone 404-style page.

These are prototype behaviors, not secure authentication. Anyone with browser developer tools can inspect or change client-side code and storage. Do not use this implementation to protect personal, academic, or official University data.

## Loading and page transitions

After a successful demo or Google sign-in, `src/pages/Login.jsx` displays the UP-themed loading screen for 5 seconds before navigating to the requested portal page (the dashboard by default). Navigation between portal routes displays the same animated treatment for 1.5 seconds, managed by `src/components/Layout.jsx`, then staggers a short fade-and-rise entrance on page sections. Links, controls, and inputs use smooth interaction feedback. These are presentation effects in the static prototype; they do not represent a backend request or real data loading. Nonessential motion respects the browser's reduced-motion preference.

Logging out opens a confirmation dialog. After confirmation, the portal shows a 1.2-second animated exit, then clears the demo session and redirects to sign-in.

## Responsive navigation and layout

At widths below 768px, the sidebar becomes a drawer and the portal uses a fixed bottom navigation bar with safe-area spacing. The Help action moves into the drawer on phones so it does not cover page content; tablet and desktop layouts keep the floating Help control. At extra-narrow widths, the header and visible tab labels compact while retaining accessible names. Wide schedule and data views scroll within their own regions instead of expanding the page horizontally.

## Browser storage

| Storage | Current purpose | Lifetime |
|---|---|---|
| `sessionStorage` | Demo login session, registration selection, student-information form data, evaluations, and document-request previews. | Per browser tab/session; not synchronized or backed up. |
| `localStorage` | Language preference (`kaplag-language`). | Persists in that browser until cleared. |

Data stored in these locations is under the user's control and can be edited or removed. It is not an authoritative record. Browser storage may also be unavailable or run out of space.

## Static data and sample functionality

Page content is imported from `src/data/` and is not fetched from a live source by the app. Registration and document requests are previews saved locally; evaluation submissions remain in the browser; grades and fees are sample information. Announcements and calendar content may include proposed or dated information and should be checked against official UP Mindanao channels.

The React `ErrorBoundary` displays a branded fallback when a descendant React component throws during rendering or lifecycle work. It does not handle server failures or API errors; there are no KAPLAG API calls to monitor.

## Environment configuration

Vite exposes variables prefixed with `VITE_` to browser code. Such values are public and must never contain passwords, private API keys, or server secrets. The optional `VITE_GOOGLE_CLIENT_ID` configures the Google Identity Services client; a client ID is not a secret and does not replace server-side identity verification.

## Production build and GitHub Pages

The project uses Vite. In GitHub Actions, `vite.config.js` sets the base URL to `/Test-Exam/`. The deployment workflow:

1. Checks out the repository and configures Node.js 22.
2. Runs `npm ci` and `npm run build`.
3. Copies `dist/index.html` to `dist/404.html` for client-side route fallback.
4. Uploads and deploys `dist/` to GitHub Pages.

Run `npm run preview` after building to inspect the production output locally.

## If a backend is added later

Backend integration is future work, not current functionality. Before using KAPLAG with real student data:

1. Design and deploy a backend API and authoritative database.
2. Verify Google ID tokens and authorization claims on the server; issue server-managed sessions.
3. Move validation, registration availability/capacity decisions, fee calculations, and record ownership checks to the server.
4. Replace browser-only writes with authenticated API requests and explicit user-facing success/error states.
5. Define retention, privacy, access-control, audit, and incident-response requirements for personal and academic data.
6. Remove demo credentials and sample records from production builds.
7. Add automated tests for authentication, authorization, validation, and data access.

Do not infer that Firebase is the planned or configured backend from its presence in `package.json`; it is not wired into the current source.

## Maintenance commands

```sh
npm ci
npm run lint
npm run build
```

There is currently no test script configured in `package.json`.
