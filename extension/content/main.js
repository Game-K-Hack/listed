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
