# Portfolio CMS

A self-hosted portfolio website with a built-in admin panel. Owners edit everything — profile, projects, skills, experience, theme and SEO — from the browser, with no code changes.

Built for **students, freelancers and professionals**, and for agencies that set up portfolios for clients.

## Features

**Public site**
- 4 themes: **Brutalist**, **Glass** (light/dark), **Cyberpunk**, **Bento**, switchable from the admin panel
- Sections: About, Projects (image, live and source links, featured), Skills, Experience, Contact
- Contact form with spam protection (honeypot and rate limits), plus a thank-you page
- Resume (PDF) download, profile photo and social links
- SEO: page title, meta description, Open Graph share image and favicon, all editable
- Responsive, with lazy-loaded pages and friendly loading, error and "coming soon" states

**Admin panel** (`/admin`)
- First-run setup: the first visitor to `/admin/login` creates the owner account, then registration closes
- Manage About, Projects, Skills, Experience
- Image and PDF uploads (to local disk or Cloudinary)
- Inbox for contact messages, with read/unread and one-click reply
- Settings: theme, show or hide sections, SEO, footer, admin link visibility, password change

**Security**
- httpOnly cookie sessions (no tokens in JavaScript)
- Admin-only writes, generic login errors and rate-limited login
- Zod validation on every input, with `javascript:` URLs rejected
- Helmet headers, CORS allow-list, and debug routes disabled in production

## Tech stack

| Part | Stack |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router 7 |
| Backend | Node.js 20+, Express 5, Mongoose 8, Zod 4 |
| Database | MongoDB (local, Docker or MongoDB Atlas) |

```
backend/    REST API  (see backend/API_DOCUMENTATION.md)
frontend/   React site + admin panel
docker-compose.yml   one-command install
```

## Quick start (local development)

Requirements: Node.js 20+, plus MongoDB running locally or an Atlas connection string.

```bash
# 1. API
cd backend
cp .env.example .env          # set MONGO_URI and JWT_SECRET
npm install
npm run dev                   # http://localhost:5000

# 2. Website (in a second terminal)
cd frontend
cp .env.example .env          # VITE_API_URL=http://localhost:5000/api/v1
npm install
npm run dev                   # http://localhost:5173
```

3. Open **http://localhost:5173/admin/login** and create the owner account.
4. Fill in **About Me**. The public site stays on "coming soon" until this exists.
5. Add projects, skills and experience, then choose a theme in **Settings**.

Optional: `npm run seed:demo` (in `backend/`) fills an empty site with sample content.

## One-command install with Docker

```bash
JWT_SECRET=$(openssl rand -hex 32) docker compose up -d --build
```

Open http://localhost:8080/admin/login. MongoDB data and uploads are kept in Docker volumes. Nginx serves the site and proxies `/api` to the backend, so everything runs on one domain.

For a public server, put it behind HTTPS (e.g. Caddy or a Cloudflare tunnel). Then set `SITE_URL=https://your-domain` and `COOKIE_SECURE=true`.

## Deploying to the cloud (free tiers work)

| Piece | Suggested host |
|---|---|
| Database | MongoDB Atlas (free M0 cluster) |
| API (`backend/`) | Render, Railway or Fly.io. Start command `npm start`, health check `/api/v1/health` |
| Website (`frontend/`) | Vercel or Netlify. Build `npm run build`, output `dist/` (SPA rewrites are included) |
| Uploads | Cloudinary (free). Needed on hosts whose disk is wiped on redeploy (e.g. Render) |

**API environment variables** (see `backend/.env.example`):

| Variable | Example | Notes |
|---|---|---|
| `NODE_ENV` | `production` | |
| `MONGO_URI` | `mongodb+srv://…` | |
| `JWT_SECRET` | 64 random hex chars | Required, 32+ chars in production |
| `FRONTEND_URL` | `https://janedoe.dev` | Comma-separate several origins |
| `COOKIE_SAMESITE` | `lax` or `none` | See below |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | | Optional, enables cloud uploads |

**Frontend:** `VITE_API_URL=https://api.janedoe.dev/api/v1`

**Login cookie: pick one setup**
1. **Recommended:** put the site and API on the same domain, e.g. `janedoe.dev` + `api.janedoe.dev`. Keep `COOKIE_SAMESITE=lax`.
2. Use unrelated domains, e.g. `*.vercel.app` + `*.onrender.com`. Set `COOKIE_SAMESITE=none`. Works over HTTPS, but some browsers (Safari) block these cookies, so option 1 is more reliable.

## Useful scripts (`backend/`)

| Command | What it does |
|---|---|
| `npm run dev` / `npm start` | Run the API |
| `npm test` | API test suite (needs MongoDB; uses a throwaway `portfolio_test` DB) |
| `npm run seed:demo` | Sample content for an empty site (`-- --force` replaces existing) |
| `npm run make-admin -- <email> <password>` | Create an admin, or reset a forgotten password |
| `npm run backup` | `mongodump` backup into `backend/backups/` |

## Upgrading an existing install

- On startup, if exactly one account exists and none is admin, it becomes admin automatically. Otherwise run `npm run make-admin`.
- Logins now use a cookie only. Users of an old version just need to log in again.

## Customising

- **Add a theme:** create `frontend/src/pages/portfolio/HomeMyTheme.jsx`. It receives `{ data: { about, projects, skills, experiences, settings } }`. Register it in `pages/portfolio/themes.js`, and add its id to `THEMES` in `backend/src/modules/settings/settings.model.js`.
- **Add a content type:** copy a module in `backend/src/modules/` (model + Zod schema + `createCrudRouter`) and mount it in `src/routes/index.js`.

## Roadmap

See [`ROADMAP.md`](ROADMAP.md).
