# Sernite Technology Services

Responsive React/Vite website and Express/MongoDB API for the Sernite client brief.

## Current status

The public site includes the 25 requested public page views, including ten service detail routes and a blog detail route. The five account and administration routes currently show their availability status. Their frontend workflows remain incomplete. Existing server account and administration code has not been verified in this work.

Contact, quote and career application forms are connected to business API endpoints. The configured MongoDB Atlas connection failed in this environment. An isolated temporary MongoDB integration test confirmed contact, quote and application persistence. The local preview uses illustrative projects and editorial content. Team profiles, approved testimonials, company contact details and social URLs require client-provided material.

## Run locally

Requirements are Node.js 20.19+ or 22.12+ and a reachable MongoDB database.

1. Install dependencies with `npm --prefix client install` and `npm --prefix server install`.
2. Provide the required server environment values in your local environment or local server/.env file. Environment files are excluded from the public repository.
3. Start the API with `npm --prefix server start`.
4. Start the frontend with `npm --prefix client run dev`.
5. Open the Vite URL printed in the terminal. The frontend defaults to `http://localhost:5000/api`. Set `VITE_API_URL` in `client/.env.local` if your API differs.

## Content

Published blogs, projects, careers and testimonials are loaded from the API. Optional editorial and illustrative project records can be added with `node src/seed/seedContent.js` from the server directory after configuring the intended database. Existing records with matching slugs are preserved. Review editorial copy before publishing.

## Verification and preview

`npm --prefix client run build` creates the production build. `npm --prefix client run lint` checks frontend source.

Run `npm --prefix server test` for the temporary MongoDB business integration test. The test requires the server environment values used by the existing application and may download a MongoDB binary.

Screenshots are in `docs/screenshots/desktop`. The preview recording is in `docs/demo-recording`. These were captured against the local full-stack preview. Account and admin screenshots show incomplete status pages. The recording does not demonstrate database persistence.

To reproduce the preview, build the client, start `npm --prefix server run preview` with PREVIEW_PORT set to 5002, install Chromium with `npx playwright install chromium` from the client directory, then run `node scripts/capture.mjs` from that directory.

## Documentation

- [Architecture](docs/architecture.md)
- [Business API reference](docs/api-docs.md)
- [Delivery status](docs/delivery-status.md)
- [Content handoff](docs/content-handoff.md)

## Delivery dependencies

A dedicated GitHub repository with write access and hosting accounts are needed for publication. The source has been published to the linked GitHub repository. A public deployment is still pending. Database-backed form submissions require a reachable MongoDB instance.


## Quick local preview

From the project root, run `npm run preview:local` after installing client and server dependencies. See [Local preview guide](docs/local-preview-guide.md).

## Local full-stack evaluation preview

From the project root, run:

    npm --prefix client run build:preview
    npm --prefix server run preview

Open http://localhost:5001 for the website and http://localhost:5001/docs/hr-presentation.html for the 30-page gallery.

The preview uses a temporary MongoDB instance with illustrative content. It is bound to this computer and does not constitute a public deployment. Data resets when the preview stops. The existing server environment is required.

See [Detailed progress](docs/detailed-progress.md), [HR demonstration script](docs/hr-demo-script.md) and [HR review package](docs/sernite-hr-review.zip). The package contains the gallery, screenshots and preview video for offline review.

## Hosted build

The single-service build and start commands are documented in [Hosting handoff](docs/hosting-handoff.md). A public deployment is still pending.

