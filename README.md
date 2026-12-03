# KAPLAG · UP Mindanao Student Portal

Repository: [banz-code/Test-Exam](https://github.com/banz-code/Test-Exam)

KAPLAG is a **static, frontend-only student portal prototype** for exploring a UP Mindanao student experience. It does not connect to a University backend, database, or official student system. The displayed records and saved actions are for demonstration only.

> **Privacy reminder:** Use the demo account shown on the sign-in page. Do not enter real passwords or sensitive student information. Form data you choose to save stays in browser storage and is not submitted to UP Mindanao.

## Requirements

- Node.js 22
- npm

## Run locally

From the project directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`). Sign in using the on-page **Autofill** demo option.

## Common commands

```sh
npm run dev       # Start the local development server
npm run build     # Create a production build in dist/
npm run preview   # Serve the production build locally
npm run lint      # Run Oxlint
```

## Using the prototype

- Explore the dashboard, registration preview, schedule/calendar, grades, fees and document-request preview, prospectus, announcements, student information, evaluations, facilities, housing, and privacy pages.
- Use the **More** section in the navigation for additional pages, including **Error Page**, which opens a standalone error-page preview.
- The language button switches between English and Taglish.
- Successful sign-in shows a branded loading screen for 5 seconds; moving between portal pages shows a 1.5-second transition followed by a brief staggered page entrance. Controls and links use smooth interaction feedback.
- Logging out asks for confirmation, then shows a short animated transition back to sign-in.
- Registration choices, profile information, document requests, and evaluation responses are browser-session data. They are not submitted to University systems.
- Grades, announcements, calendars, facility listings, fees, and student records are local sample content and may not reflect current official information.

## Deployment

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` builds the site and publishes it to GitHub Pages when changes are pushed to `main`. It can also be started manually from the repository's Actions tab.

The current Pages setup uses the `/Test-Exam/` base path and documents the site at:

<https://banz-code.github.io/Test-Exam/>

If GitHub repository settings prevent automatic Pages enablement, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

## More documentation

See [README_TECHNICAL.md](./README_TECHNICAL.md) for the frontend architecture, browser data flow, deployment details, and the current no-backend status.
