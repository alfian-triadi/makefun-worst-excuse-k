import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I read all three paragraphs twice, felt every feeling in them, then my thumb went on strike and filed 'k' as our official response.";

if ([...excuse].length < 1 || [...excuse].length > 280) {
  console.error("excuse must be 1-280 characters");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
console.log(excuse);
