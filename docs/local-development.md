# Local Development and SSR Guide

This project supports standard dev-server workflow and a production-like SSR server. Here’s when to use each and the exact commands on Windows (cmd.exe).

## Day-to-day development
Use the Angular dev server for fast refresh and hydration.

- Recommended command:

```cmd
npm start
```

- Equivalent command (identical in this repo):

```cmd
ng serve
```

This serves the app with live reload on `http://localhost:4200/`.

## Production-like SSR check
Use this to test the actual Node/Express server you’ll deploy (middlewares, headers, redirects, etc.).

```cmd
npm run build
npm run serve:ssr:peakservices-frontend
```

Then open `http://localhost:4000/`.

## Why there were SSR errors (NG0401: Missing Platform)
Angular SSR needs a server platform. When bootstrapping on the server, Angular expects a server bootstrap context. We fixed this by updating `src/main.server.ts` to accept the context and pass it as the third argument to `bootstrapApplication`.

Quick tips if you see NG0401 again:
- Ensure `src/main.server.ts` is the server entry and forwards the context to `bootstrapApplication`.
- Don’t import/execute `src/main.ts` (browser entry) from server code.
- Prefer `renderApplication(...)` for SSR if you later refactor; otherwise keep passing the context to `bootstrapApplication(...)`.

## When to choose which
- Use `npm start`/`ng serve` for most local development (fast reload, hydration).
- Use the SSR server after a build when you need to validate:
  - Express middlewares and route handlers
  - Response headers/cookies, redirects, caching
  - Overall parity with production runtime

## Scripts reference
Defined in `package.json`:
- `start`: `ng serve`
- `build`: `ng build`
- `serve:ssr:peakservices-frontend`: `node dist/peakservices-frontend/server/server.mjs`

## URLs
- Dev server: `http://localhost:4200/`
- SSR server (after build): `http://localhost:4000/`
