import { describe, expect, it } from "vitest";
import { DATES, DAYS, isRestDay } from "@/content/curriculum";
import { courseDay, nextLesson, owedBefore, streak } from "@/lib/progress";

const done = (...d: number[]) => new Set(d);
const s = (today: number, ...l: Set<number>[]) => streak(l, today, isRestDay);

describe("course day", () => {
  it("changes at midnight in Nairobi, not in London", () => {
    expect(courseDay(new Date("2026-12-31T20:59:59Z"), DATES)).toBe(0);
    expect(courseDay(new Date("2026-12-31T21:00:00Z"), DATES)).toBe(1);
    expect(courseDay(new Date("2026-12-25T12:00:00Z"), DATES)).toBe(-6);
    expect(courseDay(new Date("2027-07-04T12:00:00Z"), DATES)).toBe(182);
    expect(courseDay(new Date("2027-08-01T12:00:00Z"), DATES)).toBe(182);
  });
  it("stays on the last lesson when a date in week 1 has none", () => {
    expect(["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11"].map((d) => courseDay(new Date(`2027-01-${d}T12:00:00Z`), DATES))).toEqual([1, 2, 2, 3, 3, 4, 4, 5, 6, 7, 8]);
  });
  it("dates only go forward, and from week 2 every rest day is a Sunday", () => {
    expect([...DATES].sort()).toEqual(DATES);
    expect(new Set(DATES).size).toBe(182);
    for (const d of DAYS) if (d.day % 7 === 0) expect(new Date(d.date).getUTCDay()).toBe(0);
  });
  it("rests every Sunday and no other day", () => {
    expect(DAYS.filter((d) => isRestDay(d.day)).map((d) => d.day % 7)).toEqual(Array(26).fill(0));
  });
});

describe("missed days", () => {
  it("come first, oldest first, and leave out days with no lesson", () => {
    expect(owedBefore(5, done(1, 3), [1, 2, 3, 4, 5, 6])).toEqual([2, 4]);
    expect(owedBefore(9, done(1, 2, 3, 4, 5, 6), [1, 2, 3, 4, 5, 6, 8, 9])).toEqual([8]);
    expect(owedBefore(1, done(), [1, 2])).toEqual([]);
  });
});

describe("the next lesson", () => {
  it("is the first one not done, whatever the date", () => {
    expect(nextLesson(done(), [1, 2, 3])).toBe(1);
    expect(nextLesson(done(1, 2, 3, 4, 5, 6), [1, 2, 3, 4, 5, 6, 8])).toBe(8);
    expect(nextLesson(done(1, 2), [1, 2])).toBeUndefined();
  });
});

describe("streaks", () => {
  it("starts at nothing, and today doesn't count against you", () => {
    expect(s(0, done())).toBe(0);
    expect(s(1, done())).toBe(0);
    expect(s(3, done(1, 2))).toBe(2);
    expect(s(3, done(1, 2, 3))).toBe(3);
  });
  it("counts lessons done ahead of their date, up to the first gap", () => {
    expect(s(1, done(1, 2, 3))).toBe(3);
    expect(s(5, done(1, 2, 3, 4, 5, 6, 8))).toBe(7);
    expect(s(1, done(1, 2, 3), done(1, 2))).toBe(2);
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
