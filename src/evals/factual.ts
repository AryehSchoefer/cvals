import { ask } from "../client.js";

type TestCase = {
  prompt: string;
  expected: string;
  check: (response: string, expected: string) => boolean;
};

type EvalResult = {
  prompt: string;
  expected: string;
  actual: string;
  passed: boolean;
};

const containsCheck = (response: string, expected: string) =>
  response.toLowerCase().includes(expected.toLowerCase());

const exactCheck = (response: string, expected: string) =>
  response.trim().toLowerCase() === expected.toLowerCase();

const testCases: TestCase[] = [
  {
    prompt: "What is the capital of France? Answer with just the city name.",
    expected: "Paris",
    check: exactCheck,
  },
  {
    prompt: "What is 15 * 7? Answer with just the number.",
    expected: "105",
    check: exactCheck,
  },
  {
    prompt: "Who wrote Romeo and Juliet? Answer with just the name.",
    expected: "Shakespeare",
    check: containsCheck,
  },
  {
    prompt:
      "What planet is known as the Red Planet? Answer with just the name.",
    expected: "Mars",
    check: exactCheck,
  },
];

export async function runFactualEval(): Promise<EvalResult[]> {
  const results: EvalResult[] = [];

  for (const testCase of testCases) {
    const response = await ask(testCase.prompt);
    const passed = testCase.check(response, testCase.expected);

    results.push({
      prompt: testCase.prompt,
      expected: testCase.expected,
      actual: response,
      passed,
    });

    console.log(
      passed ? "✅" : "❌",
      testCase.prompt.slice(0, 50),
      "...",
      " - ",
      response,
    );
    if (!passed) {
      console.log(`   Expected: ${testCase.expected}, Got: ${response}`);
    }
  }

  return results;
}

const results = await runFactualEval();
const passRate = results.filter((r) => r.passed).length / results.length;
console.log(`\nPass rate: ${(passRate * 100).toFixed(1)}%`);
