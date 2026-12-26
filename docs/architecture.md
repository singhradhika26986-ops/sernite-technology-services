# Architecture

The client is a React application built with Vite and React Router. Shared layout components provide navigation, footer, calls to action and visual cards. Service content lives in `client/src/catalog.js` and `client/src/serviceDetail.js`.

The Express server exposes business endpoints under `/api`. Mongoose models represent contacts, inquiries, blogs, projects, testimonials, careers and applications. The browser uses `client/src/businessApi.js` for public business requests.

The public site can render service and editorial pages without a database. Published content and form persistence depend on the API and MongoDB. Reference projects are illustrative and should be replaced with approved client work when available.
