# ADR 0005: Choose the UI route by how finished the Figma design is

- **Status:** Accepted
- **Date:** 2026-12-18

## Context

The workflow was: new or complex UI goes Figma -> v0 -> Cursor, and small tweaks
skip v0. We tested that on the search card. Same frame link, same placeholder
start, two branches: `experiment/card-v0` and `experiment/card-figma-mcp`.

| | v0 | Cursor + Figma MCP only |
| --- | --- | --- |
| Guardrail prompt lines | about 5 | 0 |
| Mismatches vs the frame | 6 (5 color) | 1 (1px) |
| Lint, type-check, tests | pass first try | pass first try |
| Speed | slower | faster |

The 5 color mismatches came from our own "closest built-in color, no hex" rule
for v0. The direct route also edited `globals.css` and `layout.tsx` and added
tests without being asked.

## Decision

Pick the route by design maturity.

- Finished frame with bound variables: Cursor + Figma MCP, no v0.
- Rough or unsettled sketch: v0 to explore, then finish the design in Figma,
  then the direct route. v0 code is a sketch, not a second source of truth.
- Small tweak to an existing component: Cursor + Figma MCP.

## Alternatives considered

1. **v0 first for every new screen (the old rule).** Rejected for finished
   frames: more prompt lines, a second source of truth, and it cannot see
   `globals.css`, so tokens and fonts were left undefined (`font-display`).
2. **Never use v0.** Rejected. The rough-sketch case is untested, and a live
   preview is useful while a layout is still undecided.

## Consequences

**Gains**

- Fewer instructions per component, because `AGENTS.md` and the rules carry
  the guardrails.
- Figma variables become tokens in `app/globals.css`, as `AGENTS.md` requires.

**Costs**

- The direct route can touch more files than asked. The scope limit in
  `AGENTS.md` exists for that.
- One card is one sample. Revisit this ADR with a new one if a rough-sketch test
  with v0 contradicts it.
- Token names (`surface`, `surface-brand`, `border`) and the Outfit display font
  were chosen by the agent and still need a deliberate decision.

## Related

- `AGENTS.md` -> Code Style -> UI Components
- ADR 0002 is unrelated to this ADR; this one supersedes no earlier ADR.