import { z } from "zod";
import { lessonFor } from "@/content/lessons";
import { tutorRules } from "@/content/tutor";
import { chat } from "@/lib/ai/providers";
import { aiSettings } from "@/server/ai";
import { Refusal } from "@/server/refusal";
import { post } from "@/server/route";

export const maxDuration = 60;

const body = z.object({
  day: z.number().int(),
  question: z.number().int().min(0),
  // Starts and ends with the learner, taking turns in between.
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(4000) }))
    .min(1).max(9)
    .refine((m) => m.length % 2 === 1 && m.every((x, i) => x.role === (i % 2 ? "assistant" : "user"))),
});

export const POST = post(body, async ({ day, question, messages }) => {
  const tutor = lessonFor(day)?.tutor, asked = tutor?.questions[question];
  if (!tutor || !asked) throw new Refusal("That question isn't in this lesson.");
  const active = await aiSettings().activeConnection();
  if (!active) return { reply: null };
  const reply = await chat(active.id, active.key, active.model, {
    system: `${tutorRules(tutor.covers)}\n\nQuestion on the learner's screen: ${asked}`,
    messages,
  });
  return { reply };
});
