# ian-me

Before you read or change a file in `src/` or `public/`, read `catalog.md`.

## Rules

| File                      | When to read                                       |
| ------------------------- | -------------------------------------------------- |
| `rules/debugging.md`      | Before you fix a bug or find the cause of an error |
| `rules/git-convention.md` | Before you make a git commit                       |
| `rules/writing.md`        | Before you write or update a markdown file         |

## Coding style

Always value performance/efficiency/simplicity over strict correctness/defensive design, let me know if there is any trade off to make.

- Keep comments minimal and focused on intent or non-obvious behaviour
- Prefer straightforward code over unnecessary encapsulation and abstraction
- After a refactor, run `pnpm check`, fix all the errors that it shows.
