// Writes the full portfolio text into dist/index.html so crawlers, recruiter
// tools and visitors without JavaScript can read it.
import { readFile, rm, writeFile } from "node:fs/promises";

const page = new URL("../dist/index.html", import.meta.url);
const serverDir = new URL("../dist-ssr/", import.meta.url);
const { render } = await import(new URL("entry-server.js", serverDir).href);
const { html, jsonLd } = render();

const template = await readFile(page, "utf8");
const slot = '<div id="root"></div>';
if (!template.includes(slot) || !template.includes("</head>")) throw new Error("dist/index.html has no empty #root or </head>");

const ld = `<script type="application/ld+json">${jsonLd.replace(/</g, "\\u003c")}</script>\n</head>`;
await writeFile(page, template.replace(slot, () => `<div id="root">${html}</div>`).replace("</head>", () => ld));
await rm(serverDir, { recursive: true });
console.log("Prerendered dist/index.html");
