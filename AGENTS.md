# Project Overview
Musician Finder (`musician-finder`) is a location-aware web platform that helps local musicians discover and connect with each other based on ZIP code, instrument, genre, and band status (e.g., "seeking a band" vs. "band seeking a member"). Built as a responsive SPA-like experience using Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript, Tanstack Query, Tailwind CSS v4, Jest + React Testing Library (TDD), and Supabase (PostgreSQL, Row-Level Security, Auth) deployed continuously on Vercel.


# Build & Test Commands
- **Dev Server:** `npm run dev`
- **Build Verification:** `npm run build`
- **Lint & Type Check:** `npm run lint && npx next typegen && npx tsc --noEmit`
- **Run All Tests:** `npm run test`
- **Run Single Test File:** `npx jest path/to/file.test.ts`
- **Run Tests in Watch Mode:** `npx jest --watch`

# Code Style Guidelines
- **Server vs. Client Components:** Default to Server Components (`.tsx`). Add `'use client'` only to leaf components requiring interactive React state, browser APIs, or form submission handlers.
- **Type Safety:** Strict TypeScript everywhere. Database response types must be generated via Supabase CLI and imported from `@/types/supabase`. Do not use `any`.
- **Design Context (Figma MCP):** Use the Figma MCP server to inspect component tokens, spacing, and layouts directly from design frames.
- **UI Components:** Choose the route by how finished the Figma design is. A finished frame with bound variables is built in Cursor from the frame link with the Figma MCP, with no v0. A rough or unsettled sketch is explored in v0 first, then finished in Figma, then built the direct way; treat v0 code as a sketch. Small tweaks to an existing component go through Cursor + Figma MCP. When generating a component, only edit the files you were asked to edit, and report anything else that should change instead of changing it.
- **Styling Architecture:** Use Tailwind CSS utility classes and design tokens defined in `app/globals.css` under `@theme`. Do not hardcode hex values (e.g., `#3B82F6`) or `bg-[#...]` classes inside component files. Token names mirror the Figma variable names (Surface/default is `bg-surface`, Border/default is `border-border`). Read the variables from the frame before adding a token, and do not invent a color with no Figma variable without saying so. Check `app/globals.css` for the current list instead of copying it here.
- **Typography & Layout:** Apply responsive Tailwind layout utilities (`flex`, `grid`, `gap-*`, `container`). Keep typography hierarchy consistent using standard HTML elements (`<h1>`-`<h3>`, `<p>`) styled with Tailwind text utilities.

# Testing Instructions
- **TDD Requirement:** Write a failing test in `__tests__/` or alongside the component (`*.test.tsx`) BEFORE implementing feature logic.
- **Test Runner:** Jest with React Testing Library and `jest-environment-jsdom`.
- **API & DB Isolation:** Never hit live Supabase servers during Jest runs. Mock all Supabase client calls (`@/lib/supabase/client` and `@/lib/supabase/server`) using Jest mocks or Mock Service Worker (MSW).

# Security Considerations
- **Environment Variables:** All secret keys (`SUPABASE_SERVICE_ROLE_KEY`) must reside in `.env.local` and NEVER be prefixed with `NEXT_PUBLIC_`.
- **Row-Level Security (RLS):** Every Supabase table must have RLS enabled. Never attempt to bypass RLS in client code.
- **Protected Files:** Do not read, log, or commit `.env`, `.env.local`, `.env.production`, or private SSH/GPG keys.
- **Public search:** Reads `musician_search_cards`, never the `musicians` table, using the lobby key. The view returns derived `age` and does not include `date_of_birth`.
- **Own profile:** A signed-in musician may select and update only the musicians row whose auth_user_id equals auth.uid(). The lobby key still reads musician_search_cards, never musicians.
- **Signup:** Creating a login also creates the musicians profile, inside the database. The app does not insert into musicians. The profile name starts as "New musician" and is changed by editing that person's own row.

# Commit & PR Guidelines
- **Branch Strategy:** Never commit directly to `main`. Create short-lived feature branches (`feature/profile-search`, `fix/zipcode-filter`).
- **Commit Format:** Conventional Commits (e.g., `feat: add zipcode distance filter`, `fix: handle empty instrument query`, `test: add unit test for signup action`).
- **PR Workflow:** Open Pull Requests against `main`. All GitHub Actions CI checks (lint, type-check, unit tests) must pass before merging.
- **Merge Method:** Merge PRs with a merge commit (not squash or rebase), so test:/feat: pairs stay visible in history.
- **Push & PR Ownership:** AI agents should commit locally only. The user handles `git push` and opening/managing Pull Requests themselves — do not push branches or create PRs unless explicitly asked to in the moment.


## Deployment & Environment
- **Environment Variables:**
  - `NEXT_PUBLIC_SUPABASE_URL`: Public project URL (Client & Server).
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Low-privilege public/anon key (Client & Server, governed by RLS).
  - `SUPABASE_SERVICE_ROLE_KEY`: High-privilege admin key (Server only, bypasses RLS). NEVER expose with `NEXT_PUBLIC_`.
- **Runtime Targets:**
  - Production & Preview builds run on Vercel with real credentials configured via Vercel Project Settings.
  - CI (GitHub Actions) runs in an isolated runner with mocked Supabase clients via Jest (`jest.setup.ts`) and does not receive live keys.

See CONTEXT.md for domain vocabulary.