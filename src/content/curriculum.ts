import data from "../../docs/curriculum.json";

export const DAYS = data.days;
export const RECIPES = data.recipes_minutes;
export const START = DAYS[0]!.date;
/** The date of each day, in order. Week 1 has a few dates with no lesson. */
export const DATES = DAYS.map((d) => d.date);
export const isRestDay = (day: number) => DAYS[day - 1]?.recipe === null;
