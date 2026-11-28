import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
// Translate the managed preview runner's Vite-style flags into Next.js flags.
const args = process.argv.slice(2).flatMap((arg) => {
  if (arg === "--strictPort") return [];
  return arg === "--host" ? ["--hostname"] : [arg];
});

const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", ...args], { stdio: "inherit" });
process.once("SIGTERM", () => child.kill("SIGTERM"));
process.once("SIGINT", () => child.kill("SIGINT"));
child.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
child.on("exit", (code) => { process.exitCode = code ?? 0; });
