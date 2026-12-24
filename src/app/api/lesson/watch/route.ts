import { z } from "zod";
import { watchLesson } from "@/server/lesson";
import { post } from "@/server/route";

export const POST = post(z.object({ day: z.number().int().min(1).max(182), version: z.number().int().min(0) }), ({ day, version }) => watchLesson(day, version));
