// tiny-spreadsheet-01 entry: spreadsheet formula evaluator (make.fun).
// Decompresses the packed core (core.ts) and runs it as CommonJS.
import{readFileSync as R}from"node:fs";import{gunzipSync as G}from"node:zlib";import{createRequire as Q}from"node:module";
globalThis.require=Q(import.meta.url);
const S=R(new URL("core.ts",import.meta.url),"utf8");
const B64=S.split('PAYLOAD='+"\u0022")[1].split(';'+"\u000a")[0];
const SRC=G(Buffer.from(B64,"base64")).toString();
(0,eval)(SRC);
