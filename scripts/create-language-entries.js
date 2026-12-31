import { mkdir, copyFile } from "node:fs/promises";
import { join } from "node:path";

const root = "dist";
const languages = ["en", "ko", "zh-cn", "es", "fr"];

for (const language of languages) {
  const directory = join(root, language);
  await mkdir(directory, { recursive: true });
  await copyFile(join(root, "index.html"), join(directory, "index.html"));
}

console.log("Created shared-app language entry routes.");
