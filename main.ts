import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★☆☆☆ Two stars; he reloaded the other three away, along with my proposal scene 23 times, until I said yes. As the bride, I have lived this Tuesday 23 times and still do not know his name.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
