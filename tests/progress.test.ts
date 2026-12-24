import { describe, expect, it } from "vitest";
import { DAYS, isRestDay, START } from "@/content/curriculum";
import { courseDay, streak } from "@/lib/progress";

const done = (...d: number[]) => new Set(d);
const s = (today: number, ...l: Set<number>[]) => streak(l, today, isRestDay);

describe("course day", () => {
  it("changes at midnight in Nairobi, not in London", () => {
    expect(courseDay(new Date("2027-01-03T20:59:59Z"), START)).toBe(0);
    expect(courseDay(new Date("2027-01-03T21:00:00Z"), START)).toBe(1);
    expect(courseDay(new Date("2027-07-04T12:00:00Z"), START)).toBe(182);
  });
  it("rests every Sunday and no other day", () => {
    expect(DAYS.filter((d) => isRestDay(d.day)).map((d) => d.day % 7)).toEqual(Array(26).fill(0));
  });
});

describe("streaks", () => {
  it("starts at nothing, and today doesn't count against you", () => {
    expect(s(0, done())).toBe(0);
    expect(s(1, done())).toBe(0);
    expect(s(3, done(1, 2))).toBe(2);
    expect(s(3, done(1, 2, 3))).toBe(3);
  });
  it("skips Sunday", () => expect(s(8, done(1, 2, 3, 4, 5, 6, 8))).toBe(7));
  it("forgives one miss a week and breaks on the second", () => {
    expect(s(4, done(1, 3, 4))).toBe(3);
    expect(s(5, done(1, 3, 5))).toBe(1);
    expect(s(10, done(1, 2, 3, 4, 5, 8, 10))).toBe(7);
  });
  it("shared streak needs both, and each has their own free miss", () => {
    expect(s(3, done(1, 2, 3), done(1, 2, 3))).toBe(3);
    expect(s(3, done(1, 2, 3), done(1))).toBe(1);
    expect(s(5, done(1, 3, 4, 5), done(1, 2, 4, 5))).toBe(3);
    expect(s(5, done(1, 2, 3, 4, 5), done(1, 4, 5))).toBe(2);
  });
});
