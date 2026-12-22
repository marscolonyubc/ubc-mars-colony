// Renders scene.js to PNG + JSON using headless Chrome. `three` is not a site dependency, so install it elsewhere:
//   node tools/plant-render/render.mjs <folder containing node_modules/three> <output folder> [layout...]
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const [threeDir, out, ...names] = process.argv.slice(2);
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const page = `<script type="importmap">{"imports":{"three":"/three/three.module.js"}}</script>
<script type="module">import {render} from "/scene.js"; window.run = render;</script>`;
const server = http.createServer((req, res) => {
  const file = req.url === "/scene.js" ? path.join(import.meta.dirname, "scene.js")
    : req.url.startsWith("/three/") ? path.join(threeDir, "node_modules/three/build", path.basename(req.url)) : null;
  res.setHeader("content-type", file ? "text/javascript" : "text/html");
  res.end(file ? fs.readFileSync(file) : page);
}).listen(0, "127.0.0.1");
await new Promise((r) => server.on("listening", r));
const proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=9334", `--user-data-dir=${path.resolve(out, "chrome-profile")}`,
  "--ignore-gpu-blocklist", "--disable-gpu-watchdog", `http://127.0.0.1:${server.address().port}/`]);
const wait = (t) => new Promise((r) => setTimeout(r, t));
let tab;
while (!tab) {
  await wait(300);
  try { tab = (await (await fetch("http://127.0.0.1:9334/json")).json()).find((t) => t.type === "page"); } catch {}
}
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let n = 0;
const pending = {};
ws.onmessage = (e) => { const m = JSON.parse(e.data); pending[m.id]?.(m.result); };
const evaluate = (expression) => new Promise((r) => {
  pending[++n] = r;
  ws.send(JSON.stringify({ id: n, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
});
await wait(1500);
for (const name of names.length ? names : ["wide", "tall", "resm", "mwe"]) {
  const r = await evaluate(`window.run(${JSON.stringify(name)}, ${process.env.PASSES ?? 240})`);
  if (r.exceptionDetails) { console.error(name, r.exceptionDetails.exception?.description ?? r.exceptionDetails); continue; }
  fs.writeFileSync(path.join(out, `${name}.png`), Buffer.from(r.result.value.png.split(",")[1], "base64"));
  fs.writeFileSync(path.join(out, `${name}.json`), JSON.stringify(r.result.value.data));
  console.log("rendered", name);
}
proc.kill();
process.exit();
