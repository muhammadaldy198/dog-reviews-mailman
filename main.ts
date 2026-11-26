import { mkdirSync, writeFileSync } from "node:fs";

// One line, one dog, one mailman: the whistle stays buried.
const LINE =
  "He blows his dog-whistle at me every morning like I am supposed to applaud. I buried it under the rosebush. He hums now. Badly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n");
