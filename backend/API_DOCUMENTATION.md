# Portfolio API Documentation

This document outlines all the REST API endpoints created for your portfolio backend.

**Base URL**: `http://localhost:4000/api/v1`

**Authentication**: 
Endpoints marked as **Protected** require authentication. You must pass a valid JWT token in the `Authorization` header as a Bearer token.
```
Authorization: Bearer <your_jwt_token>
```

---

## 0. Authentication (Admin Access)
Used to obtain your JWT token for protected routes.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/auth/register` | Public | Create a new admin/user |
| `POST` | `/auth/login` | Public | Login to receive a JWT token |
| `POST` | `/auth/logout` | Public | Clears the auth cookie |

**Expected Body for `/auth/register`:**
```json
{
  "name": "Admin Name",
  "userName": "admin",
  "email": "admin@example.com",
  "password": "password123"
}
```

**Expected Body for `/auth/login`:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```
*Note: The response for login will contain a `token` field. Copy this token to use in the Authorization header for protected routes.*

---

## 1. About (Personal Info)
Manage your basic details, bio, and social links.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/about` | Public | Fetch all about/personal records |
| `GET` | `/about/:id` | Public | Fetch a specific record by ID |
| `POST` | `/about` | Protected | Create a new about record |
| `PUT` | `/about/:id` | Protected | Update an existing about record |
| `DELETE` | `/about/:id` | Protected | Delete an about record |

**Expected Body (POST/PUT):**
```json
{
  "name": "Tanz",
  "title": "Full Stack Developer",
  "bio": "I build modern web applications using Node.js and React.",
  "email": "contact@example.com",
  "resumeLink": "https://link-to-drive.com/resume.pdf",
  "socialLinks": {
    "github": "https://github.com",
    "linkedin": "https://linkedin.com",
    "twitter": "https://twitter.com"
  }
}
```

---

## 2. Projects
Manage your portfolio projects.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/projects` | Public | Fetch all projects |
| `GET` | `/projects/:id` | Public | Fetch a specific project by ID |
| `POST` | `/projects` | Protected | Create a new project |
| `PUT` | `/projects/:id` | Protected | Update a project |
| `DELETE` | `/projects/:id` | Protected | Delete a project |

**Expected Body (POST/PUT):**
```json
{
  "title": "E-Commerce App",
  "description": "A full-stack e-commerce app built with MERN stack.",
  "image": "https://imgur.com/link-to-image.png",
  "liveLink": "https://my-app.com",
  "repoLink": "https://github.com/my-repo",
  "technologies": ["React", "Node.js", "MongoDB", "Express"]
}
```

---

## 3. Skills
Manage your technical skills.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/skills` | Public | Fetch all skills |
| `GET` | `/skills/:id` | Public | Fetch a specific skill by ID |
| `POST` | `/skills` | Protected | Add a new skill |
| `PUT` | `/skills/:id` | Protected | Update a skill |
| `DELETE` | `/skills/:id` | Protected | Delete a skill |

**Expected Body (POST/PUT):**
*Note: `category` must be one of: `Frontend`, `Backend`, `Database`, `Tools`, or `Other`.*
```json
{
  "name": "React",
  "icon": "react-icon-url-or-class",
  "category": "Frontend",
  "proficiency": 90
}
```

---

## 4. Experiences
Manage your work experience and history.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/experiences` | Public | Fetch all experiences |
| `GET` | `/experiences/:id` | Public | Fetch a specific experience by ID |
| `POST` | `/experiences` | Protected | Add an experience |
| `PUT` | `/experiences/:id` | Protected | Update an experience |
| `DELETE` | `/experiences/:id` | Protected | Delete an experience |

**Expected Body (POST/PUT):**
```json
{
  "company": "Tech Corp",
  "role": "Software Engineer",
  "startDate": "2023-01-01",
  "endDate": "2024-01-01",
  "current": false,
  "description": "Developed key features for the main application and improved performance."
}
```

---

### Standard Response Format
All endpoints return a standardized `ApiResponse` format:
```json
{
  "statusCode": 200,
  "data": { ... },
  "message": "Fetched successfully",
  "success": true
}
```
