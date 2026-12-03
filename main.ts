import { mkdirSync, writeFileSync } from "node:fs";

const excuseSetup =
  "Sorry I'm late — I stopped to catch a runaway wedding cake, got mistaken for the groom when the priest fainted,";
const excuseTwist = " and had to stay for the first dance with a woman named Brenda.";
const excuse = excuseSetup + excuseTwist;

if (excuse.length < 1 || excuse.length > 199) {
  throw new Error(`excuse is ${excuse.length} characters, must be 1-199`);
}

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

writeEntry(excuse);
