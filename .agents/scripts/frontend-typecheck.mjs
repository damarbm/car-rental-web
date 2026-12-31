import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const raw = readFileSync(0, "utf8").trim();
const payload = raw ? JSON.parse(raw) : {};

if (payload?.error) {
  process.stdout.write("{}");
  process.exit(0);
}

const filePath = payload?.toolCall?.args?.Path ?? "";
const repoRoot = path.resolve(import.meta.dirname, "..", "..");
const frontendDir = path.join(repoRoot, "frontend");
const rel = filePath ? path.relative(frontendDir, filePath) : "";

const isFrontendTs =
  rel &&
  !rel.startsWith("..") &&
  !path.isAbsolute(rel) &&
  /\.(?:ts|tsx)$/.test(rel);

if (!isFrontendTs) {
  process.stdout.write("{}");
  process.exit(0);
}

const res = spawnSync("pnpm", ["--dir", "frontend", "exec", "tsc", "--noEmit"], {
  cwd: repoRoot,
  encoding: "utf8",
});

if (res.status === 0) {
  process.stdout.write("{}");
} else {
  const details = [res.stdout, res.stderr].filter(Boolean).join("\n").trim();
  process.stdout.write(
    JSON.stringify({
      overwriteResult: `Edit saved, but \`make typecheck\` failed:\n${details}`,
    }),
  );
}
