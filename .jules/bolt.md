# Bolt's Performance Journal ⚡

## Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations

## Log

## 2026-01-25 - Atomic Optimizations
**Learning:** "Small performance improvement" means ONE specific change. Bundling multiple optimizations (backend cache + frontend hints + layout fixes) makes impact measurement impossible and increases regression risk.
**Action:** Select the single highest-impact/lowest-risk optimization (e.g., server caching) and implement it in isolation.

## 2026-01-25 - CLS & Aspect Ratios
**Learning:** Blindly applying `width="512" height="512"` to images can cause distortion or Layout Shifts if the image (like `dsc-visual.png` with `aspect-video`) isn't naturally square.
**Action:** Verify image intrinsic dimensions and computed styles before enforcing HTML attributes.
