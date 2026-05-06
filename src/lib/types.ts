export type StationId = "brief" | "prompt" | "plan" | "code" | "test" | "reward";

export type PromptChoice = {
  id: string;
  label: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  signal?: string;
};

export type PlanStep = {
  id: string;
  label: string;
  description: string;
  signal?: string;
};

export type RuleChoice = {
  id: string;
  label: string;
  code: string;
  isCorrect: boolean;
  feedback: string;
  signal?: string;
};

export type SnackCase = {
  name: string;
  expected: "Fruit" | "Drink" | "Crunchy";
};

export type Mission = {
  id: string;
  title: string;
  world: string;
  concept: string;
  helperLine: string;
  successTarget: string;
  promptChoices: PromptChoice[];
  planSteps: PlanStep[];
  correctPlan: string[];
  ruleChoices: RuleChoice[];
  snackCases: SnackCase[];
  reward: {
    title: string;
    badgeId: string;
    recap: string;
    assetPath: string;
  };
};

export type MissionProgress = {
  station: StationId;
  completed: StationId[];
  selectedPromptId?: string;
  orderedPlan: string[];
  selectedRuleId?: string;
  testsRun: boolean;
  earnedBadgeId?: string;
};

export type EvaluationResult = {
  ok: boolean;
  feedback: string;
};
