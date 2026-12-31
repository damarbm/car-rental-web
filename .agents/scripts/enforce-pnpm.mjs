import { readFileSync } from "node:fs";

const raw = readFileSync(0, "utf8").trim();
const payload = raw ? JSON.parse(raw) : {};
const cmd = payload?.toolCall?.args?.CommandLine ?? "";

// Block npm or yarn as a command (start of line or after a shell operator), without matching pnpm.
const forbidden = /(?:^|[;&|(]\s*)(?:npm|yarn)(?:\s|$)/;

if (forbidden.test(cmd)) {
  process.stdout.write(
    JSON.stringify({
      decision: "deny",
      reason:
        "This repository uses pnpm (and root Makefile). Replace npm/yarn with pnpm or make.",
    }),
  );
} else {
  process.stdout.write("{}");
}
