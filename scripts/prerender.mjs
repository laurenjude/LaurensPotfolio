// Injects the server-rendered home page into dist/index.html after `vite build`.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const dist = path.resolve("dist");
const ssrEntry = path.resolve("dist-ssr/entry-server.js");
const { render } = await import(pathToFileURL(ssrEntry).href);

const htmlPath = path.join(dist, "index.html");
const template = await readFile(htmlPath, "utf8");
const appHtml = render("/");

const start = template.indexOf('<div id="root">');
const end = template.indexOf("<!--/root-->");
if (start === -1 || end === -1) throw new Error("root markers not found in dist/index.html");

const out =
  template.slice(0, start) +
  `<div id="root" data-prerendered>${appHtml}</div>` +
  template.slice(end + "<!--/root-->".length);

await writeFile(htmlPath, out);
await rm(path.resolve("dist-ssr"), { recursive: true, force: true });
console.log(`prerendered / (${(appHtml.length / 1024).toFixed(1)} KB of HTML)`);
