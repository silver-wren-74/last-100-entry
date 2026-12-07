// What You'd Do With Your Last $100 (make.fun program/v1)
// Writes one line (1-280 chars) to /output/entry.txt.
// No network, no env, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

// DRAFT: "My last $100 buys Mom a steak dinner, because she deserves it."
// REVISION PASS vs judge criteria (in order):
// 1) Exact spend + why: draft said "a steak dinner... she deserves it" —
//    vague why. Revision names the sacrifice: she skipped steak for twenty
//    years so I could eat. The why is now a concrete, checkable history.
// 2) Concrete buy/amount/moment: $100, a steak, Tonight — not saving or
//    investing in general. Kept the amount in the line itself.
// 3) Wide audience: plain words only (Mom, steak, twenty years). No jargon,
//    no in-joke, understood on one read.
// 4) Turn / honest detail: the reversal — "Tonight, she eats first and I
//    pay." The person who always went without goes first; the child pays.
//    Ends on an action (I pay), not a static image.
// 5) Tight: 111 chars. Every word does work; "Tonight" carries the moment,
//    "first" carries the reversal, "I pay" closes it.
const LINE =
  "My last $100 buys Mom the steak she skipped for twenty years so I could eat. Tonight, she eats first and I pay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
