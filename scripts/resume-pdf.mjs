// Regenerates the resume PDF from src/app/resume.ts with headless Chrome.
// Usage: npm run resume   (set CHROME_PATH if Chrome is not "google-chrome")
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const output = process.argv[2] ?? path.join(root, "src/CV/Bhargav_D_Kacha_Senior_Full_Stack_Developer_Resume.pdf");

const vite = await createServer({ root, server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error" });
const r = await vite.ssrLoadModule("/src/app/resume.ts");
await vite.close();

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*|==(.+?)==/g, (_, a, b) => `<b>${a ?? b}</b>`);
const link = (href, text) => `<a href="${href}">${esc(text)}</a>`;
const points = (items) => `<ul>${items.map((p) => `<li><b>${esc(p.label)}:</b> ${rich(p.text)}</li>`).join("")}</ul>`;
const section = (title, body) => `<h2>${esc(title)}</h2>${body}`;
// Bold a skill but leave its bracketed detail regular.
const strongSkill = (s) => esc(s).replace(/^([^(]+?)( \(.*)?$/, (_, name, detail = "") => `<b>${name}</b>${detail}`);
const project = (p) => `<h3><b>${esc(p.name)}: ${esc(p.kind)}</b> | ${p.repo ? "" : "Live: "}${link(p.url, p.linkText)}${p.note ? ` (${esc(p.note)})` : ""}${
  p.repo ? ` | ${link(p.repo, `GitHub: ${p.repo.split("/").pop()}`)}` : ""}</h3><p class="tech">${esc(p.tech.join(", "))}</p>${points(p.points)}`;

const { person, education } = r;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<title>${esc(`${person.name} - ${person.title} (${person.stack})`)}</title>
<style>
@page { size: A4; margin: 17pt 34pt 14pt; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font: 8.5pt/10.05pt "Liberation Sans", Arial, sans-serif; color: #1f2430; -webkit-print-color-adjust: exact; }
a { color: #1c4fc3; text-decoration: none; }
h1 { font-size: 20pt; line-height: 23pt; color: #111a33; }
.role { font-size: 9.6pt; line-height: 14pt; font-weight: 700; color: #1f3f94; white-space: nowrap; }
.contact { font-size: 8.5pt; line-height: 11pt; white-space: nowrap; padding: 1pt 0 4pt; border-bottom: 1.5pt solid #1f3f94; }
h2 { font-size: 10pt; line-height: 12pt; letter-spacing: .5pt; text-transform: uppercase; color: #1f3f94; border-bottom: .75pt solid #b9c5dd; padding-bottom: 1.5pt; margin: 3.5pt 0 1.5pt; }
.cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5pt; margin-top: 3pt; }
.cards div { background: #f8f9fc; border: .5pt solid #d5dcec; border-left: 2.25pt solid #1f3f94; padding: 2pt 5pt; }
.cards b { display: block; font-size: 9.4pt; line-height: 12pt; color: #111a33; }
.cards span { font-size: 8pt; line-height: 10pt; display: block; }
h3 { font-size: 9pt; line-height: 11pt; font-weight: 400; color: #444a5c; margin-top: 1pt; }
h3 b { color: #111a33; }
.tech { font-weight: 700; color: #1f3f94; }
.job { display: flex; justify-content: space-between; }
.job i { font-size: 8.4pt; }
ul { list-style: disc; padding-left: 9.5pt; }
</style></head><body>
<h1>${esc(person.name)}</h1>
<p class="role">${esc([person.title, ...person.stack.split(", ")].join(" | "))}</p>
<p class="contact"><b>${esc(person.availability)}</b> | ${esc(person.location)} | ${esc(person.phone)} | ${link(`mailto:${person.email}`, person.email)}<br>Portfolio: ${link(person.portfolio, new URL(person.portfolio).host)} | ${link(person.linkedin, "linkedin.com/in/bhargav-d-kacha")} | ${link(person.github, "github.com/bhargav-d-kacha")}</p>
${section("Professional Summary", `<p>${rich(r.summary)}</p><div class="cards">${r.highlights.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("")}</div>`)}
${section("Technical Skills", r.skills.map(([group, items, n]) => `<p><b>${esc(group)}:</b> ${[...items.slice(0, n).map(strongSkill), ...items.slice(n).map(esc)].join(", ")}</p>`).join(""))}
${section("Key Client Projects", r.clientProjects.map(project).join(""))}
${section("Featured Projects & Code", r.featuredProjects.map(project).join(""))}
${section("Professional Experience", r.jobs.map((j) => `<h3 class="job"><span><b>${esc(j.title)}</b> | ${esc(j.company)}, ${esc(j.place)}</span> <i>${esc(j.dates)}</i></h3>${points(j.points)}`).join(""))}
${section("Education", `<p><b>${esc(education.degree)}</b> | ${esc(education.school)} | ${esc(education.score)}</p>`)}
</body></html>`;

const work = mkdtempSync(path.join(tmpdir(), "resume-"));
try {
  const page = path.join(work, "resume.html");
  writeFileSync(page, html);
  execFileSync(process.env.CHROME_PATH ?? "google-chrome", [
    "--headless=new", `--user-data-dir=${path.join(work, "profile")}`, "--no-pdf-header-footer",
    `--print-to-pdf=${output}`, pathToFileURL(page).href,
  ], { stdio: "ignore", timeout: 60_000 });
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
const pages = readFileSync(output, "latin1").match(/\/Type\s*\/Page\b/g)?.length;
console.log(`Wrote ${output} (${pages} page${pages === 1 ? "" : "s"})`);
if (pages !== 1) console.warn("The resume should fit on one page. Shorten the text or reduce the spacing.");
