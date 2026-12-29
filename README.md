# Sernite Technology Services

React website and Express API for the Sernite client brief. The site includes a service catalogue, portfolio, articles, contact and quote forms, careers, and business workspace views.

## Delivery state

Public business submission flows are available. Dashboard history and content editor components can display supplied records. The demo workspace uses temporary fictional records. Real account integration and persistent dashboard management remain incomplete. Further review is required before a client launch.

## Local setup

Use Node.js 20.19 or newer, or 22.12 or newer.

1. Install dependencies with `npm ci --prefix client` and `npm ci --prefix server`.
2. For an isolated preview, run `npm run preview:local` from the repository root. Open the URL printed by the server. The preview uses a temporary MongoDB instance and its records disappear when it stops.
3. For separate development servers, start the API with `npm --prefix server run dev` and the client with `npm --prefix client run dev`. The API needs a reachable MongoDB instance and its required environment values.
4. The client defaults to `http://localhost:5000/api` in development. Set `VITE_API_URL` to the API base URL when using a different address.

## Hosted build

Install client and server dependencies, then run `npm run build` from the repository root. Start the combined website and API with `npm start`.

The hosting service needs the server environment values, including the database connection and listening port. Keep environment values in the hosting service's private configuration. The hosted build uses the same origin for the website and API.

## Public API

The API is served under `/api`. See [API documentation](docs/api-docs.md) for public endpoints and request fields. The health endpoint is `/api/health`.

## Verification

The local public journey checks require a running isolated preview and Playwright Chromium. From the client directory run `node scripts/check-public-journeys.mjs`. The default preview address is `http://127.0.0.1:5011`. Set `REVIEW_URL` for a different local preview. These checks submit fictional records to that preview.

See [Delivery review](docs/delivery-review.md) for evidence and remaining work, and [Architecture](docs/architecture.md) for the project structure.
