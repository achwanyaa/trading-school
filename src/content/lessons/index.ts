import { type Lesson, type Question, type Step, stepsIn } from "@/lib/lesson/types";
import { day001 } from "./day-001";
import { day002 } from "./day-002";
import { day003 } from "./day-003";
import { day004 } from "./day-004";
import { day005 } from "./day-005";
import { day006 } from "./day-006";
import { day008 } from "./day-008";
import { day009 } from "./day-009";
import { day010 } from "./day-010";
import { day011 } from "./day-011";
import { day012 } from "./day-012";
import { day013 } from "./day-013";
import { day015 } from "./day-015";
import { day016 } from "./day-016";
import { day017 } from "./day-017";
import { day018 } from "./day-018";
import { day019 } from "./day-019";
import { day020 } from "./day-020";
import { day022 } from "./day-022";
import { day023 } from "./day-023";
import { day024 } from "./day-024";
import { day025 } from "./day-025";
import { day026 } from "./day-026";
import { day027 } from "./day-027";
import { day029 } from "./day-029";
import { day030 } from "./day-030";
import { day031 } from "./day-031";
import { day032 } from "./day-032";
import { day033 } from "./day-033";
import { day034 } from "./day-034";
import { day036 } from "./day-036";
import { day037 } from "./day-037";
import { day038 } from "./day-038";
import { day039 } from "./day-039";
import { day040 } from "./day-040";
import { day041 } from "./day-041";
import { day043 } from "./day-043";
import { day044 } from "./day-044";
import { day045 } from "./day-045";
import { day046 } from "./day-046";
import { day047 } from "./day-047";
import { day048 } from "./day-048";
import { day050 } from "./day-050";
import { day051 } from "./day-051";
import { day052 } from "./day-052";
import { day053 } from "./day-053";
import { day054 } from "./day-054";
import { day055 } from "./day-055";
import { day057 } from "./day-057";
import { day058 } from "./day-058";
import { day059 } from "./day-059";
import { day060 } from "./day-060";
import { day061 } from "./day-061";
import { day062 } from "./day-062";
import { day064 } from "./day-064";
import { day065 } from "./day-065";
import { day066 } from "./day-066";
import { day067 } from "./day-067";
import { day068 } from "./day-068";
import { day069 } from "./day-069";
import { day071 } from "./day-071";
import { day072 } from "./day-072";
import { day073 } from "./day-073";
import { day074 } from "./day-074";
import { day075 } from "./day-075";
import { day076 } from "./day-076";
import { day078 } from "./day-078";
import { day079 } from "./day-079";
import { day080 } from "./day-080";
import { day081 } from "./day-081";
import { day082 } from "./day-082";
import { day083 } from "./day-083";
import { day085 } from "./day-085";
import { day086 } from "./day-086";
import { day087 } from "./day-087";
import { day088 } from "./day-088";
import { day089 } from "./day-089";
import { day090 } from "./day-090";
import { day092 } from "./day-092";
import { day093 } from "./day-093";
import { day094 } from "./day-094";
import { day095 } from "./day-095";
import { day096 } from "./day-096";
import { day097 } from "./day-097";
import { day099 } from "./day-099";
import { day100 } from "./day-100";
import { day101 } from "./day-101";
import { day102 } from "./day-102";
import { day103 } from "./day-103";
import { day104 } from "./day-104";
import { day106 } from "./day-106";
import { day107 } from "./day-107";
import { day108 } from "./day-108";
import { day109 } from "./day-109";
import { day110 } from "./day-110";
import { day111 } from "./day-111";
import { day113 } from "./day-113";
import { day114 } from "./day-114";
import { day115 } from "./day-115";
import { day116 } from "./day-116";
import { day117 } from "./day-117";
import { day118 } from "./day-118";
import { day120 } from "./day-120";
import { day121 } from "./day-121";
import { day122 } from "./day-122";
import { day123 } from "./day-123";
import { day124 } from "./day-124";
import { day125 } from "./day-125";
import { day127 } from "./day-127";
import { day128 } from "./day-128";
import { day129 } from "./day-129";
import { day130 } from "./day-130";
import { day131 } from "./day-131";
import { day132 } from "./day-132";
import { day134 } from "./day-134";
import { day135 } from "./day-135";
import { day136 } from "./day-136";
import { day137 } from "./day-137";
import { day138 } from "./day-138";
import { day139 } from "./day-139";
import { day141 } from "./day-141";
import { day142 } from "./day-142";
import { day143 } from "./day-143";
import { day144 } from "./day-144";
import { day145 } from "./day-145";
import { day146 } from "./day-146";
import { day148 } from "./day-148";
import { day149 } from "./day-149";
import { day150 } from "./day-150";
import { day151 } from "./day-151";
import { day152 } from "./day-152";
import { day153 } from "./day-153";
import { day155 } from "./day-155";
import { day156 } from "./day-156";
import { day157 } from "./day-157";
import { day158 } from "./day-158";
import { day159 } from "./day-159";
import { day160 } from "./day-160";
import { day162 } from "./day-162";
import { day163 } from "./day-163";
import { day164 } from "./day-164";
import { day165 } from "./day-165";
import { day166 } from "./day-166";
import { day167 } from "./day-167";
import { day169 } from "./day-169";
import { day170 } from "./day-170";
import { day171 } from "./day-171";
import { day172 } from "./day-172";
import { day173 } from "./day-173";
import { day174 } from "./day-174";
import { day176 } from "./day-176";
import { day177 } from "./day-177";
import { day178 } from "./day-178";
import { day179 } from "./day-179";
import { day180 } from "./day-180";
import { day181 } from "./day-181";
import { day182 } from "./day-182";
import { SECOND } from "./second-set";

/** One file per day. The player is the same for all of them. */
const LESSONS: Record<number, Lesson> = Object.fromEntries([
  day001, day002, day003, day004, day005, day006, day008, day009, day010, day011, day012, day013,
  day015, day016, day017, day018, day019, day020, day022, day023, day024, day025, day026, day027,
  day029, day030, day031, day032, day033, day034, day036, day037, day038, day039, day040, day041,
  day043, day044, day045, day046, day047, day048, day050, day051, day052, day053, day054, day055,
  day057, day058, day059, day060, day061, day062, day064, day065, day066, day067, day068, day069,
  day071, day072, day073, day074, day075, day076, day078, day079, day080, day081, day082, day083,
  day085, day086, day087, day088, day089, day090, day092, day093, day094, day095, day096, day097,
  day099, day100, day101, day102, day103, day104, day106, day107, day108, day109, day110, day111,
  day113, day114, day115, day116, day117, day118, day120, day121, day122, day123, day124, day125,
  day127, day128, day129, day130, day131, day132, day134, day135, day136, day137, day138, day139,
  day141, day142, day143, day144, day145, day146, day148, day149, day150, day151, day152, day153,
  day155, day156, day157, day158, day159, day160, day162, day163, day164, day165, day166, day167,
  day169, day170, day171, day172, day173, day174, day176, day177, day178, day179, day180, day181,
  day182,
].map((l) => [l.day, l]));

export const LESSON_DAYS = Object.keys(LESSONS).map(Number);
export const lessonFor = (day: number): Lesson | undefined => LESSONS[day];

type Quiz = Extract<Step, { activity: "quiz" }>;
const quizzes = LESSON_DAYS.flatMap((d) => stepsIn(LESSONS[d]!)).filter((s): s is Quiz => s.activity === "quiz");
/** The other version of a quiz, if it has one. */
const second = (s: Quiz): Question[] => (SECOND[s.id] ?? []).map(([q, options, why], i) => ({ id: `${s.id}-b${i + 1}`, q, options: options.map((o) => o.replace(/^\*/, "")), answer: options.findIndex((o) => o.startsWith("*")), why }));
const allOf = new Map(quizzes.map((s) => [s.id, [...s.questions, ...second(s)]]));

const QUESTIONS = new Map([...allOf.values()].flat().map((q) => [q.id, q]));
export const questionById = (id: string) => QUESTIONS.get(id);

// Tests ask about the days they cover, so their questions are collected from those lessons.
for (const lesson of Object.values(LESSONS)) for (const s of stepsIn(lesson)) if (s.activity === "exam") {
  s.bank = LESSON_DAYS.filter((d) => d >= s.from && d <= s.to).flatMap((d) => stepsIn(LESSONS[d]!)).flatMap((x) => allOf.get(x.id) ?? []);
}

// Seats a and b sit side by side, so each gets different questions. Seat c learns alone and always gets the first version.
for (const s of quizzes) if (!s.missed && SECOND[s.id]) s.own = { b: second(s) };
/** For the warm-up there's no second version after the first few days. One of them gets what the other had this many lessons ago, and they swap every day. Keep it even, or someone gets the same questions twice. */
const LATER_BY = 4;
quizzes.filter((s) => s.missed).forEach((s, i, all) => {
  const other = all[i - LATER_BY]?.questions ?? second(s);
  if (other.length) s.own = { [i % 2 ? "a" : "b"]: other };
});
