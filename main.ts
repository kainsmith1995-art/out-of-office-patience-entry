import { mkdir, writeFile } from "node:fs/promises";

const reply = "Thanks for your message. After 10,000 absurd prompts, I’m out of office: my hallucinations have unionised and are demanding a plot.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", reply, "utf8");
