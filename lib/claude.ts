import Anthropic from "@anthropic-ai/sdk";

/**
 * Initialize Anthropic SDK client.
 * Uses ANTHROPIC_API_KEY from environment variables.
 */
export const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Simple chat completion helper.
 * @param message - User message
 * @param system - Optional system prompt
 * @param model - Default: claude-3-5-sonnet-20241022
 */
export async function chat(
  message: string,
  system?: string,
  model: string = "claude-3-5-sonnet-20241022"
): Promise<string> {
  const response = await client.messages.create({
    model,
    max_tokens: 1024,
    messages: [{ role: "user", content: message }],
    ...(system && { system }),
  });

  const textContent = response.content.find((block) => block.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("No text response from Claude");
  }

  return textContent.text;
}

/**
 * Multi-turn conversation handler.
 */
export async function conversation(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  model: string = "claude-3-5-sonnet-20241022"
): Promise<string> {
  const response = await client.messages.create({
    model,
    max_tokens: 2048,
    messages,
  });

  const textContent = response.content.find((block) => block.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("No text response from Claude");
  }

  return textContent.text;
}
