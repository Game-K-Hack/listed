// Génère userscript/listed.user.js à partir des sources de l'extension.
// Usage : node scripts/build-userscript.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ext = join(root, "extension");
const read = (p) => readFileSync(join(ext, p), "utf8").replace(/\r\n/g, "\n").trimEnd();

const manifest = JSON.parse(read("manifest.json"));
const { js, matches } = manifest.content_scripts[0];
const raw = "https://raw.githubusercontent.com/Game-K-Hack/listed/master/userscript/listed.user.js";

const header = `// ==UserScript==
// @name         Listed
// @namespace    https://github.com/Game-K-Hack/listed
// @version      ${manifest.version}
// @description  ${manifest.description}
// @author       ${manifest.author}
${matches.map((m) => `// @match        ${m}`).join("\n")}
// @icon         https://raw.githubusercontent.com/Game-K-Hack/listed/master/icon.png
// @homepageURL  https://github.com/Game-K-Hack/listed
// @supportURL   https://github.com/Game-K-Hack/listed/issues
// @downloadURL  ${raw}
// @updateURL    ${raw}
// @run-at       document-idle
// @grant        none
// @license      MIT
// ==/UserScript==`;

const css = read("content/styles.css");
const style = `// ---------- Styles ----------
const style = document.createElement("style");
style.id = "listed-style";
style.textContent = ${JSON.stringify(css)};
document.head.appendChild(style);`;

const modules = js.map((f) => `// ---------- ${f} ----------\n${read(f)}`).join("\n\n");

const out = `${header}

// Fichier généré par scripts/build-userscript.mjs — ne pas modifier à la main.
(() => {
  "use strict";
  if (globalThis.Listed) return; // déjà chargé

${[style, modules].join("\n\n").replace(/^(?=.)/gm, "  ")}
})();
`;

mkdirSync(join(root, "userscript"), { recursive: true });
writeFileSync(join(root, "userscript", "listed.user.js"), out);
console.log(`userscript/listed.user.js généré (v${manifest.version}, ${out.length} octets)`);
