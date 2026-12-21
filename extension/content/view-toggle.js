// Bascule liste / grille.
(() => {
  const L = globalThis.Linted;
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
