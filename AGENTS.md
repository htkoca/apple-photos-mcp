# Agent Instructions

## Start

- Read [README.md](README.md) for setup and the tool contract, and [CONTRIBUTING.md](CONTRIBUTING.md) for development and release checks. [CLAUDE.md](CLAUDE.md) documents how an agent uses the installed server.
- Load the owner's git and writing skills before implementing code.

## Implementation constraints

- Keep Photos reads in the Python sidecar via osxphotos. Route opt-in library changes through Photos.app using photoscript and AppleScript. See [the write backend](docs/WRITE-BACKEND.md).
- Keep library changes behind `APPLE_PHOTOS_MCP_ENABLE_WRITES`. Writes target the library open in Photos.app. Preserve the export and import path checks and the read-only default.
- Keep stdout reserved for MCP or sidecar protocol messages. Preserve JSON Schema 2020-12 normalization and point permission failures to `doctor` and [Full Disk Access setup](docs/FULL-DISK-ACCESS.md).
- Edit the shared skill in `skills/apple-photos/`. Run `pnpm run sync:skills` to regenerate the packaged copies. Keep the Hermes manifests in `plugin/` alongside the same skill and runtime used by the other plugins.

## Verify changes

- Install dependencies with `pnpm install --frozen-lockfile`. Run `pnpm run lint`, `pnpm run typecheck`, `pnpm run format:check`, and `pnpm test`.
- Run `pnpm run build` after server changes and include the refreshed bundle and plugin runtime. Check plugin drift with `node scripts/sync-plugin-version.mjs --check` and `node scripts/sync-skills.mjs --check`.
- Run `pnpm run test:integration` for transport, sidecar, and Photos changes. Report live checks skipped for missing Full Disk Access or a test library.
- For Hermes packaging changes, run `hermes plugins validate ./plugin` and verify skill and MCP discovery in a disposable Hermes home.

## Changes

- Follow the version and changelog rules in [CONTRIBUTING.md](CONTRIBUTING.md) for shipped runtime changes. Keep local configuration, virtual environments, and library data out of Git.
- Leave changes uncommitted unless the owner requests a commit. Pushes, PRs, and marketplace submissions need the owner's instruction.
