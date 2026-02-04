## 2026-02-04 - Missing Basic Express Performance Defaults
**Learning:** The default `express.static` does not enable caching or compression, leading to significant repeated bandwidth usage (~1.3MB per reload).
**Action:** Always check `index.js` for `compression()` and `maxAge` in `express.static()`.

## 2026-02-04 - Eager Loading of Below-Fold Images
**Learning:** Large decorative images (~222KB) below the fold were loaded eagerly, increasing initial page weight unnecessarily.
**Action:** Use `loading="lazy"` on all non-hero images to save bandwidth and prioritize critical content.
