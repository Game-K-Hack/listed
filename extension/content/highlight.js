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
