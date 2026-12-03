import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const JOKE =
  "My performance review says I need to be more visible, so now I just stand up during every Zoom call.";

function main(): void {
  const rawBytes = Buffer.byteLength(JOKE, "utf8");
  if (rawBytes < 1 || rawBytes > 200) {
    throw new Error(`joke must be 1-200 bytes, got ${rawBytes}`);
  }
  if (JOKE.length < 1 || JOKE.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${JOKE.length}`);
  }
  if (JOKE.trim().length === 0) {
    throw new Error("joke must not be whitespace-only");
  }
  if (JOKE.includes("\n")) {
    throw new Error("joke must be a single line (no newline)");
  }
  if (JOKE.includes("\r")) {
    throw new Error("joke must be a single line (no carriage return)");
  }

  mkdirSync("/output", { recursive: true });
  for (const entry of readdirSync("/output")) {
    rmSync(`/output/${entry}`, { recursive: true, force: true });
  }
  writeFileSync("/output/entry.txt", JOKE, "utf8");
}

main();
