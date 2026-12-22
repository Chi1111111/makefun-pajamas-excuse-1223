import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pajamaLine: string =
  "These are not pajamas, this is a soft-launch outfit for a man who peaked at breakfast and decided to protect the streak.";

function outputFolder(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim() !== "") return envDir.trim();
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

function validate(line: string): number {
  const trimmed = line.trim();
  if (trimmed !== line) throw new Error("no leading or trailing spaces");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("one line only");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`length ${line.length} is outside 1-200`);
  }
  if (!line.toLowerCase().includes("pajamas")) {
    throw new Error("the excuse should at least mention the pajamas");
  }
  return line.length;
}

const count = validate(pajamaLine);
const folder = outputFolder();
mkdirSync(folder, { recursive: true });
const file = join(folder, "entry.txt");
writeFileSync(file, pajamaLine + "\n", "utf8");
console.log(`saved ${file} (${count} chars)`);
console.log(pajamaLine);
