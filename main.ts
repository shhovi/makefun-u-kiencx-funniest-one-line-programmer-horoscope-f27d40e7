import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const horoscope: string =
  "Leo, this week your on-call shift stays quiet until your one-line deploy gives the database a long memory and a personal grudge.";

async function main(): Promise<void> {
  const characterCount = Array.from(horoscope).length;
  const content = `${horoscope}\n`;
  const byteCount = Buffer.byteLength(content, "utf8");

  if (characterCount < 1 || characterCount > 158) {
    throw new Error("Horoscope must contain between 1 and 158 characters.");
  }

  if (byteCount > 159) {
    throw new Error("Horoscope plus its final newline must not exceed 159 bytes.");
  }

  if (horoscope.includes("\n") || horoscope.includes("\r")) {
    throw new Error("Horoscope must be exactly one line.");
  }

  if (horoscope !== horoscope.trim()) {
    throw new Error("Horoscope must not have leading or trailing whitespace.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, content, "utf8");
  console.log(horoscope);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
