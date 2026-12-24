import { z } from "zod";
import { finishLesson } from "@/server/lesson";
import { post } from "@/server/route";

export const POST = post(z.object({ day: z.number().int().min(1).max(182) }), ({ day }) => finishLesson(day));
