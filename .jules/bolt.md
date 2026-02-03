## 2024-05-22 - Tailwind v4 CSS Generation
**Learning:** The project uses Tailwind v4 but `src/style.css` used legacy `@tailwind` directives. The `npx @tailwindcss/cli` command requires the new `@import "tailwindcss";` syntax to compile correctly without warnings/errors in this environment.
**Action:** Always check `package.json` and local config to match Tailwind syntax version. Ensure `public/style.css` is generated before verification if not present.
