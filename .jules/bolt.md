## 2026-01-27 - Static Assets & Image Optimization
**Learning:** The Express server is missing `Cache-Control` headers for static assets, causing unnecessary re-downloads. Additionally, large images below the fold are loaded eagerly, and critical hero images lack priority hints.
**Action:** Always check `express.static` options for `maxAge` and audit image loading strategies (lazy vs eager/priority) on high-traffic landing pages.
