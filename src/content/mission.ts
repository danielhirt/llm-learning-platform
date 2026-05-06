import type { Mission } from "../lib/types";

export const snackSorterMission: Mission = {
  id: "repair-snack-sorter",
  title: "Repair the Snack Sorter",
  world: "Agent Factory Workshop",
  concept: "Prompting, agent planning, code rules, and verification",
  helperLine:
    "The classroom sorter is mixing fruit, drinks, and crunchy snacks. Load a clear instruction, route the agent plan, fix the rule, then prove it works.",
  successTarget: "Sort every snack into the correct bin and stamp the shipment verified.",
  promptChoices: [
    {
      id: "vague",
      label: "Fast but fuzzy",
      text: "Sort the snacks in a good way.",
      isCorrect: false,
      feedback: "Too vague. The bot does not know which bins to use or what counts as success.",
      signal: "Missing goal, bins, and proof."
    },
    {
      id: "style",
      label: "Fun but incomplete",
      text: "Be cheerful and organize the snack table so everyone is happy.",
      isCorrect: false,
      feedback: "Friendly tone helps, but the goal still misses categories and a final check.",
      signal: "Tone is not a substitute for task rules."
    },
    {
      id: "category-only",
      label: "Bins without proof",
      text: "Sort snacks into Fruit, Drink, and Crunchy bins.",
      isCorrect: false,
      feedback: "Better categories, but the bot still lacks evidence rules and a verification step.",
      signal: "Specific categories help, but checks prevent silent mistakes."
    },
    {
      id: "specific",
      label: "Clear mission prompt",
      text: "Sort each snack into exactly one bin: Fruit, Drink, or Crunchy. Use the snack name as evidence and verify every item before shipping.",
      isCorrect: true,
      feedback: "Clearer goal loaded. The bot now knows the bins, the evidence, and the final check.",
      signal: "Goal + constraints + evidence + verification."
    },
    {
      id: "overloaded",
      label: "Too many side quests",
      text: "Sort snacks, make a poster, invent a mascot, rate each snack, and write a funny poem before shipping.",
      isCorrect: false,
      feedback: "This adds distracting jobs. A strong prompt keeps the agent focused on the target behavior.",
      signal: "Extra tasks can crowd out the main goal."
    }
  ],
  planSteps: [
    {
      id: "read",
      label: "Read snack label",
      description: "Look at the snack name before choosing a bin.",
      signal: "Collect evidence first."
    },
    {
      id: "sort",
      label: "Choose category",
      description: "Route the snack to Fruit, Drink, or Crunchy.",
      signal: "Use the evidence to act."
    },
    {
      id: "ship",
      label: "Ship the tray",
      description: "Send the tray to the classroom table.",
      signal: "Only ship after checking."
    },
    {
      id: "verify",
      label: "Run verification",
      description: "Check the tray against known examples before shipping.",
      signal: "Test before calling it done."
    },
    {
      id: "guess",
      label: "Guess from vibe",
      description: "Pick a bin because the snack looks familiar.",
      signal: "Shortcut: tempting, but unreliable."
    },
    {
      id: "decorate",
      label: "Decorate tray",
      description: "Make the tray cute before checking the result.",
      signal: "Polish comes after correctness."
    }
  ],
  correctPlan: ["read", "sort", "verify", "ship"],
  ruleChoices: [
    {
      id: "color-rule",
      label: "Sort by package color",
      code: "if packageColor === 'red' then Fruit",
      isCorrect: false,
      feedback: "Color is a weak clue. Red packaging could be juice, chips, or fruit.",
      signal: "Uses a noisy clue."
    },
    {
      id: "name-rule",
      label: "Sort by snack name",
      code: "if name includes apple or banana then Fruit",
      isCorrect: true,
      feedback: "Rule fixed. Fruit names now land in the Fruit bin instead of Crunchy.",
      signal: "Uses stable evidence from the input."
    },
    {
      id: "first-letter-rule",
      label: "Sort by first letter",
      code: "if firstLetter < 'm' then Fruit",
      isCorrect: false,
      feedback: "Alphabet rules are easy to code, but they do not match the real snack categories.",
      signal: "Easy code can still encode the wrong idea."
    },
    {
      id: "default-rule",
      label: "Send unknowns to Crunchy",
      code: "else Crunchy",
      isCorrect: false,
      feedback: "A default bin hides mistakes. The sorter needs a real clue before it ships.",
      signal: "Defaults should not hide uncertainty."
    }
  ],
  snackCases: [
    { name: "apple slices", expected: "Fruit" },
    { name: "banana bites", expected: "Fruit" },
    { name: "orange juice", expected: "Drink" },
    { name: "pretzel twists", expected: "Crunchy" }
  ],
  reward: {
    title: "Verified Agent Builder",
    badgeId: "verified-agent-builder",
    recap: "You gave the agent a clear goal, put verification before shipping, fixed the snack rule, and used evidence before declaring success.",
    assetPath: "/assets/verified-agent-badge.svg"
  }
};
