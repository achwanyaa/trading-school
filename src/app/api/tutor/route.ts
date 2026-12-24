import { z } from "zod";
import { QUESTIONS, RULES } from "@/content/day-001-tutor";
import { chat } from "@/lib/ai/providers";
import { aiSettings } from "@/server/ai";
import { post } from "@/server/route";

export const maxDuration = 60;

const body = z.object({
  question: z.number().int().min(0).max(QUESTIONS.length - 1),
  // Starts and ends with the learner, taking turns in between.
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(4000) }))
    .min(1).max(9)
    .refine((m) => m.length % 2 === 1 && m.every((x, i) => x.role === (i % 2 ? "assistant" : "user"))),
});

export const POST = post(body, async ({ question, messages }) => {
  const active = await aiSettings().activeConnection();
  if (!active) return { reply: null };
  const reply = await chat(active.id, active.key, active.model, {
    system: `${RULES}\n\nQuestion on the learner's screen: ${QUESTIONS[question]}`,
    messages,
  });
  return { reply };
});
