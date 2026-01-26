
## 2026-01-26 - Express Static Caching Verification
**Learning:** express.static does not send Cache-Control headers for 404 responses (missing files). Verification scripts must ensure the target file exists, even if it's a build artifact not present in the source repo.
**Action:** When verifying headers, ensure static assets are built/present.
