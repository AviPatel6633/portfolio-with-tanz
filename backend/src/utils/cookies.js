const isProd = () => process.env.NODE_ENV === "production";

/**
 * Cookie options for the auth token.
 * - Same-site deploys (e.g. site.com + api.site.com, or a /api proxy): keep the default "lax".
 * - Frontend and API on unrelated domains: set COOKIE_SAMESITE=none (requires HTTPS).
 */
const authCookieOptions = () => {
  const sameSite = (process.env.COOKIE_SAMESITE || "lax").toLowerCase();
  return {
    httpOnly: true,
    // COOKIE_SECURE=false allows plain-HTTP installs (e.g. local Docker); never use it with sameSite=none.
    secure: sameSite === "none" || (isProd() && process.env.COOKIE_SECURE !== "false"),
    sameSite,
    path: "/",
    ...(process.env.COOKIE_DOMAIN ? { domain: process.env.COOKIE_DOMAIN } : {}),
  };
};

const AUTH_COOKIE_MAX_AGE = 24 * 60 * 60 * 1000; // 1 day, matches JWT expiry

module.exports = { authCookieOptions, AUTH_COOKIE_MAX_AGE };
