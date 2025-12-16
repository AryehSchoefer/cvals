import { runEval, type TestCase } from "./harness.js";

const testCases: TestCase[] = [
  {
    id: "math-1",
    prompt: "What is 17 * 23? Answer with just the number.",
    expected: "391",
  },
  {
    id: "math-2",
    prompt: "What is the square root of 144? Answer with just the number.",
    expected: "12",
  },
];

const models = ["claude-sonnet-4-20250514", "claude-haiku-4-5-20251001"];

const judge = (response: string, expected: string) =>
  response.includes(expected);

console.log("Model Comparison\n");

for (const model of models) {
  const results = await runEval({
    name: `Math (${model})`,
    testCases,
    judge,
    model,
  });

  const passRate = results.filter((r) => r.passed).length / results.length;
  const avgLatency =
    results.reduce((sum, r) => sum + r.latencyMs, 0) / results.length;

  console.log(`\n${model}:`);
  console.log(`  Pass rate: ${(passRate * 100).toFixed(1)}%`);
  console.log(`  Avg latency: ${avgLatency.toFixed(0)}ms`);
}
