# Hosting handoff

## Current state

The repository has a tested single-service website entry point. The GitHub repository has been published. Public hosting is pending. The local evaluation preview is separate from the hosted entry point.

## Build and start

Use a Node.js hosting service with the repository root as its working directory.

Build command

    npm ci --prefix client && npm ci --prefix server --omit=dev && npm run build

Start command

    npm start

The build serves React and the Express API from the same origin. The hosting environment must provide the existing server environment values and a reachable MongoDB database. Configure these through the hosting service's environment settings. Keep local environment files out of the repository.

## Publication dependencies

- A designated GitHub repository with write access for the project.
- A hosting account with permission to create a web service and connect the repository.
- The intended MongoDB database available to the hosted application.
- Client approval for the public-facing content.

## Verification

After deployment, open the homepage, a service detail route and the API health endpoint at /api/health. Verify a clearly labeled test contact or quote submission in the intended database. Review the remaining account and administration workflows before describing the project as complete.

## Local verification performed

The hosted build passed. The website entry point was tested with a temporary MongoDB instance for homepage rendering, a direct service route and a public blog API response. Run the same test after building with

    npm --prefix server run test:website

The test uses a temporary database and requires the existing server environment values.
