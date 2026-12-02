// Last Words at One Percent — make.fun bounty entry.
// Writes exactly one line — the phone battery's last words at 1% —
// to /output/entry.txt. No trailing newline, no extra text.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You finally plugged me in. One second too late. Tell the outlet I forgive it. I don't forgive you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
