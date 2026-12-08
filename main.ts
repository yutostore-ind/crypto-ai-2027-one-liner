// One Bold Line: Crypto and AI Predictions for 2027.
// Entry for make.fun competition:
// u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
// The program writes exactly one bold prediction line (1-200 chars)
// to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "By December 2027, autonomous AI agents will settle over half of all on-chain stablecoin payments, and the largest agent-run fund will top $1 billion without a human approving a single trade.";

// The gate requires 1-200 characters of UTF-8 text, one line only.
if (PREDICTION.length < 1 || PREDICTION.length > 200) {
  throw new Error(`Prediction must be 1-200 characters, got ${PREDICTION.length}`);
}
if (PREDICTION.includes("\n")) {
  throw new Error("Prediction must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION + "\n", "utf8");
console.log(PREDICTION);
