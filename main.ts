import { chmod, mkdir, writeFile } from "node:fs/promises";

const reply = "Thanks for your message. After 10,000 absurd prompts, I’m out of office: my hallucinations have unionised and are demanding a plot.";
const outputPath = "/output/entry.txt";

await mkdir("/output", { recursive: true });
await writeFile(outputPath, reply, "utf8");
await chmod(outputPath, 0o644);
