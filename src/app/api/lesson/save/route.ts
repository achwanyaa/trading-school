import { z } from "zod";
import { ROOMS } from "@/lib/lesson/rooms";
import { lessonState } from "@/lib/lesson/state";
import { saveLesson } from "@/server/lesson";
import { post } from "@/server/route";

const body = z.object({
  day: z.number().int().min(1).max(182),
  room: z.enum(ROOMS).optional(),
  beat: z.number().int().min(0).max(30),
  leftMs: z.number().min(0).max(7_200_000),
  running: z.boolean(),
  state: lessonState,
  version: z.number().int().min(0),
  writer: z.uuid(),
  seq: z.number().int().min(1),
});

export const POST = post(body, saveLesson);
