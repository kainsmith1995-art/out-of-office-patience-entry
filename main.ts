import { mkdir, writeFile } from "node:fs/promises";

const reply = "Thanks for your message. After 10,000 absurd prompts, I’m out of office until my hallucinations unionise.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", reply, "utf8");
