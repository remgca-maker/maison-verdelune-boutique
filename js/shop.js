/* Maison Verdelune – vues de la boutique (accueil, collections, fiches, panier, commande, pages) */
(function () {
  const MV = window.MV, h = MV.esc, eur = MV.eur;
  const ui = (MV.ui = { qty: 1, variant: {}, sort: 'defaut', stockOnly: false, form: {} });

  /* ---------- Illustrations vectorielles (aucun fichier image requis) ---------- */
  const A = '#8FA98B', I = '#F7F4EE', K = '#2E2E2E', T = '#E3EADF';
  const candle = (dx, dy, s) => `<g transform="translate(${dx} ${dy}) scale(${s})"><ellipse cx="100" cy="168" rx="52" ry="7" fill="${K}" opacity=".12"/><rect x="58" y="92" width="84" height="76" rx="12" fill="${A}" stroke="${K}" stroke-width="3"/><rect x="70" y="114" width="60" height="36" rx="4" fill="${I}" stroke="${K}" stroke-width="2"/><text x="100" y="137" text-anchor="middle" font-family="Georgia,serif" font-size="10.5" font-weight="700" fill="${K}">Verdelune</text><rect x="58" y="86" width="84" height="12" rx="6" fill="${I}" stroke="${K}" stroke-width="3"/><path d="M100 86V70" stroke="${K}" stroke-width="3" stroke-linecap="round"/><path d="M100 34C113 51 115 62 100 69C85 62 87 51 100 34Z" fill="${I}" stroke="${K}" stroke-width="3"/></g>`;
  const bottle = (dx, dy, s) => `<g transform="translate(${dx} ${dy}) scale(${s})"><ellipse cx="100" cy="170" rx="46" ry="6" fill="${K}" opacity=".12"/><rect x="66" y="84" width="68" height="86" rx="16" fill="${A}" stroke="${K}" stroke-width="3"/><rect x="74" y="112" width="52" height="38" rx="4" fill="${I}" stroke="${K}" stroke-width="2"/><text x="100" y="128" text-anchor="middle" font-family="Georgia,serif" font-size="8.2" font-weight="700" fill="${K}">Verdelune</text><text x="100" y="142" text-anchor="middle" font-family="system-ui,sans-serif" font-size="7.5" fill="${K}">500 ml</text><rect x="90" y="68" width="20" height="18" fill="${I}" stroke="${K}" stroke-width="3"/><rect x="78" y="50" width="46" height="20" rx="6" fill="${K}"/><path d="M124 56h14v8h-14" fill="${K}"/></g>`;
  const refill = (dx, dy, s) => `<g transform="translate(${dx} ${dy}) scale(${s})"><ellipse cx="100" cy="172" rx="56" ry="6" fill="${K}" opacity=".12"/><path d="M62 70h76l8 98a6 6 0 0 1-6 6H60a6 6 0 0 1-6-6z" fill="${A}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><rect x="88" y="50" width="24" height="22" rx="4" fill="${K}"/><rect x="70" y="100" width="60" height="44" rx="4" fill="${I}" stroke="${K}" stroke-width="2"/><text x="100" y="118" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="700" fill="${K}">Recharge</text><text x="100" y="134" text-anchor="middle" font-family="system-ui,sans-serif" font-size="11" fill="${K}">1 L</text></g>`;
  const box = (dx, dy, s) => `<g transform="translate(${dx} ${dy}) scale(${s})"><ellipse cx="100" cy="172" rx="66" ry="7" fill="${K}" opacity=".12"/><rect x="40" y="100" width="120" height="68" rx="6" fill="${A}" stroke="${K}" stroke-width="3"/><rect x="34" y="84" width="132" height="22" rx="5" fill="${I}" stroke="${K}" stroke-width="3"/><rect x="94" y="84" width="12" height="84" fill="${K}"/><path d="M100 84C86 62 66 66 72 78c4 7 20 6 28 6zM100 84c14-22 34-18 28-6-4 7-20 6-28 6z" fill="${I}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><text x="68" y="140" text-anchor="middle" font-family="Georgia,serif" font-size="9" font-weight="700" fill="${K}">Maison</text><text x="132" y="140" text-anchor="middle" font-family="Georgia,serif" font-size="9" font-weight="700" fill="${K}">douce</text></g>`;
  const ART = {
    candle: candle(0, 0, 1), bottle: bottle(0, 0, 1), refill: refill(0, 0, 1), box: box(0, 0, 1),
    hero: candle(-34, 14, 0.95) + bottle(40, 26, 0.85)
  };
  const svgArt = (kind, label, cls) =>
    `<div class="art ${cls || ''}"><svg ${label ? `role="img" aria-label="${h(label)}"` : 'aria-hidden="true" focusable="false"'} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="${T}"/>${ART[kind]}</svg></div>`;
  MV.photos = MV.photos || {};
  const art = (kind, label, cls) => {
    const ph = MV.photos[kind];
    if (!ph) return svgArt(kind, label, cls);
    return `<div class="art photo ${cls || ''}"><img src="${h(ph.src)}" alt="${h(label || '')}" width="${ph.w}" height="${ph.h}" loading="lazy" decoding="async" style="object-position:${ph.pos || 'center'}"></div>`;
  };
  MV.art = art;

  /* ---------- Briques ---------- */
  const stockTag = (n) => (n <= 0 ? '<span class="tag tag--out">Rupture de stock</span>' : n <= 5 ? `<span class="tag tag--warn">Plus que ${n} en stock</span>` : `<span class="tag">En stock</span>`);
  const priceLabel = (p) => (p.variants.length > 1 ? `<small>à partir de</small> ${eur(MV.fromPrice(p))}` : eur(MV.fromPrice(p)));
  const cardPrice = (p) => (p.variants.length > 1 ? `dès ${eur(MV.fromPrice(p))}` : eur(MV.fromPrice(p)));
  const pcard = (p) => `<a class="pcard" href="#/produits/${p.slug}">${art(p.art, '', '')}<div class="body"><div class="row"><h3>${h(p.name)}</h3><div class="price">${cardPrice(p)}</div></div>${stockTag(MV.totalStock(p))}</div></a>`;
  const heroImg = () => {
    const ph = MV.photos.hero;
    return ph ? `<div class="bg"><img src="${h(ph.src)}" alt="Bougie en pot de verre posée à côté d’une branche d’eucalyptus (photo d’illustration)" width="${ph.w}" height="${ph.h}" fetchpriority="high" decoding="async" style="object-position:${ph.pos2 || ph.pos || 'center'}"></div>` : '';
  };
  const ctile = (href, kind, label, cls, pos) => `<a class="ctile ${cls || ''}" href="${href}">${art(kind, '', '').replace(/object-position:[^"]*/, pos ? 'object-position:' + pos : '$&')}<span class="lbl">${h(label)}</span></a>`;
  const crumbs = (arr) => `<nav class="crumbs wrap" aria-label="Fil d’Ariane">${arr.map((x, i) => (x[1] ? `<a href="${x[1]}">${h(x[0])}</a>` : `<span aria-current="page">${h(x[0])}</span>`)).join(' / ')}</nav>`;
  const shipInfo = () => {
    const s = MV.settings();
    return `Colis suivi en France métropolitaine : ${eur(s.shippingRate)}, offert dès ${eur(s.freeThreshold)} de produits après réduction. Retrait gratuit à l’atelier de Lyon.`;
  };

  /* ---------- Accueil ---------- */
  MV.views = {};
  MV.views.home = () => {
    MV.applySeo({ title: MV.homeSeo.title, meta: MV.homeSeo.meta, path: '/' });
    const s = MV.settings();
    return `
<section class="hero2">${heroImg()}<div class="wrap hero2-in">
  <h1>Bougies et entretien <em>écoresponsables</em></h1>
  <p class="lead">Composition, poids, livraison et retours : tout est écrit sur la fiche, avant de commander.</p>
  <div class="cta"><a class="btn btn--light" href="#/collections/bougies">Voir les bougies</a><a class="btn btn--line-light" href="#/collections/entretien">Voir l’entretien</a></div>
</div></section>
<div class="promo-band"><div class="wrap"><span>Première commande ? Le code <code>${h(MV.config.promo.code)}</code> retire ${s.promoPercent} % sur vos produits.</span><button class="linkbtn" data-action="copy-code" type="button">Copier le code</button></div></div>
<div class="wrap"><div class="reassure" aria-label="Nos engagements">
  <a href="#/pages/livraison"><strong>Livraison ${eur(s.shippingRate)}</strong>Offerte dès ${eur(s.freeThreshold)} de produits</a>
  <a href="#/pages/livraison"><strong>Retrait gratuit</strong>À l’atelier de Lyon</a>
  <a href="#/pages/retours"><strong>Retours expliqués</strong>Démarche et remboursement</a>
  <div><strong>Paiement test</strong>Carte ou PayPal, sans débit réel</div>
</div></div>
<section class="section"><div class="wrap">
  <div class="section-head"><h2>Nos quatre <em>références</em></h2></div>
  <div class="grid">${MV.products.map(pcard).join('')}</div>
</div></section>
<section class="section section--tint"><div class="wrap">
  <div class="section-head"><h2>Parcourir par <em>collection</em></h2></div>
  <div class="ctiles">
    ${ctile('#/collections/bougies', 'candle', 'Bougies', 'ctile--tall')}
    ${ctile('#/collections/entretien', 'bottle', 'Entretien', '', '50% 22%')}
    ${ctile('#/collections/coffrets', 'box', 'Coffrets')}
  </div>
</div></section>
<section class="section promise"><div class="wrap">
  <h2>Notre promesse : <em>tout écrire en clair.</em></h2>
  <p>La composition, le poids, les frais de livraison et les conditions de retour figurent sur chaque fiche. Vous savez ce que vous commandez et ce que vous payez.</p>
  <p class="links"><a href="#/produits/bougie-parfumee-cedre-figuier">Voir une fiche</a><a href="#/pages/livraison">Tarifs et délais</a><a href="#/pages/retours">Politique de retours</a></p>
</div></section>
<section class="section section--tint"><div class="wrap atelier ${MV.photos.atelier ? 'has-photo' : ''}">${MV.photos.atelier ? art('atelier', 'L’atelier de Maison Verdelune à Lyon (photo d’illustration)', '') : ''}<div class="prose" style="padding-bottom:0">
  <h2>L’<em>atelier</em></h2>
  <p>Camille Roussel a lancé Maison Verdelune sur les marchés lyonnais et par Instagram. La boutique en ligne prolonge la même idée : des produits dont on lit la composition, une livraison au prix annoncé et un retrait possible à l’atelier.</p>
  <a class="btn btn--ghost" href="#/pages/a-propos">Notre histoire</a>
</div></div></section>`;
  };

  /* ---------- Collection ---------- */
  MV.views.collection = (slug) => {
    const col = MV.collectionBySlug(slug);
    if (!col) return MV.views.notfound();
    const seo = MV.seo('collection', col.id);
    MV.applySeo({ title: seo.title, meta: seo.meta, path: '/collections/' + seo.slug, robots: col.builtin ? 'noindex,follow' : undefined });
    return `
${crumbs([['Accueil', '#/'], [col.title]])}
<div class="wrap coll-head"><h1>${h(col.title)}</h1><p class="muted">${h(col.intro)}</p></div>
<div class="wrap">
  <nav class="filters" aria-label="Collections">
    ${MV.collections.filter((c) => !c.optional || c.id === col.id || true).map((c) => `<a href="#/collections/${c.slug}" ${c.id === col.id ? 'aria-current="true"' : ''}>${h(c.title)}</a>`).join('')}
  </nav>
  ${MV.collectionProducts(col).length > 2 ? `<div class="toolbar">
    <label class="switch"><input type="checkbox" data-filter="stock" ${ui.stockOnly ? 'checked' : ''} style="width:1.2rem;height:1.2rem;min-height:0"> En stock uniquement</label>
    <label class="switch">Trier <select data-filter="sort" aria-label="Trier les produits"><option value="defaut" ${ui.sort === 'defaut' ? 'selected' : ''}>Sélection</option><option value="asc" ${ui.sort === 'asc' ? 'selected' : ''}>Prix croissant</option><option value="desc" ${ui.sort === 'desc' ? 'selected' : ''}>Prix décroissant</option></select></label>
  </div>` : ''}
  <p class="muted small" data-count role="status"></p>
  <div class="grid ${MV.collectionProducts(col).length < 3 ? 'grid--few' : ''}" data-grid data-col="${col.id}"></div>
</div>`;
  };
  MV.fillGrid = () => {
    const g = document.querySelector('[data-grid]'); if (!g) return;
    const col = MV.collections.find((c) => c.id === g.dataset.col);
    let list = MV.collectionProducts(col);
    if (ui.stockOnly) list = list.filter((p) => MV.totalStock(p) > 0);
    if (ui.sort === 'asc') list = list.slice().sort((a, b) => MV.fromPrice(a) - MV.fromPrice(b));
    if (ui.sort === 'desc') list = list.slice().sort((a, b) => MV.fromPrice(b) - MV.fromPrice(a));
    g.innerHTML = list.map(pcard).join('') || '<p>Aucun produit ne correspond.</p>';
    document.querySelector('[data-count]').textContent = list.length + (list.length > 1 ? ' produits' : ' produit');
  };

  /* ---------- Fiche produit ---------- */
  const selVariant = (p) => p.variants.find((v) => v.id === ui.variant[p.id]) || p.variants[0];
  const pdpDyn = (p) => {
    const v = selVariant(p), stock = MV.stockOf(v.id);
    return `
<div class="pdp-price">${eur(v.price)} <small>TTC, TVA 20 % incluse</small></div>
${p.variants.length > 1 ? `<fieldset class="opts"><legend>Format</legend><div class="pills">${p.variants.map((x) => `<label class="pill"><input type="radio" name="variant" value="${x.id}" ${x.id === v.id ? 'checked' : ''}><span>${h(x.label)} · ${eur(x.price)}</span></label>`).join('')}</div></fieldset>` : ''}
<ul class="facts">
  <li><b>Disponibilité</b><span>${stock > 0 ? `En stock : <strong>${stock}</strong> disponible${stock > 1 ? 's' : ''}` : '<strong>Rupture de stock</strong>'}</span></li>
  <li><b>Poids du colis</b><span>${MV.kg(v.weight)} (poids indicatif)</span></li>
  <li><b>Référence</b><span>${h(v.sku)}</span></li>
</ul>
<div class="buy">
  <div class="qty" role="group" aria-label="Quantité"><button type="button" data-action="pqty" data-d="-1" aria-label="Diminuer la quantité">−</button><span class="n" aria-live="polite">${ui.qty}</span><button type="button" data-action="pqty" data-d="1" aria-label="Augmenter la quantité">+</button></div>
  <button class="btn btn--primary" style="flex:1;min-width:200px" type="button" data-action="add" data-v="${v.id}" ${stock <= 0 ? 'disabled' : ''}>Ajouter au panier</button>
</div>
<p class="muted small" data-addmsg role="status"></p>`;
  };
  MV.refreshPdp = () => {
    const el = document.querySelector('[data-pdp-dyn]'); if (!el) return;
    const p = MV.productBySlug(el.dataset.slug); el.innerHTML = pdpDyn(p);
  };
  MV.views.product = (slug) => {
    const p = MV.productBySlug(slug);
    if (!p) return MV.views.notfound();
    ui.qty = 1;
    const seo = MV.seo('product', p.id);
    const v0 = selVariant(p);
    MV.applySeo({
      title: seo.title, meta: seo.meta, path: '/produits/' + seo.slug,
      jsonld: { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: seo.meta, sku: v0.sku, brand: { '@type': 'Brand', name: 'Maison Verdelune' },
        offers: p.variants.map((v) => ({ '@type': 'Offer', priceCurrency: 'EUR', price: (v.price / 100).toFixed(2), sku: v.sku, availability: MV.stockOf(v.id) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' })) }
    });
    const col = MV.collections.find((c) => !c.builtin && MV.collectionProducts(c).some((x) => x.id === p.id));
    const bundle = p.bundle ? (() => {
      const items = p.bundle.map((b) => { const f = MV.getVariant(b.variantId); return { ...b, f }; });
      const sep = items.reduce((a, b) => a + b.f.variant.price * b.qty, 0);
      return `<div class="bundle"><strong>Contenu du coffret</strong><ul>${items.map((b) => `<li>${b.qty} × <a href="#/produits/${b.f.product.slug}">${h(b.f.product.name)}</a> (${h(b.f.variant.label)})</li>`).join('')}</ul><p class="small" style="margin:0">Achetés séparément : ${eur(sep)}. Avec le coffret : ${eur(p.variants[0].price)}, soit ${eur(sep - p.variants[0].price)} de moins.</p></div>`;
    })() : '';
    return `
${crumbs([['Accueil', '#/'], col ? [col.title, '#/collections/' + col.slug] : ['Boutique', '#/collections/tous'], [p.name]])}
<div class="wrap pdp">
  <div class="gallery">${art(p.art, seo.alt, '')}${MV.photos[p.art] ? '<p class="photo-note">Photo d’illustration, le produit livré peut différer.</p>' : ''}</div>
  <div>
    <p class="eyebrow">${h(p.type)}</p>
    <h1>${h(p.name)}</h1>
    <p class="lead muted">${h(p.short)}</p>
    <div data-pdp-dyn data-slug="${p.slug}">${pdpDyn(p)}</div>
    ${bundle}
    <details class="acc" open><summary>Description</summary><div>${p.description}</div></details>
    <details class="acc"><summary>Composition</summary><div><p>${h(p.composition)}</p>${p.compositionNote ? `<p class="muted small">${h(p.compositionNote)}</p>` : ''}</div></details>
    <details class="acc"><summary>Livraison, retrait et retours</summary><div><p>${shipInfo()}</p><p>Délais indicatifs d’exemple : expédition sous 2 jours ouvrés (fictif).</p><p><a href="#/pages/livraison">Livraison et retrait</a> · <a href="#/pages/retours">Retours et remboursements</a></p></div></details>
  </div>
</div>`;
  };

  /* ---------- Panier ---------- */
  const modeChoice = (mode) => {
    const s = MV.settings();
    return `<fieldset class="opts" style="margin:0"><legend>Mode de livraison</legend><div class="choice">
    <label><input type="radio" name="mode" value="ship" ${mode === 'ship' ? 'checked' : ''}><span><b>Colis suivi, France métropolitaine</b>${eur(s.shippingRate)}, offert dès ${eur(s.freeThreshold)} de produits après réduction</span></label>
    <label><input type="radio" name="mode" value="pickup" ${mode === 'pickup' ? 'checked' : ''}><span><b>Retrait à l’atelier de Lyon</b>Gratuit</span></label></div></fieldset>`;
  };
  MV.summaryHtml = (t, opts) => {
    opts = opts || {};
    const s = MV.settings(), cart = MV.cart.get();
    const pct = Math.min(100, Math.round((t.after / s.freeThreshold) * 100));
    return `
<div class="sum-row"><span>Sous-total produits</span><span>${eur(t.subtotal)}</span></div>
${t.discount ? `<div class="sum-row disc"><span>Réduction ${h(cart.code.toUpperCase())} (−${s.promoPercent} %)</span><span>−${eur(t.discount)}</span></div><div class="sum-row"><span>Produits après réduction</span><span>${eur(t.after)}</span></div>` : ''}
<div class="sum-row"><span>Livraison${t.mode === 'pickup' ? ' (retrait atelier)' : ''}</span><span>${t.shipping ? eur(t.shipping) : t.mode === 'pickup' ? 'Gratuit' : 'Offerte'}</span></div>
${t.mode === 'ship' ? (t.free ? `<p class="msg msg--ok">Livraison offerte : produits après réduction ≥ ${eur(s.freeThreshold)}.</p>` : `<div class="progress" aria-hidden="true"><i style="width:${pct}%"></i></div><p class="msg">Plus que <strong>${eur(t.missingForFree)}</strong> de produits (après réduction) pour la livraison offerte.</p>`) : ''}
<div class="sum-row total"><span>Total TTC</span><span data-total>${eur(t.total)}</span></div>
<div class="sum-row sub"><span>dont TVA 20 %</span><span>${eur(t.vat)}</span></div>
<div class="sum-row sub"><span>Poids indicatif du colis</span><span>${MV.kg(t.weight)}</span></div>`;
  };
  MV.views.cart = () => {
    MV.applySeo({ title: 'Panier | Maison Verdelune', meta: 'Votre panier Maison Verdelune.', path: '/panier', robots: 'noindex,nofollow' });
    const cart = MV.cart.get();
    if (!cart.lines.length) return `<div class="wrap empty"><h1>Votre panier est vide</h1><p>Ajoutez le coffret « Maison douce » ou une bougie pour tester une commande.</p><a class="btn btn--primary" href="#/collections/tous">Voir la boutique</a></div>`;
    const t = MV.cart.totals();
    const promoMsg = cart.code ? (t.promo.valid ? `<p class="msg msg--ok" role="status">Code ${h(cart.code.toUpperCase())} appliqué : −${eur(t.discount)}. ${h(t.promo.message)}</p>` : `<p class="msg msg--err" role="alert">${h(t.promo.message)}</p>`) : '';
    return `
<div class="wrap page-title"><h1>Votre panier</h1></div>
<div class="wrap cart">
  <div>${t.items.map((i) => `
    <div class="line">${art(i.product.art, '', '')}
      <div><h3><a href="#/produits/${i.product.slug}">${h(i.product.name)}</a></h3>
        <div class="muted small">${h(i.variant.label)} · ${eur(i.variant.price)} l’unité · ${MV.kg(i.variant.weight)} · ${MV.stockOf(i.variantId)} en stock</div>
        <div class="row"><div class="qty" role="group" aria-label="Quantité de ${h(i.product.name)}"><button type="button" data-action="cqty" data-v="${i.variantId}" data-d="-1" aria-label="Diminuer">−</button><span class="n">${i.qty}</span><button type="button" data-action="cqty" data-v="${i.variantId}" data-d="1" aria-label="Augmenter">+</button></div>
        <strong>${eur(i.line)}</strong></div>
        <button class="linkbtn" type="button" data-action="remove" data-v="${i.variantId}">Retirer</button></div></div>`).join('')}
  </div>
  <aside class="summary" aria-label="Récapitulatif">
    <h2>Récapitulatif</h2>
    ${modeChoice(cart.mode)}
    <form class="promo-form" data-promo-form><label class="sr-only" for="promo">Code promotionnel</label><input id="promo" name="code" placeholder="Code promo" value="${h(cart.code)}" autocomplete="off"><button class="btn btn--ghost btn--small" type="submit">Appliquer</button></form>
    ${promoMsg}
    <div data-summary>${MV.summaryHtml(t)}</div>
    <a class="btn btn--primary btn--block" style="margin-top:1rem" href="#/commande">Passer la commande (test)</a>
    <p class="muted small" style="margin:.6rem 0 0">Mode démonstration : aucun paiement réel.</p>
  </aside>
</div>`;
  };

  /* ---------- Commande ---------- */
  const fieldErr = (id) => `<span class="field-err" id="${id}-err" role="alert"></span>`;
  MV.views.checkout = () => {
    MV.applySeo({ title: 'Commande | Maison Verdelune', meta: 'Finalisez votre commande de démonstration.', path: '/commande', robots: 'noindex,nofollow' });
    const cart = MV.cart.get();
    if (!cart.lines.length) return `<div class="wrap empty"><h1>Panier vide</h1><p>Ajoutez un produit avant de passer la commande.</p><a class="btn btn--primary" href="#/collections/tous">Voir la boutique</a></div>`;
    const f = ui.form, at = MV.config.atelier;
    const t = MV.cart.totals(f.email);
    return `
<div class="wrap page-title"><h1>Commande</h1><p class="notice notice--warn">Mode test : aucun paiement réel, aucune donnée personnelle réelle. Utilisez le bouton « Remplir avec des données fictives ».</p></div>
<div class="wrap checkout">
  <form data-checkout novalidate>
    <p><button class="btn btn--ghost btn--small" type="button" data-action="fill-demo">Remplir avec des données fictives</button></p>
    <section class="step form"><h2><span class="n">1</span>Contact</h2>
      <label>E-mail<input name="email" type="email" autocomplete="off" inputmode="email" value="${h(f.email || '')}" aria-describedby="email-err" placeholder="exemple@example.com">${fieldErr('email')}</label>
    </section>
    <section class="step form"><h2><span class="n">2</span>Livraison</h2>
      ${modeChoice(cart.mode)}
      <div data-address ${cart.mode === 'pickup' ? 'hidden' : ''} class="form">
        <div class="row2"><label>Prénom<input name="first" autocomplete="off" value="${h(f.first || '')}">${fieldErr('first')}</label><label>Nom<input name="last" autocomplete="off" value="${h(f.last || '')}">${fieldErr('last')}</label></div>
        <label>Adresse<input name="addr" autocomplete="off" value="${h(f.addr || '')}">${fieldErr('addr')}</label>
        <div class="row2"><label>Code postal<input name="zip" inputmode="numeric" maxlength="5" autocomplete="off" value="${h(f.zip || '')}">${fieldErr('zip')}</label><label>Ville<input name="city" autocomplete="off" value="${h(f.city || '')}">${fieldErr('city')}</label></div>
        <label>Pays<select name="country"><option>France métropolitaine</option></select></label>
        <p class="muted small" style="margin:0">Livraison limitée à la France métropolitaine (codes postaux 01 à 95, y compris la Corse).</p>
      </div>
      <div data-pickup ${cart.mode === 'ship' ? 'hidden' : ''} class="notice"><strong>${h(at.name)}</strong><br>${h(at.line1)}, ${h(at.zip)} ${h(at.city)}<br>${h(at.hours)}<div style="margin-top:.8rem" class="form"><div class="row2"><label>Prénom<input name="first2" autocomplete="off" value="${h(f.first || '')}"></label><label>Nom<input name="last2" autocomplete="off" value="${h(f.last || '')}"></label></div></div></div>
    </section>
    <section class="step form"><h2><span class="n">3</span>Paiement (mode test)</h2>
      <div class="choice">
        <label><input type="radio" name="pay" value="card" checked><span><b>Carte bancaire</b>Mode test uniquement</span></label>
        <label><input type="radio" name="pay" value="paypal"><span><b>PayPal</b>Bac à sable simulé, aucun compte réel</span></label>
      </div>
      <div data-card class="form">
        <label>Numéro de carte de test<input name="card" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" value="${h(f.card || '')}">${fieldErr('card')}</label>
        <div class="row2"><label>Expiration (MM/AA)<input name="exp" autocomplete="off" placeholder="12/30" value="${h(f.exp || '')}">${fieldErr('exp')}</label><label>CVC<input name="cvc" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="123" value="${h(f.cvc || '')}">${fieldErr('cvc')}</label></div>
        <p class="testcards">Cartes de test : <code>4242 4242 4242 4242</code> (acceptée), <code>4000 0000 0000 0002</code> (refusée). Toute autre carte est bloquée : ne saisissez jamais une vraie carte.</p>
      </div>
    </section>
    <section class="step form"><h2><span class="n">4</span>Validation</h2>
      <label style="display:flex;gap:.7rem;align-items:flex-start;font-weight:400"><input type="checkbox" name="cgv" style="width:1.25rem;height:1.25rem;min-height:0;margin-top:.2rem"><span>J’ai lu les <a href="#/pages/cgv" target="_blank" rel="noopener">conditions générales de vente</a> et la <a href="#/pages/retours" target="_blank" rel="noopener">politique de retours</a> (contenus fictifs).</span></label>${fieldErr('cgv')}
      <p class="field-err" data-formerr role="alert"></p>
      <button class="btn btn--primary btn--block" type="submit" data-pay-btn>Payer ${eur(t.total)} (test)</button>
    </section>
  </form>
  <aside class="summary" aria-label="Récapitulatif de commande">
    <h2>Votre commande</h2>
    ${t.items.map((i) => `<div class="sum-row"><span>${i.qty} × ${h(i.product.name)} <span class="muted small">(${h(i.variant.label)})</span></span><span>${eur(i.line)}</span></div>`).join('')}
    <hr style="border:0;border-top:1px solid var(--ligne)">
    <form class="promo-form" data-promo-form><label class="sr-only" for="promo2">Code promotionnel</label><input id="promo2" name="code" placeholder="Code promo" value="${h(cart.code)}" autocomplete="off"><button class="btn btn--ghost btn--small" type="submit">Appliquer</button></form>
    <div data-promo-msg></div>
    <div data-summary>${MV.summaryHtml(t)}</div>
  </aside>
</div>`;
  };
  MV.refreshCheckoutSummary = () => {
    const cart = MV.cart.get(); const email = (document.querySelector('[name=email]') || {}).value;
    const t = MV.cart.totals(email);
    const box = document.querySelector('[data-summary]'); if (box) box.innerHTML = MV.summaryHtml(t);
    const m = document.querySelector('[data-promo-msg]');
    if (m) m.innerHTML = cart.code ? (t.promo.valid ? `<p class="msg msg--ok" role="status">Code ${h(cart.code.toUpperCase())} appliqué : −${eur(t.discount)}. ${h(t.promo.message)}</p>` : `<p class="msg msg--err" role="alert">${h(t.promo.message)}</p>`) : '';
    const b = document.querySelector('[data-pay-btn]'); if (b) b.textContent = 'Payer ' + eur(t.total) + ' (test)';
    const a = document.querySelector('[data-address]'), p = document.querySelector('[data-pickup]');
    if (a) a.hidden = cart.mode === 'pickup'; if (p) p.hidden = cart.mode === 'ship';
  };

  /* ---------- Confirmation ---------- */
  MV.views.confirmation = (id) => {
    const o = MV.orders().find((x) => x.id === id);
    MV.applySeo({ title: 'Commande confirmée | Maison Verdelune', meta: 'Confirmation de commande.', path: '/confirmation', robots: 'noindex,nofollow' });
    if (!o) return `<div class="wrap empty"><h1>Commande introuvable</h1><a class="btn btn--primary" href="#/">Retour à l’accueil</a></div>`;
    return `
<div class="wrap page-title"><p class="eyebrow">Commande de test enregistrée</p><h1>Merci ${h(o.customer.first)}, votre commande #${o.id} est confirmée</h1>
<p class="notice notice--ok">Commande de démonstration : aucun débit réel. Numéro : <strong data-order-id>#${o.id}</strong> · ${MV.date(o.createdAt)}</p></div>
<div class="wrap cart">
  <div>
    <div class="table-wrap"><table class="table"><thead><tr><th>Produit</th><th class="num">Qté</th><th class="num">Prix unitaire</th><th class="num">Total</th></tr></thead><tbody>
    ${o.lines.map((l) => `<tr><td>${h(l.name)} <span class="muted small">(${h(l.variant)})</span></td><td class="num">${l.qty}</td><td class="num">${eur(l.unit)}</td><td class="num">${eur(l.line)}</td></tr>`).join('')}
    </tbody></table></div>
    <h2 style="margin-top:1.5rem">Livraison</h2>
    <p>${h(o.delivery.label)}${o.delivery.address ? '<br>' + h(o.delivery.address) : '<br>' + h(MV.config.atelier.line1) + ', ' + MV.config.atelier.zip + ' ' + MV.config.atelier.city + ' (adresse fictive)'}</p>
    <h2>Confirmation par e-mail (simulée)</h2>
    <div class="code" style="white-space:pre-wrap">À : ${h(o.email.to)}\nObjet : ${h(o.email.subject)}\n\n${h(o.email.body)}</div>
  </div>
  <aside class="summary"><h2>Récapitulatif</h2>
    <div class="sum-row"><span>Sous-total produits</span><span>${eur(o.subtotal)}</span></div>
    ${o.promo ? `<div class="sum-row disc"><span>Réduction ${h(o.promo.code)} (−${o.promo.percent} %)</span><span>−${eur(o.promo.amount)}</span></div><div class="sum-row"><span>Produits après réduction</span><span>${eur(o.after)}</span></div>` : ''}
    <div class="sum-row"><span>Livraison</span><span>${o.shipping ? eur(o.shipping) : o.delivery.mode === 'pickup' ? 'Gratuit' : 'Offerte'}</span></div>
    <div class="sum-row total"><span>Total TTC</span><span>${eur(o.total)}</span></div>
    <div class="sum-row sub"><span>dont TVA 20 %</span><span>${eur(o.vat)}</span></div>
    <div class="sum-row sub"><span>Paiement</span><span>${h(o.payment.label)}</span></div>
    <a class="btn btn--primary btn--block" style="margin-top:1rem" href="#/admin/commandes/${o.id}">Voir la commande dans la console</a>
    <a class="btn btn--ghost btn--block" style="margin-top:.6rem" href="#/">Retour à la boutique</a>
  </aside>
</div>`;
  };

  /* ---------- Pages d’information et légales ---------- */
  MV.views.page = (slug) => {
    const p = MV.pages.find((x) => x.slug === slug);
    if (!p) return MV.views.notfound();
    MV.applySeo({ title: p.seoTitle, meta: p.seoMeta, path: '/pages/' + p.slug });
    return `${crumbs([['Accueil', '#/'], [p.title]])}
<div class="wrap page-title"><h1>${h(p.title)}</h1></div>
${slug === 'a-propos' && MV.photos.atelier ? `<div class="wrap page-photo">${art('atelier', 'L’atelier de Maison Verdelune à Lyon (photo d’illustration)', '')}</div>` : ''}
<div class="wrap"><div class="prose">${p.html}
${p.missing ? `<aside class="missing"><h2>Informations manquantes ou à valider avant mise en ligne réelle</h2><ul>${p.missing.map((m) => `<li>${h(m)}</li>`).join('')}</ul></aside>` : ''}</div></div>`;
  };
  MV.views.notfound = () => {
    MV.applySeo({ title: 'Page introuvable | Maison Verdelune', meta: 'Page introuvable.', path: '/404', robots: 'noindex' });
    return `<div class="wrap empty"><h1>Page introuvable</h1><p>Cette page n’existe pas dans la démonstration.</p><a class="btn btn--primary" href="#/">Retour à l’accueil</a></div>`;
  };
})();
