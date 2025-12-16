import { readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const evalsDir = join(__dirname, "evals");

const evalName = process.argv[2];

if (evalName) {
  await import(join(evalsDir, `${evalName}.ts`));
} else {
  console.log("Available evals:");
  const files = readdirSync(evalsDir).filter((f) => f.endsWith(".ts"));
  for (const file of files) {
    console.log(`  - ${file.replace(".ts", "")}`);
  }

  console.log("\nRun with: pnpm eval:<name>");
}
