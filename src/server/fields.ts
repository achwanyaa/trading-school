import { z } from "zod";

export const MIN_PASSWORD = 10;
export const fields = {
  email: z.string().trim().toLowerCase().max(200).pipe(z.email()),
  // 72 bytes is the most the login service reads.
  password: z.string().min(MIN_PASSWORD).refine((p) => Buffer.byteLength(p) <= 72),
  name: z.string().trim().min(1).max(14),
  trophy: z.string().trim().max(80),
};
