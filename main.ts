import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line naming a Wi-Fi network run by an AI agent.
// Chosen from five candidates for humour first, then freshness, then
// whether it still reads like a real network name in a Wi-Fi list.
const LINE = "Free_WiFi_But_I_Train_On_Your_Data";

// The sealed gate accepts UTF-8 text of 1 to 159 characters, not only
// white space. Refuse to write anything outside that range instead of
// handing the grader an invalid entry.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error("entry must be 1-159 characters, got " + line.length);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts characters.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
