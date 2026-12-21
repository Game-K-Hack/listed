// Extraction des articles depuis les données Next.js (self.__next_f) de la page
// courante et des pages voisines (précédente / suivante).
(() => {
  const L = globalThis.Linted;
  const DELAY = 800;
  const MARKER = '"productItem":{';
  const HEAD_RE = /\{"id":(\d+),$/;

  /** Map<id (string), entrée complète> — mutée sur place, jamais remplacée. */
  const items = (L.items = new Map());

  // ---------- Extraction ----------
  // Fin de l'objet/tableau JSON qui commence en text[start] (gère chaînes et échappements)
  const matchEnd = (text, start) => {
    let depth = 0, inStr = false, esc = false;
    for (let i = start; i < text.length; i++) {
      const ch = text[i];
      if (inStr) {
        if (esc) esc = false;
        else if (ch === "\\") esc = true;
        else if (ch === '"') inStr = false;
        continue;
      }
      if (ch === '"') inStr = true;
      else if (ch === "{" || ch === "[") depth++;
      else if (ch === "}" || ch === "]") { if (--depth === 0) return i; }
    }
    return -1;
  };

  const parseSlice = (text, start) => {
    const end = matchEnd(text, start);
    if (end < 0) return null;
    try { return JSON.parse(text.slice(start, end + 1)); } catch { return null; }
  };

  // Une entrée complète remplace une entrée partielle, jamais l'inverse
  const better = (old, next) => !old || (old.partial && !next.partial);

  // On cherche chaque "productItem" plutôt qu'une liste précise : un article hors
  // de la liste ou une liste coupée ne fait rien perdre.
  const extractItems = (text) => {
    const found = new Map();
    for (let m = text.indexOf(MARKER); m !== -1; m = text.indexOf(MARKER, m + 1)) {
      let entry = null;
      // Cas normal : {"id":123,"productItem":{...},"pricingDto":{...},...}
      const head = text.slice(Math.max(0, m - 40), m).match(HEAD_RE);
      if (head) entry = parseSlice(text, m - head[0].length);
      // Repli : seul productItem est récupérable
      if (!entry) {
        const p = parseSlice(text, m + MARKER.length - 1);
        if (p) entry = { id: p.id, productItem: p, partial: true };
      }
      if (!entry?.id) continue;
      const id = String(entry.id);
      if (better(found.get(id), entry)) found.set(id, entry);
    }
    return [...found.values()];
  };

  // Concatène les morceaux self.__next_f.push([1,"..."]) d'un HTML
  const pushesToText = (src) => {
    let t = "";
    for (const m of src.matchAll(/self\.__next_f\.push\((\[1,".*?"\])\)/gs)) {
      try { t += JSON.parse(m[1])[1]; } catch {}
    }
    return t;
  };

  // Extension : le script de contenu est isolé de la page, self.__next_f n'est visible que
  // via wrappedJSObject (Firefox). Userscript : il est directement sur window.
  // Lecture par index pour rester sur des valeurs primitives.
  const readFlightArray = () => {
    let t = "";
    try {
      const arr = (window.wrappedJSObject ?? window).__next_f;
      for (let i = 0; arr && i < arr.length; i++) {
        const c = arr[i];
        if (c && c[0] === 1) t += c[1];
      }
    } catch {}
    return t;
  };

  const extractFromLivePage = () => {
    const sources = [
      readFlightArray(),
      pushesToText([...document.scripts].map((s) => s.textContent).join("\n")),
    ];
    const merged = new Map();
    for (const text of sources) {
      for (const it of extractItems(text)) {
        const id = String(it.id);
        if (better(merged.get(id), it)) merged.set(id, it);
      }
    }
    return [...merged.values()];
  };

  // ---------- Mémoire par catalogue / recherche (sessionStorage) ----------
  const getScope = () => {
    const u = new URL(location.href);
    const cur = Math.max(1, parseInt(u.searchParams.get("page") || "1", 10));
    u.searchParams.delete("page");
    return { cur, scopeUrl: u, key: "vintedGrab:" + u.pathname + u.search };
  };

  let mem = null;
  let memKey = null;

  const loadMem = (key) => {
    if (memKey === key) return;
    memKey = key;
    try { mem = JSON.parse(L.session.get(key) || ""); } catch { mem = null; }
    if (!mem?.pages || !mem?.items) mem = { pages: [], items: {} };
    items.clear();
    for (const [id, it] of Object.entries(mem.items)) items.set(id, it);
  };

  const add = (page, list) => {
    let added = 0;
    for (const it of list) {
      const id = String(it.id);
      const old = mem.items[id];
      if (!old || old.partial || !it.partial) {
        if (!old) added++;
        mem.items[id] = it;
        items.set(id, it);
      }
    }
    if (page != null && !mem.pages.includes(page)) mem.pages.push(page);
    if (!L.session.set(memKey, JSON.stringify(mem))) {
      console.warn("[Linted] sessionStorage plein : les données restent en mémoire mais ne survivront pas au F5");
    }
    return added;
  };

  // ---------- API ----------
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let running = false;
  let lastLiveScan = 0;

  // Relit uniquement la page affichée (navigation client Next.js, données tardives)
  const scanLive = () => {
    const now = Date.now();
    if (now - lastLiveScan < 1000) return 0;
    lastLiveScan = now;
    const { cur, key } = getScope();
    loadMem(key);
    const live = extractFromLivePage();
    const added = live.length ? add(cur, live) : 0;
    if (added) L.onData?.();
    return added;
  };

  // Page courante + voisines non encore mémorisées
  const sync = async () => {
    if (running) return;
    running = true;
    try {
      const { cur, scopeUrl, key } = getScope();
      loadMem(key);

      const live = extractFromLivePage();
      if (live.length) {
        add(cur, live);
        console.log(`[Linted] page ${cur}: ${live.length} articles (lus dans la page)`);
      }
      L.onData?.();

      const wanted = [cur - 1, cur + 1].filter((p) => p >= 1 && !mem.pages.includes(p));
      for (const [i, p] of wanted.entries()) {
        const url = new URL(scopeUrl);
        url.searchParams.set("page", p);
        try {
          const r = await fetch(url, { credentials: "include" });
          if (!r.ok) { console.warn(`[Linted] page ${p}: HTTP ${r.status}, non mémorisée`); continue; }
          const list = extractItems(pushesToText(await r.text()));
          add(p, list);
          console.log(`[Linted] page ${p}: ${list.length} articles (requête)`);
          L.onData?.();
        } catch (e) {
          console.warn(`[Linted] page ${p}: échec de la requête`, e);
        }
        if (i < wanted.length - 1) await sleep(DELAY);
      }
      console.log(`[Linted] ${items.size} articles en mémoire, pages : ${[...mem.pages].sort((a, b) => a - b).join(", ")}`);
    } finally {
      running = false;
    }
  };

  L.data = { sync, scanLive };
})();
