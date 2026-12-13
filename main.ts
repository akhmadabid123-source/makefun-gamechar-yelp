import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★☆☆☆ Two stars; he reloaded the other three away, along with my proposal scene 23 times, until I said yes. As the bride, I have lived this Tuesday 23 times and still do not know his name.";

// The gate is 1-199 characters; fail loudly rather than submit an invalid line.
if ([...entry].length < 1 || [...entry].length > 199) {
  throw new Error(`entry is ${[...entry].length} characters, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
