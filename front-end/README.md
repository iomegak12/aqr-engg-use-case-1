# REDIVAC Customer Portal — Front-End

A production-ready single-page application for managing customer records, built with **React 18 + Vite** and styled with the **Tabler admin template** (via CDN).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 8 |
| Routing | React Router v6 |
| UI Template | Tabler v1.3.2 (Bootstrap 5.3) via CDN |
| Icons | Tabler Icons Webfont v3 via CDN |
| Font | Roboto (Google Fonts CDN) |
| Language | JavaScript (no TypeScript) |
| Container | Docker + Nginx (Alpine) |

---

## Project Structure

```
front-end/
├── index.html                   # CDN links (Tabler, Icons, Roboto)
├── vite.config.js
├── Dockerfile                   # Multi-stage: Vite build → Nginx serve
├── docker-compose.yml
├── nginx.conf                   # SPA fallback + gzip config
├── .env.example                 # Documents VITE_API_BASE_URL
└── src/
    ├── main.jsx                 # Entry — BrowserRouter + ThemeProvider
    ├── App.jsx                  # Route definitions
    ├── api/
    │   ├── client.js            # Centralised fetch wrapper (X-API-Key)
    │   ├── health.js            # GET /health
    │   └── customers.js         # CRUD operations
    ├── context/
    │   └── ThemeContext.jsx     # Dark/light theme (data-bs-theme)
    ├── hooks/
    │   └── useHealth.js         # Polls /health every 30 s
    ├── components/
    │   ├── layout/
    │   │   ├── AppLayout.jsx
    │   │   ├── TopNav.jsx
    │   │   └── Sidebar.jsx
    │   └── ui/
    │       ├── HealthBadge.jsx
    │       ├── ThemeToggle.jsx
    │       └── PageHeader.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── Contact.jsx
    │   ├── Settings.jsx
    │   └── customers/
    │       ├── CustomersPage.jsx
    │       ├── CustomerList.jsx
    │       ├── CustomerRegister.jsx
    │       └── CustomerSearch.jsx
    └── styles/
        └── custom.css           # Indigo theme + 12 px base overrides
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- Docker Desktop (for containerised deployment)

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. (Optional) copy and edit environment
copy .env.example .env.local
# set VITE_API_BASE_URL=http://localhost:8000

# 3. Start dev server
npm run dev
# → http://localhost:5173
```

> On first run, navigate to **Settings** and save your API key before using the Customers section.

### Production Build

```bash
npm run build
# output in dist/
```

---

## Docker Deployment

```bash
# Build and start
docker compose up --build -d
# → http://localhost:3000

# Stop
docker compose down
```

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for common issues.

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8000` | Base URL of the FastAPI backend |

Copy `.env.example` to `.env.local` and edit before running. Never commit `.env.local` to version control.

---

## API Key

The app reads the API key from `localStorage["api_key"]` at runtime. Set it via **Settings → API Key**. It is sent as the `X-API-Key` header on every request to `/api/v1/*`.

---

## License

MIT — see [LICENSE](LICENSE).

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
