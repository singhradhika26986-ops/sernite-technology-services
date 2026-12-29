# Sernite API (base path: /api)

Send `Authorization: Bearer <token>` for protected routes.

| Access | Method and path |
|---|---|
| Public | POST /auth/register, /auth/login, /auth/admin/login |
| Signed in | GET /auth/me |
| Public | POST /contacts, /inquiries, /applications, /testimonials |
| Public | GET /blogs, /articles/:slug, /projects, /testimonials, /careers, /team, /company |
| User or admin | GET /inquiries (users see only their own) |
| Signed in | GET /applications/mine |
| Admin | GET /admin/stats, /admin/users |
| Admin | GET /contacts; PATCH /contacts/:id/status; PATCH /inquiries/:id/status |
| Admin | GET /blogs/admin/all; POST /blogs; PUT, DELETE /blogs/:id |
| Admin | GET /projects/admin/all; POST /projects; PUT, DELETE /projects/:id |
| Admin | POST /careers; PUT, DELETE /careers/:id |
| Admin | GET, POST /manage/testimonials; PUT, DELETE /manage/testimonials/:id |
| Admin | GET /manage/careers, /manage/applications; PATCH /manage/applications/:id |
| Admin | PATCH /testimonials/:id/approve |
