// A weak connection: the request arrives, but the answer never comes back.
import { createServer, type Server } from "node:http";
import { type AddressInfo } from "node:net";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import { postJson } from "@/app/post";

let server: Server, url = "", asked = 0, lost = 0, status = 200;
beforeAll(async () => {
  server = createServer((_, res) => {
    if (++asked <= lost) return; // Never answered.
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(status === 200 ? { asked } : { error: "No." }));
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
});
afterAll(() => { server.closeAllConnections(); server.close(); });
beforeEach(() => { asked = 0; lost = 0; status = 200; });

it("gives up in plain words when no answer comes", async () => {
  lost = 9;
  await expect(postJson(url, {}, { limitMs: 1500 })).rejects.toThrow("No answer yet. Your internet may have dropped, so try again.");
  expect(asked, "sent once unless told it's safe to repeat").toBe(1);
});
it("sends it again when that does no harm", async () => {
  lost = 2;
  expect(await postJson(url, {}, { limitMs: 1500, tries: 3 })).toEqual({ asked: 3 });
});
it("never repeats a request the server answered", async () => {
  status = 403;
  await expect(postJson(url, {}, { limitMs: 10_000, tries: 3 })).rejects.toThrow("No.");
  expect(asked).toBe(1);
});
