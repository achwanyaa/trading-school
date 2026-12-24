import "server-only";
import type { z } from "zod";
import { ProviderError } from "@/lib/ai/providers";
import { signedIn } from "./auth";
import { blockReason } from "./guard";
import { Refusal } from "./refusal";

/** Wraps a POST handler: checks where the request came from, that you're signed in, and its shape. Turns failures into plain words. */
export function post<S extends z.ZodType>(schema: S, handle: (body: z.infer<S>) => Promise<unknown>) {
  return wrap(schema, async (body) => {
    if (!(await signedIn())) throw new Refusal("You've been signed out. Sign in again.", 401);
    return handle(body);
  });
}

/** For signing in, new passwords and first-time setup, where nobody is signed in yet. */
export function openPost<S extends z.ZodType>(schema: S, handle: (body: z.infer<S>, req: Request) => Promise<unknown>) {
  return wrap(schema, handle);
}

function wrap<S extends z.ZodType>(schema: S, handle: (body: z.infer<S>, req: Request) => Promise<unknown>) {
  return async (req: Request): Promise<Response> => {
    const blocked = blockReason(req);
    if (blocked) return Response.json({ error: blocked }, { status: 403 });
    const body = schema.safeParse(await req.json().catch(() => null));
    if (!body.success) return Response.json({ error: "Something was missing, too short or too long. Check it and try again." }, { status: 400 });
    try {
      return Response.json(await handle(body.data, req));
    } catch (e) {
      if (e instanceof Refusal) return Response.json({ error: e.message }, { status: e.status });
      if (e instanceof ProviderError) return Response.json({ error: e.message, kind: e.kind }, { status: 502 });
      console.error("Request failed:", e instanceof Error ? e.message : "unknown error");
      return Response.json({ error: "Something went wrong on our side. Your work is still here, so try again." }, { status: 500 });
    }
  };
}
