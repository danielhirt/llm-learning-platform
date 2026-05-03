# Product Plan: LLM Learning Platform

## Working Title

**Agent Academy**

Students join a playful academy where they learn how LLMs and agents work by completing missions, training helper bots, debugging plans, and earning videogame-style collectibles.

## Core Idea

Build a learning platform that teaches AI literacy through interaction rather than explanation. Students should understand that LLMs predict and transform language, that prompts shape behavior, and that agentic workflows combine goals, tools, memory, planning, and verification.

The experience should feel closer to a mission-based game than an online course. Each lesson gives students a challenge, a toy-like AI concept to manipulate, and a visual reward generated in a consistent game-art style.

## Target Learners

Initial audience:

- Upper elementary and middle school students, roughly ages 9-14
- Curious beginners with no coding background required
- Teachers, parents, or facilitators who want a structured AI literacy path

Secondary audience:

- Older students who want a gentle bridge into prompt engineering, coding agents, and automation

## Learning Goals

Students should be able to explain and practice:

- What an LLM does at a basic conceptual level
- Why prompts matter
- How context changes model behavior
- How to break a goal into steps
- How agents use tools
- Why verification matters
- How to spot hallucinations, weak instructions, and unsafe outputs
- How to collaborate with AI responsibly

## Product Pillars

### 1. Learn By Doing

Each concept becomes a small interactive mission. Students make choices, observe outcomes, revise, and try again.

Example: Instead of reading about context windows, students pack a robot backpack with clues. The robot performs better when the right clues fit inside.

### 2. Gameful, Not Gimmicky

Progression should reward understanding, not clicking through screens. Missions unlock zones, badges, bot parts, avatar items, and illustrated story moments.

### 3. Visual Concepts

Abstract AI ideas become concrete objects:

- Prompt: instruction scroll
- Context: backpack or memory board
- Tool: gadget
- Agent plan: quest map
- Verification: inspection station
- Hallucination: mirage card

### 4. Safe Creativity

Image generation should create fun, age-appropriate assets: avatars, mission cards, badges, classroom posters, and reward art. Students should choose from guided options instead of open-ended unsafe prompts in the first version.

## Core Game Loop

1. Student enters a mission.
2. A character introduces a concrete AI concept.
3. Student solves a short challenge using prompts, planning, tool choice, or verification.
4. The system shows what happened and why.
5. Student revises their approach if needed.
6. Student earns a collectible, badge, or generated artwork reward.
7. The next mission builds on the concept.

## Curriculum Arc

### World 1: Prompt Village

Goal: Understand instructions, specificity, examples, tone, and constraints.

Missions:

- Make the robot draw the right creature using clear instructions.
- Compare vague versus specific prompts.
- Add examples to improve output.
- Rewrite confusing instructions.

### World 2: Context Caves

Goal: Understand context, memory, relevance, and limited attention.

Missions:

- Choose which clues to give an AI detective.
- Remove distracting context.
- Summarize prior events for a helper bot.
- Notice when missing context causes a bad answer.

### World 3: Tool Town

Goal: Understand that agents can use tools but need rules.

Missions:

- Pick the right tool for a job: calculator, map, search, notebook, image maker.
- Decide when the bot should ask for help.
- Compare answer-only versus tool-assisted workflows.
- Learn tool permissions through a safe classroom metaphor.

### World 4: Agent Workshop

Goal: Understand planning, substeps, reflection, and delegation.

Missions:

- Break a big quest into steps.
- Assign tasks to helper bots.
- Review a plan before acting.
- Fix a failed plan by finding the weak step.

### World 5: Verification Lab

Goal: Understand testing, evidence, and responsible AI use.

Missions:

- Catch a made-up fact.
- Check an answer against provided sources.
- Run a simple test before submitting.
- Explain why "sounds right" is not enough.

## Image Generation Strategy

Use image generation as a reward and storytelling layer, not as the only activity.

First-version asset types:

- Student avatars
- Helper bot characters
- Mission cards
- Badges
- World maps
- Comic-panel lesson recaps
- Stickers for completed concepts

Style direction:

- Colorful adventure game UI
- Chunky shapes, expressive characters, readable silhouettes
- Friendly sci-fi classroom energy
- Avoid dark, scary, or overly realistic imagery
- Keep a consistent style guide so generated art feels like one world

Guardrails:

- Use curated prompt templates.
- Let students customize through safe controls: color, creature type, costume, environment.
- Store the final prompt metadata for review and reproducibility.
- Never make open-ended image generation the default student input mode.

## MVP Scope

The MVP should prove the learning loop with one complete world.

Recommended MVP: **Prompt Village**

Includes:

- Student profile with avatar
- Mission map with 5-7 missions
- Interactive prompt challenges
- Simple feedback after each attempt
- Badge rewards
- Generated mission completion art
- Teacher or parent progress view

Out of scope for MVP:

- Full classroom rostering
- Payments
- Open-ended student social features
- Complex multiplayer
- Full coding environment
- Unguided agent tool execution

## Suggested Architecture

### Frontend

A web app with a game-like mission interface:

- Mission map
- Challenge screen
- Student inventory or badge book
- Avatar/customization screen
- Teacher progress dashboard

### Backend

API services for:

- User/session state
- Lesson progress
- Prompt challenge evaluation
- Image generation requests
- Asset metadata
- Teacher reporting

### Content System

Represent lessons as structured content files:

- Mission title
- Concept
- Student-facing challenge
- Expected learning signal
- Feedback rules
- Reward configuration
- Image prompt template

This keeps curriculum work separate from app code.

### AI Layer

Use AI for:

- Guided feedback on student attempts
- Mission recap generation
- Image reward generation
- Optional facilitator suggestions

Keep deterministic checks wherever possible for early lessons so students receive consistent feedback.

## Safety And Trust

Requirements:

- Age-appropriate content filters
- No public sharing in MVP
- Clear teacher or parent visibility
- No open-ended personal-data collection
- Explain AI limitations in plain language
- Store generated assets and prompts for moderation
- Prefer classroom-safe defaults over maximum creative freedom

## Milestones

### Milestone 1: Product Definition

- Name and audience
- Curriculum outline
- Art direction
- MVP boundaries
- Success metrics

### Milestone 2: Clickable Prototype

- Mission map
- One playable prompt challenge
- Badge reward
- Mock image reward
- Basic visual style

### Milestone 3: AI-Backed Prototype

- Real LLM feedback for one challenge type
- Real image generation for rewards
- Prompt template guardrails
- Session persistence

### Milestone 4: MVP

- Complete Prompt Village
- Student progress
- Teacher/parent view
- Basic moderation and logging
- Usability testing with a small group

## Success Metrics

Learning:

- Students can explain prompts, context, tools, agents, and verification in their own words.
- Students improve challenge outcomes after feedback.
- Students can identify weak prompts and unsupported answers.

Engagement:

- Students finish the first world.
- Students replay missions to improve results.
- Students care about collecting badges or generated artwork.

Facilitator value:

- Teachers or parents can see what the student learned.
- Lessons require little setup.
- The experience can fit into a 30-45 minute session.

## Open Questions

1. Should the first version target school classrooms, homeschool/parent-led learning, or self-guided kids?
2. Should students interact with real LLM outputs in the MVP, or should early lessons use scripted simulations first?
3. How much coding should appear, if any?
4. Should Codex be presented as the behind-the-scenes builder, or should the product teach Codex-like workflows through fictional agents?
5. What visual tone should lead: cozy adventure, arcade sci-fi, fantasy workshop, or classroom lab?
6. Is this primarily a product to build, a curriculum to publish, or a showcase of Codex/image-gen capabilities?
