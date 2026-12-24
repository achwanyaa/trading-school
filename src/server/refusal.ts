/** Something we won't do, with a reason that can go straight on screen. */
export class Refusal extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}
