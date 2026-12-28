# Live review

The live review captures the current hosted website. It is not a completion certificate.

- Screenshots: `screenshots/` (30 routes)
- Recording: `sernite-live-review.webm`
- Route and response manifest: `manifest.json`
- Source: https://sernite-technology-services.onrender.com

## Remaining work

The registration and login routes currently show a placeholder in the frontend. The user and admin dashboards and inquiry workspace have views, but the current frontend does not supply their live data or status updates. Account and administration workflows still need implementation and verification. The screenshots include these incomplete screens for review.

The public company, team, project, blog, testimonial and career content is fictional demo content. Replace it with approved material before a real client launch.

To capture a fresh review after changes, run `node scripts/capture-live.mjs` from the client directory with Playwright and its browser installed. Set `REVIEW_URL` to review a different deployment.

