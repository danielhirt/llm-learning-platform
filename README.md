# LLM Learning Platform

A gamified learning experience for young students to understand large language models, prompting, and agentic workflows through playful missions, visual storytelling, and videogame-style artwork.

## Current Status

First playable MVP shipped: **Agent Factory Workshop — Repair the Snack Sorter**.

A client-only Vite + React + TypeScript prototype that walks a student through one full mission loop:

1. **Prompt** — pick the clearest instruction for the agent from a set of tempting-but-flawed options.
2. **Plan** — order the agent's steps so the workshop runs in the right sequence.
3. **Rule** — choose the tiny code rule that correctly classifies each snack.
4. **Verify** — run deterministic checks on the sorted output and earn the *Verified Agent* badge.

Mission content, rules, and verification logic are pure TypeScript with unit tests, so the loop is reproducible without any backend.

## Development

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm test         # vitest run
npm run build    # tsc -b && vite build
```

## Project Layout

- `src/App.tsx` — mission UI and phase state machine
- `src/content/mission.ts` — mission script (prompts, plan steps, rules, snacks)
- `src/lib/missionEngine.ts` — pure verification logic (`+ tests`)
- `public/assets/` — SVG creatures and badge art

## Planning Docs

- [Product Plan](docs/product-plan.md)
- [Agent Factory Workshop Design](docs/superpowers/specs/2026-05-03-agent-factory-workshop-design.md)
