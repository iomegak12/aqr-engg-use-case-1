# Plan: React 18 + Vite Customer Management Frontend

## Context
- User: Ramkumar
- Back-end: FastAPI at localhost:8000 (see frontend-integration-guide.md)
- Front-end folder: c:\000 - AWS DATE ENGG\use-case-1\front-end\ (empty)

## Decisions
- React 18 + Vite, JavaScript (no TypeScript)
- Tabler admin template via CDN (CSS + JS in index.html)
- React Router v6 for client-side routing
- Top nav: Home | About | Customers | Contact | Settings
- Left sidebar: mirrors top nav, collapsed by default (arrow toggle)
- Dark/light theme toggle in top nav (Tabler data-bs-theme on <html>)
- Health badge (green/red dot) in top nav, polls /health every 30s
- Settings: API Key only, persisted to localStorage
- Customers: single page, 3 tabs — List | Register | Search
- Archive: button on customer list row + detail view
- Update customer: NOT in scope (read-only)
- Home: dashboard-style, content inspired by redivac.co.in
- About: professional bio card, based on LinkedIn profile
- Fonts: Roboto via Google Fonts CDN, 12px base
- Colors: indigo blue (#3d52a0) + white, CSS variable overrides
- Icons: Tabler Icons iconfont (ti ti-*), NO emojis

## Project Structure
```
front-end/
  index.html              ← CDN: Tabler CSS, Tabler Icons, Tabler JS, Roboto font
  vite.config.js
  package.json
  .env.example            ← documents VITE_API_BASE_URL
  src/
    main.jsx              ← ReactDOM.createRoot, wrap with Router + ThemeProvider
    App.jsx               ← route definitions
    api/
      client.js           ← centralized fetch wrapper (reads apiKey from localStorage)
      health.js           ← getHealth()
      customers.js        ← getAllCustomers(), getCustomerById(), registerCustomer(), searchCustomers(), archiveCustomer()
    context/
      ThemeContext.jsx    ← ThemeProvider, useTheme hook (light/dark, persists to localStorage)
    hooks/
      useHealth.js        ← polls /health every 30s, returns {status, timestamp}
    components/
      layout/
        AppLayout.jsx     ← sidebar + topnav + <Outlet />
        TopNav.jsx        ← brand, nav links, health badge, theme toggle
        Sidebar.jsx       ← collapsed by default via Tabler CSS class, arrow toggle button
      ui/
        HealthBadge.jsx   ← green/red dot + label
        ThemeToggle.jsx   ← sun/moon icon button
        PageHeader.jsx    ← reusable page title + breadcrumb strip
    pages/
      Home.jsx            ← dashboard, Redivac-inspired
      About.jsx           ← bio card, LinkedIn-inspired
      Contact.jsx         ← contact form / info card
      Settings.jsx        ← API key field + Save button
      customers/
        CustomersPage.jsx    ← tabs host
        CustomerList.jsx     ← table with Archive button per row
        CustomerRegister.jsx ← form (POST /api/v1/customers)
        CustomerSearch.jsx   ← search form + results table
    styles/
      custom.css          ← :root overrides for Tabler CSS variables (indigo, 12px)
```

## Phases

### Phase 1 — Scaffold
1. Run `npm create vite@latest front-end -- --template react` inside use-case-1/
2. Clean up default files (App.css, assets/react.svg, etc.)
3. Install react-router-dom@6

### Phase 2 — index.html & Global Styles
4. Add to index.html <head>: Roboto (Google Fonts), Tabler CSS CDN, Tabler Icons CDN
5. Add to index.html <body> before </body>: Tabler JS CDN
6. Create src/styles/custom.css — override --tblr-primary to indigo blue, set font-size: 12px on html/body

### Phase 3 — API Layer
7. src/api/client.js — fetch wrapper that reads apiKey from localStorage key "api_key", injects X-API-Key header, throws structured errors
8. src/api/health.js — getHealth() using client
9. src/api/customers.js — all 5 customer API functions

### Phase 4 — Theme Context + Hook
10. src/context/ThemeContext.jsx — ThemeProvider sets data-bs-theme on document.documentElement, persists to localStorage
11. src/hooks/useHealth.js — polls /health every 30s using setInterval

### Phase 5 — Layout Shell
12. AppLayout.jsx — Tabler page layout: .page > .navbar (top) + .navbar-vertical (sidebar, collapsed) + .page-wrapper
13. TopNav.jsx — brand logo (ti-building), nav links, HealthBadge, ThemeToggle
14. Sidebar.jsx — vertical nav, collapsed by default via Tabler CSS class, arrow toggle button
15. HealthBadge.jsx — status dot (green = ok, red = down)
16. ThemeToggle.jsx — icon button
17. Wire AppLayout as the layout route in App.jsx

### Phase 6 — Settings Page
18. Settings.jsx — read/write localStorage "api_key", masked input field, Save button with success feedback

### Phase 7 — Customers Section
19. CustomersPage.jsx — 3 tabs using Tabler nav-tabs
20. CustomerList.jsx — GET /api/v1/customers, table, Archive button per row (PATCH …/archive), empty-state component
21. CustomerRegister.jsx — form with all required fields, validation feedback from 422 response, 409 conflict handling
22. CustomerSearch.jsx — search inputs (name/address/email), at least-one-field validation, results table
23. CustomerDetailModal.jsx (optional) — read-only detail sheet triggered from list/search rows

### Phase 8 — Content Pages
24. Home.jsx — hero banner, feature cards (inspired by redivac.co.in business messaging)
25. About.jsx — bio card: name, title, photo placeholder, summary, skills chips
26. Contact.jsx — contact info card (static, no back-end)

### Phase 9 — Routing
27. App.jsx — define all routes under AppLayout, default redirect / → /home

## Verification Checklist
- [ ] npm run dev starts without errors
- [ ] All 5 top nav links navigate to correct pages
- [ ] Sidebar collapses/expands on arrow click
- [ ] Health badge shows green when back-end is running, red when not
- [ ] Theme toggle switches between light/dark across all pages
- [ ] Settings: enter API key → save → confirm it persists after page refresh
- [ ] Customers → List: shows all active customers when valid API key set
- [ ] Customers → Register: submit valid form → 201, new customer appears in List
- [ ] Customers → Register: duplicate email/phone → 409 inline error shown
- [ ] Customers → Search: search by name → filtered results; empty search button is disabled
- [ ] Archive: click Archive on a customer → removed from list
- [ ] No emojis anywhere in the rendered UI

## Explicitly Out of Scope (v0.1.0)
- Update customer (PATCH) — read-only for now
- Unarchive customer — no endpoint in v0.1.0
- Authentication/login page — API key is manually entered in Settings
