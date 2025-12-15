import { runEval, summarize, type TestCase } from "../harness.js";

const testCases: TestCase[] = [
  {
    id: "logic-1",
    prompt: `If all roses are flowers, and some flowers fade quickly, can we conclude that some roses fade quickly? Answer only "yes" or "no".`,
    expected: "no",
  },
  {
    id: "logic-2",
    prompt: `A bat and ball cost $1.10 together. The bat costs $1 more than the ball. How much does the ball cost? Answer with just the dollar amount like "$0.XX"`,
    expected: "$0.05",
  },
  {
    id: "sequence-1",
    prompt: `What comes next in the sequence: 2, 6, 12, 20, 30, ? Answer with just the number.`,
    expected: "42",
  },
];

const results = await runEval({
  name: "Reasoning",
  testCases,
  judge: (response, expected) =>
    response.toLowerCase().trim().includes(expected.toLowerCase()),
});

summarize(results);
