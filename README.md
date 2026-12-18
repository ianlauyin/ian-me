# ian-me

The personal website of Ian Lau. It shows how Ian builds a harness for AI agents with repository rules, per-feature specs, phased plans, automated checks, and human review.

The live site is at https://me.ianlau.app.

## Layout

- `src/`: SolidJS and TypeScript. Vite builds the page into static files.
- `public/`: the static assets.
- `spec/`: the behaviour.

## Change the text

Most page text is in `src/Profile/content.ts`. The headings and demo labels are in `src/Profile/index.tsx` and `src/Profile/AgentLog/index.tsx`. The page title and description are in `index.html`.

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://127.0.0.1:5173`.

## Build and deploy

```bash
pnpm install
pnpm build
```

The build writes the page to `dist`. Copy the contents of `dist` to the web root of a static web server. The page uses absolute asset paths, so serve it at the root path of the site.

## Tests

`pnpm lint` needs `ian-lint` of `ian-framework` on the `PATH`.

```bash
pnpm check && pnpm build
```
