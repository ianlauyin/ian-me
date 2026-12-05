# Static site

- `pnpm build` writes the page to `dist`.
- The page does not call an API.
- A static web server serves `dist`.
- `wrangler.jsonc` sets the Worker name, the compatibility date, and `dist` as the assets directory. These values are the same as the production deploy command flags.
- `wrangler.jsonc` has a `previews` block. `wrangler preview` does not run without it. The block is empty because the site has no bindings.
