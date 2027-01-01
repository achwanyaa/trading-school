import { z } from "zod";
import { ROOMS } from "@/lib/lesson/rooms";
import { finishLesson } from "@/server/lesson";
import { post } from "@/server/route";

export const POST = post(z.object({ day: z.number().int().min(1).max(182), room: z.enum(ROOMS).optional() }), ({ day, room }) => finishLesson(day, room));
