import{readFileSync as a,writeFileSync as b,mkdirSync as c}from"node:fs";
import{brotliDecompressSync as z}from"node:zlib";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output",w=new WebAssembly.Instance(new WebAssembly.Module(z(a(new URL("solver.wasm",import.meta.url)))),{}).exports,m=new Uint8Array(w.memory.buffer),B=Buffer.from;
for(let i=1;i<=10;i++){let s="i"+("00"+i).slice(-3),f=a(I+"/"+s+"/cube.txt","utf8").trim(),g=B(f),p=w.wasm_alloc(g.length),o=w.wasm_alloc(1024);m.set(g,p);let n=w.solve(p,g.length,o);c(O+"/"+s,{recursive:!0});b(O+"/"+s+"/solution.txt",B(m.subarray(o,o+n))+"\n")}
