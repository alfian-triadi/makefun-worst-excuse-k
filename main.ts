import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I read all three paragraphs twice, felt every feeling in them, then my thumb went on strike and filed 'k' as our official response.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
console.log(excuse);
