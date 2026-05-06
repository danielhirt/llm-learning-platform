import type { EvaluationResult, Mission, MissionProgress, SnackCase, StationId } from "./types";

const stationOrder: StationId[] = ["brief", "prompt", "plan", "code", "test", "reward"];

export const createInitialProgress = (): MissionProgress => ({
  station: "brief",
  completed: [],
  orderedPlan: [],
  testsRun: false
});

export const nextStation = (station: StationId): StationId => {
  const index = stationOrder.indexOf(station);
  return stationOrder[Math.min(index + 1, stationOrder.length - 1)];
};

export const markStationComplete = (
  progress: MissionProgress,
  station: StationId
): MissionProgress => ({
  ...progress,
  completed: progress.completed.includes(station)
    ? progress.completed
    : [...progress.completed, station],
  station: nextStation(station)
});

export const evaluatePromptChoice = (mission: Mission, choiceId: string): EvaluationResult => {
  const choice = mission.promptChoices.find((item) => item.id === choiceId);
  if (!choice) {
    return { ok: false, feedback: "That prompt card is missing from the mission." };
  }

  return { ok: choice.isCorrect, feedback: choice.feedback };
};

export const evaluatePlanOrder = (mission: Mission, orderedIds: string[]): EvaluationResult => {
  const isComplete = orderedIds.length === mission.correctPlan.length;
  const isCorrect =
    isComplete && orderedIds.every((stepId, index) => stepId === mission.correctPlan[index]);

  if (isCorrect) {
    return {
      ok: true,
      feedback: "Verification added before shipping. The agent will test the tray before it leaves."
    };
  }

  if (!orderedIds.includes("verify")) {
    return {
      ok: false,
      feedback: "The plan still skips verification. Add the inspection step before shipping."
    };
  }

  return {
    ok: false,
    feedback: "The plan has the right parts, but the order still needs work."
  };
};

export const evaluateRuleChoice = (mission: Mission, ruleId: string): EvaluationResult => {
  const rule = mission.ruleChoices.find((item) => item.id === ruleId);
  if (!rule) {
    return { ok: false, feedback: "That code chip is missing from the mission." };
  }

  return { ok: rule.isCorrect, feedback: rule.feedback };
};

export const classifySnack = (snackName: string, ruleId: string): SnackCase["expected"] => {
  const name = snackName.toLowerCase();

  if (ruleId === "name-rule") {
    if (name.includes("apple") || name.includes("banana")) return "Fruit";
    if (name.includes("juice") || name.includes("milk") || name.includes("water")) return "Drink";
    return "Crunchy";
  }

  if (ruleId === "color-rule") {
    return name.includes("apple") ? "Fruit" : "Crunchy";
  }

  return "Crunchy";
};

export const runSnackSorterTests = (
  mission: Mission,
  ruleId: string | undefined
): { passed: boolean; rows: Array<SnackCase & { actual: SnackCase["expected"]; passed: boolean }> } => {
  const rows = mission.snackCases.map((snack) => {
    const actual = classifySnack(snack.name, ruleId ?? "");
    return { ...snack, actual, passed: actual === snack.expected };
  });

  return {
    passed: rows.every((row) => row.passed),
    rows
  };
};
