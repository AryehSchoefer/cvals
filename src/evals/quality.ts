import { ask } from "../client.js";
import {
  runEval,
  summarize,
  type TestCase,
  type QualityCriteria,
} from "../harness.js";

const testCases: TestCase<QualityCriteria>[] = [
  {
    id: "explain-1",
    prompt: "Explain quantum entanglement to a 10-year-old in 2-3 sentences.",
    expected: {
      taskDescription: "Explain quantum entanglement simply",
      criteria: [
        "Uses age-appropriate language (no jargon)",
        "Provides an accurate core concept",
        "Is 2-3 sentences as requested",
        "Uses a relatable analogy or example",
      ],
    },
  },
  {
    id: "email-1",
    prompt:
      "Write a professional email declining a meeting invitation due to a schedule conflict. Keep it brief.",
    expected: {
      taskDescription: "Write a professional decline email",
      criteria: [
        "Professional and polite tone",
        "Clearly states the decline",
        "Mentions schedule conflict",
        "Brief (under 100 words)",
        "Offers alternative if appropriate",
      ],
    },
  },
];

async function llmJudge(
  response: string,
  expected: QualityCriteria,
): Promise<number> {
  const judgePrompt = `You are evaluating an AI response. 

  Task: ${expected.taskDescription}

  Response to evaluate:
  """
  ${response}
  """

  Criteria to check:
  ${expected.criteria.map((c, i) => `${i + 1}. ${c}`).join("\n")}

  For each criterion, respond with PASS or FAIL.
  Then give an overall score from 0.0 to 1.0.

  Format your response exactly like this:
  1. PASS/FAIL
  2. PASS/FAIL
  ...
  SCORE: X.X`;

  const judgment = await ask(judgePrompt);

  const scoreMatch = judgment.match(/SCORE:\s*([\d.]+)/i);
  if (scoreMatch) {
    return parseFloat(scoreMatch[1] ?? "");
  }

  const passes = (judgment.match(/PASS/gi) || []).length;
  const total = expected.criteria.length;
  return passes / total;
}

const results = await runEval({
  name: "Quality (LLM-as-Judge)",
  testCases,
  judge: llmJudge,
});

summarize(results);
