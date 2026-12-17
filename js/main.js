/* Maison Verdelune – routeur, SEO dynamique, actions, commande de test, bandeau cookies */
(function () {
  const MV = window.MV, h = MV.esc, eur = MV.eur, ui = MV.ui;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- SEO dynamique ---------- */
  function setMeta(sel, attr, val, create) {
    let el = $(sel);
    if (!el && create) { el = document.createElement(create.tag); Object.keys(create.attrs).forEach((k) => el.setAttribute(k, create.attrs[k])); document.head.appendChild(el); }
    if (el) el.setAttribute(attr, val);
  }
  MV.applySeo = (o) => {
    document.title = o.title;
    setMeta('meta[name=description]', 'content', o.meta);
    setMeta('meta[name=robots]', 'content', 'noindex,nofollow');
    const url = MV.config.baseUrl + o.path;
    setMeta('link[rel=canonical]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } });
    setMeta('meta[property="og:title"]', 'content', o.title, { tag: 'meta', attrs: { property: 'og:title' } });
    setMeta('meta[property="og:description"]', 'content', o.meta, { tag: 'meta', attrs: { property: 'og:description' } });
    setMeta('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } });
    let ld = $('#ld-json');
    if (o.jsonld) { if (!ld) { ld = document.createElement('script'); ld.id = 'ld-json'; ld.type = 'application/ld+json'; document.head.appendChild(ld); } ld.textContent = JSON.stringify(o.jsonld); }
    else if (ld) ld.remove();
    MV.lastSeo = { title: o.title, description: o.meta, canonical: url, robots: o.robots || 'index,follow', jsonld: !!o.jsonld };
  };

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, 2600);
  }
  MV.toast = toast;
  const badge = () => { const n = MV.cart.count(); const b = $('[data-cart-count]'); if (b) { b.textContent = n; b.setAttribute('aria-label', n + ' article(s) dans le panier'); } };
  window.addEventListener('mv:cart', badge);

  /* ---------- Routeur ---------- */
  function render() {
    const parts = (location.hash.replace(/^#/, '') || '/').split('/').filter(Boolean);
    const isAdmin = parts[0] === 'admin';
    document.body.classList.toggle('admin-mode', isAdmin);
    let html;
    const V = MV.views;
    if (!parts.length) html = V.home();
    else if (parts[0] === 'collections') html = V.collection(parts[1]);
    else if (parts[0] === 'produits') html = V.product(parts[1]);
    else if (parts[0] === 'panier') html = V.cart();
    else if (parts[0] === 'commande') html = V.checkout();
    else if (parts[0] === 'confirmation') html = V.confirmation(parts[1]);
    else if (parts[0] === 'pages') html = V.page(parts[1]);
    else if (isAdmin) html = V.admin(parts[1], parts[2]);
    else html = V.notfound();
    $('#app').innerHTML = isAdmin ? html : `<main id="main">${html}</main>`;
    if (parts[0] === 'collections') MV.fillGrid();
    if (isAdmin) { MV.bindShipSim(); MV.bindSeoForm(); }
    const here = '#/' + parts.slice(0, 2).join('/');
    $$('.nav a, .mnav a').forEach((a) => { if (a.getAttribute('href') === here || (a.getAttribute('href') === '#/' && !parts.length)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('.mnav').classList.remove('open'); $('[data-action=toggle-menu]').setAttribute('aria-expanded', 'false');
    badge();
    window.scrollTo(0, 0);
    const h1 = $('#app h1'); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  }
  MV.render = render;
  window.addEventListener('hashchange', render);

  /* ---------- Clics ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-action]'); if (!b) return;
    const a = b.dataset.action;
    if (a === 'toggle-menu') { const m = $('.mnav'); const open = m.classList.toggle('open'); b.setAttribute('aria-expanded', String(open)); }
    else if (a === 'copy-code') { try { navigator.clipboard.writeText(MV.config.promo.code); } catch (x) {} toast('Code ' + MV.config.promo.code + ' copié'); }
    else if (a === 'pqty') { const v = MV.productBySlug($('[data-pdp-dyn]').dataset.slug); const vr = v.variants.find((x) => x.id === ($('[name=variant]:checked') || {}).value) || v.variants[0]; ui.qty = Math.max(1, Math.min(Math.max(1, MV.stockOf(vr.id)), ui.qty + Number(b.dataset.d))); MV.refreshPdp(); }
    else if (a === 'add') {
      const r = MV.cart.add(b.dataset.v, ui.qty); MV.refreshPdp();
      const m = $('[data-addmsg]'); if (m) m.innerHTML = h(r.msg) + (r.ok ? ' <a href="#/panier">Voir le panier</a>' : '');
      toast(r.ok ? 'Ajouté au panier' : r.msg);
    }
    else if (a === 'cqty') { const l = MV.cart.get().lines.find((x) => x.variantId === b.dataset.v); MV.cart.setQty(b.dataset.v, l.qty + Number(b.dataset.d)); render(); }
    else if (a === 'remove') { MV.cart.remove(b.dataset.v); render(); }
    else if (a === 'fill-demo') fillDemo();
    else if (a === 'cookie-accept') { MV.consent.set(true, true); hideCookie(); toast('Préférences enregistrées : tout accepté'); if (location.hash.includes('/admin')) render(); }
    else if (a === 'cookie-refuse') { MV.consent.set(false, false); hideCookie(); toast('Préférences enregistrées : tout refusé'); if (location.hash.includes('/admin')) render(); }
    else if (a === 'cookie-custom') showCookie('custom');
    else if (a === 'cookie-save') { MV.consent.set($('#ck-an').checked, $('#ck-mk').checked); hideCookie(); toast('Préférences enregistrées'); if (location.hash.includes('/admin')) render(); }
    else if (a === 'open-cookies') showCookie('main');
    else if (a === 'reset-demo') { if (confirm('Effacer panier, commandes, stocks, réglages et consentement de cette démonstration ?')) { MV.resetDemo(); location.hash = '#/'; location.reload(); } }
    else if (a === 'settings-default') { MV.store.del('settings'); render(); }
    else if (a === 'rerun') render();
    else if (a === 'paypal-ok') { closeModal(); finalize(ui.pending); }
    else if (a === 'paypal-cancel') { closeModal(); const e2 = $('[data-formerr]'); if (e2) e2.textContent = 'Paiement PayPal annulé : aucune commande créée.'; }
  });

  /* ---------- Changements ---------- */
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'mode' && t.type === 'radio') { MV.cart.setMode(t.value); if ($('[data-checkout]')) MV.refreshCheckoutSummary(); else render(); }
    else if (t.name === 'variant') { const p = MV.productBySlug($('[data-pdp-dyn]').dataset.slug); ui.variant[p.id] = t.value; ui.qty = 1; MV.refreshPdp(); }
    else if (t.dataset && t.dataset.filter === 'stock') { ui.stockOnly = t.checked; MV.fillGrid(); }
    else if (t.dataset && t.dataset.filter === 'sort') { ui.sort = t.value; MV.fillGrid(); }
    else if (t.name === 'pay') { const c = $('[data-card]'); if (c) c.hidden = t.value !== 'card'; }
    else if (t.name === 'email' && $('[data-checkout]')) { ui.form.email = t.value; MV.refreshCheckoutSummary(); }
  });
  document.addEventListener('input', (e) => { const t = e.target; if ($('[data-checkout]') && t.name) ui.form[t.name] = t.value; });

  /* ---------- Formulaires ---------- */
  document.addEventListener('submit', (e) => {
    const f = e.target;
    if (f.matches('[data-promo-form]')) {
      e.preventDefault(); MV.cart.setCode(f.code.value.trim());
      if ($('[data-checkout]')) MV.refreshCheckoutSummary(); else render();
    } else if (f.matches('[data-checkout]')) { e.preventDefault(); submitCheckout(f); }
    else if (f.matches('[data-contact-form]')) { e.preventDefault(); $('[data-contact-result]').textContent = 'Démonstration : message non envoyé, aucune donnée transmise.'; }
    else if (f.matches('[data-settings-form]')) {
      e.preventDefault(); const s = MV.store.get('settings', {}); const d = Object.fromEntries(new FormData(f));
      if ('shippingRate' in d) { s.shippingRate = Math.round(parseFloat(d.shippingRate) * 100); s.freeThreshold = Math.round(parseFloat(d.freeThreshold) * 100); }
      if ('promoPercent' in d) { s.promoPercent = Math.max(0, Math.min(100, parseInt(d.promoPercent, 10) || 0)); s.promoActive = f.promoActive.checked; }
      MV.store.set('settings', s); $('[data-settings-msg]').textContent = 'Réglages enregistrés. Relancez les tests pour vérifier la conformité au cahier des charges.';
      if (MV.bindShipSim) MV.bindShipSim();
    } else if (f.matches('[data-seo-form]')) {
      e.preventDefault(); MV.saveSeo(f.dataset.kind, f.dataset.key, Object.fromEntries(new FormData(f))); $('[data-settings-msg]').textContent = 'Réglages SEO enregistrés.';
    }
  });

  function fillDemo() {
    const d = { email: 'lea.test@example.com', first: 'Léa', last: 'Démo', addr: '00 rue de l’Exemple', zip: '69000', city: 'Lyon', card: '4242 4242 4242 4242', exp: '12/30', cvc: '123' };
    Object.assign(ui.form, d);
    Object.keys(d).forEach((k) => { const i = $('[name=' + k + ']'); if (i) i.value = d[k]; });
    ['first2', 'last2'].forEach((k, i) => { const el = $('[name=' + k + ']'); if (el) el.value = [d.first, d.last][i]; });
    const c = $('[name=cgv]'); if (c) c.checked = true;
    MV.refreshCheckoutSummary();
  }

  /* ---------- Commande de test ---------- */
  function setErr(name, msg) { const el = $('#' + name + '-err'); if (el) el.textContent = msg || ''; const i = $('[name=' + name + ']'); if (i) { if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); } }
  function submitCheckout(form) {
    const d = Object.fromEntries(new FormData(form)); const cart = MV.cart.get(); const pick = cart.mode === 'pickup';
    ['email', 'first', 'last', 'addr', 'zip', 'city', 'card', 'exp', 'cvc', 'cgv'].forEach((n) => setErr(n, ''));
    $('[data-formerr]').textContent = '';
    let bad = null; const err = (n, m) => { setErr(n, m); if (!bad) bad = n; };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '')) err('email', 'Saisissez une adresse e-mail valide (fictive).');
    const first = pick ? d.first2 : d.first, last = pick ? d.last2 : d.last;
    if (!pick) {
      if (!d.first) err('first', 'Prénom requis.'); if (!d.last) err('last', 'Nom requis.'); if (!d.addr) err('addr', 'Adresse requise.');
      if (!/^\d{5}$/.test(d.zip || '')) err('zip', 'Code postal à 5 chiffres.');
      else { const dep = parseInt(d.zip.slice(0, 2), 10); if (dep < 1 || dep > 95) err('zip', 'Livraison limitée à la France métropolitaine (01 à 95).'); }
      if (!d.city) err('city', 'Ville requise.');
    } else if (!first || !last) { $('[data-formerr]').textContent = 'Indiquez le prénom et le nom du retrait.'; bad = bad || 'first2'; }
    const t = MV.cart.totals(d.email);
    if (cart.code && !t.promo.valid) { MV.refreshCheckoutSummary(); $('[data-formerr]').textContent = 'Le code promotionnel n’est pas valable : ' + t.promo.message + ' Le total a été mis à jour.'; return; }
    let method = d.pay, label, ref = 'TEST-' + Date.now().toString(36).toUpperCase();
    if (method === 'card') {
      const digits = (d.card || '').replace(/\D/g, '');
      if (digits.length !== 16) err('card', 'Saisissez la carte de test 4242 4242 4242 4242.');
      else if (digits === '4000000000000002') err('card', 'Carte refusée (simulation). Essayez 4242 4242 4242 4242.');
      else if (digits !== '4242424242424242') err('card', 'Mode test : seule la carte 4242 4242 4242 4242 est acceptée. Ne saisissez jamais une vraie carte.');
      const m = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(d.exp || '');
      if (!m) err('exp', 'Format MM/AA.'); else if (2000 + parseInt(m[2], 10) < new Date().getFullYear() + 0 || (2000 + parseInt(m[2], 10) === new Date().getFullYear() && parseInt(m[1], 10) < new Date().getMonth() + 1)) err('exp', 'Carte expirée.');
      if (!/^\d{3}$/.test(d.cvc || '')) err('cvc', '3 chiffres.');
      label = 'Carte bancaire (test) •••• 4242';
    } else label = 'PayPal (sandbox simulé)';
    if (!d.cgv) err('cgv', 'Cochez la case pour valider la commande.');
    if (bad) { const i = $('[name=' + bad + ']'); if (i) i.focus(); return; }
    ui.pending = { customer: { email: d.email.trim(), first, last }, address: pick ? null : `${d.addr}, ${d.zip} ${d.city}`, payment: { method: method === 'card' ? 'card_test' : 'paypal_sandbox', label, ref }, total: t.total };
    if (method === 'paypal') openModal(`<h2>PayPal (sandbox simulé)</h2><p>Compte acheteur de test : <strong>acheteur.test@example.com</strong></p><p>Montant : <strong>${eur(t.total)}</strong> à Maison Verdelune (démonstration).</p><p class="muted small">Aucun compte ni paiement réels.</p><div style="display:flex;gap:.6rem;flex-wrap:wrap"><button class="btn btn--primary" data-action="paypal-ok" type="button">Approuver le paiement test</button><button class="btn btn--ghost" data-action="paypal-cancel" type="button">Annuler</button></div>`);
    else finalize(ui.pending);
  }
  function finalize(info) {
    openModal('<h2>Paiement test en cours</h2><div class="spinner" aria-hidden="true"></div><p class="muted small" role="status">Aucune transaction réelle.</p>');
    setTimeout(() => {
      const total = MV.cart.totals(info.customer.email).total;
      const o = MV.createOrder(info); ui.form = {}; ui.pending = null; closeModal();
      console.log('[Maison Verdelune] commande de test enregistrée', o.id, 'total', total);
      location.hash = '#/confirmation/' + o.id;
    }, 900);
  }
  function openModal(html) { closeModal(); const m = document.createElement('div'); m.className = 'modal-back'; m.id = 'modal'; m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; document.body.appendChild(m); const b = m.querySelector('button'); if (b) b.focus(); }
  function closeModal() { const m = $('#modal'); if (m) m.remove(); }

  /* ---------- Bandeau cookies ---------- */
  function showCookie(mode) {
    const c = MV.consent.get(), el = $('#cookie'); el.hidden = false;
    el.innerHTML = mode === 'custom'
      ? `<div class="in" role="dialog" aria-label="Préférences cookies"><h2>Choisir vos cookies</h2>
<div class="opt"><input type="checkbox" checked disabled id="ck-nec"><label for="ck-nec"><strong>Nécessaires</strong><br>Panier et préférences. Toujours actifs.</label></div>
<div class="opt"><input type="checkbox" id="ck-an" ${c && c.analytics ? 'checked' : ''}><label for="ck-an"><strong>Mesure d’audience</strong><br>Comprendre quelles pages sont consultées (désactivée par défaut).</label></div>
<div class="opt"><input type="checkbox" id="ck-mk" ${c && c.marketing ? 'checked' : ''}><label for="ck-mk"><strong>Marketing</strong><br>Publicités et relances ciblées (désactivé par défaut).</label></div>
<div class="btns" style="margin-top:.7rem"><button class="btn btn--primary" type="button" data-action="cookie-save">Enregistrer mon choix</button><button class="btn btn--ghost" type="button" data-action="cookie-refuse">Tout refuser</button></div></div>`
      : `<div class="in main" role="dialog" aria-label="Cookies"><div><h2>Vos cookies</h2><p>Seuls les cookies nécessaires au panier sont actifs. Mesure d’audience et marketing restent désactivés sauf accord. <a href="#/pages/confidentialite">Politique de confidentialité</a></p></div>
<div class="btns"><button class="btn btn--primary" type="button" data-action="cookie-accept">Tout accepter</button><button class="btn btn--primary" type="button" data-action="cookie-refuse">Tout refuser</button><button class="btn btn--ghost full" type="button" data-action="cookie-custom">Personnaliser</button></div></div>`;
    document.body.style.paddingBottom = el.offsetHeight + 'px';
  }
  function hideCookie() { $('#cookie').hidden = true; document.body.style.paddingBottom = ''; }

  /* ---------- Démarrage ---------- */
  MV.consent.apply();
  if (!MV.consent.get()) showCookie('main');
  render();
})();
