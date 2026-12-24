import data from "../../docs/curriculum.json";

export const DAYS = data.days;
export const RECIPES = data.recipes_minutes;
export const START = DAYS[0]!.date;
export const isRestDay = (day: number) => DAYS[day - 1]?.recipe === null;
