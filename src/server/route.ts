import "server-only";
import type { z } from "zod";
import { ProviderError } from "@/lib/ai/providers";
import { blockReason } from "./guard";

/** Wraps a POST handler: checks where the request came from, checks its shape, and turns failures into plain words. */
export function post<S extends z.ZodType>(schema: S, handle: (body: z.infer<S>) => Promise<unknown>) {
  return async (req: Request): Promise<Response> => {
    const blocked = blockReason(req);
    if (blocked) return Response.json({ error: blocked }, { status: 403 });
    const body = schema.safeParse(await req.json().catch(() => null));
    if (!body.success) return Response.json({ error: "Something was missing or too long. Check it and try again." }, { status: 400 });
    try {
      return Response.json(await handle(body.data));
    } catch (e) {
      if (e instanceof ProviderError) return Response.json({ error: e.message, kind: e.kind }, { status: 502 });
      console.error("Request failed:", e instanceof Error ? e.message : "unknown error");
      return Response.json({ error: "Something went wrong on our side. Your work is still here, so try again." }, { status: 500 });
    }
  };
}
