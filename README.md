# Musician Finder sandbox

A Next.js and Supabase learning repo for location-aware musician search.
The home page lists public musician cards for one zip code.
This is a sandbox: the choices here favor a clear architecture over a finished product.

## Run locally

1. Copy `.env.example` to `.env.local` and fill in the two public names.
   Do not commit `.env.local`.
2. `npm install`
3. `npm run dev`

Tests: `npm run test`. They mock Supabase. They never hit the live database.

## Agent context files

| File | Who reads it | Job |
| --- | --- | --- |
| `AGENTS.md` | Coding agents, every session | Always-on facts: commands, style, security, PR rules |
| `.cursor/rules/ui-boundary.mdc` | Cursor, for `components/ui/**` | Those files draw UI. They do not fetch data |
| `.cursor/skills/tdd-supabase-action/SKILL.md` | Cursor, on demand | Test-first loop for a Supabase Server Action |
| `.cursor/skills/prepare-pr/SKILL.md` | Cursor, only after `/prepare-pr` | Local checks and PR text. Does not push |
| `CONTEXT.md` | You, and an agent you point at it | Domain words. No SQL |
| `docs/adr/` | Humans | One hard decision per file. Never edited |

This repo does not keep a CLAUDE.md. Current Claude Code reads AGENTS.md when no CLAUDE.md is present. Older Claude Code still needs that file. The shared instruction file is AGENTS.md.

## Decisions worth opening

- [ADR 0002](docs/adr/0002-security-definer-search-view.md) — the public card is a view; the birthday stays off it
- [ADR 0005](docs/adr/0005-choose-ui-route-by-design-maturity.md) — the UI route follows how finished the Figma frame is

## Deploy

Vercel builds Production from `main` and Preview from other branches.
The two `NEXT_PUBLIC_` names live in Vercel. The service-role key does not.
