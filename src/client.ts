import Anthropic from "@anthropic-ai/sdk";

const API_KEY = process.env.ANTHROPIC_API_KEY;

export const anthropic = new Anthropic({ apiKey: API_KEY });

export async function ask(
  prompt: string,
  model = "claude-sonnet-4-20250514",
): Promise<string> {
  const response = await anthropic.messages.create({
    model,
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const block = response.content[0];

  if (block?.type !== "text") {
    throw new Error("Unexpected response type");
  }

  return block.text;
}
