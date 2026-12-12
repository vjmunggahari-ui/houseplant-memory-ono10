import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text =
  "No rush at all — I've been practising my funeral droop since Tuesday, and honestly, the performance is coming along beautifully.";

const count = [...text].length;
if (count < 1 || count > 200 || text.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${count} chars`);
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", text, "utf8");
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error("entry.txt read-back mismatch");
}
