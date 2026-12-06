import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
const root = process.cwd();
const types = { ".html":"text/html; charset=utf-8", ".json":"application/json; charset=utf-8" };
http.createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    const target = resolve(root, "." + (pathname === "/" ? "/index.html" : pathname));
    if (target !== root && !target.startsWith(root + sep)) { res.writeHead(403); res.end("Forbidden"); return; }
    const data = await readFile(target);
    res.writeHead(200, { "Content-Type": types[extname(target)] || "application/octet-stream", "Cache-Control":"no-store" });
    res.end(data);
  } catch { res.writeHead(404, {"Content-Type":"text/plain"}); res.end("Not found"); }
}).listen(Number(process.env.PORT || 4173), "0.0.0.0", () => console.log("MHDesign4U Studio at http://localhost:4173"));