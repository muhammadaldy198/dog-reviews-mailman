import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const PICK =
  "He blows his dog-whistle at me every morning like I am supposed to applaud. I buried it under the rosebush. He hums now. Badly.";
const TARGET = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(TARGET, PICK + "\n", "utf8");
chmodSync(TARGET, 0o644);
// Fix 2026-11-26: chmodSync keeps entry.txt at mode 644 (review finding MINOR).
