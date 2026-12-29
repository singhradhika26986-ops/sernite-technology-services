# Sernite: setup and deployment

## Local run
1. `npm --prefix server install` and `npm --prefix client install`
2. Create `server/.env`:
   - `MONGO_URI`, `JWT_SECRET` (long random text), `CLIENT_URL=http://localhost:5173`
   - `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` (8+ characters)
3. `npm --prefix server run seed:admin`
4. `npm --prefix server start` and, in a second terminal, `npm --prefix client run dev`

## Deployment
- Backend: root `server`, build `npm install`, start `npm start`. Set the variables above, with `CLIENT_URL` set to the live website URL.
- Frontend: root `client`, build `npm install && npm run build`, publish `dist`. Set `VITE_API_URL=https://<backend-host>/api` before building, and rewrite all paths to `/index.html`.
- Uploaded files are stored on local disk and are lost when a host without persistent storage restarts.

## API
See `API.md`.
