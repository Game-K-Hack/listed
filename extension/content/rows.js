// Vue liste : une ligne détaillée est insérée devant chaque carte du site (les cartes
// d'origine sont seulement masquées, jamais modifiées).
(() => {
  const L = globalThis.Linted;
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
