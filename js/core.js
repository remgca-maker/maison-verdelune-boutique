/* Maison Verdelune – cœur métier : stockage, prix, promo, livraison, collections, commandes, tests.
   Aucune donnée ne quitte le navigateur (localStorage). Montants en centimes, TTC. */
(function () {
  const MV = window.MV;

  /* ---------- Stockage ---------- */
  const mem = {};
  MV.store = {
    get(k, d) {
      try { const v = localStorage.getItem('mv_' + k); return v === null ? d : JSON.parse(v); }
      catch (e) { return k in mem ? mem[k] : d; }
    },
    set(k, v) { try { localStorage.setItem('mv_' + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } },
    del(k) { try { localStorage.removeItem('mv_' + k); } catch (e) { delete mem[k]; } },
    clearAll() {
      try { Object.keys(localStorage).filter((k) => k.indexOf('mv_') === 0).forEach((k) => localStorage.removeItem(k)); } catch (e) {}
      Object.keys(mem).forEach((k) => delete mem[k]);
    }
  };
  const S = MV.store;

  /* ---------- Utilitaires ---------- */
  const fmt = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
  MV.eur = (c) => fmt.format(c / 100);
  MV.kg = (w) => (Math.round(w * 100) / 100).toLocaleString('fr-FR') + ' kg';
  MV.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  MV.norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘]/g, "'");
  MV.date = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

  /* ---------- Réglages modifiables (console) ---------- */
  MV.defaults = () => ({
    shippingRate: MV.config.shippingRate,
    freeThreshold: MV.config.freeShippingThreshold,
    promoPercent: MV.config.promo.percent,
    promoActive: MV.config.promo.active
  });
  MV.settings = () => Object.assign(MV.defaults(), S.get('settings', {}));

  /* ---------- Catalogue ---------- */
  MV.productBySlug = (slug) => MV.products.find((p) => p.slug === slug) || MV.products.find((p) => MV.seo('product', p.id).slug === slug);
  MV.collectionBySlug = (slug) => MV.collections.find((c) => c.slug === slug) || MV.collections.find((c) => MV.seo('collection', c.id).slug === slug);
  MV.productById = (id) => MV.products.find((p) => p.id === id);
  MV.getVariant = (vid) => {
    for (const p of MV.products) { const v = p.variants.find((x) => x.id === vid); if (v) return { product: p, variant: v }; }
    return null;
  };
  MV.stockOf = (vid) => { const m = S.get('stock', {}); if (vid in m) return m[vid]; const f = MV.getVariant(vid); return f ? f.variant.stock : 0; };
  MV.fromPrice = (p) => Math.min.apply(null, p.variants.map((v) => v.price));
  MV.totalStock = (p) => p.variants.reduce((a, v) => a + MV.stockOf(v.id), 0);
  MV.seo = (kind, id) => {
    const base = (kind === 'product' ? MV.productById(id) : MV.collections.find((c) => c.id === id)).seo;
    const ov = (S.get('seo', {})[kind + ':' + id]) || {};
    return Object.assign({}, base, ov);
  };
  MV.saveSeo = (kind, id, data) => { const all = S.get('seo', {}); all[kind + ':' + id] = data; S.set('seo', all); };

  /* ---------- Collections automatiques ---------- */
  MV.fieldValue = (p, field) => (field === 'type' ? p.type : field === 'price' ? MV.fromPrice(p) : field === 'title' ? p.name : '');
  MV.condOk = (p, c) => {
    const v = MV.fieldValue(p, c.field);
    if (c.op === 'equals') return MV.norm(v) === MV.norm(c.value);
    if (c.op === 'contains') return MV.norm(v).indexOf(MV.norm(c.value)) > -1;
    if (c.op === 'gt') return v > c.value;
    return false;
  };
  MV.collectionProducts = (col) =>
    MV.products.filter((p) => (col.match === 'all' ? col.conditions.every((c) => MV.condOk(p, c)) : col.conditions.some((c) => MV.condOk(p, c))));
  MV.ruleText = (col) =>
    col.conditions
      .map((c) => ({ type: 'Type de produit', price: 'Prix', title: 'Titre' }[c.field]) + ' ' + ({ equals: 'est égal à', contains: 'contient', gt: 'est supérieur à' }[c.op]) + ' « ' + c.value + ' »')
      .join(col.match === 'all' ? ' ET ' : ' OU ');

  /* ---------- Code promo ---------- */
  MV.orders = () => S.get('orders', []);
  MV.promoCheck = (code, email, orders) => {
    const s = MV.settings();
    const c = String(code || '').trim().toUpperCase();
    if (!c) return { valid: false, state: 'none', message: '' };
    if (c !== MV.config.promo.code) return { valid: false, state: 'unknown', message: 'Ce code n’existe pas. Vérifiez la saisie.' };
    if (!s.promoActive) return { valid: false, state: 'inactive', message: 'Ce code n’est plus actif.' };
    if (MV.config.promo.firstOrderOnly && email) {
      const used = (orders || MV.orders()).some((o) => o.customer.email.toLowerCase() === email.trim().toLowerCase());
      if (used) return { valid: false, state: 'used', message: 'Ce code est réservé à la première commande : une commande existe déjà pour cet e-mail.' };
      return { valid: true, state: 'ok', provisional: false, message: 'Première commande confirmée pour cet e-mail.' };
    }
    return { valid: true, state: 'ok', provisional: true, message: '-' + s.promoPercent + ' % sur vos produits. Valable sur une première commande (vérifié avec votre e-mail à l’étape suivante).' };
  };

  /* ---------- Calcul des totaux : règle de livraison du cahier des charges ----------
     seuil de gratuité = produits APRÈS réduction, hors livraison ; retrait = 0 € */
  MV.price = (lines, opts) => {
    opts = opts || {};
    const s = MV.settings();
    let subtotal = 0, weight = 0, count = 0;
    const items = lines.map((l) => {
      const f = MV.getVariant(l.variantId);
      const line = f.variant.price * l.qty;
      subtotal += line; weight += f.variant.weight * l.qty; count += l.qty;
      return { variantId: l.variantId, qty: l.qty, product: f.product, variant: f.variant, line };
    });
    const promo = MV.promoCheck(opts.code, opts.email, opts.orders);
    const discount = promo.valid ? Math.round((subtotal * s.promoPercent) / 100) : 0;
    const after = subtotal - discount;
    const mode = opts.mode === 'pickup' ? 'pickup' : 'ship';
    const free = after >= s.freeThreshold;
    const shipping = mode === 'pickup' ? 0 : free ? 0 : s.shippingRate;
    const total = after + shipping;
    const vat = Math.round((total * MV.config.vatRate) / (1 + MV.config.vatRate));
    return { items, subtotal, discount, after, mode, free, shipping, total, vat, weight, count, promo, missingForFree: Math.max(0, s.freeThreshold - after), threshold: s.freeThreshold };
  };

  /* ---------- Panier ---------- */
  const emit = () => window.dispatchEvent(new Event('mv:cart'));
  MV.cart = {
    get() { return S.get('cart', { lines: [], code: '', mode: 'ship' }); },
    save(c) { S.set('cart', c); emit(); },
    count() { return this.get().lines.reduce((a, l) => a + l.qty, 0); },
    add(vid, qty) {
      const c = this.get(); const stock = MV.stockOf(vid);
      const line = c.lines.find((l) => l.variantId === vid);
      const want = (line ? line.qty : 0) + qty;
      if (stock <= 0) return { ok: false, msg: 'Ce produit est en rupture de stock.' };
      if (want > stock) { if (line) line.qty = stock; else c.lines.push({ variantId: vid, qty: stock }); this.save(c); return { ok: true, capped: true, msg: 'Quantité limitée au stock disponible (' + stock + ').' }; }
      if (line) line.qty = want; else c.lines.push({ variantId: vid, qty });
      this.save(c); return { ok: true, msg: 'Ajouté au panier.' };
    },
    setQty(vid, qty) {
      const c = this.get(); const stock = MV.stockOf(vid);
      c.lines = c.lines.map((l) => (l.variantId === vid ? { ...l, qty: Math.max(1, Math.min(qty, stock)) } : l));
      this.save(c);
    },
    remove(vid) { const c = this.get(); c.lines = c.lines.filter((l) => l.variantId !== vid); this.save(c); },
    setCode(code) { const c = this.get(); c.code = code; this.save(c); },
    setMode(mode) { const c = this.get(); c.mode = mode; this.save(c); },
    clear() { const c = this.get(); c.lines = []; c.code = ''; this.save(c); },
    totals(email) { const c = this.get(); return MV.price(c.lines, { code: c.code, mode: c.mode, email }); }
  };

  /* ---------- Commande de test ---------- */
  MV.createOrder = (info) => {
    const cart = MV.cart.get();
    const t = MV.price(cart.lines, { code: cart.code, mode: cart.mode, email: info.customer.email });
    const seq = S.get('seq', 1001);
    const id = 'MV' + seq;
    const stock = S.get('stock', {});
    const effects = t.items.map((i) => {
      const before = MV.stockOf(i.variantId);
      stock[i.variantId] = before - i.qty; // seul le produit commandé est décrémenté (le coffret ne touche pas ses composants)
      return { variantId: i.variantId, label: i.product.name + ' – ' + i.variant.label, before, after: before - i.qty };
    });
    const order = {
      id, number: seq, createdAt: new Date().toISOString(),
      status: 'Payée (test)',
      customer: info.customer,
      delivery: { mode: t.mode, label: t.mode === 'pickup' ? 'Retrait à l’atelier de Lyon' : 'Colis suivi, France métropolitaine', address: info.address },
      lines: t.items.map((i) => ({ productId: i.product.id, variantId: i.variantId, name: i.product.name, variant: i.variant.label, qty: i.qty, unit: i.variant.price, line: i.line, weight: i.variant.weight })),
      subtotal: t.subtotal,
      promo: t.discount ? { code: cart.code.trim().toUpperCase(), percent: MV.settings().promoPercent, amount: t.discount } : null,
      after: t.after, shipping: t.shipping, freeShipping: t.mode === 'ship' && t.free, total: t.total, vat: t.vat, weight: t.weight,
      payment: info.payment,
      stockEffects: effects
    };
    order.email = {
      to: info.customer.email,
      subject: 'Confirmation de commande #' + id + ' – Maison Verdelune',
      body:
        'Bonjour ' + info.customer.first + ',\n\nMerci pour votre commande de démonstration #' + id + '.\n\n' +
        order.lines.map((l) => '• ' + l.qty + ' × ' + l.name + ' (' + l.variant + ') : ' + MV.eur(l.line)).join('\n') + '\n\n' +
        'Produits : ' + MV.eur(t.subtotal) + '\n' +
        (t.discount ? 'Réduction ' + order.promo.code + ' : -' + MV.eur(t.discount) + '\nProduits après réduction : ' + MV.eur(t.after) + '\n' : '') +
        'Livraison (' + order.delivery.label + ') : ' + (t.shipping ? MV.eur(t.shipping) : 'offerte / gratuite') + '\n' +
        'Total TTC : ' + MV.eur(t.total) + ' (dont TVA 20 % : ' + MV.eur(t.vat) + ')\n\n' +
        'Paiement : ' + info.payment.label + '. Aucun débit réel n’a eu lieu.\n\nL’équipe Maison Verdelune (démonstration, contenus fictifs)'
    };
    const all = MV.orders(); all.unshift(order);
    S.set('orders', all); S.set('stock', stock); S.set('seq', seq + 1);
    MV.cart.clear();
    return order;
  };

  /* ---------- Consentement cookies ---------- */
  MV.consent = {
    get() { return S.get('consent', null); },
    set(analytics, marketing) {
      const c = { necessary: true, analytics: !!analytics, marketing: !!marketing, date: new Date().toISOString(), version: 1 };
      S.set('consent', c);
      const log = S.get('consentlog', []); log.unshift({ at: c.date, analytics: c.analytics, marketing: c.marketing }); S.set('consentlog', log.slice(0, 20));
      MV.consent.apply(); return c;
    },
    /* Simule le chargement conditionnel d’un script de mesure d’audience : rien ne se charge sans accord. */
    apply() {
      const c = MV.consent.get();
      const on = !!(c && c.analytics);
      window.__mvAnalyticsLoaded = on;
      S.set('analytics_loaded', on);
      return on;
    }
  };

  /* ---------- Tests de règles (affichés dans la console) ---------- */
  MV.expectedInitial = {
    'cedre-figuier-180': { price: 2400, stock: 40, weight: 0.4 },
    'cedre-figuier-300': { price: 3200, stock: 25, weight: 0.6 },
    'nettoyant-500': { price: 990, stock: 60, weight: 0.6 },
    'recharge-1l': { price: 650, stock: 80, weight: 1.1 },
    'coffret-unique': { price: 3900, stock: 15, weight: 1.5 }
  };
  MV.runTests = () => {
    const r = [];
    const add = (group, name, expected, got) => r.push({ group, name, expected: String(expected), got: String(got), pass: String(expected) === String(got) });
    const cfg = MV.config, set = MV.settings();

    add('Réglages', 'Langue de la boutique', 'fr-FR', cfg.locale);
    add('Réglages', 'Devise', 'EUR', cfg.currency);
    add('Réglages', 'TVA (prix TTC)', '20 %', Math.round(cfg.vatRate * 100) + ' %');
    add('Réglages', 'Livraison colis suivi', MV.eur(490), MV.eur(set.shippingRate));
    add('Réglages', 'Seuil de livraison offerte', MV.eur(5000), MV.eur(set.freeThreshold));

    add('Catalogue', 'Nombre de références', 4, MV.products.length);
    Object.keys(MV.expectedInitial).forEach((vid) => {
      const f = MV.getVariant(vid), e = MV.expectedInitial[vid];
      add('Catalogue', f.product.name + ' – ' + f.variant.label + ' : prix', MV.eur(e.price), MV.eur(f.variant.price));
      add('Catalogue', f.product.name + ' – ' + f.variant.label + ' : stock initial', e.stock, f.variant.stock);
      add('Catalogue', f.product.name + ' – ' + f.variant.label + ' : poids', MV.kg(e.weight), MV.kg(f.variant.weight));
    });
    const cof = MV.productById('coffret');
    add('Catalogue', 'Composition du coffret', 'cedre-figuier-300 + nettoyant-500', cof.bundle.map((b) => b.variantId).join(' + '));

    MV.collections.forEach((c) => {
      const got = MV.collectionProducts(c).map((p) => p.id).sort().join(', ');
      add('Collections', c.title + ' (règle : ' + MV.ruleText(c) + ')', c.expected.slice().sort().join(', '), got);
    });

    const one = (vid, qty) => ({ variantId: vid, qty });
    const sc = (name, lines, o, exp) => {
      const t = MV.price(lines, o);
      add('Commande', name, exp, MV.eur(t.total) + ' (produits ' + MV.eur(t.after) + ', livraison ' + (t.shipping ? MV.eur(t.shipping) : 'offerte') + ')');
    };
    const T = (total, after, ship) => MV.eur(total) + ' (produits ' + MV.eur(after) + ', livraison ' + (ship ? MV.eur(ship) : 'offerte') + ')';
    sc('Cas du sujet : 1 coffret + BIENVENUE10', [one('coffret-unique', 1)], { code: 'BIENVENUE10' }, T(4000, 3510, 490));
    sc('Coffret sans code', [one('coffret-unique', 1)], {}, T(4390, 3900, 490));
    sc('Coffret + nettoyant, sans code (48,90 € < 50 €)', [one('coffret-unique', 1), one('nettoyant-500', 1)], {}, T(5380, 4890, 490));
    sc('2 bougies 300 g + code (57,60 € ≥ 50 €)', [one('cedre-figuier-300', 2)], { code: 'BIENVENUE10' }, T(5760, 5760, 0));
    sc('Cas limite : 55,40 € avant code, 49,86 € après → livraison payante', [one('coffret-unique', 1), one('nettoyant-500', 1), one('recharge-1l', 1)], { code: 'BIENVENUE10' }, T(5476, 4986, 490));
    sc('Même panier sans code : 55,40 € ≥ 50 € → livraison offerte', [one('coffret-unique', 1), one('nettoyant-500', 1), one('recharge-1l', 1)], {}, T(5540, 5540, 0));
    sc('Retrait atelier (coffret + code)', [one('coffret-unique', 1)], { code: 'BIENVENUE10', mode: 'pickup' }, T(3510, 3510, 0));
    const tc = MV.price([one('coffret-unique', 1)], { code: 'BIENVENUE10' });
    add('Commande', 'Réduction 10 % du coffret', MV.eur(390), MV.eur(tc.discount));
    add('Commande', 'TVA 20 % incluse dans 40,00 €', MV.eur(667), MV.eur(tc.vat));
    const fake = [{ customer: { email: 'deja.client@example.com' } }];
    add('Promotion', 'Code refusé si une commande existe déjà pour l’e-mail', 'used', MV.promoCheck('BIENVENUE10', 'deja.client@example.com', fake).state);
    add('Promotion', 'Code accepté pour un nouvel e-mail', 'ok', MV.promoCheck('BIENVENUE10', 'nouveau@example.com', fake).state);
    add('Promotion', 'Code inconnu refusé', 'unknown', MV.promoCheck('XXX', '', []).state);

    /* Stock : seule la ligne commandée doit avoir bougé (aucune décrémentation des composants du coffret) */
    const ordered = {};
    MV.orders().forEach((o) => o.lines.forEach((l) => { ordered[l.variantId] = (ordered[l.variantId] || 0) + l.qty; }));
    Object.keys(MV.expectedInitial).forEach((vid) => {
      add('Stocks', 'Stock actuel = stock initial − quantités commandées (' + vid + ')', MV.expectedInitial[vid].stock - (ordered[vid] || 0), MV.stockOf(vid));
    });

    /* SEO */
    const seoItems = [].concat(MV.products.map((p) => ['product', p.id, p.name]), MV.collections.filter((c) => !c.builtin).map((c) => ['collection', c.id, 'Collection ' + c.title]));
    seoItems.forEach(([k, id, label]) => {
      const s = MV.seo(k, id);
      add('SEO', label + ' : titre ≤ 60 car.', 'oui', s.title.length <= 60 ? 'oui' : 'non (' + s.title.length + ')');
      add('SEO', label + ' : méta 100–155 car.', 'oui', s.meta.length >= 100 && s.meta.length <= 155 ? 'oui' : 'non (' + s.meta.length + ')');
      add('SEO', label + ' : mot-clé dans le titre', 'oui', MV.norm(s.title).indexOf(MV.norm(s.keyword)) > -1 ? 'oui' : 'non');
      add('SEO', label + ' : slug propre et texte alt renseigné', 'oui', /^[a-z0-9-]+$/.test(s.slug) && s.alt.length > 10 ? 'oui' : 'non');
    });

    /* Pages légales accessibles depuis le pied de page */
    ['mentions-legales', 'cgv', 'confidentialite', 'retours'].forEach((slug) => {
      const inFooter = document.querySelector('.site-footer a[href="#/pages/' + slug + '"]');
      add('Pages légales', 'Page « ' + slug + ' » existe et est liée dans le pied de page', 'oui', MV.pages.some((p) => p.slug === slug) && inFooter ? 'oui' : 'non');
    });
    return r;
  };

  /* ---------- Remise à zéro de la démo ---------- */
  MV.resetDemo = () => { S.clearAll(); };
})();
