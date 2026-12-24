import type { SymbolSpec } from "../engine/config";
import type { ClosedTrade } from "../engine/replay";

export type MissionId = "start_red" | "sell_profit" | "small_loss";
export const MISSIONS: Record<MissionId, { text: string; done: (t: ClosedTrade, pips: number) => boolean }> = {
  start_red: { text: "Open a buy and see it start in the red", done: (t) => t.side === "buy" },
  sell_profit: { text: "Sell first, and close it in profit", done: (t) => t.side === "sell" && t.reason === "manual" && t.net > 0 },
  small_loss: { text: "Cut a loss while it's under 10 pips", done: (t, pips) => t.reason === "manual" && t.net < 0 && pips > -10 },
};

export const pipsOf = (t: Pick<ClosedTrade, "side" | "entry" | "exit">, symbol: SymbolSpec) => ((t.side === "buy" ? 1 : -1) * (t.exit - t.entry)) / symbol.pipSize;

export const missionsDone = (ids: readonly MissionId[], trades: ClosedTrade[], symbol: SymbolSpec) =>
  ids.map((id) => trades.some((t) => MISSIONS[id].done(t, pipsOf(t, symbol))));
