// Espace de noms partagé entre les scripts de contenu + petits utilitaires.
(() => {
  const L = (globalThis.Linted = {});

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
