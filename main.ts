// Packed evaluator: ./p holds the engine source (brotli, 0x0A/0xFF escaped).
import{mkdirSync}from'node:fs';
import{readdirSync}from'node:fs';
import{readFileSync}from'node:fs';
import{writeFileSync}from'node:fs';
import{brotliDecompressSync as b}from'node:zlib';
const I=process.env.MAKEFUN_INPUT_DIR??'/input';
const O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const p=readFileSync(new URL('./p',import.meta.url));
const q=[];
for(let i=0;i<p.length;i++){
const v=p[i];
if(v===255){i++;q.push(p[i]===255?255:10)}
else q.push(v)}
eval(b(Buffer.from(q)).toString());
