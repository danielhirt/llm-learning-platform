import { describe, expect, it } from "vitest";
import { snackSorterMission } from "../content/mission";
import {
  createInitialProgress,
  evaluatePlanOrder,
  evaluatePromptChoice,
  evaluateRuleChoice,
  markStationComplete,
  runSnackSorterTests
} from "./missionEngine";

describe("missionEngine", () => {
  it("accepts only the specific prompt", () => {
    expect(evaluatePromptChoice(snackSorterMission, "vague").ok).toBe(false);
    expect(evaluatePromptChoice(snackSorterMission, "specific").ok).toBe(true);
  });

  it("requires verification before shipping", () => {
    expect(evaluatePlanOrder(snackSorterMission, ["read", "sort", "ship", "verify"]).ok).toBe(false);
    expect(evaluatePlanOrder(snackSorterMission, ["read", "sort", "verify", "ship"]).ok).toBe(true);
  });

  it("accepts the name-based rule and rejects weak rules", () => {
    expect(evaluateRuleChoice(snackSorterMission, "color-rule").ok).toBe(false);
    expect(evaluateRuleChoice(snackSorterMission, "name-rule").ok).toBe(true);
  });

  it("passes every snack case with the correct rule", () => {
    const result = runSnackSorterTests(snackSorterMission, "name-rule");

    expect(result.passed).toBe(true);
    expect(result.rows).toHaveLength(snackSorterMission.snackCases.length);
  });

  it("moves progress through stations without duplicating completions", () => {
    const first = markStationComplete(createInitialProgress(), "brief");
    const second = markStationComplete(first, "brief");

    expect(first.station).toBe("prompt");
    expect(second.completed).toEqual(["brief"]);
  });
});
