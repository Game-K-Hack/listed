// ==UserScript==
// @name         Listed
// @namespace    https://github.com/Game-K-Hack/listed
// @version      1.0.1
// @description  Vue liste détaillée, surlignage des mots de recherche pour Vinted.
// @author       Harlock
// @match        https://www.vinted.fr/catalog*
// @match        https://www.vinted.fr/brand/*
// @icon         https://raw.githubusercontent.com/Game-K-Hack/listed/master/icon.png
// @homepageURL  https://github.com/Game-K-Hack/listed
// @supportURL   https://github.com/Game-K-Hack/listed/issues
// @downloadURL  https://raw.githubusercontent.com/Game-K-Hack/listed/master/userscript/listed.user.js
// @updateURL    https://raw.githubusercontent.com/Game-K-Hack/listed/master/userscript/listed.user.js
// @run-at       document-idle
// @grant        none
// @license      MIT
// ==/UserScript==

// Fichier généré par scripts/build-userscript.mjs — ne pas modifier à la main.
(() => {
  "use strict";
  if (globalThis.Listed) return; // déjà chargé

  // ---------- Styles ----------
  const style = document.createElement("style");
  style.id = "listed-style";
  style.textContent = "/* ---------- Basculement liste / grille ---------- */\nhtml[data-vinted-view=\"list\"] [data-vinted-list-container=\"1\"] { display: flex !important; flex-direction: column !important; gap: 12px !important; grid-template-columns: none !important; }\nhtml[data-vinted-view=\"list\"] [data-vinted-list-container=\"1\"] > [data-vinted-row-id] { width: 100% !important; max-width: 100% !important; flex: 0 0 auto !important; }\nhtml[data-vinted-view=\"list\"] [data-vinted-done] { display: none !important; }\nhtml:not([data-vinted-view=\"list\"]) [data-vinted-row-id] { display: none !important; }\n\n/* ---------- Ligne ---------- */\n.vinted-row { display: flex; align-items: stretch; gap: 18px; padding: 12px; width: 100%; box-sizing: border-box; background: #fff; border: 1px solid #e1e6e6; border-radius: 12px; color: #15191a; font-family: system-ui, -apple-system, sans-serif; text-decoration: none; transition: border-color .15s ease, box-shadow .15s ease; }\n.vinted-row:hover { border-color: #007782; box-shadow: 0 4px 16px rgba(0, 119, 130, .10); text-decoration: none; }\n\n.vinted-row__media { flex-shrink: 0; height: 250px; display: flex; align-items: center; justify-content: center; border-radius: 8px; overflow: hidden; }\n.vinted-row__img { height: 250px; width: auto; display: block; object-fit: contain; }\n\n.vinted-row__body { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 10px; padding: 4px 0; }\n.vinted-row__header { display: flex; flex-direction: column; gap: 6px; }\n.vinted-row__brand { display: inline-flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; color: #007782; text-transform: uppercase; letter-spacing: .02em; }\n.vinted-row__title { font-size: 17px; font-weight: 600; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.vinted-row__subtitle { font-size: 14px; color: #4d5657; }\n.vinted-row__desc { font-size: 13px; line-height: 1.4; color: #6b7475; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n\n.vinted-row__tags { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }\n.vinted-row__chip { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: #edf2f2; font-size: 12px; }\n.vinted-row__chip--pro { background: #e0f2f3; color: #004654; font-weight: 600; }\n.vinted-row__chip--boost { background: #fff3d6; color: #7a5200; font-weight: 600; }\n\n.vinted-row__footer { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; padding-top: 8px; border-top: 1px solid #eef1f1; font-size: 12px; color: #6b7475; }\n.vinted-row__meta-item { display: inline-flex; align-items: center; gap: 4px; }\n\n.vinted-row__aside { flex: 0 0 210px; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end; padding: 4px 0 4px 16px; border-left: 1px solid #eef1f1; text-align: right; }\n.vinted-row__like { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 999px; border: 1px solid #d0d7d7; background: #fff; color: #4d5657; font-size: 13px; font-weight: 600; cursor: pointer; transition: all .15s ease; }\n.vinted-row__like:hover { border-color: #d93025; color: #d93025; }\n.vinted-row__like.is-active { border-color: #d93025; background: #fdecec; color: #d93025; }\n\n.vinted-row__pricing { display: flex; flex-direction: column; gap: 3px; }\n.vinted-row__price { font-size: 22px; font-weight: 700; line-height: 1.1; color: #007782; }\n.vinted-row__total { display: inline-flex; align-items: center; justify-content: flex-end; gap: 4px; font-size: 13px; font-weight: 600; }\n.vinted-row__fee { font-size: 12px; color: #6b7475; }\n\n.vinted-row__cta { display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 8px; background: #007782; color: #fff; font-size: 13px; font-weight: 600; }\n.vinted-row:hover .vinted-row__cta { background: #005f68; }\n\n/* ---------- Ajustements du site ---------- */\n.web_ui__Card__card.web_ui__Card__overflowAuto { margin-top: 12px; width: 100%; padding: 7px; margin-left: -8px; }\n.web_ui__Pagination__item.web_ui__Pagination__is-active, .web_ui__Pagination__item:focus-within, .web_ui__Pagination__next.web_ui__Pagination__is-active, .web_ui__Pagination__next:focus-within, .web_ui__Pagination__option-item.web_ui__Pagination__is-active, .web_ui__Pagination__option-item:focus-within, .web_ui__Pagination__prev.web_ui__Pagination__is-active, .web_ui__Pagination__prev:focus-within { border-radius: 8px; background-color: rgba(var(--greyscale-level-1), .05); }\n.web_ui__Pagination__item:hover, .web_ui__Pagination__next:hover, .web_ui__Pagination__option-item:hover, .web_ui__Pagination__prev:hover { background-color: rgba(var(--greyscale-level-1), .08); border-radius: 8px; }\n\n/* ---------- Boutons de la barre (surligneur + vue) ---------- */\n#vinted-highlighter-btn, #vinted-view-toggle-btn { display: inline-flex; align-items: center; justify-content: center; margin-right: 8px; padding: 4px; border: 0; border-radius: 8px; background: transparent; color: #6b7475; cursor: pointer; transition: background .15s ease, color .15s ease; }\n#vinted-highlighter-btn { margin-left: auto; }\n#vinted-highlighter-btn:hover, #vinted-view-toggle-btn:hover { background: #edf2f2; color: #15191a; }\n#vinted-highlighter-btn[aria-pressed=\"true\"] { background: #fff3a8; color: #15191a; }\nmark.vinted-hl { background: #ffe94d; color: inherit; padding: 0 1px; border-radius: 3px; }";
  document.head.appendChild(style);

  // ---------- content/core.js ----------
  // Espace de noms partagé entre les scripts de contenu + petits utilitaires.
  (() => {
    const L = (globalThis.Listed = {});

    L.ATTR = {
      row: "data-vinted-row-id",
      grid: "data-vinted-list-container",
      done: "data-vinted-done",
    };
    L.TARGET_TESTID = "search_results_ranking_link--pressable-button";
    L.ROW_SELECTOR = `[${L.ATTR.row}], [data-testid="grid-item"]`;

    L.getTarget = () => document.querySelector(`[data-testid="${L.TARGET_TESTID}"]`);

    const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    L.escapeHtml = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

    L.debounce = (fn, ms) => {
      let t;
      return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
    };

    // Stockage d'onglet tolérant aux erreurs (quota, mode privé…)
    L.session = {
      get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
      set: (k, v) => { try { sessionStorage.setItem(k, v); return true; } catch { return false; } },
    };

    // Icône SVG « stroke » 24x24
    L.svg = (size, body, { fill = "none", strokeWidth = 2, cap = "round" } = {}) =>
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="${cap}" stroke-linejoin="round">${body}</svg>`;
  })();

  // ---------- content/data.js ----------
  // Extraction des articles depuis les données Next.js (self.__next_f) de la page
  // courante et des pages voisines (précédente / suivante).
  (() => {
    const L = globalThis.Listed;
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
        console.warn("[Listed] sessionStorage plein : les données restent en mémoire mais ne survivront pas au F5");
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
          console.log(`[Listed] page ${cur}: ${live.length} articles (lus dans la page)`);
        }
        L.onData?.();

        const wanted = [cur - 1, cur + 1].filter((p) => p >= 1 && !mem.pages.includes(p));
        for (const [i, p] of wanted.entries()) {
          const url = new URL(scopeUrl);
          url.searchParams.set("page", p);
          try {
            const r = await fetch(url, { credentials: "include" });
            if (!r.ok) { console.warn(`[Listed] page ${p}: HTTP ${r.status}, non mémorisée`); continue; }
            const list = extractItems(pushesToText(await r.text()));
            add(p, list);
            console.log(`[Listed] page ${p}: ${list.length} articles (requête)`);
            L.onData?.();
          } catch (e) {
            console.warn(`[Listed] page ${p}: échec de la requête`, e);
          }
          if (i < wanted.length - 1) await sleep(DELAY);
        }
        console.log(`[Listed] ${items.size} articles en mémoire, pages : ${[...mem.pages].sort((a, b) => a - b).join(", ")}`);
      } finally {
        running = false;
      }
    };

    L.data = { sync, scanLive };
  })();

  // ---------- content/rows.js ----------
  // Vue liste : une ligne détaillée est insérée devant chaque carte du site (les cartes
  // d'origine sont seulement masquées, jamais modifiées).
  (() => {
    const L = globalThis.Listed;
    const { ATTR, escapeHtml: esc, svg } = L;
    const FULL_ROW = '[class*="--full-row"]';
    const CARD_SELECTOR = `[data-testid="grid-item"]:not(${FULL_ROW})`;

    // ---------- Icônes ----------
    const HEART = `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>`;
    const ICONS = {
      heart: svg(16, HEART),
      heartFilled: svg(16, HEART, { fill: "currentColor" }),
      user: svg(14, `<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`),
      tag: svg(14, `<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>`),
      zap: svg(13, `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`),
      briefcase: svg(13, `<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`),
      shield: svg(13, `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>`),
      hash: svg(13, `<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>`),
      layers: svg(13, `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`),
      arrowRight: svg(15, `<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>`),
    };

    // ---------- Données d'une ligne ----------
    // Accepte { amount, currencyCode } (productItem) et { amount, currency_code } (pricingDto)
    const formatMoney = (money) => {
      if (!money || money.amount == null) return "";
      const c = money.currencyCode || money.currency_code || "";
      return `${Number(money.amount).toFixed(2).replace(".", ",")} ${c === "EUR" ? "€" : c}`.trim();
    };

    const readEntry = (id, href, entry, card) => {
      const p = entry?.productItem ?? {};
      const pricing = entry?.pricingDto ?? {};
      const tracking = entry?.catalogTracking ?? {};
      const box = p.itemBox ?? {};
      const mainPhoto = p.photos?.find((ph) => ph.isMain) ?? p.photos?.[0];
      const sellerId = p.user?.id ?? tracking.ownerId;

      return {
        url: p.url || href,
        img:
          mainPhoto?.thumbnails?.find((t) => t.type === "thumb310x430")?.url ||
          p.thumbnailUrl ||
          mainPhoto?.url ||
          card?.querySelector("img")?.src ||
          "",
        bg: p.dominantColor || "#f2f4f5",
        brand: box.firstLine || "",
        title: p.title || card?.querySelector('a[href*="/items/"]')?.getAttribute("title") || `Article #${id}`,
        subtitle: box.secondLine || "",
        description: box.accessibilityLabel || "",
        price: formatMoney(p.price),
        fee: formatMoney(p.serviceFee) || formatMoney(pricing.buyer_protection?.final_price),
        total: formatMoney(p.totalItemPrice) || formatMoney(pricing.total_price),
        seller: sellerId ? `Vendeur #${sellerId}` : "",
        isPro: Boolean(p.user?.isBusiness),
        isBoost: Boolean(p.isPromoted),
        favs: Number(p.favouriteCount ?? 0),
        isFav: Boolean(p.isFavourite),
        source: tracking.contentSource || "",
        score: tracking.searchScore != null ? Number(tracking.searchScore).toFixed(3) : "",
      };
    };

    // ---------- Rendu ----------
    const likeContent = (active, count) =>
      `${active ? ICONS.heartFilled : ICONS.heart}<span class="vinted-row__like-count">${count}</span>`;

    const chip = (icon, text, cls = "") =>
      `<span class="vinted-row__chip ${cls}">${icon}<span>${esc(text)}</span></span>`;
    const meta = (icon, text) =>
      `<span class="vinted-row__meta-item">${icon}<span>${esc(text)}</span></span>`;

    const createRow = (id, href, entry, card) => {
      const d = readEntry(id, href, entry, card);
      const wrapper = document.createElement("div");
      wrapper.setAttribute(ATTR.row, id);
      if (!entry) wrapper.dataset.noData = "1";

      wrapper.innerHTML = `
        <a class="vinted-row" href="${esc(d.url)}">
          <div class="vinted-row__media" style="background:${esc(d.bg)}">
            <img class="vinted-row__img" src="${esc(d.img)}" alt="${esc(d.title)}" loading="lazy" />
          </div>

          <div class="vinted-row__body">
            <div class="vinted-row__header">
              ${d.brand && d.brand !== d.title ? `<div class="vinted-row__brand">${ICONS.tag}<span>${esc(d.brand)}</span></div>` : ""}
              <div class="vinted-row__title">${esc(d.title)}</div>
              ${d.subtitle ? `<div class="vinted-row__subtitle">${esc(d.subtitle)}</div>` : ""}
              ${d.description && d.description !== d.title ? `<div class="vinted-row__desc">${esc(d.description)}</div>` : ""}
            </div>

            <div class="vinted-row__tags">
              ${d.seller ? chip(ICONS.user, d.seller) : ""}
              ${d.isPro ? chip(ICONS.briefcase, "PRO", "vinted-row__chip--pro") : ""}
              ${d.isBoost ? chip(ICONS.zap, "Boosté", "vinted-row__chip--boost") : ""}
            </div>

            <div class="vinted-row__footer">
              ${meta(ICONS.hash, `ID ${id}`)}
              ${d.source ? meta(ICONS.layers, d.source) : ""}
              ${d.score ? meta(ICONS.hash, `Score ${d.score}`) : ""}
            </div>
          </div>

          <div class="vinted-row__aside">
            <button type="button" class="vinted-row__like ${d.isFav ? "is-active" : ""}"
                    aria-label="Ajouter aux favoris" aria-pressed="${d.isFav}" data-count="${d.favs}">
              ${likeContent(d.isFav, d.favs)}
            </button>

            <div class="vinted-row__pricing">
              ${d.price ? `<span class="vinted-row__price">${esc(d.price)}</span>` : ""}
              ${d.total ? `<span class="vinted-row__total">${ICONS.shield}<span>${esc(d.total)} incl.</span></span>` : ""}
              ${d.fee ? `<span class="vinted-row__fee">Frais protection : ${esc(d.fee)}</span>` : ""}
            </div>

            <span class="vinted-row__cta"><span>Voir l'article</span>${ICONS.arrowRight}</span>
          </div>
        </a>
      `;
      return wrapper;
    };

    // Like local (n'envoie rien à Vinted) — un seul écouteur pour toutes les lignes
    document.addEventListener(
      "click",
      (e) => {
        const like = e.target.closest?.(".vinted-row__like");
        if (!like) return;
        e.preventDefault();
        e.stopPropagation();
        const active = like.classList.toggle("is-active");
        const count = Math.max(0, Number(like.dataset.count) + (active ? 1 : -1));
        like.dataset.count = String(count);
        like.setAttribute("aria-pressed", String(active));
        like.innerHTML = likeContent(active, count);
      },
      true
    );

    // ---------- Synchronisation avec les cartes du site ----------
    const cardId = (card) =>
      card.querySelector('[data-testid^="product-item-id-"]')
        ?.getAttribute("data-testid")
        .match(/^product-item-id-(\d+)$/)?.[1] ||
      card.querySelector('a[href*="/items/"]')?.getAttribute("href")?.match(/\/items\/(\d+)/)?.[1];

    const rowCards = new WeakMap(); // ligne -> carte d'origine

    /** Retourne true si des lignes ont été ajoutées ou retirées. */
    const refresh = () => {
      let changed = false;

      // 1. Retire les lignes dont la carte a disparu, a changé d'article, ou dont les données sont arrivées
      for (const row of document.querySelectorAll(`[${ATTR.row}]`)) {
        const card = rowCards.get(row);
        const id = row.getAttribute(ATTR.row);
        if (
          !card?.isConnected ||
          card.matches(FULL_ROW) ||
          cardId(card) !== id ||
          (row.dataset.noData && L.items.has(id))
        ) {
          card?.removeAttribute(ATTR.done);
          row.remove();
          changed = true;
        }
      }

      // 2. Ajoute une ligne devant chaque carte pas encore traitée
      const cards = document.querySelectorAll(`${CARD_SELECTOR}:not([${ATTR.done}])`);
      if (!cards.length) return changed;
      cards[0].parentElement?.setAttribute(ATTR.grid, "1");

      let lacking = false;
      for (const card of cards) {
        const id = cardId(card);
        if (!id) continue;
        const href = card.querySelector('a[href*="/items/"]')?.getAttribute("href") || "";
        const entry = L.items.get(id);
        if (!entry) lacking = true;
        const row = createRow(id, href, entry, card);
        rowCards.set(row, card);
        card.setAttribute(ATTR.done, "1");
        card.before(row);
        changed = true;
      }

      // Données manquantes (navigation client, flux tardif) : relit la page, au prochain passage les lignes sont refaites
      if (lacking && L.data.scanLive()) changed = true;
      return changed;
    };

    L.rows = { refresh };
  })();

  // ---------- content/highlight.js ----------
  // Surlignage des mots de la recherche dans les lignes / cartes.
  (() => {
    const L = globalThis.Listed;
    const BTN_ID = "vinted-highlighter-btn";
    const MARK_CLASS = "vinted-hl";
    const STORE_KEY = "vintedHighlight";
    // Les infos techniques de la ligne (ID, source, score) ne font pas partie de la recherche
    const SKIP = `script, style, svg, button, input, textarea, [hidden], .vinted-row__footer, mark.${MARK_CLASS}`;

    const ICON = L.svg(
      28,
      `<path d="m16.596 3.161l4.243 4.243l-7.425 7.424l-4.242-4.242Z"/><path d="m9.172 10.586l4.242 4.242l-2.828 1.415l-2.829-2.829Zm-1.061 3.182l2.121 2.121l-1.06 1.061l-3.182-1.061ZM3 21h6.5"/>`,
      { strokeWidth: 1.5, cap: "square" }
    );

    // ---------- Mots de la recherche ----------
    const getSearchWords = () => {
      const raw =
        new URL(location.href).searchParams.get("search_text") ||
        document.querySelector('[data-testid="search-text--input"]')?.value ||
        "";
      return [...new Set(raw.split(/\s+/).filter(Boolean))];
    };

    // Normalisation qui conserve la longueur : minuscules, sans accents
    const fold = (s) => [...s.normalize("NFC")].map((c) => c.normalize("NFD")[0].toLowerCase()[0]).join("");

    // Un nombre cherché ne doit pas être un morceau d'un autre nombre
    // (« 90 » dans « 24,90 », « 11290917094 » ou « 1.90 »).
    const isDigit = (c) => c >= "0" && c <= "9";
    const joinsNumber = (hay, edge, step) => {
      const c = hay[edge];
      return isDigit(c) || ((c === "," || c === ".") && isDigit(hay[edge + step]));
    };
    const isStandalone = (hay, s, e) => !joinsNumber(hay, s - 1, -1) && !joinsNumber(hay, e, 1);

    // Intervalles [début, fin[ des occurrences de tous les mots, fusionnés
    const findRanges = (text, needles) => {
      const hay = fold(text);
      const ranges = [];
      for (const needle of needles) {
        const numeric = /^\d+$/.test(needle);
        for (let i = hay.indexOf(needle); i !== -1; i = hay.indexOf(needle, i + 1)) {
          const end = i + needle.length;
          if (!numeric || isStandalone(hay, i, end)) ranges.push([i, end]);
        }
      }
      ranges.sort((a, b) => a[0] - b[0]);
      const merged = [];
      for (const r of ranges) {
        const last = merged[merged.length - 1];
        if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
        else merged.push([...r]);
      }
      return merged;
    };

    // ---------- Surlignage ----------
    const highlightNode = (node, needles) => {
      const text = node.nodeValue;
      const ranges = findRanges(text, needles);
      if (!ranges.length) return;
      const frag = document.createDocumentFragment();
      let pos = 0;
      for (const [s, e] of ranges) {
        if (s > pos) frag.append(text.slice(pos, s));
        const mark = document.createElement("mark");
        mark.className = MARK_CLASS;
        mark.textContent = text.slice(s, e);
        frag.append(mark);
        pos = e;
      }
      if (pos < text.length) frag.append(text.slice(pos));
      node.replaceWith(frag);
    };

    const clearHighlights = () => {
      const parents = new Set();
      for (const mark of document.querySelectorAll(`mark.${MARK_CLASS}`)) {
        parents.add(mark.parentNode);
        mark.replaceWith(document.createTextNode(mark.textContent));
      }
      parents.forEach((p) => p.normalize());
    };

    const applyHighlights = () => {
      clearHighlights();
      const needles = getSearchWords().map(fold).filter(Boolean);
      if (!needles.length) return;
      const filter = {
        acceptNode: (n) =>
          n.nodeValue.trim() && !n.parentElement.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
      };
      for (const root of document.querySelectorAll(L.ROW_SELECTOR)) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, filter);
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach((n) => highlightNode(n, needles));
      }
    };

    // ---------- Bouton ----------
    let active = L.session.get(STORE_KEY) === "1";

    const setActive = (value) => {
      active = value;
      L.session.set(STORE_KEY, value ? "1" : "0");
      document.getElementById(BTN_ID)?.setAttribute("aria-pressed", String(value));
      update();
    };

    const ensureButton = () => {
      if (document.getElementById(BTN_ID)) return;
      const target = L.getTarget();
      if (!target?.parentElement) return;
      const btn = document.createElement("button");
      btn.id = BTN_ID;
      btn.type = "button";
      btn.title = btn.ariaLabel = "Surligner les mots de la recherche";
      btn.setAttribute("aria-label", btn.title);
      btn.setAttribute("aria-pressed", String(active));
      btn.innerHTML = ICON;
      btn.addEventListener("click", () => setActive(btn.getAttribute("aria-pressed") !== "true"));
      target.parentElement.insertBefore(btn, target);
    };

    const update = () => (active ? applyHighlights() : clearHighlights());

    L.highlight = { BTN_ID, MARK_CLASS, ensureButton, update, findRanges, fold, isActive: () => active };
  })();

  // ---------- content/view-toggle.js ----------
  // Bascule liste / grille.
  (() => {
    const L = globalThis.Listed;
    const BTN_ID = "vinted-view-toggle-btn";
    const STORE_KEY = "vintedViewMode";
    const root = document.documentElement;

    const opts = { strokeWidth: 1.5, cap: "square" };
    const ICON_GRID = L.svg(
      28,
      `<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>`,
      opts
    );
    const ICON_LIST = L.svg(
      28,
      `<rect x="3.5" y="4.5" width="17" height="4"/><rect x="3.5" y="10.5" width="17" height="4"/><rect x="3.5" y="16.5" width="17" height="4"/>`,
      opts
    );

    // Mode mémorisé pour l'onglet, "list" par défaut
    root.dataset.vintedView = L.session.get(STORE_KEY) || "list";

    // Le bouton montre le mode vers lequel on bascule
    const render = (btn) => {
      const isList = root.dataset.vintedView === "list";
      btn.innerHTML = isList ? ICON_GRID : ICON_LIST;
      btn.title = isList ? "Passer en affichage grille" : "Passer en affichage liste";
      btn.setAttribute("aria-label", btn.title);
    };

    const setMode = (mode) => {
      root.dataset.vintedView = mode;
      L.session.set(STORE_KEY, mode);
      const btn = document.getElementById(BTN_ID);
      if (btn) render(btn);
    };

    const ensureButton = () => {
      const target = L.getTarget();
      if (!target?.parentElement) return;
      let btn = document.getElementById(BTN_ID);
      if (!btn) {
        btn = document.createElement("button");
        btn.id = BTN_ID;
        btn.type = "button";
        btn.addEventListener("click", () => setMode(root.dataset.vintedView === "list" ? "grid" : "list"));
        render(btn);
      }
      // À droite du surligneur s'il existe, sinon juste avant « Résultats de recherche »
      const hl = document.getElementById(L.highlight.BTN_ID);
      if (hl && hl.parentElement === target.parentElement) {
        if (hl.nextElementSibling !== btn) hl.after(btn);
      } else if (btn.nextElementSibling !== target || btn.parentElement !== target.parentElement) {
        target.parentElement.insertBefore(btn, target);
      }
    };

    L.viewToggle = { BTN_ID, ensureButton };
  })();

  // ---------- content/main.js ----------
  // Point d'entrée : un seul observateur et un seul cycle de mise à jour pour tous les modules.
  (() => {
    const L = globalThis.Listed;
    const { row: ROW_ATTR } = L.ATTR;
    const OWN = `[${ROW_ATTR}], #${L.highlight.BTN_ID}, #${L.viewToggle.BTN_ID}, mark.${L.highlight.MARK_CLASS}`;

    const tick = () => {
      const rowsChanged = L.rows.refresh();
      L.highlight.ensureButton();
      L.viewToggle.ensureButton();
      // Le surlignage est refait quand des lignes ont changé ou que la recherche a changé
      if (L.highlight.isActive() && (rowsChanged || searchChanged())) L.highlight.update();
    };

    let lastSearch = null;
    const searchChanged = () => {
      const s = new URL(location.href).searchParams.get("search_text");
      const changed = s !== lastSearch;
      lastSearch = s;
      return changed;
    };

    const schedule = L.debounce(tick, 100);
    L.onData = schedule;

    // Ignore les mutations qui viennent de nous (lignes, boutons, <mark>)
    const foreign = (nodes) => [...nodes].some((n) => n.nodeType === 1 && !n.matches(OWN));
    new MutationObserver((mutations) => {
      if (mutations.some((m) => foreign(m.addedNodes) || foreign(m.removedNodes))) schedule();
    }).observe(document.body, { childList: true, subtree: true });

    // Navigation côté client (Next.js) : l'URL change sans rechargement
    let lastHref = location.href;
    setInterval(() => {
      if (location.href === lastHref) return;
      lastHref = location.href;
      L.data.sync();
      schedule();
    }, 500);

    tick();
    L.data.sync();
  })();
})();
