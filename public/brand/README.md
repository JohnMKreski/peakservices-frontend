# Brand assets

Place SVG and PNG brand assets here. This folder is served statically at the site root, so files are available at `/brand/...`.

Recommended structure:

- /brand/
  - /peak-services/
    - logo.svg (primary)
    - logo-dark.svg (for light backgrounds)
    - logo-light.svg (for dark backgrounds)
    - wordmark.svg (optional)
    - icon-512.png (fallback raster)
  - /peak-geek/
    - logo.svg
    - logo-dark.svg
    - logo-light.svg
    - wordmark.svg
  - /peak-productions/
    - logo.svg
    - logo-dark.svg
    - logo-light.svg
    - wordmark.svg

Favicons and PWA:
- Put favicon files in `/favicons/` (e.g., `favicon.ico`, `apple-touch-icon.png`, `site.webmanifest`).
- You can also place `favicon.ico` directly under `/public/` to serve at `/<favicon.ico>`.

Usage examples (Angular templates):

- Peak Services logo:
  <img src="/brand/peak-services/logo.svg" alt="Peak Services logo" width="180" height="auto" />

- Peak Geek logo:
  <img src="/brand/peak-geek/logo-light.svg" alt="Peak Geek logo" width="180" />

- Peak Productions logo:
  <img src="/brand/peak-productions/logo-light.svg" alt="Peak Productions logo" width="180" />

Theming tips:
- Prefer SVGs with `fill="currentColor"` and no hard-coded colors; then control color via CSS (e.g., by setting `color` on the parent).
- If you need separate light/dark versions, use `logo-light.svg` for dark backgrounds and `logo-dark.svg` for light backgrounds.
- You can toggle which logo to load based on the active theme class on the layout host.
