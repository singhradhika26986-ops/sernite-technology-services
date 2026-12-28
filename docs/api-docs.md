# Business API reference

Base URL for local development is `http://localhost:5000/api`.

Responses normally contain `success`, `message` and, where applicable, `data`. Validation errors return HTTP 400. Missing records may return 404.

## Public endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | API health response outside the /api prefix |
| GET | /blogs | Published articles |
| GET | /articles/:slug | Published article by slug |
| GET | /team | Published team profiles |
| GET | /company | Published company profile |
| GET | /projects | Published projects |
| GET | /testimonials | Approved testimonials |
| GET | /careers | Open job listings |
| POST | /contacts | Submit a contact message |
| POST | /inquiries | Submit a quote request |
| POST | /applications | Submit a career application |

The health URL is `http://localhost:5000/api/health`.

## Contact body

Required fields are `name`, `email`, `subject` and `message`. Optional field is `phone`.

## Quote body

Required fields are `name`, `email`, `service` and `details`. Optional fields are `company`, `budget` and `timeline`.

## Application body

Required fields are `jobId`, `name`, `email` and `resumeUrl`. Optional field is `message`. The job must be open. Applications are stored in the Application collection.

## Management

The existing server includes management routes for content, inquiries and careers. The corresponding frontend workflows and end-to-end behavior remain unverified. Application management is not yet connected to a dashboard.
