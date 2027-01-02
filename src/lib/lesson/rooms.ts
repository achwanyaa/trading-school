// The users under the one login, and who takes lessons with whom. Each room is one user: the learners who share it, or one on their own. Each keeps its own copy of a day's lesson: the clock, the place reached and the answers.
import { type Lesson, type Seat, SEATS } from "./types";

/** These learners take every lesson on their own. Everyone else shares one. Empty the list and all of them share. */
export const ALONE: readonly Seat[] = ["c"];

/** "all" is the shared lesson. A seat is that learner's own. */
export const ROOMS = ["all", ...SEATS] as const;
export type Room = (typeof ROOMS)[number];

export const roomOf = (seat: Seat): Room => (ALONE.includes(seat) ? seat : "all");
export const seatsIn = (room: Room): Seat[] => SEATS.filter((s) => roomOf(s) === room);

type Person = { seat: Seat; name: string };
export type User = { room: Room; name: string; seats: Seat[] };
/** Everyone who can be picked on the "Who's learning?" page. */
export function usersFrom(people: Person[]): User[] {
  return ROOMS.flatMap((room) => {
    const who = people.filter((p) => roomOf(p.seat) === room);
    return who.length ? [{ room, name: new Intl.ListFormat("en-GB").format(who.map((p) => p.name)), seats: who.map((p) => p.seat) }] : [];
  });
}
/** The user picked earlier. Nobody needs to pick when there's only one. */
export const userFrom = (users: User[], picked: unknown): User | null => users.find((u) => u.room === picked) ?? (users.length === 1 ? users[0]! : null);

const NEEDS_OTHERS = /take turns|each other|(each|one|both|all|two|whoever) of you|someone else|the others\b|partner|whoever|everyone else/i;
/** Whether a part asks for a second person, so someone on their own can be told what to do instead. */
export const needsOthers = (beat: Lesson["beats"][number]) => NEEDS_OTHERS.test(JSON.stringify(beat.steps, (key, value) => (key === "own" ? undefined : value)));
