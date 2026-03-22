import { Elysia } from "elysia";

const securityHeaders = new Elysia().onRequest(({ set }) => {
  set.headers["X-Content-Type-Options"] = "nosniff";
  set.headers["X-Frame-Options"] = "DENY";
  set.headers["X-XSS-Protection"] = "1; mode=block";
  set.headers["Strict-Transport-Security"] =
    "max-age=63072000; includeSubDomains; preload";
  set.headers["Referrer-Policy"] = "no-referrer";
  set.headers["Content-Security-Policy"] =
    "default-src 'self'; script-src 'self'; object-src 'none'";
});

export default securityHeaders;
