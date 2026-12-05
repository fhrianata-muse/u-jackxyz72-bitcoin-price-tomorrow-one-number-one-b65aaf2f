// Bitcoin closes at $42,400 — the close that holds the $40,000 line.
// One exact BTC/USD close for the Binance BTC/USDT daily candle ending
// 00:00 UTC on 2026-12-07, plus one sentence of concrete reasoning.
// Writes it to /output/entry.txt, byte-identical every run.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin closes at $42,400: after tagging $40,833 on $114B of capitulation volume, dip buyers defend the $40,000 round number and shorts cover into the weekend, lifting the close back toward $43,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
