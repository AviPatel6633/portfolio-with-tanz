/**
 * End-to-end API tests against a real MongoDB.
 * Uses MONGO_URI_TEST (default: local "portfolio_test" database, which is dropped).
 * Run: npm test
 */
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-secret-test-secret-test-secret-123";
process.env.MONGO_URI = process.env.MONGO_URI_TEST || "mongodb://127.0.0.1:27017/portfolio_test";

const mongoose = require("mongoose");
const app = require("../app");

let server;
let base;
let adminCookie;

const call = async (method, path, { body, cookie, headers = {} } = {}) => {
  const res = await fetch(`${base}/api/v1${path}`, {
    method,
    headers: {
      ...(body && !(body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
      ...headers,
    },
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => null);
  return { status: res.status, body: json, headers: res.headers };
};

before(async () => {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 3000 });
  await mongoose.connection.dropDatabase();
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
});

const admin = { name: "Owner", userName: "owner", email: "Owner@Example.com", password: "supersecure1" };

test("first-run setup: register is open only while no user exists", async () => {
  let r = await call("GET", "/auth/setup");
  assert.equal(r.body.data.needsSetup, true);

  r = await call("POST", "/auth/register", { body: admin });
  assert.equal(r.status, 201);
  assert.equal(r.body.data.role, "admin");
  assert.equal(r.body.data.password, undefined);

  r = await call("POST", "/auth/register", {
    body: { ...admin, userName: "intruder", email: "intruder@example.com" },
  });
  assert.equal(r.status, 401, "anonymous register must be refused after setup");
});

test("login: generic error, httpOnly cookie, no token in body", async () => {
  let r = await call("POST", "/auth/login", { body: { email: "nobody@example.com", password: "whatever1" } });
  assert.equal(r.status, 401);
  assert.equal(r.body.message, "Invalid email or password");

  r = await call("POST", "/auth/login", { body: { email: admin.email, password: "wrongpass1" } });
  assert.equal(r.status, 401);
  assert.equal(r.body.message, "Invalid email or password");

  r = await call("POST", "/auth/login", { body: { email: admin.email, password: admin.password } });
  assert.equal(r.status, 200);
  assert.equal(r.body.token, undefined);
  const setCookie = r.headers.get("set-cookie");
  assert.match(setCookie, /token=/);
  assert.match(setCookie, /HttpOnly/i);
  adminCookie = setCookie.split(";")[0];

  r = await call("GET", "/auth/me", { cookie: adminCookie });
  assert.equal(r.status, 200);
  assert.equal(r.body.data.email, "owner@example.com");
});

test("bad tokens return 401, not 500", async () => {
  let r = await call("GET", "/auth/me", { headers: { Authorization: "Bearer not-a-jwt" } });
  assert.equal(r.status, 401);
  r = await call("GET", "/auth/me", { cookie: "token=garbage" });
  assert.equal(r.status, 401);
});

test("content writes need an admin; validation returns 400 with field errors", async () => {
  let r = await call("POST", "/projects", { body: { title: "X", description: "Y" } });
  assert.equal(r.status, 401);

  r = await call("POST", "/projects", { cookie: adminCookie, body: { title: "" } });
  assert.equal(r.status, 400);
  assert.ok(r.body.errors.some((e) => e.field === "title"));

  r = await call("POST", "/projects", {
    cookie: adminCookie,
    body: { title: "Site", description: "Desc", technologies: ["React"], liveLink: "javascript:alert(1)" },
  });
  assert.equal(r.status, 400, "javascript: URLs are rejected");

  r = await call("POST", "/projects", {
    cookie: adminCookie,
    body: { title: "Site", description: "Desc", technologies: ["React"], liveLink: "https://x.dev", featured: true },
  });
  assert.equal(r.status, 201);
  const id = r.body.data._id;

  r = await call("PUT", `/projects/${id}`, { cookie: adminCookie, body: { title: "Renamed" } });
  assert.equal(r.status, 200);
  assert.equal(r.body.data.title, "Renamed");
  assert.equal(r.body.data.description, "Desc", "partial update keeps other fields");

  r = await call("GET", "/projects");
  assert.equal(r.body.data.length, 1);

  r = await call("DELETE", `/projects/${new mongoose.Types.ObjectId()}`, { cookie: adminCookie });
  assert.equal(r.status, 404);
  r = await call("DELETE", `/projects/${id}`, { cookie: adminCookie });
  assert.equal(r.status, 200);
});

test("non-admin users are refused (403)", async () => {
  let r = await call("POST", "/auth/register", {
    cookie: adminCookie,
    body: { name: "Editor", userName: "editor", email: "editor@example.com", password: "editorpass1" },
  });
  assert.equal(r.status, 201);
  // Demote to a role without admin rights.
  const User = require("../src/modules/user/user.model");
  await User.updateOne({ email: "editor@example.com" }, { $unset: { role: 1 } });
  r = await call("POST", "/auth/login", { body: { email: "editor@example.com", password: "editorpass1" } });
  const editorCookie = r.headers.get("set-cookie").split(";")[0];

  r = await call("POST", "/skills", { cookie: editorCookie, body: { name: "Go" } });
  assert.equal(r.status, 403);
  r = await call("GET", "/user", { cookie: editorCookie });
  assert.equal(r.status, 403);
  r = await call("POST", "/roles", { body: { name: "hacker" } });
  assert.equal(r.status, 401);
});

test("users list never exposes password hashes", async () => {
  const r = await call("GET", "/user", { cookie: adminCookie });
  assert.equal(r.status, 200);
  assert.ok(r.body.length >= 1);
  assert.ok(r.body.every((u) => u.password === undefined));
});

test("contact messages: validation, honeypot, read flag", async () => {
  let r = await call("POST", "/messages", { body: { name: "A", email: "bad", message: "hello there" } });
  assert.equal(r.status, 400);

  r = await call("POST", "/messages", {
    body: { name: "Bot", email: "bot@x.com", message: "buy stuff now", website: "spam.com" },
  });
  assert.equal(r.status, 201);

  r = await call("POST", "/messages", { body: { name: "Jane", email: "jane@x.com", message: "Let's work together" } });
  assert.equal(r.status, 201);
  assert.equal(r.body.data, null, "public endpoint does not echo stored data");

  r = await call("GET", "/messages");
  assert.equal(r.status, 401);

  r = await call("GET", "/messages", { cookie: adminCookie });
  assert.equal(r.body.data.length, 1, "honeypot message was not stored");
  assert.equal(r.body.data[0].isRead, false);

  const id = r.body.data[0]._id;
  r = await call("PATCH", `/messages/${id}/read`, { cookie: adminCookie, body: { isRead: true } });
  assert.equal(r.body.data.isRead, true);
});

test("settings: public read, admin partial update", async () => {
  let r = await call("GET", "/settings");
  assert.equal(r.status, 200);
  assert.equal(r.body.data.activeTheme, "brutalist");
  assert.equal(r.body.data.sections.projects, true);

  r = await call("PUT", "/settings", { body: { activeTheme: "bento" } });
  assert.equal(r.status, 401);

  r = await call("PUT", "/settings", { cookie: adminCookie, body: { activeTheme: "nope" } });
  assert.equal(r.status, 400);

  r = await call("PUT", "/settings", {
    cookie: adminCookie,
    body: { activeTheme: "bento", sections: { skills: false } },
  });
  assert.equal(r.status, 200);
  assert.equal(r.body.data.activeTheme, "bento");
  assert.equal(r.body.data.sections.skills, false);
  assert.equal(r.body.data.sections.projects, true, "other sections untouched");
});

test("uploads: admin only, type-checked, served back", async () => {
  const png = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    "base64",
  );
  const form = () => {
    const f = new FormData();
    f.append("file", new Blob([png], { type: "image/png" }), "dot.png");
    return f;
  };

  let r = await call("POST", "/uploads", { body: form() });
  assert.equal(r.status, 401);

  const bad = new FormData();
  bad.append("file", new Blob(["<svg onload=alert(1)>"], { type: "image/svg+xml" }), "x.svg");
  r = await call("POST", "/uploads", { cookie: adminCookie, body: bad });
  assert.equal(r.status, 400);

  r = await call("POST", "/uploads", { cookie: adminCookie, body: form() });
  assert.equal(r.status, 201);
  assert.match(r.body.data.url, /^\/uploads\/.+\.png$/);

  const file = await fetch(`${base}${r.body.data.url}`);
  assert.equal(file.status, 200);
  require("fs").unlinkSync(require("path").join(__dirname, "..", r.body.data.url));
});

test("unknown routes return JSON 404", async () => {
  const r = await call("GET", "/does-not-exist");
  assert.equal(r.status, 404);
  assert.equal(r.body.success, false);
});
