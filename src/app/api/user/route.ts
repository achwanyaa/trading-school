import { z } from "zod";
import { ROOMS } from "@/lib/lesson/rooms";
import { post } from "@/server/route";
import { pickUser } from "@/server/user";

export const POST = post(z.object({ room: z.enum(ROOMS) }), ({ room }) => pickUser(room));
