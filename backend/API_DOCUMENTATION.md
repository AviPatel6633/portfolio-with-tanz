# Portfolio API

**Base URL:** `http://localhost:5000/api/v1`

**Responses**
- Success: `{ "status": "success", "statusCode": 200, "message": "…", "data": … }`
- Error: `{ "success": false, "message": "…", "errors": [{ "field": "title", "message": "…" }] }`

**Authentication**
- `POST /auth/login` sets an httpOnly `token` cookie. Browsers send it automatically, so use `withCredentials: true`.
- Scripts can send `Authorization: Bearer <token>` instead. The token is the value of that cookie.
- **Admin** routes need a logged-in user with the `admin` role. They return `401` when not logged in and `403` when not an admin.

**Rate limits:** 500 requests per 15 minutes per IP for the whole API, 10 failed logins per 15 minutes, and 5 contact messages per hour.

---

## Auth

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/auth/setup` | Public | `{ needsSetup: true }` while no account exists |
| POST | `/auth/register` | Public on first run, then Admin | Create an account (gets the admin role) |
| POST | `/auth/login` | Public | `{ email, password }`. Sets the cookie and returns `user` |
| POST | `/auth/logout` | Public | Clears the cookie |
| GET | `/auth/me` | Logged in | Current user |
| PUT | `/auth/password` | Logged in | `{ currentPassword, newPassword }` (8+ chars) |

Register body: `{ "name": "Jane", "userName": "jane", "email": "jane@x.com", "password": "min-8-chars" }`

## Content (About, Projects, Skills, Experience)

The four resources share the same routes:

| Method | Endpoint | Access |
|---|---|---|
| GET | `/{resource}` | Public (sorted list) |
| GET | `/{resource}/:id` | Public |
| POST | `/{resource}` | Admin |
| PUT | `/{resource}/:id` | Admin (partial update) |
| DELETE | `/{resource}/:id` | Admin |

URL fields accept `https://…`, `mailto:…`, a site path (`/uploads/…`), or `""` to clear the field.

**`/about`** (the site uses the first record)
```json
{
  "name": "Jane Doe", "title": "Full Stack Developer", "bio": "…",
  "avatar": "/uploads/a.png", "email": "jane@x.com", "phone": "", "location": "Remote",
  "resumeLink": "/uploads/cv.pdf", "availableForWork": true,
  "socialLinks": { "github": "https://…", "linkedin": "https://…", "twitter": "", "website": "" }
}
```

**`/projects`**, sorted by featured, then `order`, then newest
```json
{ "title": "App", "description": "…", "technologies": ["React"], "image": "/uploads/x.png",
  "liveLink": "https://…", "repoLink": "https://…", "featured": true, "order": 0 }
```

**`/skills`**, sorted by `order`, then proficiency
```json
{ "name": "React", "category": "Frontend", "proficiency": 90, "order": 0 }
```
`category` is one of `Frontend`, `Backend`, `Database`, `Tools`, `Design`, `Soft Skills`, `Other`.

**`/experiences`**, current roles first, then by start date (newest first)
```json
{ "company": "Acme", "role": "Developer", "location": "Remote",
  "startDate": "2023-01-15", "endDate": "", "current": true, "description": "…" }
```

## Messages (contact form)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/messages` | Public (rate limited) | `{ name, email, message, mobile?, subject? }` |
| GET | `/messages` | Admin | Newest first |
| PATCH | `/messages/:id/read` | Admin | `{ isRead: true \| false }` |
| DELETE | `/messages/:id` | Admin | |

## Settings

| Method | Endpoint | Access |
|---|---|---|
| GET | `/settings` | Public |
| PUT | `/settings` | Admin (partial update) |

```json
{
  "activeTheme": "brutalist | glass | cyberpunk | bento",
  "siteTitle": "", "seoDescription": "", "ogImage": "", "favicon": "", "footerText": "",
  "sections": { "skills": true, "experience": true, "projects": true, "contact": true },
  "showAdminLink": false, "allowThemePreview": true
}
```

## Uploads

| Method | Endpoint | Access |
|---|---|---|
| POST | `/uploads` | Admin |

- Send `multipart/form-data` with the file in field `file`.
- Accepted: JPG, PNG, WEBP, GIF and PDF, up to `UPLOAD_MAX_MB` (default 5).
- Returns `{ url, storage }`. The URL is `/uploads/<name>` when stored locally, or a Cloudinary URL.

## Users, roles, permissions (Admin)

`GET /user`, `GET|POST /roles`, `PUT /roles/:id`, `GET|POST /permissions`

## Health

`GET /health` returns `200 { status: "ok" }`, or `503` when the database is down.
