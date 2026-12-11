import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const check = process.argv.includes("--check");
const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const runtime = new Map(
  ["LICENSE", "build/index.js", "requirements.txt", "scripts/setup.sh", "src/utils/photos_reader.py"]
    .map((file) => [file, readFileSync(file)])
);
runtime.set("package.json", Buffer.from(JSON.stringify({ type: "module", version }, null, 2) + "\n"));

for (const [file, contents] of runtime) {
  const target = `plugin/${file}`;
  if (!check) {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, contents);
  } else if (!existsSync(target) || !readFileSync(target).equals(contents)) {
    console.error(`${target} is out of date. Run pnpm run build.`);
    process.exitCode = 1;
  }
}
