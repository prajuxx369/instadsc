## 2024-05-22 - Missing Static Asset Caching
**Learning:** The application serves static assets via `express.static` without any `maxAge` or `Cache-Control` configuration. This forces browsers to re-download assets on every visit, increasing latency and bandwidth usage for returning users.
**Action:** Always check middleware configuration for static file serving. Ensure `maxAge` is set to an appropriate value (e.g., 1 day) to enable browser caching.
