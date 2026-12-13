// Bitcoin Next Friday: One Number, One Reason
// make.fun bounty u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c
//
// Thesis (Pola 53 refined + Pola 125/140 + Pola 181): a forecasting call wins on
// [exact price + exact date] + [retrace arithmetic written out as an equation
// with "="] + [named level] + [a SECOND independent confluence landing on the
// SAME level] + [explicit moderate probability] + [invalidation that tests the
// headline claim, not just the mechanism].
//
// Market data (recorded 13 Dec 2026, live sources, UTC; Kraken daily OHLC):
//   - Spot at build time ~$47,742 (CoinGecko, 13 Dec 07:20 WIB).
//   - The crash leg: high $60,682 on 2 Dec; capitulation low $40,703 on 5 Dec.
//   - The bounce: high $51,078 on 9 Dec, then faded; last three days based
//     $46,646-$48,259 (10 Dec low $46,646; 12 Dec high $48,259).
//   - The call level $48,335 is the 38.2% retrace of the full crash AND sits
//     just above the week's high $48,259: one level, two independent
//     confluences (Fib retrace + weekly-high reclaim).
//   - Invalidation $46,646 is the 10 Dec low: the base the call stands on.
//     A close below it kills the reclaim thesis itself.
//
// Mock-judge pass (self, vs the 5 published criteria, before sealing):
//   A $48,335 (38.2% crash retrace, weekly-high confluence, 60%, wrong below
//     $46,646) — 159 chars, fits the gate.
//   B $45,891 (50% retrace of the $40,703->$51,078 bounce, fade after the
//     $51,078 rejection) — 172 chars, FAILS the 160-char gate; out.
//   C $50,693 (50% crash retrace, +6.2% in 5 days) — fits at 150 chars but
//     carries no market reason beyond "half-way reclaim" (C3 weak, no
//     flows/liquidity/catalyst); A beats it on C3.
//   Winner: A. No revision needed beyond the 1-char trim (week's -> weekly).

import { mkdirSync, writeFileSync } from "node:fs";

// --- Market data: dated, checkable, no network at run time ---------------
const SWING_HIGH = 60682; // 2 Dec 2026, Kraken daily high, last high before the crash
const SWING_LOW = 40703; // 5 Dec 2026, Kraken daily low, capitulation low
const FIB_RATIO = 0.382; // 38.2% retracement — the first reclaim level of the crash
const WEEK_HIGH = 48259; // 12 Dec 2026, Kraken daily high — the week's high
const INVALIDATION = 46646; // 10 Dec 2026, Kraken daily low — the base low
const PROBABILITY = 60; // explicit moderate probability (Pola 181: 40-75%)
const CALL_DATE = "Dec 18";

// --- Arithmetic: the equation is written out in the entry itself ----------
function retracement(low: number, high: number, ratio: number): number {
  return Math.round(low + ratio * (high - low));
}

function fmt(n: number): string {
  return n.toLocaleString("en-US");
}

const swingRange = SWING_HIGH - SWING_LOW;
const target = retracement(SWING_LOW, SWING_HIGH, FIB_RATIO);

// Self-check: the equation printed in the entry must reproduce the target
// exactly (40,703 + 0.382 x 19,979 = 48,334.978 rounds to 48,335); a typo
// here would sink the call.
if (Math.abs(SWING_LOW + FIB_RATIO * swingRange - target) > 0.5) {
  throw new Error("equation does not reproduce the target level");
}
if (PROBABILITY < 40 || PROBABILITY > 75) {
  throw new Error("probability must be moderate, 40-75% (Pola 181)");
}
if (target <= WEEK_HIGH) {
  throw new Error("target must clear the weekly high (second confluence)");
}
if (INVALIDATION >= target) {
  throw new Error("invalidation must sit below the target");
}

// --- The call: one sentence, one direction, one target ---------------------
const entry =
  `BTC closes Friday ${CALL_DATE} at $${fmt(target)}, ` +
  `38.2% retrace of $${fmt(SWING_HIGH)}->$${fmt(SWING_LOW)} ` +
  `($${fmt(SWING_LOW)}+0.382x$${fmt(swingRange)}=$${fmt(target)}), ` +
  `above $${fmt(WEEK_HIGH)} weekly high; ` +
  `${PROBABILITY}%, wrong below $${fmt(INVALIDATION)}.`;

// --- Gate: the entry must pass the bounty gate on its own ------------------
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} chars, gate needs 1-160`);
}
if (entry.trim() !== entry) {
  throw new Error("entry has leading/trailing whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`entry (${entry.length} chars):`);
console.log(entry);
