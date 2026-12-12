// A tiny leaf keeps its own diary here.

const fs = require("fs");
const path = require("path");

const NOTE =
  "No rush at all — I've been practising my funeral droop since Tuesday, and honestly, the performance is coming along beautifully.";

const FOLDER = "/output";
const TARGET = path.join(FOLDER, "entry.txt");

function tallyMarks(text: string): number {
  return [...text].length;
}

function guardNote(text: string): void {
  const size = tallyMarks(text);
  if (size < 1 || size > 200) {
    throw new Error(`note size out of bounds: ${size}`);
  }
  if (text.trim().length === 0) {
    throw new Error("note is only blank space");
  }
}

function openFolder(folder: string): void {
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
  }
}

function checkPlanted(target: string, text: string): void {
  const seen = fs.readFileSync(target, "utf8");
  if (seen !== text) {
    throw new Error("saved note differs from the intended note");
  }
}

function plantNote(folder: string, target: string, text: string): void {
  guardNote(text);
  openFolder(folder);
  fs.writeFileSync(target, text, "utf8");
  checkPlanted(target, text);
}

function main(): void {
  plantNote(FOLDER, TARGET, NOTE);
}

main();
