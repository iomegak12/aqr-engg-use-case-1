# Changelog

All notable changes to the REDIVAC Customer Portal front-end are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).  
This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] — 2026-03-16

### Added

**Core Application**
- React 18 + Vite 8 SPA scaffolded with JavaScript (no TypeScript).
- React Router v6 for client-side routing with a `BrowserRouter` root.
- Tabler admin template v1.3.2 and Tabler Icons Webfont v3 loaded via CDN.
- Roboto font (Google Fonts CDN), 12 px base font size.
- Indigo blue (`#3d52a0`) + white colour scheme via CSS variable overrides.

**Layout**
- Persistent top navigation bar with brand logo, nav links (Home / About / Customers / Contact / Settings), health badge, and dark/light mode toggle.
- Collapsible left sidebar (collapsed by default) mirroring top nav links with Tabler icons.
- Responsive `AppLayout` shell with `<Outlet />` for nested routes.

**Theme**
- `ThemeContext` + `useTheme` hook — toggles `data-bs-theme` on `<html>`, persists choice to `localStorage`.
- Sun/moon icon button in the top navbar.

**API Layer**
- Centralised `fetch` wrapper (`src/api/client.js`) that reads `localStorage["api_key"]` and injects the `X-API-Key` header on every request.
- `src/api/health.js` — unauthenticated `GET /health` call.
- `src/api/customers.js` — `getAllCustomers`, `getCustomerById`, `registerCustomer`, `searchCustomers`, `archiveCustomer`.

**Health Monitoring**
- `useHealth` hook polls `GET /health` every 30 seconds.
- Live `HealthBadge` in the top navbar (green = API Online, red = API Offline).

**Settings Page**
- Masked API key input field (show/hide toggle).
- Save to `localStorage` with 3-second success confirmation.
- Clear button to remove the stored key.
- Lazy-initialised `useState` (no `useEffect` for initial read).

**Customers Section** (`/customers`)
- Three-tab layout: **List**, **Register**, **Search**.
- **List tab**: table of all active customers with loading, error, and empty states; inline Archive confirmation (two-step) per row; Refresh button.
- **Register tab**: full registration form; inline 422 field-level validation; 409 conflict handling for duplicate email/phone; auto-redirects to List on success.
- **Search tab**: partial case-insensitive search by name, address, and email (AND logic); Search button disabled until at least one field has a value; empty-state for zero results.

**Content Pages**
- **Home** (`/home`): hero banner, summary stats cards, services grid, core values, industry expertise, and "Why REDIVAC" section — content inspired by [redivac.co.in](https://www.redivac.co.in/).
- **About** (`/about`): professional bio card for Ramkumar Dhamodharan (Founder & MD), key facts, expertise tags, and company overview.
- **Contact** (`/contact`): office locations, contact details, and a static enquiry form.

**Infrastructure**
- `Dockerfile` — multi-stage build: Node 20 Alpine (Vite build) → Nginx 1.27 Alpine (serve).
- `nginx.conf` — SPA fallback (`try_files`), gzip compression, long-term cache headers for hashed assets, security headers.
- `docker-compose.yml` — single-service compose file (no `version` field); exposes port `3000`.
- `.dockerignore` — excludes `node_modules`, `.env*`, build artefacts, docs.
- `.gitignore` — updated to cover `node_modules`, `dist`, `.env*`, editor and OS artefacts.

---

[0.1.0]: https://github.com/your-org/customer-portal/releases/tag/v0.1.0
