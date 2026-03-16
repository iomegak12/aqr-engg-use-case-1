# Troubleshooting Guide — REDIVAC Customer Portal

---

## Local Development

### White / blank page after `npm run dev`

**Symptoms**: Browser shows a blank page; no visible errors in the UI.

**Check**:
1. Open browser DevTools → Console.
2. Look for a `Failed to fetch` or module import error.

**Fixes**:
- Ensure all source files are saved and the Vite HMR connection is alive (green dot in the terminal).
- Clear the Vite cache and restart: `rm -rf node_modules/.vite && npm run dev`.

---

### `Missing or invalid API key` / 403 errors on every Customers request

**Symptom**: All customer API calls return `403 Forbidden`.

**Fix**:
1. Navigate to **Settings**.
2. Paste your API key in the field and click **Save**.
3. The key is stored in `localStorage["api_key"]` — verify in DevTools → Application → Local Storage.

---

### `Failed to load customers` / Network error

**Symptom**: Customer List tab shows a red error banner mentioning a network failure.

**Checks**:
1. Confirm the FastAPI backend is running: `GET http://localhost:8000/health` should return `{"status":"ok"}`.
2. Verify `VITE_API_BASE_URL` in your `.env.local` points to the correct host/port.
3. Check for CORS errors in the browser console — the backend must allow the Vite origin (`http://localhost:5173`).

---

### Dark/light theme not persisting after page refresh

**Fix**: Check that `localStorage["theme"]` can be written — some browsers block `localStorage` in private/incognito mode.

---

## Docker

### `docker compose up --build` fails at `npm ci`

**Symptom**: Build exits with `npm ERR! missing lockfile`.

**Fix**: Ensure `package-lock.json` is committed and present in the build context (it is not excluded by `.dockerignore`).

---

### Container starts but browser shows 502 / connection refused on port 3000

**Checks**:
1. Confirm the container is running: `docker ps | grep customer-portal`.
2. Confirm the port mapping: the compose file maps `3000:80`. Try `http://localhost:3000`.
3. If another process owns port 3000, change the host port in `docker-compose.yml`:
   ```yaml
   ports:
     - "3001:80"
   ```

---

### React Router routes return 404 from Nginx

**Symptom**: Navigating directly to `/customers` or any sub-route returns `404 Not Found` from Nginx.

**Fix**: This is handled by the `try_files $uri $uri/ /index.html` directive in `nginx.conf`. If you see 404s, confirm `nginx.conf` was copied correctly into the image:
```bash
docker exec customer-portal cat /etc/nginx/conf.d/default.conf
```

---

### API calls fail inside Docker (backend unreachable)

**Symptom**: The app loads but all API calls fail with a network error when running in Docker.

**Cause**: `VITE_API_BASE_URL=http://localhost:8000` resolves to the container's own loopback, not the host machine.

**Fixes (choose one)**:

| Scenario | Setting |
|---|---|
| Backend on the same Docker host | Use `http://host.docker.internal:8000` (Docker Desktop for Mac/Windows) |
| Backend in a separate container on the same compose network | Use the service name, e.g. `http://back-end:8000` |
| Production | Use the public domain, e.g. `https://api.your-domain.com` |

Rebuild after changing the `VITE_API_BASE_URL` build arg:
```bash
docker compose up --build -d
```

---

## General

### Health badge always shows "API Offline"

1. Check the backend is running and `/health` returns `200`.
2. Check for a CORS preflight block in DevTools → Network.
3. Confirm `VITE_API_BASE_URL` is set correctly.

---

### `npm run build` succeeds locally but Docker image is larger than expected

Run `docker image ls redivac/customer-portal` — the final image should be ~25–35 MB (Nginx Alpine base). If it is much larger, confirm the multi-stage build is being used and that `node_modules/` is excluded via `.dockerignore`.

---

### Port conflicts

| Service | Default port | Change in |
|---|---|---|
| Vite dev server | `5173` | `vite.config.js` → `server.port` |
| Docker / Nginx | `3000` (host) | `docker-compose.yml` → `ports` |
| FastAPI backend | `8000` | Back-end `docker-compose.yml` |
