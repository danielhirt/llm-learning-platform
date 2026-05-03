# Agent Factory Workshop Design

Date: 2026-05-03
Project: LLM Learning Platform / Agent Academy
Status: Approved for implementation planning

## Summary

Build the first playable slice of Agent Academy as a single-page, game-like learning prototype called **Agent Factory Workshop**. Students learn prompting, coding, and agentic engineering by repairing a broken classroom factory. The experience should feel like a playable systems game rather than a course page: students improve an instruction, arrange an agent plan, choose a tiny code fix, run a verification check, and earn generated pixel-art reward art.

The first mission is **Repair the Snack Sorter**. A friendly factory bot is sorting classroom snacks incorrectly because the prompt is vague, the agent plan skips verification, and the code rule is wrong. Students fix each part, then watch the factory line run correctly.

## Goals

- Teach a hybrid path: prompting fundamentals leading directly into agentic engineering.
- Make agent concepts physical: prompts are inputs, plans are routed steps, code is machinery, verification is an inspection station.
- Create an eye-catching hackathon demo that can be recorded in a 30-45 second social video.
- Use generated artwork as a core identity and reward mechanism, not a decorative afterthought.
- Keep the first slice deterministic, safe, fast, and testable.

## Non-Goals

- No accounts, classroom roster, payments, or backend persistence in the first slice.
- No live LLM calls in the first implementation. The AI agent is simulated with deterministic feedback.
- No open-ended student image generation. Asset prompts are curated and project-controlled.
- No full coding environment. Coding appears as small, approachable rule choices or tiny edits.

## Target Learner

The first slice targets upper elementary and middle school students, roughly ages 9-14, who may have no prior coding background. The tone should be playful and confident, with enough systems depth that older students can still see the connection to real agentic engineering.

## Core Game Loop

The playable loop is:

1. **Prompt Loader**: The student upgrades a vague prompt into a clearer mission instruction.
2. **Plan Sorter**: The student orders the agent steps and spots the missing verification step.
3. **Code Bench**: The student chooses or edits a tiny rule that fixes the snack sorter behavior.
4. **Test Gate**: The student runs a check and sees evidence that the fix works.
5. **Badge Press**: The app reveals generated pixel-art reward art and a short learning recap.

The student should see the factory transform from broken to working. Each successful station sends a visible token along the production line: prompt token, plan card, code chip, and test stamp.

## First Mission

**Repair the Snack Sorter**

Story: A classroom robot is trying to sort snacks for a study break, but it keeps mixing fruit, drinks, and crunchy snacks. The factory line is jammed because the bot was given a vague goal and skipped the final check.

Learning signals:

- The student can identify why a vague prompt causes weak behavior.
- The student can improve a prompt with goal, categories, and constraints.
- The student can order an agent plan with verification before completion.
- The student can choose the correct classification rule.
- The student can explain why a test result is stronger than “it looks right.”

Station content:

- Prompt rewrite: choose the strongest prompt from three options, then optionally edit it.
- Plan ordering: use click-to-order plan cards for the first slice. This keeps mobile and browser verification simple while still teaching sequencing.
- Code fix: choose the correct conditional rule for one small classification case.
- Test review: inspect sample snack cases and confirm all expected categories pass.
- Reward: reveal a generated badge for “Verified Agent Builder.”

## Student Screens

The first implementation should be a single-page prototype with these states:

- **Factory Floor**: Mission map, current level, unlocked stations, badge shelf, and the broken line.
- **Mission Brief**: Character introduction, goal, broken behavior, and success target.
- **Station Challenge**: The active interactive station with prompt, plan, code, or test controls.
- **Feedback Panel**: Immediate explanation of what changed and why it matters.
- **Reward Reveal**: Generated badge art, a concise recap, and a next mission teaser.

The experience should start directly in the game interface. Avoid a marketing landing page.

## Content Model

Use structured local content so later missions can reuse the same engine.

Core content fields:

- Mission id, title, world, and concept.
- Story setup, character lines, and success target.
- Station list with type, prompt text, choices, answer key, and feedback.
- Scoring or completion rules.
- Reward configuration.
- Image-generation prompt template and metadata.

Progress state:

- Current station.
- Completed stations.
- Attempts and selected answers.
- Feedback history for the current mission.
- Earned badge id.

Asset metadata:

- Asset id, type, filepath, generation prompt, generated date, and intended usage.

## Image-Gen Art Direction

The visual signature is **Salvage Arcade Factory**.

Style traits:

- Chunky isometric pixel-art look with readable 32-bit-style forms.
- Factorio-inspired systems: conveyors, inputs, inspection stamps, machines, and resource tokens.
- Friendly classroom robotics: approachable helper bots, chalk labels, tool benches, and playful machinery.
- Warm brass, painted steel, soft industrial greens, snack-like accent colors, and bright reward tokens.
- Crisp silhouettes and edges that remain readable in a short social video.
- Age-safe, upbeat, and non-scary.

Prompt spine:

> Chunky isometric pixel-art educational factory, playful salvage arcade style, readable silhouettes, friendly classroom robotics, warm brass and painted steel, bright resource tokens, crisp pixel edges, no text, no scary elements, no photorealism.

First asset set:

- Factory-floor hero background.
- Helper bot portrait.
- Snack sorter machine.
- Mission badge.
- Reward recap panel.

Generated project-bound assets must be stored inside the workspace, and their prompts/metadata must be preserved beside the assets.

## Hackathon Demo Shape

The prototype should be designed for a shareable 30-45 second video:

1. **0-5 seconds**: Broken pixel factory. The sorter jams and visibly fails because the agent skipped verification.
2. **5-18 seconds**: Student fixes the system by improving the prompt, ordering the plan, and choosing the code rule.
3. **18-32 seconds**: The agent production line runs station-by-station with animated tokens.
4. **32-45 seconds**: The badge press reveals generated reward art and a recap: “I made an agent plan, fixed code, and proved it worked.”

The innovation angle is not “AI tutor explains coding.” It is a playable agent-engineering simulator for kids where prompt, plan, code, and verification become visible machinery.

## Technical Approach

Because the workspace has no app implementation yet, scaffold a Vite React app for the first playable slice. Use TypeScript unless dependency installation or tooling makes that impractical. Keep the app client-only for this slice.

The first version can run entirely in the browser with local structured mission data. Deterministic evaluation should power the first mission so tests can verify behavior and the demo remains stable.

Suggested modules:

- Mission content data.
- Mission state and station progression.
- Station challenge components.
- Factory visualization components.
- Reward and asset manifest helpers.
- Tests for mission evaluation and state progression.

Generate project-bound image assets after the first layout pass defines useful dimensions and filenames. Before that point, use temporary coded placeholders only for layout sizing.

## Interaction And Feedback

Feedback should be short, specific, and tied to the visible factory state. Do not write long lesson text. When a student picks a stronger prompt or fixes a rule, the line should visibly improve.

Examples:

- “Clearer goal loaded. The bot now knows which categories to use.”
- “Verification added. The agent will test before shipping.”
- “Rule fixed. Fruit no longer lands in the crunchy bin.”

## Testing And Verification

Implementation is not complete until proven working.

Required verification:

- Unit tests for mission evaluation, station completion, and progress state.
- Build check.
- Local dev server.
- Browser test of the golden path from mission start to badge reveal.
- Browser checks for at least one wrong answer path and station recovery.
- Visual check that generated assets render, the factory line is nonblank, and text does not overlap on desktop or mobile-sized viewports.

## Implementation Setup Decisions

- Initialize git before implementation work if the user approves, because the workspace is not currently a git repository and the design workflow expects commits.
- Use Vite React with TypeScript for the app scaffold.
- Use click-to-order plan cards rather than drag-and-drop in the first slice.
- Generate final image assets after layout dimensions are known, then save asset metadata beside them.
