import { ask } from "./client.js";

export type TestCase<T = string> = {
  id: string;
  prompt: string;
  expected: T;
  metadata?: Record<string, unknown>;
};

export type EvalResult<T = string> = {
  testCase: TestCase<T>;
  response: string;
  passed: boolean;
  score?: number;
  latencyMs: number;
};

export type QualityCriteria = {
  taskDescription: string;
  criteria: string[];
};

export type EvalConfig<T = string> = {
  name: string;
  testCases: TestCase<T>[];
  judge: (
    response: string,
    expected: T,
  ) => boolean | number | Promise<boolean | number>;
  model?: string;
  systemPrompt?: string;
};

export async function runEval<T = string>(
  config: EvalConfig<T>,
): Promise<EvalResult<T>[]> {
  console.log(`\nRunning eval: ${config.name}`);
  console.log(`   ${config.testCases.length} test cases\n`);

  const results: EvalResult<T>[] = [];

  for (const testCase of config.testCases) {
    const start = Date.now();
    const response = await ask(testCase.prompt, config.model);
    const latencyMs = Date.now() - start;

    const judgeResult = await config.judge(response, testCase.expected);
    const passed =
      typeof judgeResult === "boolean" ? judgeResult : judgeResult >= 0.5;
    const score =
      typeof judgeResult === "number" ? judgeResult : judgeResult ? 1 : 0;

    results.push({ testCase, response, passed, score, latencyMs });

    const icon = passed ? "✅" : "❌";
    console.log(
      `${icon} [${testCase.id}] ${testCase.prompt.slice(0, 50)}... - Response: ${response.slice(0, 15)}`,
    );
  }

  return results;
}

export function summarize<T>(results: EvalResult<T>[]): void {
  const passed = results.filter((r) => r.passed).length;
  const total = results.length;
  const avgScore = results.reduce((sum, r) => sum + (r.score ?? 0), 0) / total;
  const avgLatency = results.reduce((sum, r) => sum + r.latencyMs, 0) / total;

  console.log("\nSummary");
  console.log(
    `   Pass rate: ${passed}/${total} (${((passed / total) * 100).toFixed(1)}%)`,
  );
  console.log(`   Avg score: ${avgScore.toFixed(3)}`);
  console.log(`   Avg latency: ${avgLatency.toFixed(0)}ms`);

  const failures = results.filter((r) => !r.passed);
  if (failures.length > 0) {
    console.log("\n❌ Failures:");
    for (const f of failures) {
      console.log(`   [${f.testCase.id}] Expected: ${f.testCase.expected}`);
      console.log(`              Got: ${f.response.slice(0, 100)}`);
    }
  }
}
