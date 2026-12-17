/* Maison Verdelune – console de contrôle (simulation locale d’une administration WooCommerce/Shopify) */
(function () {
  const MV = window.MV, h = MV.esc, eur = MV.eur;

  const SECTIONS = [
    ['tableau-de-bord', 'Tableau de bord'], ['commandes', 'Commandes'], ['produits', 'Produits et stocks'], ['collections', 'Collections'],
    ['livraison', 'Livraison et paiement'], ['promotions', 'Promotions'], ['reglages', 'Réglages généraux'], ['seo', 'SEO'],
    ['extensions', 'Extensions'], ['pages', 'Pages et légal'], ['tests', 'Tests de règles'], ['limites', 'Limites et blocages']
  ];
  const chip = (t, c) => `<span class="chip ${c || ''}">${h(t)}</span>`;
  const ok = (b) => (b ? '<span class="pass">✔ conforme</span>' : '<span class="fail">✘ écart</span>');
  const panel = (title, body) => `<section class="panel"><h2>${title}</h2>${body}</section>`;
  const tbl = (head, rows, numCols) => `<div class="table-wrap"><table class="table"><thead><tr>${head.map((x, i) => `<th class="${(numCols || []).includes(i) ? 'num' : ''}">${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x, i) => `<td class="${(numCols || []).includes(i) ? 'num' : ''}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  MV.views.admin = (section, id) => {
    section = section || 'tableau-de-bord';
    MV.applySeo({ title: 'Console de contrôle | Maison Verdelune', meta: 'Console de contrôle de démonstration.', path: '/admin', robots: 'noindex,nofollow' });
    const fn = A[section] || A['tableau-de-bord'];
    const title = (SECTIONS.find((s) => s[0] === section) || SECTIONS[0])[1];
    return `<div class="adm">
<aside class="adm-side"><a class="brand" href="#/"><i></i>Verdelune · admin</a>
<nav aria-label="Console de contrôle">${SECTIONS.map((s) => `<a href="#/admin/${s[0]}" ${s[0] === section ? 'aria-current="page"' : ''}>${s[1]}</a>`).join('')}<a href="#/">← Retour boutique</a></nav></aside>
<main class="adm-main" id="main"><div class="adm-top"><h1>${title}</h1><span class="adm-flag">Simulation locale · données dans ce navigateur uniquement</span></div>${fn(id)}</main></div>`;
  };

  const A = {};

  /* ---------- Tableau de bord ---------- */
  A['tableau-de-bord'] = () => {
    const o = MV.orders(), n = o.length, ca = o.reduce((a, x) => a + x.total, 0), aov = n ? Math.round(ca / n) : 0;
    const obj = MV.config.objectives, pct = Math.min(100, Math.round((n / obj.orders) * 100));
    return `
<div class="kpis">
  <div class="kpi"><b>${n}</b><span>commande${n > 1 ? 's' : ''} de test (objectif ${obj.orders} sur le mois)</span></div>
  <div class="kpi"><b>${eur(ca)}</b><span>chiffre d’affaires TTC simulé</span></div>
  <div class="kpi"><b>${n ? eur(aov) : '–'}</b><span>panier moyen (objectif ${eur(obj.aov)})</span></div>
  <div class="kpi"><b>${MV.stockOf('coffret-unique')}</b><span>coffrets en stock (15 au départ)</span></div>
</div>
${panel('Objectif du premier mois', `<div class="progress" aria-hidden="true"><i style="width:${pct}%"></i></div><p class="small muted">${n} commande(s) sur ${obj.orders} : ${pct} %. Objectif chiffré : ${obj.orders} × ${eur(obj.aov)} = ${eur(obj.orders * obj.aov)} TTC. Ces valeurs viennent de commandes de test, pas de ventes réelles.</p>`)}
${panel('Accès rapides', `<p><a class="btn btn--primary btn--small" href="#/admin/tests">Lancer les tests de règles</a> <a class="btn btn--ghost btn--small" href="#/admin/commandes">Commandes</a> <a class="btn btn--ghost btn--small" href="#/collections/tous">Voir la boutique</a></p>
<p class="small muted" style="margin:0">Parcours conseillé : coffret → panier → code BIENVENUE10 → commande (carte 4242 4242 4242 4242) → commande enregistrée ici.</p>`)}`;
  };

  /* ---------- Commandes ---------- */
  A['commandes'] = (id) => {
    const orders = MV.orders();
    if (id) {
      const o = orders.find((x) => x.id === id);
      if (!o) return '<p>Commande introuvable.</p><p><a href="#/admin/commandes">Retour</a></p>';
      const s = MV.settings();
      const disc = o.promo ? Math.round((o.subtotal * s.promoPercent) / 100) : 0;
      const shipExp = o.delivery.mode === 'pickup' ? 0 : o.after >= s.freeThreshold ? 0 : s.shippingRate;
      const sum = o.lines.reduce((a, l) => a + l.unit * l.qty, 0);
      const spec = o.lines.length === 1 && o.lines[0].variantId === 'coffret-unique' && o.lines[0].qty === 1 && o.promo && o.delivery.mode === 'ship';
      const rows = [
        ['Total des lignes = sous-total', eur(sum), eur(o.subtotal), sum === o.subtotal],
        ['Réduction BIENVENUE10 (10 %)', eur(disc), eur(o.promo ? o.promo.amount : 0), disc === (o.promo ? o.promo.amount : 0)],
        ['Produits après réduction', eur(o.subtotal - disc), eur(o.after), o.subtotal - disc === o.after],
        ['Livraison (règle seuil sur produits après réduction)', eur(shipExp), eur(o.shipping), shipExp === o.shipping],
        ['Total TTC', eur(o.after + shipExp), eur(o.total), o.after + shipExp === o.total],
        ['TVA 20 % incluse', eur(Math.round(o.total / 6)), eur(o.vat), Math.round(o.total / 6) === o.vat]
      ];
      if (spec) rows.unshift(['Cas du sujet : 39,00 € → −3,90 € → 35,10 € + 4,90 € = 40,00 €', '39,00 € / 3,90 € / 35,10 € / 4,90 € / 40,00 €', [eur(o.subtotal), eur(o.promo.amount), eur(o.after), eur(o.shipping), eur(o.total)].join(' / '), o.subtotal === 3900 && o.promo.amount === 390 && o.after === 3510 && o.shipping === 490 && o.total === 4000]);
      return `<p><a href="#/admin/commandes">← Toutes les commandes</a></p>
${panel('Commande #' + o.id + ' ' + chip(o.status, 'chip--test'), `<dl class="kv"><dt>Date</dt><dd>${MV.date(o.createdAt)}</dd><dt>Client (fictif)</dt><dd>${h(o.customer.first)} ${h(o.customer.last)} · ${h(o.customer.email)}</dd><dt>Livraison</dt><dd>${h(o.delivery.label)}${o.delivery.address ? ' · ' + h(o.delivery.address) : ''}</dd><dt>Paiement</dt><dd>${h(o.payment.label)} ${chip('mode test', 'chip--test')} · réf. ${h(o.payment.ref)}</dd><dt>Poids indicatif</dt><dd>${MV.kg(o.weight)}</dd></dl>`)}
${panel('Articles', tbl(['Produit', 'Variante', 'Qté', 'Prix unitaire', 'Total'], o.lines.map((l) => [h(l.name), h(l.variant), l.qty, eur(l.unit), eur(l.line)]), [2, 3, 4]) +
  `<dl class="kv" style="margin-top:.8rem"><dt>Sous-total</dt><dd>${eur(o.subtotal)}</dd><dt>Réduction</dt><dd>${o.promo ? o.promo.code + ' : −' + eur(o.promo.amount) : 'aucune'}</dd><dt>Produits après réduction</dt><dd>${eur(o.after)}</dd><dt>Livraison</dt><dd>${o.shipping ? eur(o.shipping) : 'gratuite / offerte'}</dd><dt><strong>Total TTC</strong></dt><dd><strong>${eur(o.total)}</strong> (dont TVA 20 % : ${eur(o.vat)})</dd></dl>`)}
${panel('Contrôle de cohérence', tbl(['Vérification', 'Attendu', 'Constaté', 'Résultat'], rows.map((r) => [r[0], r[1], r[2], ok(r[3])])))}
${panel('Effet sur les stocks', tbl(['Variante', 'Avant', 'Après'], o.stockEffects.map((e) => [h(e.label), e.before, e.after]), [1, 2]) + `<p class="small muted" style="margin-top:.6rem">Seule la ligne commandée est décrémentée. Le coffret ne modifie pas le stock de la bougie ni du nettoyant (règle du sujet). Stocks actuels : bougie 300 g = ${MV.stockOf('cedre-figuier-300')}, nettoyant = ${MV.stockOf('nettoyant-500')}, coffret = ${MV.stockOf('coffret-unique')}.</p>`)}
${panel('E-mail de confirmation (simulé)', `<div class="code" style="white-space:pre-wrap">À : ${h(o.email.to)}\nObjet : ${h(o.email.subject)}\n\n${h(o.email.body)}</div>`)}`;
    }
    return panel('Commandes enregistrées', orders.length ? tbl(['Commande', 'Date', 'Client', 'Total TTC', 'Statut', 'Paiement'], orders.map((o) => [`<a href="#/admin/commandes/${o.id}"><strong>#${o.id}</strong></a>`, MV.date(o.createdAt), h(o.customer.first + ' ' + o.customer.last), eur(o.total), chip(o.status, 'chip--test'), h(o.payment.label)]), [3]) : '<p>Aucune commande pour le moment. <a href="#/collections/tous">Réalisez une commande de test</a>.</p>');
  };

  /* ---------- Produits et stocks ---------- */
  A['produits'] = () => {
    const rows = [];
    MV.products.forEach((p) => {
      const cols = MV.collections.filter((c) => !c.builtin && MV.collectionProducts(c).some((x) => x.id === p.id)).map((c) => c.title).join(', ');
      p.variants.forEach((v) => rows.push([h(p.name), h(p.type), h(v.label), h(v.sku), eur(v.price), v.stock, `<strong>${MV.stockOf(v.id)}</strong>`, MV.kg(v.weight), h(cols)]));
    });
    return panel('Catalogue (4 références, 5 variantes)', tbl(['Produit', 'Type', 'Variante', 'SKU', 'Prix TTC', 'Stock initial', 'Stock actuel', 'Poids', 'Collection'], rows, [4, 5, 6, 7])) +
      panel('Coffret « Maison douce » : stock indépendant', `<p>Composition : 1 × Bougie Cèdre &amp; Figuier 300 g + 1 × Nettoyant multi-surfaces 500 ml. Stock propre : <strong>${MV.stockOf('coffret-unique')}</strong> coffret(s) (15 au départ). Aucune décrémentation automatique des stocks des composants : bougie 300 g = ${MV.stockOf('cedre-figuier-300')} (25 au départ), nettoyant = ${MV.stockOf('nettoyant-500')} (60 au départ).</p>`) +
      panel('Fiscalité des prix', '<p>Prix saisis et affichés TTC, TVA 20 % incluse. Les montants HT et de TVA sont calculés au récapitulatif.</p>');
  };

  /* ---------- Collections ---------- */
  A['collections'] = () => {
    const cols = MV.collections;
    const body = cols.map((c) => {
      const got = MV.collectionProducts(c).map((p) => p.id).sort().join(','), exp = c.expected.slice().sort().join(',');
      return panel(h(c.title) + ' ' + chip(c.auto ? 'Automatisée' : 'Manuelle', 'chip--ok') + (c.optional ? ' ' + chip('facultative') : ''),
        `<dl class="kv"><dt>Règle</dt><dd><code>${h(MV.ruleText(c))}</code></dd><dt>Produits inclus</dt><dd>${MV.collectionProducts(c).map((p) => h(p.name)).join(' · ') || '–'}</dd><dt>Attendu</dt><dd>${c.expected.map((id) => h(MV.productById(id).name)).join(' · ')}</dd><dt>Résultat</dt><dd>${ok(got === exp)}</dd><dt>URL</dt><dd><a href="#/collections/${c.slug}">/collections/${c.slug}</a></dd></dl>`);
    }).join('');
    const matrix = tbl(['Produit (type)'].concat(cols.filter((c) => !c.builtin).map((c) => h(c.title))), MV.products.map((p) => [`${h(p.name)} <span class="muted small">(${h(p.type)})</span>`].concat(cols.filter((c) => !c.builtin).map((c) => (MV.collectionProducts(c).some((x) => x.id === p.id) ? '<span class="pass">✔</span>' : '–')))));
    const parts = body.split('</section>').filter(Boolean).map((x) => x + '</section>');
    const mp = panel('Matrice produit × collection (chaque produit n’apparaît que dans sa collection)', matrix);
    return parts.slice(0, 2).join('') + mp + parts.slice(2).join('');
  };

  /* ---------- Livraison, paiement, taxes ---------- */
  A['livraison'] = () => {
    const s = MV.settings(), at = MV.config.atelier;
    return `
${panel('Livraison', tbl(['Mode', 'Zone', 'Tarif TTC', 'Condition'], [
      ['Colis suivi', 'France métropolitaine', `<strong>${eur(s.shippingRate)}</strong> par colis`, `Offerte si produits après réduction ≥ ${eur(s.freeThreshold)} (hors livraison)`],
      ['Retrait à l’atelier de Lyon', h(at.line1 + ', ' + at.zip + ' ' + at.city + ' (fictive)'), '<strong>Gratuit</strong>', 'Aucune']
    ]) + `<form class="form" data-settings-form style="margin-top:1rem;max-width:30rem"><div class="row2"><label>Tarif colis suivi (€)<input name="shippingRate" type="number" step="0.10" min="0" value="${(s.shippingRate / 100).toFixed(2)}"></label><label>Seuil de gratuité (€)<input name="freeThreshold" type="number" step="1" min="0" value="${(s.freeThreshold / 100).toFixed(2)}"></label></div><div class="sticky-save"><button class="btn btn--primary btn--small" type="submit">Enregistrer</button><button class="btn btn--ghost btn--small" type="button" data-action="settings-default">Valeurs du cahier des charges</button></div><p class="small muted" data-settings-msg role="status"></p></form>`)}
${panel('Simulateur de la règle de gratuité', `<label class="form" style="max-width:22rem">Montant des produits après réduction (€)<input type="number" step="0.01" min="0" value="35.10" data-ship-sim></label><p data-ship-out role="status" style="margin-top:.6rem"></p>`)}
${panel('Moyens de paiement', tbl(['Moyen', 'Mode', 'Statut', 'Remarque'], [
      ['Carte bancaire', chip('Test', 'chip--test'), chip('Activé (simulé)', 'chip--ok'), 'Cartes de test : 4242 4242 4242 4242 (acceptée), 4000 0000 0000 0002 (refusée). Toute autre carte est bloquée.'],
      ['PayPal', chip('Sandbox', 'chip--test'), chip('Activé (simulé)', 'chip--ok'), 'Fenêtre d’approbation fictive, aucun compte réel.']
    ]) + '<p class="small muted" style="margin:.6rem 0 0">Aucune passerelle réelle n’est connectée : voir « Limites et blocages ».</p>')}
${panel('Taxes', `<dl class="kv"><dt>Taux de TVA</dt><dd>20 %</dd><dt>Prix</dt><dd>Saisis et affichés TTC</dd><dt>Livraison</dt><dd>TTC également</dd><dt>Exemple</dt><dd>40,00 € TTC dont 6,67 € de TVA</dd></dl>`)}`;
  };
  MV.bindShipSim = () => {
    const i = document.querySelector('[data-ship-sim]'), o = document.querySelector('[data-ship-out]'); if (!i || !o) return;
    const f = () => { const s = MV.settings(), c = Math.round(parseFloat(i.value || '0') * 100); const free = c >= s.freeThreshold; o.innerHTML = `Produits après réduction : <strong>${eur(c)}</strong> → livraison <strong>${free ? 'offerte' : eur(s.shippingRate)}</strong> · total ${eur(c + (free ? 0 : s.shippingRate))}`; };
    i.addEventListener('input', f); f();
  };

  /* ---------- Promotions ---------- */
  A['promotions'] = () => {
    const s = MV.settings(), used = MV.orders().filter((o) => o.promo).length;
    return panel('Codes promotionnels', tbl(['Code', 'Avantage', 'Condition', 'Statut', 'Utilisations'], [[`<strong>${h(MV.config.promo.code)}</strong>`, `−${s.promoPercent} % sur le montant des produits`, 'Première commande (contrôlée par e-mail)', s.promoActive ? chip('Actif', 'chip--ok') : chip('Inactif', 'chip--no'), used]]) +
      `<form class="form" data-settings-form style="margin-top:1rem;max-width:26rem"><label>Pourcentage de réduction<input name="promoPercent" type="number" min="0" max="100" value="${s.promoPercent}"></label><label class="switch"><input type="checkbox" name="promoActive" ${s.promoActive ? 'checked' : ''} style="width:1.2rem;height:1.2rem;min-height:0"> Code actif</label><div class="sticky-save"><button class="btn btn--primary btn--small" type="submit">Enregistrer</button><button class="btn btn--ghost btn--small" type="button" data-action="settings-default">Valeurs du cahier des charges</button></div><p class="small muted" data-settings-msg role="status"></p></form>`) +
      panel('Vérification sur la commande du sujet', `<p>Coffret 39,00 € − 10 % = <strong>35,10 €</strong> (réduction 3,90 €) + livraison 4,90 € (seuil de 50 € non atteint) = <strong>40,00 € TTC</strong>.</p>`);
  };

  /* ---------- Réglages généraux ---------- */
  A['reglages'] = () => {
    const c = MV.config, at = c.atelier;
    return panel('Boutique', `<dl class="kv"><dt>Nom</dt><dd>${h(c.shopName)}</dd><dt>Langue</dt><dd>Français (fr-FR) ${ok(c.locale === 'fr-FR')}</dd><dt>Devise</dt><dd>Euro (EUR, €) ${ok(c.currency === 'EUR')}</dd><dt>E-mail de contact</dt><dd>${h(c.contact.email)} <span class="muted">(fictif)</span></dd><dt>Domaine</dt><dd>${h(c.baseUrl)} <span class="muted">(fictif)</span></dd></dl>`) +
      panel('Adresse de retrait', `<dl class="kv"><dt>Lieu</dt><dd>${h(at.name)}</dd><dt>Adresse</dt><dd>${h(at.line1)}, ${at.zip} ${h(at.city)}</dd><dt>Horaires</dt><dd>${h(at.hours)}</dd></dl><p class="small muted">Données fictives, clairement identifiées comme telles.</p>`) +
      panel('Thème', `<dl class="kv"><dt>Vert sauge</dt><dd><span class="dot" style="background:#8FA98B"></span>#8FA98B (fonds, boutons, repères ; jamais en texte sur blanc cassé : 2,33:1)</dd><dt>Blanc cassé</dt><dd><span class="dot" style="background:#F7F4EE;border:1px solid #999"></span>#F7F4EE (fond)</dd><dt>Anthracite</dt><dd><span class="dot" style="background:#2E2E2E"></span>#2E2E2E (texte, boutons : 12,37:1 sur blanc cassé)</dd><dt>Dérivés</dt><dd>#4F6B4B texte accent (5,41:1) · #E3EADF surfaces · #9A3B2F erreurs (6,29:1)</dd><dt>Identité</dt><dd>Nom « Maison Verdelune » en texte, sans logo image</dd></dl>`) +
      panel('Navigation', '<p>Menu principal : Bougies, Entretien, Coffrets, Notre histoire, Livraison et retours, Contact. Pied de page : collections, informations, quatre pages légales, « Gérer mes cookies ».</p>') +
      panel('Remise à zéro', '<p class="small muted">Efface panier, commandes, stocks, réglages et consentement de ce navigateur. Utile avant de refaire la commande de test (numéro #MV1001).</p><button class="btn btn--ghost btn--small" type="button" data-action="reset-demo">Réinitialiser la démonstration</button>');
  };

  /* ---------- SEO ---------- */
  const seoLen = (el, v, min, max) => { const n = v.length; const okk = n >= min && n <= max; return `<span class="counter ${okk ? 'ok' : 'bad'}">${n} / ${max} caractères</span>`; };
  const seoChecks = (s) => {
    const k = MV.norm(s.keyword);
    return [
      ['Mot-clé dans le titre SEO', MV.norm(s.title).indexOf(k) > -1], ['Mot-clé dans la méta-description', MV.norm(s.meta).indexOf(k.split(' ').slice(0, 2).join(' ')) > -1],
      ['Mot-clé (ou ses termes) dans l’URL', k.split(/[\s']/).filter((w) => w.length > 3).some((w) => s.slug.indexOf(w) > -1)], ['Titre de 30 à 60 caractères', s.title.length >= 30 && s.title.length <= 60],
      ['Méta-description de 100 à 155 caractères', s.meta.length >= 100 && s.meta.length <= 155], ['Texte alternatif renseigné', s.alt.length > 10], ['URL en minuscules, sans accent ni espace', /^[a-z0-9-]+$/.test(s.slug)]
    ];
  };
  A['seo'] = (id) => {
    const items = [].concat(MV.products.map((p) => ['product', p.id, p.name, '/produits/']), MV.collections.filter((c) => !c.builtin).map((c) => ['collection', c.id, 'Collection ' + c.title, '/collections/']));
    items.sort((x, y) => (y[1] === 'cedre-figuier' ? 2 : y[1] === 'bougies' ? 1 : 0) - (x[1] === 'cedre-figuier' ? 2 : x[1] === 'bougies' ? 1 : 0));
    if (id) {
      const [kind, key] = id.split(':'); const item = items.find((x) => x[0] === kind && x[1] === key);
      if (!item) return '<p>Page introuvable.</p>';
      const s = MV.seo(kind, key);
      return `<p><a href="#/admin/seo">← Toutes les pages</a></p>
${panel('Réglages SEO : ' + h(item[2]), `<form class="form" data-seo-form data-kind="${kind}" data-key="${key}" style="max-width:42rem">
<label>Mot-clé principal<input name="keyword" value="${h(s.keyword)}"></label>
<label>Balise titre SEO <span data-c="title">${seoLen(0, s.title, 30, 60)}</span><input name="title" value="${h(s.title)}"></label>
<label>Méta-description <span data-c="meta">${seoLen(0, s.meta, 100, 155)}</span><textarea name="meta" rows="3">${h(s.meta)}</textarea></label>
<label>URL (slug)<input name="slug" value="${h(s.slug)}"></label>
<label>Texte alternatif de l’image principale<input name="alt" value="${h(s.alt)}"></label>
<div class="sticky-save"><button class="btn btn--primary btn--small" type="submit">Enregistrer</button><a class="btn btn--ghost btn--small" href="#${item[3]}${s.slug}" target="_blank" rel="noopener">Voir la page</a></div><p class="small muted" data-settings-msg role="status"></p></form>`)}
${panel('Aperçu dans Google', `<div class="serp" data-serp></div>`)}
${panel('Contrôles', `<ul data-checks style="list-style:none;padding:0;margin:0"></ul>`)}`;
    }
    return panel('Pages optimisées (produits et collections)', tbl(['Page', 'Mot-clé principal', 'Titre SEO', 'Méta-description', 'URL', 'Texte alt', 'Contrôles'], items.map(([k, i, label, base]) => {
      const s = MV.seo(k, i), c = seoChecks(s), n = c.filter((x) => x[1]).length;
      return [`<a href="#/admin/seo/${k}:${i}"><strong>${h(label)}</strong></a>`, h(s.keyword), h(s.title) + ` <span class="counter">(${s.title.length} car.)</span>`, h(s.meta) + ` <span class="counter">(${s.meta.length} car.)</span>`, `<code>${base}${h(s.slug)}</code>`, h(s.alt), `<span class="${n === c.length ? 'pass' : 'fail'}">${n}/${c.length}</span>`];
    }))) + panel('Page d’accueil', `<p class="small"><strong>Titre :</strong> ${h(MV.homeSeo.title)} (${MV.homeSeo.title.length} car.)<br><strong>Méta :</strong> ${h(MV.homeSeo.meta)} (${MV.homeSeo.meta.length} car.)</p>`) +
      panel('Rendu technique', '<p class="small">À chaque page, la boutique met à jour la balise title, la méta-description, l’URL canonique (domaine fictif), les balises Open Graph et, pour les produits, les données structurées schema.org Product (JSON-LD). Panier, commande, console et la liste « Toute la boutique » sont en noindex.</p>');
  };
  MV.bindSeoForm = () => {
    const form = document.querySelector('[data-seo-form]'); if (!form) return;
    const upd = () => {
      const s = Object.fromEntries(new FormData(form)); const base = form.dataset.kind === 'product' ? '/produits/' : '/collections/';
      document.querySelector('[data-c=title]').innerHTML = seoLen(0, s.title, 30, 60); document.querySelector('[data-c=meta]').innerHTML = seoLen(0, s.meta, 100, 155);
      document.querySelector('[data-serp]').innerHTML = `<div class="u">${h(MV.config.baseUrl + base + s.slug)}</div><div class="t">${h(s.title)}</div><div class="m">${h(s.meta)}</div>`;
      document.querySelector('[data-checks]').innerHTML = seoChecks(s).map((c) => `<li><span class="dot ${c[1] ? 'g' : 'r'}"></span>${h(c[0])} : ${c[1] ? '<span class="pass">oui</span>' : '<span class="fail">non</span>'}</li>`).join('');
    };
    form.addEventListener('input', upd); upd();
  };

  /* ---------- Extensions ---------- */
  A['extensions'] = () => {
    const c = MV.consent.get(), log = MV.store.get('consentlog', []);
    return `<p class="notice notice--warn">${h(MV.extensionsNote)}</p>` +
      MV.extensions.map((e) => panel(h(e.kind) + ' : ' + h(e.name) + ' ' + chip('simulé, non installé', 'chip--test'), `<ul style="padding-left:1.1rem">${e.lines.map((l) => `<li><strong>${l[0]} :</strong> ${h(l[1])}</li>`).join('')}</ul><p class="small muted"><strong>Équivalent simulé :</strong> ${h(e.sim)}<br>${h(e.check)}</p>`)).join('') +
      panel('Contrôle du dispositif de consentement (simulation)', `<dl class="kv"><dt>Choix enregistré</dt><dd>${c ? `Mesure d’audience : <strong>${c.analytics ? 'acceptée' : 'refusée'}</strong> · Marketing : <strong>${c.marketing ? 'accepté' : 'refusé'}</strong> · ${MV.date(c.date)}` : 'Aucun choix : le bandeau est affiché, rien n’est chargé.'}</dd><dt>Script de mesure (simulé)</dt><dd>${c && c.analytics ? chip('chargé', 'chip--ok') : chip('non chargé', 'chip--no')}</dd></dl>
<p style="margin-top:.8rem"><button class="btn btn--ghost btn--small" type="button" data-action="open-cookies">Rouvrir le bandeau</button></p>
${log.length ? tbl(['Date', 'Mesure d’audience', 'Marketing'], log.map((l) => [MV.date(l.at), l.analytics ? 'oui' : 'non', l.marketing ? 'oui' : 'non'])) : ''}
<p class="small muted">Limite : le blocage est simulé dans la page ; il ne remplace pas un scan réel des cookies.</p>`);
  };

  /* ---------- Pages ---------- */
  A['pages'] = () =>
    panel('Pages créées', tbl(['Page', 'Type', 'URL', 'Dans le pied de page', 'Statut', 'Points à valider'], MV.pages.map((p) => [`<a href="#/pages/${p.slug}"><strong>${h(p.title)}</strong></a>`, p.group === 'legal' ? 'Légale' : 'Information', `<code>/pages/${p.slug}</code>`, document.querySelector('.site-footer a[href="#/pages/' + p.slug + '"]') ? '<span class="pass">✔</span>' : '–', chip(p.group === 'legal' ? 'Fictive, non validée' : 'Publiée (fictive)', 'chip--test'), p.missing ? p.missing.length : '–']))) +
    MV.pages.filter((p) => p.missing).map((p) => panel('À fournir ou valider : ' + h(p.title), `<ul>${p.missing.map((m) => `<li>${h(m)}</li>`).join('')}</ul>`)).join('');

  /* ---------- Tests ---------- */
  A['tests'] = () => {
    const r = MV.runTests(), okN = r.filter((x) => x.pass).length, groups = [...new Set(r.map((x) => x.group))];
    return `<p class="kpi" style="max-width:26rem"><b class="${okN === r.length ? 'pass' : 'fail'}" data-test-summary>${okN} / ${r.length}</b><span>vérifications réussies (calculées sur la configuration actuelle)</span></p>
<p><button class="btn btn--ghost btn--small" type="button" data-action="rerun">Relancer les tests</button></p>` +
      groups.map((g) => panel(g, tbl(['Vérification', 'Attendu', 'Constaté', ''], r.filter((x) => x.group === g).map((x) => [h(x.name), h(x.expected), h(x.got), x.pass ? '<span class="pass">✔</span>' : '<span class="fail">✘</span>']))) ).join('');
  };

  /* ---------- Limites ---------- */
  A['limites'] = () => panel('Blocages et limites à documenter dans le dossier', tbl(['Sujet', 'Détail'], MV.limits.map((l) => [`<strong>${h(l[0])}</strong>`, h(l[1])]))) +
    panel('Déclaration d’utilisation de l’IA', `<p><strong>Outil :</strong> ${h(MV.aiDeclaration.tool)}<br><strong>Nature de l’aide :</strong> ${h(MV.aiDeclaration.help)}<br>${h(MV.aiDeclaration.resp)}</p>`);
})();
