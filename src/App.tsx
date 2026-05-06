import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { snackSorterMission } from "./content/mission";
import {
  createInitialProgress,
  evaluatePlanOrder,
  evaluatePromptChoice,
  evaluateRuleChoice,
  markStationComplete,
  runSnackSorterTests
} from "./lib/missionEngine";
import type { MissionProgress, StationId } from "./lib/types";

const stationLabels: Record<StationId, string> = {
  brief: "Brief",
  prompt: "Prompt",
  plan: "Plan",
  code: "Code",
  test: "Test",
  reward: "Badge"
};

const stationCopy: Record<StationId, string> = {
  brief: "A jammed sorter needs a repair plan.",
  prompt: "Load the instruction the bot can actually follow.",
  plan: "Route the agent steps in the right order.",
  code: "Patch the rule chip that sorts fruit.",
  test: "Run the inspection station before shipping.",
  reward: "Stamp the build and collect the badge."
};

const playableStations: StationId[] = ["prompt", "plan", "code", "test"];
const initialFeedback = "Sorter jam detected. The line needs a clear prompt, a verified plan, and one code repair.";

const stationLessons: Record<StationId, { title: string; points: string[] }> = {
  brief: {
    title: "Factory goal",
    points: ["Agents need a target.", "Every repair should leave evidence."]
  },
  prompt: {
    title: "Prompt signal",
    points: ["Name the goal.", "Add constraints.", "Say how success is checked."]
  },
  plan: {
    title: "Agent route",
    points: ["Read before acting.", "Verify before shipping.", "Skip distracting side quests."]
  },
  code: {
    title: "Rule quality",
    points: ["Use stable evidence.", "Avoid noisy clues.", "Defaults should not hide uncertainty."]
  },
  test: {
    title: "Verification",
    points: ["Run known examples.", "Compare expected vs actual.", "Trust evidence over vibes."]
  },
  reward: {
    title: "Build recap",
    points: ["Clear prompt.", "Ordered plan.", "Fixed rule.", "Proof before done."]
  }
};

const snackSprites: Record<string, { src: string; label: string }> = {
  apple: { src: "/assets/snack-apple-creature.svg", label: "Apple snack creature" },
  banana: { src: "/assets/snack-banana-creature.svg", label: "Banana snack creature" },
  juice: { src: "/assets/snack-juice-creature.svg", label: "Juice box snack creature" },
  pretzel: { src: "/assets/snack-pretzel-creature.svg", label: "Pretzel snack creature" }
};

const spriteForSnack = (snackName: string) => {
  const name = snackName.toLowerCase();
  if (name.includes("banana")) return snackSprites.banana;
  if (name.includes("juice")) return snackSprites.juice;
  if (name.includes("pretzel")) return snackSprites.pretzel;
  return snackSprites.apple;
};

function App() {
  const [progress, setProgress] = useState<MissionProgress>(createInitialProgress());
  const [feedback, setFeedback] = useState(initialFeedback);
  const [selectedPlanStep, setSelectedPlanStep] = useState<string | null>(null);

  const poweredStations = playableStations.filter((station) => progress.completed.includes(station)).length;

  const testResult = useMemo(
    () => runSnackSorterTests(snackSorterMission, progress.selectedRuleId),
    [progress.selectedRuleId, progress.testsRun]
  );

  const completeStation = (station: StationId, nextProgress?: Partial<MissionProgress>) => {
    setProgress((current) => markStationComplete({ ...current, ...nextProgress }, station));
  };

  const selectPrompt = (choiceId: string) => {
    const result = evaluatePromptChoice(snackSorterMission, choiceId);
    setFeedback(result.feedback);
    setProgress((current) => ({ ...current, selectedPromptId: choiceId }));

    if (result.ok) {
      completeStation("prompt", { selectedPromptId: choiceId });
    }
  };

  const addPlanStep = (stepId: string) => {
    setSelectedPlanStep(stepId);
    setProgress((current) => {
      if (current.orderedPlan.includes(stepId)) return current;
      return { ...current, orderedPlan: [...current.orderedPlan, stepId] };
    });
  };

  const checkPlan = () => {
    const result = evaluatePlanOrder(snackSorterMission, progress.orderedPlan);
    setFeedback(result.feedback);

    if (result.ok) {
      completeStation("plan");
    }
  };

  const resetPlan = () => {
    setSelectedPlanStep(null);
    setProgress((current) => ({ ...current, orderedPlan: [] }));
    setFeedback("Plan board cleared. Build a route that checks the tray before shipping.");
  };

  const selectRule = (ruleId: string) => {
    const result = evaluateRuleChoice(snackSorterMission, ruleId);
    setFeedback(result.feedback);
    setProgress((current) => ({ ...current, selectedRuleId: ruleId, testsRun: false }));

    if (result.ok) {
      completeStation("code", { selectedRuleId: ruleId, testsRun: false });
    }
  };

  const runTests = () => {
    const result = runSnackSorterTests(snackSorterMission, progress.selectedRuleId);
    setProgress((current) => ({ ...current, testsRun: true }));

    if (result.passed) {
      setFeedback("Inspection passed. Evidence beats a guess, and the tray is ready to ship.");
      completeStation("test", { testsRun: true });
      return;
    }

    setFeedback("Inspection found a mismatch. Return to the code bench and choose a rule that uses snack names.");
  };

  const claimReward = () => {
    setFeedback("Badge pressed. The factory can now explain what changed and why it worked.");
    setProgress((current) => ({
      ...current,
      completed: current.completed.includes("reward") ? current.completed : [...current.completed, "reward"],
      earnedBadgeId: snackSorterMission.reward.badgeId
    }));
  };

  const goToStation = (station: StationId) => {
    const stationIndex = Object.keys(stationLabels).indexOf(station);
    const currentIndex = Object.keys(stationLabels).indexOf(progress.station);
    if (stationIndex <= currentIndex || progress.completed.includes(station)) {
      setProgress((current) => ({ ...current, station }));
    }
  };

  const resetExercise = () => {
    setProgress(createInitialProgress());
    setSelectedPlanStep(null);
    setFeedback(initialFeedback);
  };

  return (
    <main className="app-shell">
      <section className="factory-stage" aria-label="Agent factory workshop">
        <nav className="station-rail" aria-label="Mission stations">
          {(Object.keys(stationLabels) as StationId[]).map((station) => (
            <button
              key={station}
              className={[
                "station-tab",
                progress.station === station ? "is-active" : "",
                progress.completed.includes(station) ? "is-complete" : ""
              ].join(" ")}
              onClick={() => goToStation(station)}
              type="button"
            >
              <span>{stationLabels[station]}</span>
            </button>
          ))}
        </nav>

        <div className="mission-grid">
          <aside className="mission-panel" aria-label="Mission status">
            <div className="mission-kicker">{snackSorterMission.world}</div>
            <h1>{snackSorterMission.title}</h1>
            <p>{snackSorterMission.helperLine}</p>

            <div className="mission-hud" aria-label="Mission power meter">
              <span>Level 1</span>
              <div className="power-cells" aria-label={`${poweredStations} of 4 systems powered`}>
                {playableStations.map((station) => (
                  <i key={station} className={progress.completed.includes(station) ? "is-on" : ""} />
                ))}
              </div>
              <strong>{poweredStations * 25}% powered</strong>
            </div>

            <div className="bot-card">
              <img src="/assets/helper-bot.svg" alt="Friendly helper bot" />
              <div>
                <strong>Helper Bot Mica</strong>
                <span>{stationCopy[progress.station]}</span>
              </div>
            </div>

            <div className="badge-shelf" aria-label="Badge shelf">
              <span className={progress.earnedBadgeId ? "badge-slot is-earned" : "badge-slot"}>
                {progress.earnedBadgeId ? "Verified Agent Builder" : "Badge press locked"}
              </span>
            </div>

            <button className="reset-exercise" onClick={resetExercise} type="button">
              Reset exercise
            </button>
          </aside>

          <section className="factory-floor" aria-label="Factory visualization">
            <FactoryLine progress={progress} />
          </section>

          <section className="challenge-panel" aria-label="Active station">
            <StationChallenge
              progress={progress}
              selectedPlanStep={selectedPlanStep}
              testResult={testResult}
              onStart={() => {
                setFeedback("Mission brief accepted. First, load a prompt with goal, categories, and verification.");
                completeStation("brief");
              }}
              onPrompt={selectPrompt}
              onPlanStep={addPlanStep}
              onCheckPlan={checkPlan}
              onResetPlan={resetPlan}
              onRule={selectRule}
              onRunTests={runTests}
              onClaimReward={claimReward}
            />
          </section>

          <aside className="feedback-panel" aria-label="Factory feedback">
            <span>Factory feedback</span>
            <p>{feedback}</p>
          </aside>
        </div>
      </section>
    </main>
  );
}

type FactoryLineProps = {
  progress: MissionProgress;
};

function FactoryLine({ progress }: FactoryLineProps) {
  const tokens = [
    { id: "prompt", label: "Prompt", icon: "scroll", complete: progress.completed.includes("prompt") },
    { id: "plan", label: "Plan", icon: "map", complete: progress.completed.includes("plan") },
    { id: "code", label: "Code", icon: "chip", complete: progress.completed.includes("code") },
    { id: "test", label: "Test", icon: "stamp", complete: progress.completed.includes("test") }
  ];
  const runLevel = tokens.filter((token) => token.complete).length;
  const machineClass = [
    "line-machine",
    `run-level-${runLevel}`,
    progress.completed.includes("test") ? "is-verified" : ""
  ].join(" ");

  return (
    <div className={machineClass} aria-label={`Snack sorter has ${runLevel} powered systems`}>
      <div className="machine-header">
        <span>Snack Sorter 01</span>
        <strong>{progress.completed.includes("test") ? "Verified" : "Jammed"}</strong>
      </div>
      <div className="sorter-window" aria-hidden="true">
        <div className="agent-track">
          <img className="agent-sprite" src="/assets/agent-creature.svg" alt="" />
          <div className="thought-stream">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="sorting-lane">
          <img className="snack-sprite apple" src={snackSprites.apple.src} alt="" />
          <img className="snack-sprite banana" src={snackSprites.banana.src} alt="" />
          <img className="snack-sprite juice" src={snackSprites.juice.src} alt="" />
          <img className="snack-sprite pretzel" src={snackSprites.pretzel.src} alt="" />
        </div>

        <div className="bin bin-fruit">
          <span className="bin-label">Fruit</span>
          <img className="sorted-sprite apple" src={snackSprites.apple.src} alt="" />
          <img className="sorted-sprite banana" src={snackSprites.banana.src} alt="" />
        </div>
        <div className="bin bin-drink">
          <span className="bin-label">Drink</span>
          <img className="sorted-sprite juice" src={snackSprites.juice.src} alt="" />
        </div>
        <div className="bin bin-crunchy">
          <span className="bin-label">Crunchy</span>
          <img className="sorted-sprite pretzel" src={snackSprites.pretzel.src} alt="" />
        </div>
      </div>
      <div className="conveyor" aria-label="Factory conveyor">
        {tokens.map((token, index) => (
          <div
            key={token.id}
            className={token.complete ? "token is-powered" : "token"}
            style={{ "--token-index": index } as CSSProperties}
          >
            <span className={`token-glyph ${token.icon}`} aria-hidden="true" />
            <strong>{token.label}</strong>
            <small>{token.complete ? "Loaded" : "Wait"}</small>
          </div>
        ))}
      </div>
      <div className="inference-console" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="inspection-stamp">{progress.completed.includes("test") ? "PASS" : "WAIT"}</div>
    </div>
  );
}

type StationChallengeProps = {
  progress: MissionProgress;
  selectedPlanStep: string | null;
  testResult: ReturnType<typeof runSnackSorterTests>;
  onStart: () => void;
  onPrompt: (choiceId: string) => void;
  onPlanStep: (stepId: string) => void;
  onCheckPlan: () => void;
  onResetPlan: () => void;
  onRule: (ruleId: string) => void;
  onRunTests: () => void;
  onClaimReward: () => void;
};

function StationChallenge({
  progress,
  selectedPlanStep,
  testResult,
  onStart,
  onPrompt,
  onPlanStep,
  onCheckPlan,
  onResetPlan,
  onRule,
  onRunTests,
  onClaimReward
}: StationChallengeProps) {
  const lesson = stationLessons[progress.station];

  if (progress.station === "brief") {
    return (
      <div className="station-card station-card-brief">
        <span className="station-label">Mission brief</span>
        <h2>Repair the line before snack break</h2>
        <p>{snackSorterMission.successTarget}</p>
        <LearningPanel lesson={lesson} />
        <button className="primary-action" onClick={onStart} type="button">
          Enter workshop
        </button>
      </div>
    );
  }

  if (progress.station === "prompt") {
    return (
      <div className="station-card station-card-prompt">
        <span className="station-label">Prompt Loader</span>
        <h2>Choose the best instruction</h2>
        <div className="choice-stack">
          {snackSorterMission.promptChoices.map((choice) => (
            <button
              key={choice.id}
              className={progress.selectedPromptId === choice.id ? "choice is-selected" : "choice"}
              onClick={() => onPrompt(choice.id)}
              type="button"
            >
              <strong>{choice.label}</strong>
              <span>{choice.text}</span>
              {choice.signal ? <em>{choice.signal}</em> : null}
            </button>
          ))}
        </div>
        <LearningPanel lesson={lesson} />
      </div>
    );
  }

  if (progress.station === "plan") {
    const unusedSteps = snackSorterMission.planSteps.filter((step) => !progress.orderedPlan.includes(step.id));

    return (
      <div className="station-card station-card-plan">
        <span className="station-label">Plan Sorter</span>
        <h2>Click cards into the agent route</h2>
        <div className="plan-board">
          <div className="plan-source">
            {unusedSteps.map((step) => (
              <button
                key={step.id}
                className={selectedPlanStep === step.id ? "plan-card is-selected" : "plan-card"}
                onClick={() => onPlanStep(step.id)}
                type="button"
              >
                <strong>{step.label}</strong>
                <span>{step.description}</span>
                {step.signal ? <em>{step.signal}</em> : null}
              </button>
            ))}
          </div>
          <ol className="plan-route">
            {progress.orderedPlan.map((stepId) => {
              const step = snackSorterMission.planSteps.find((item) => item.id === stepId)!;
              return <li key={step.id}>{step.label}</li>;
            })}
          </ol>
        </div>
        <div className="action-row">
          <button className="secondary-action" onClick={onResetPlan} type="button">
            Reset
          </button>
          <button className="primary-action" onClick={onCheckPlan} type="button">
            Check route
          </button>
        </div>
        <LearningPanel lesson={lesson} />
      </div>
    );
  }

  if (progress.station === "code") {
    return (
      <div className="station-card station-card-code">
        <span className="station-label">Code Bench</span>
        <h2>Patch the sorting rule</h2>
        <div className="choice-stack code-stack">
          {snackSorterMission.ruleChoices.map((choice) => (
            <button
              key={choice.id}
              className={progress.selectedRuleId === choice.id ? "choice is-selected" : "choice"}
              onClick={() => onRule(choice.id)}
              type="button"
            >
              <strong>{choice.label}</strong>
              <code>{choice.code}</code>
              {choice.signal ? <em>{choice.signal}</em> : null}
            </button>
          ))}
        </div>
        <LearningPanel lesson={lesson} />
      </div>
    );
  }

  if (progress.station === "test") {
    return (
      <div className="station-card station-card-test">
        <span className="station-label">Test Gate</span>
        <h2>Inspect the tray</h2>
        <div className="test-table">
          {testResult.rows.map((row) => (
            <div key={row.name} className={progress.testsRun && row.passed ? "test-row is-pass" : "test-row"}>
              <span className="test-snack">
                <img src={spriteForSnack(row.name).src} alt={spriteForSnack(row.name).label} />
                {row.name}
              </span>
              <strong>{progress.testsRun ? row.actual : "Waiting"}</strong>
              <em>{progress.testsRun ? (row.passed ? "pass" : `needs ${row.expected}`) : "not run"}</em>
            </div>
          ))}
        </div>
        <LearningPanel lesson={lesson} />
        <button className="primary-action" onClick={onRunTests} type="button">
          Run inspection
        </button>
      </div>
    );
  }

  return (
    <div className="station-card reward-card">
      <span className="station-label">Badge Press</span>
      <h2>{snackSorterMission.reward.title}</h2>
      <div className="reward-burst" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <img src={snackSorterMission.reward.assetPath} alt="Verified Agent Builder badge" />
      <p>{snackSorterMission.reward.recap}</p>
      <LearningPanel lesson={lesson} />
      <button className="primary-action" onClick={onClaimReward} type="button">
        Claim badge
      </button>
    </div>
  );
}

type LearningPanelProps = {
  lesson: { title: string; points: string[] };
};

function LearningPanel({ lesson }: LearningPanelProps) {
  return (
    <aside className="learning-panel" aria-label={lesson.title}>
      <strong>{lesson.title}</strong>
      <ul>
        {lesson.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </aside>
  );
}

export default App;
