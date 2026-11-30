// min2phase (c) Chen Shuang, MIT. C port: full strategy in WASM solve().
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const IN = process.env.MAKEFUN_INPUT_DIR || "/input";
const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const bytes = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "solver.wasm"));
const wasm = new WebAssembly.Instance(new WebAssembly.Module(bytes), {}).exports;
const mem = () => new Uint8Array(wasm.memory.buffer);
for (let i = 1; i <= 10; i++) {
  const id = "i" + String(i).padStart(3, "0");
  const facelet = readFileSync(join(IN, id, "cube.txt"), "utf8").trim();
  const fb = Buffer.from(facelet, "utf8");
  const ip = wasm.wasm_alloc(fb.length);
  mem().set(fb, ip);
  const op = wasm.wasm_alloc(1024);
  const n = wasm.solve(ip, fb.length, op);
  const sol = Buffer.from(mem().subarray(op, op + n)).toString("utf8");
  mkdirSync(join(OUT, id), { recursive: true });
  writeFileSync(join(OUT, id, "solution.txt"), sol + "\n");
}
