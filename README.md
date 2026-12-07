# AbujhMAD Marathon 2027

SvelteKit site and registration for the AbujhMAD Marathon, Narayanpur.

## Setup

This project uses **[Bun](https://bun.sh)** only. `npm`, `pnpm` and `yarn` are blocked at install.

```sh
bun install        # also installs the git hooks
cp .env.example .env
bun run dev        # http://localhost:5173
```

## Scripts

| Command            | What it does                                                     |
| ------------------ | ---------------------------------------------------------------- |
| `bun run dev`      | Dev server                                                       |
| `bun run build`    | Production build (Vercel adapter)                                |
| `bun run preview`  | Preview the production build                                     |
| `bun run check`    | Type check (svelte-check) + UI kit rule                          |
| `bun run lint`     | Prettier check + ESLint + UI kit rule                            |
| `bun run lint:fix` | Auto-fix ESLint issues and format everything                     |
| `bun run format`   | Format everything with Prettier                                  |
| `bun run lint:ui`  | Routes and patterns use `$lib/ui` views only (no raw HTML/class) |

## Git hooks

`bun install` sets up [Husky](https://typicode.github.io/husky). Before each commit:

1. **lint-staged** runs ESLint `--fix` and Prettier on the staged files (and the UI kit rule when routes or patterns change).
2. **`bun run check`** type-checks the whole project.

A commit is blocked if either step fails.
