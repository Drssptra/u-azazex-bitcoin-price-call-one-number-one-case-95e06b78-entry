// Bitcoin Price Call: One Number, One Case
// (make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
//
// One definite BTC/USD forecast for the target hour — 14:00 UTC
// (21:00 WIB) on Saturday 5 December 2026 — plus the reasoning
// behind that number, in a single text of at most 280 characters.
//
// Price basis, fetched live at build time (CoinGecko, 4 Dec 2026
// ~03:22 UTC): BTC/USD $52,145, down 12.09% in 24h. The hourly chart
// shows a ~13% flush from ~$59,800 (2 Dec) to a 24h low of $51,289.
// The call: sellers are spent at that floor, and a 38% retracement
// of the $8,500 drop (51,289 + 0.382 x 8,511 = ~$54,540, rounded to
// $54,500) plus short-covering lifts price ~4% into the weekend.
// Invalidation: a break of $51,289 opens a fast slide to $49,000.
//
// The program writes the forecast text to /output/entry.txt (the
// grader's gate reads that file: UTF-8, 1–280 characters) and prints
// the same text to stdout. Deterministic: a fixed string, no
// network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC/USD $54,500 at 14:00 UTC Sat 5 Dec. After a 13% flush from $59,800 to a $51,289 low, sellers look spent; a 38% retracement of the $8,500 drop plus short-covering lifts price into the weekend. Wrong if $51,289 breaks — then $49,000 comes fast.";

// Enforce the competition's 280-character ceiling at runtime: a
// forecast that grows past the limit fails loudly instead of
// silently producing an invalid entry.
if (FORECAST.length > 280) {
  throw new Error(`Forecast is ${FORECAST.length} characters, over the 280-character limit.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
console.log(FORECAST);
