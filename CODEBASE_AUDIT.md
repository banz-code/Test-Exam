# KAPLAG Codebase Audit

Audit date: 2026-12-03

## Executive summary

The project builds and lints successfully. KAPLAG is solely a static webpage: it has no backend, database, server-side authentication, or server-side verification, and all user-facing records and actions are demonstrations stored or calculated in the browser.

Because no backend exists, authentication bypass, Google verification, and server-side validation findings describe limitations of a static demo rather than backend defects. They become required fixes before converting the prototype into a live student portal. The immediate browser concerns are state-storage assumptions that can crash or corrupt a user's session.

## Audit scope

- Static React/Vite frontend only.
- No backend API or database.
- Authentication and official record verification are not possible in the current architecture.
- Data is demo content or browser session/local storage.
- Findings should not be interpreted as defects in a backend that is not present.

## Critical findings

### 1. Authentication is not real and can be bypassed

- `src/pages/Login.jsx` contains a hard-coded demo account:
  - Student number: `2026-17196`
  - Password: `UPMin@2026`
- `src/pages/Login.jsx` authenticates only by comparing values in the browser.
- `src/App.jsx` trusts a JSON object in `sessionStorage` as the authenticated user.
- Anyone can open a protected route after manually setting `kaplag-session` in browser storage.
- The credentials are exposed in source and in the login page UI.

This is expected for the current static demo, but it means the login flow provides no real identity or authorization protection. No confidential or official University operation can be protected by this implementation.

Fix when backend integration is implemented: Replace demo authentication, implement server-side account verification and signed sessions, and verify Google Identity responses on the server.

### 2. Google Sign-In payload is decoded but not cryptographically verified

- `src/pages/Login.jsx` reads `response.credential` and decodes the JWT payload with `atob(...)`.
- It does not verify the Google signature, issuer, audience, expiry, or nonce.
- The configured client ID falls back to the literal `YOUR_GOOGLE_CLIENT_ID`.
- Domain authorization is an email-suffix check in the browser.

Impact: This static webpage cannot establish verified identity or authorization. Client-side decoding/domain checks are presentation/demo checks only.

Fix when backend integration is implemented: Send the credential to a backend endpoint that verifies the Google ID token, required audience, issuer, expiry, and authorized UP email domain, then create a server-managed session.

## High findings

### 3. Corrupt or malformed `sessionStorage` JSON can crash the application

All of these JSON reads are unguarded:

- `src/App.jsx`
- `src/pages/Dashboard.jsx`
- `src/pages/ClassSchedule.jsx`
- `src/pages/Registration.jsx`
- `src/pages/StudentInformation.jsx`
- `src/pages/Fees.jsx`
- `src/pages/Evaluations.jsx`

If a key contains invalid JSON, the browser will throw `SyntaxError`. This can happen after an interrupted write, an old app version, manual tampering, or browser extension changes.

Fix: Use a small validated storage helper with try/catch, schema checks, and removal/reset behavior for malformed values.

### 4. Large profile photos and signatures can fail without a handled storage error

- `src/pages/StudentInformation.jsx` converts uploaded photos and signatures to data URLs.
- The data is then stored with `sessionStorage.setItem(...)` without a try/catch.
- Browser session storage has a small per-origin quota.

Impact: Saving can throw `QuotaExceededError`, and users may see an uncaught runtime error with no usable retry state.

Fix: Limit and compress uploaded files, store only server-approved assets, or provide a handled quota error before saving. Use a try/catch around every storage write.

### 5. GitHub Pages deployment configuration may not match the current repository

- `vite.config.js` sets the production base path to `/Test-Exam/`.
- `.github/workflows/deploy-pages.yml` builds and uploads the app.
- `README.md` links to `banz-code.github.io/Test-Exam/`.
- The current repository is `vanz-kean/Final-exam`.

Impact: A deployment may be published under a URL or repository different from the one named in the project documentation, or all asset URLs may resolve to the wrong base path.

Fix: Set the Pages base to the actual deployed repository name and verify the workflow's published URL. Update README URLs to match.

## Medium findings

### 6. "Remember me" has no persistence behavior

- `src/pages/Login.jsx` has a Remember me checkbox.
- No login token or credential is retained when it is checked.
- Authentication itself already lasts only as `sessionStorage`.

Impact: The UI promises behavior it does not implement.

Fix: Implement secure persistent login on the backend or remove/disable the control.

### 7. "Forgot password?" is a non-functional button

- `src/pages/Login.jsx` renders a Forgot password button.
- The button has no `onClick` handler and no route or recovery flow.

Fix: Implement account recovery or remove the button until it is available.

### 8. Registration state can be stale or internally inconsistent

- `src/pages/Registration.jsx` initializes `saved` solely from whether any `kaplag-registration` key exists.
- Invalid selections may be retained after browser restoration.
- `saved` is set false only through UI selection handlers.
- Section and block availability uses static snapshot data, not live capacity.
- PE and NSTP conflicts are filtered locally rather than reserved by a server.

Impact: A user can retain an old draft/saved state, a block can be reused beyond actual capacity, or conflicting selections can appear as registration only because browser state says so.

Fix: Validate stored registration selections with the same schema and live server availability used for saving.

### 9. Fees data and document requests are not official assessments

- `src/pages/Fees.jsx` trusts `Number(copies)` and accepts whitespace-only purpose text because only HTML required/min/max constraints are used.
- `copies` can become `NaN` if browser data is altered despite the UI constraints.
- Requests are labeled and stored locally only.
- Fee totals and assessment status are fixed/local calculations.

Impact: User-visible request records and fee statuses are browser-generated rather than official university data.

Fix: Trim and validate values in the submit handler, and calculate official fees/requests on the server. Keep prototype disclaimers prominent.

### 10. Drawn signatures do not set or enforce the electronic-signature acknowledgement

- `src/pages/StudentInformation.jsx` has an electronic-signature consent radio.
- `saveDrawnSignature()` stores the drawn signature but does not set `electronicSignature: true`.
- Uploaded signatures set `electronicSignature: true` immediately.
- The Virtual ID can display a signature even if the acknowledgement state is false.

Impact: The UI can represent or print a signature without the student's acknowledgement, and drawn/uploaded flows are inconsistent.

Fix: Require explicit acknowledgement before saving any signature, and keep the acknowledgement pending until the user checks the consent control.

### 11. Google Calendar control is disabled and decorative

- `src/pages/ClassSchedule.jsx` renders an Add to Google Calendar button as `disabled`.
- Its title and ARIA text explicitly label it decorative.

Impact: It looks like an available feature but cannot be used.

Fix: Implement ICS/download or Google Calendar integration, or replace it with clearly non-interactive text.

### 12. Data is split between static demo records and mutable browser session state

Static and browser-only values control users, grades, schedule, registration, documents, evaluations, and facility submissions. None are shared with or authorized by a University backend.

Impact: Editing browser storage or JavaScript can change almost every page. No data has audit, identity, integrity, or persistence guarantees.

Fix: Separate sample-mode presentation clearly from live mode and add backend APIs, authorization, and server validation when official integration is added.

### 13. Translation behavior mutates the DOM

- `src/context/TranslationContext.jsx` and `src/utils/pageTranslator.js` translate React-rendered text by rewriting text nodes after rendering.
- Switching to English uses `revertElement`, not a pure React render.
- The utility can leave stale `data-original`/`data-translated` attributes or fight React updates.
- Invalid `localStorage` language values are accepted instead of being restricted to `en` or `tl`.

Impact: Dynamic navigation, rerenders, and malformed preferences can cause missing, duplicated, or stale translations.

Fix: Validate language preferences and translate exclusively through the React dictionary; remove post-render DOM replacement.

### 14. Automatic translation may produce one DOM mutation per text node

The DOM translation effect runs 100 ms after language changes and walks the entire `main-content` tree. React may replace the text nodes afterward, leaving inconsistent translation state.

Fix: Let components derive text through `translate()` and reserve DOM translation only for unowned third-party content.

## Lower-severity findings

### 15. No automated tests are configured

- `package.json` has build, lint, dev, and preview scripts only.
- No test framework or test files were found.

Fix: Add focused tests for authentication state, storage parsing, registration validation, schedule conflicts, form submission, and route protection.

### 16. No route-not-found page for authenticated users

- `src/App.jsx` sends every unknown route to `/login`.
- There is no distinct 404/not-found screen.

Fix: Add a proper authenticated 404 page, while keeping `/login` as the public catch-all only when unauthenticated.

### 17. External facility images may be stale or invalid

`src/data/campusFacilities.js` contains many third-party or likely-unverified image URLs. `src/pages/SchoolFacilities.jsx` silently replaces any failed image with an external placeholder service.

Fix: Self-host or validate images; provide a local fallback; add `referrerPolicy`/CORS where appropriate.

### 18. The translation and checklist documentation contain stale claims

- `CHECKLIST.md` states that the Announcements page has 18 entries, while `src/data/announcements.js` contains 7 entries.
- The checklist's completed validation dates may not reflect the current source state.

Fix: Treat source data and automated checks as the authority, and add a generated validation or remove historical claims that cannot be reproduced.

## Validation performed

- `npm run build`: passed (`484 modules transformed`)
- `npm run lint`: passed with 3 React lint warnings
- No test files or test script found
- No `TODO` or `FIXME` markers found in `src`
- Git working-tree status was not modified during this audit

## Recommended priority

1. Keep static-demo status explicit until a backend and database are added.
2. Replace browser-only authentication with a verified backend/session implementation before production use.
3. Replace browser-only student records and actions with authorized backend APIs and database storage.
4. Safely parse and validate every browser-storage value.
5. Add error handling for session-storage quota and write failures.
6. Correct the GitHub Pages base/repository mismatch and verify the deployment URL.
7. Implement or remove every visibly non-functional control.
8. Add automated tests and CI checks.
