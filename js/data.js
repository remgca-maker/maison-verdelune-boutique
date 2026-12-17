/* Maison Verdelune – données de la boutique de démonstration (contenus fictifs)
   Tous les montants sont en centimes d'euro, TTC (TVA 20 %). */
(function (root) {
  const MV = (root.MV = root.MV || {});

  MV.config = {
    shopName: 'Maison Verdelune',
    baseUrl: 'https://maison-verdelune.example', // domaine fictif (TLD réservé .example)
    locale: 'fr-FR',
    currency: 'EUR',
    vatRate: 0.2,
    shippingRate: 490,
    freeShippingThreshold: 5000,
    promo: { code: 'BIENVENUE10', percent: 10, active: true, firstOrderOnly: true },
    objectives: { orders: 150, aov: 4500 },
    atelier: {
      name: 'Atelier Maison Verdelune (adresse fictive)',
      line1: '00 rue de l’Exemple',
      zip: '69000',
      city: 'Lyon',
      hours: 'Horaires fictifs : mercredi et samedi, 10 h à 18 h'
    },
    contact: { email: 'contact@maison-verdelune.example', phone: '[téléphone à renseigner]' }
  };

  /* Photos d'illustration (Pexels, licence libre). Elles ne montrent PAS les produits réels de Maison Verdelune. */
  MV.photos = {
    hero: { src: 'img/hero-bougie-eucalyptus.jpg', w: 1000, h: 667, pos: '38% 50%' },
    candle: { src: 'img/bougie-fiche.jpg', w: 1000, h: 1500, pos: '45% 42%' },
    bottle: { src: 'img/nettoyant.jpg', w: 1000, h: 1500, pos: '50% 55%' },
    refill: { src: 'img/entretien-recharge.jpg', w: 1000, h: 1500, pos: '50% 82%' },
    box: { src: 'img/coffret.jpg', w: 1000, h: 667, pos: '50% 50%' },
    atelier: { src: 'img/atelier.jpg', w: 1000, h: 667, pos: '50% 50%' }
  };
  MV.photoCredits = [
    ['hero-bougie-eucalyptus.jpg', 'Pexels, photo 6311855', 'https://www.pexels.com/photo/6311855/', 'auteur à vérifier sur la page'],
    ['bougie-fiche.jpg', 'Pexels, photo 6311838', 'https://www.pexels.com/photo/6311838/', 'auteur à vérifier sur la page'],
    ['nettoyant.jpg', 'Pexels, photo 10568267', 'https://www.pexels.com/photo/10568267/', 'Ron Lach'],
    ['entretien-recharge.jpg', 'Pexels, photo 10557898', 'https://www.pexels.com/photo/10557898/', 'Ron Lach'],
    ['coffret.jpg', 'Pexels, photo 6831672', 'https://www.pexels.com/photo/6831672/', 'Maahid Photos'],
    ['atelier.jpg', 'Pexels, photo 7233941', 'https://www.pexels.com/photo/7233941/', 'Yan Krukau']
  ];
  MV.products = [
    {
      id: 'cedre-figuier',
      slug: 'bougie-parfumee-cedre-figuier',
      name: 'Bougie « Cèdre & Figuier »',
      type: 'Bougie',
      art: 'candle',
      short: 'Bougie parfumée aux notes boisées de cèdre et à la note verte du figuier.',
      description:
        '<p>Le cèdre pose un décor chaleureux, le figuier apporte une note verte et douce. Deux formats : 180 g pour un bureau ou une salle de bain, 300 g pour une pièce de vie.</p>' +
        '<p>Conseil d’usage : à la première utilisation, laissez fondre toute la surface de cire (environ 2 h) et gardez la mèche à 5 mm.</p>',
      composition: 'Cire végétale, mèche en coton, parfum (cèdre, figuier).',
      compositionNote: 'Composition d’exemple fictive, à confirmer avec le fournisseur avant mise en ligne réelle.',
      variants: [
        { id: 'cedre-figuier-180', label: '180 g', sku: 'MV-BOU-CF-180', price: 2400, stock: 40, weight: 0.4 },
        { id: 'cedre-figuier-300', label: '300 g', sku: 'MV-BOU-CF-300', price: 3200, stock: 25, weight: 0.6 }
      ],
      seo: {
        keyword: 'bougie parfumée cèdre figuier',
        title: 'Bougie parfumée cèdre figuier 180 g ou 300 g | Verdelune',
        meta:
          'Bougie parfumée Cèdre & Figuier en 180 g (24 €) ou 300 g (32 €). Composition affichée, livraison 4,90 € offerte dès 50 €, retrait à Lyon.',
        slug: 'bougie-parfumee-cedre-figuier',
        alt: 'Bougie parfumée en pot de verre à étiquette vierge, posée parmi des fleurs séchées (photo d’illustration)'
      }
    },
    {
      id: 'nettoyant',
      slug: 'nettoyant-multi-surfaces-500-ml',
      name: 'Nettoyant multi-surfaces 500 ml',
      type: 'Nettoyant',
      art: 'bottle',
      short: 'Nettoyant écoresponsable pour plans de travail, éviers et surfaces lavables.',
      description:
        '<p>Un seul flacon pour la cuisine, la salle de bain et les surfaces lavables du quotidien.</p>' +
        '<p>Mode d’emploi : pulvérisez, laissez agir 30 secondes, essuyez. Faites un essai sur une petite zone avant la première utilisation.</p>',
      composition: 'Eau, tensioactifs d’origine végétale, vinaigre blanc, parfum.',
      compositionNote: 'Composition d’exemple fictive, à confirmer avec le fournisseur avant mise en ligne réelle.',
      variants: [{ id: 'nettoyant-500', label: '500 ml', sku: 'MV-NET-500', price: 990, stock: 60, weight: 0.6 }],
      seo: {
        keyword: 'nettoyant multi-surfaces écoresponsable',
        title: 'Nettoyant multi-surfaces écoresponsable 500 ml | Verdelune',
        meta:
          'Nettoyant multi-surfaces écoresponsable 500 ml à 9,90 €. Composition détaillée, livraison 4,90 € offerte dès 50 €, retrait gratuit à Lyon.',
        slug: 'nettoyant-multi-surfaces-500-ml',
        alt: 'Flacon pulvérisateur blanc de nettoyant multi-surfaces posé sur une étagère, avec une éponge (photo d’illustration)'
      }
    },
    {
      id: 'recharge',
      slug: 'recharge-nettoyant-1-l',
      name: 'Recharge nettoyant 1 L',
      type: 'Recharge',
      art: 'refill',
      short: 'Recharge d’un litre pour remplir deux fois le flacon de 500 ml.',
      description:
        '<p>La recharge contient la même formule que le nettoyant 500 ml. Un litre remplit deux flacons : vous gardez le pulvérisateur, vous rachetez seulement le contenu.</p>',
      composition: 'Même formule que le nettoyant multi-surfaces 500 ml.',
      compositionNote: 'Composition d’exemple fictive, à confirmer avec le fournisseur avant mise en ligne réelle.',
      variants: [{ id: 'recharge-1l', label: '1 L', sku: 'MV-REC-1L', price: 650, stock: 80, weight: 1.1 }],
      seo: {
        keyword: 'recharge nettoyant multi-surfaces',
        title: 'Recharge nettoyant multi-surfaces 1 L | Maison Verdelune',
        meta:
          'Recharge nettoyant multi-surfaces 1 L à 6,50 € : remplit deux flacons de 500 ml. Livraison 4,90 € offerte dès 50 €, retrait à Lyon.',
        slug: 'recharge-nettoyant-1-l',
        alt: 'Bac de rangement vert d’eau avec flacons, brosses et plante verte (photo d’illustration)'
      }
    },
    {
      id: 'coffret',
      slug: 'coffret-maison-douce',
      name: 'Coffret « Maison douce »',
      type: 'Coffret',
      art: 'box',
      short: 'Une bougie Cèdre & Figuier 300 g et un nettoyant multi-surfaces 500 ml.',
      description:
        '<p>Le coffret réunit une bougie pour l’ambiance et un nettoyant pour la maison. Il se glisse tel quel dans un cadeau d’emménagement.</p>',
      composition: 'Voir le contenu du coffret ci-dessous : chaque produit garde sa propre composition.',
      compositionNote: '',
      bundle: [
        { productId: 'cedre-figuier', variantId: 'cedre-figuier-300', qty: 1 },
        { productId: 'nettoyant', variantId: 'nettoyant-500', qty: 1 }
      ],
      variants: [{ id: 'coffret-unique', label: 'Coffret', sku: 'MV-COF-MD', price: 3900, stock: 15, weight: 1.5 }],
      seo: {
        keyword: 'coffret cadeau bougie',
        title: 'Coffret cadeau bougie et nettoyant | Maison Verdelune',
        meta:
          'Coffret cadeau bougie et nettoyant « Maison douce » à 39 € : bougie Cèdre & Figuier 300 g et nettoyant 500 ml. Livraison 4,90 € ou retrait à Lyon.',
        slug: 'coffret-maison-douce',
        alt: 'Boîte en carton kraft contenant des bougies en pot et des fleurs séchées (photo d’illustration)'
      }
    }
  ];

  /* Collections : la règle automatique est évaluée par le moteur (app.js), jamais saisie « en dur » */
  MV.collections = [
    {
      id: 'bougies',
      slug: 'bougies',
      title: 'Bougies',
      intro: 'Des bougies parfumées avec composition, formats et poids indiqués.',
      auto: true,
      match: 'any',
      conditions: [{ field: 'type', op: 'equals', value: 'Bougie' }],
      expected: ['cedre-figuier'],
      art: 'candle',
      seo: {
        keyword: 'bougies parfumées écoresponsables',
        title: 'Bougies parfumées écoresponsables | Maison Verdelune',
        meta:
          'Bougies parfumées écoresponsables de l’atelier lyonnais Maison Verdelune : Cèdre & Figuier en 180 g et 300 g, composition détaillée.',
        slug: 'bougies',
        alt: 'Bougie en pot de verre avec une branche d’eucalyptus (photo d’illustration)'
      }
    },
    {
      id: 'entretien',
      slug: 'entretien',
      title: 'Entretien',
      intro: 'Le nettoyant multi-surfaces et sa recharge d’un litre.',
      auto: true,
      match: 'any',
      conditions: [
        { field: 'type', op: 'equals', value: 'Nettoyant' },
        { field: 'type', op: 'equals', value: 'Recharge' }
      ],
      expected: ['nettoyant', 'recharge'],
      art: 'bottle',
      seo: {
        keyword: 'produits d’entretien écoresponsables',
        title: 'Produits d’entretien écoresponsables | Maison Verdelune',
        meta:
          'Produits d’entretien écoresponsables : nettoyant multi-surfaces 500 ml et recharge 1 L. Composition affichée, livraison 4,90 € offerte dès 50 €.',
        slug: 'entretien',
        alt: 'Bac de rangement vert d’eau avec produits d’entretien et plante (photo d’illustration)'
      }
    },
    {
      id: 'coffrets',
      slug: 'coffrets',
      title: 'Coffrets',
      intro: 'Collection facultative : des produits associés, prêts à offrir.',
      optional: true,
      auto: true,
      match: 'any',
      conditions: [{ field: 'type', op: 'equals', value: 'Coffret' }],
      expected: ['coffret'],
      art: 'box',
      seo: {
        keyword: 'coffrets cadeaux',
        title: 'Coffrets cadeaux bougie et entretien | Maison Verdelune',
        meta: 'Coffrets cadeaux Maison Verdelune : le coffret « Maison douce » réunit une bougie Cèdre & Figuier 300 g et un nettoyant multi-surfaces 500 ml, à 39 €.',
        slug: 'coffrets',
        alt: 'Boîte cadeau en carton kraft avec bougies (photo d’illustration)'
      }
    },
    {
      id: 'tous',
      slug: 'tous',
      title: 'Toute la boutique',
      intro: 'Les quatre références Maison Verdelune.',
      auto: true,
      builtin: true,
      match: 'any',
      conditions: [{ field: 'price', op: 'gt', value: 0 }],
      expected: ['cedre-figuier', 'nettoyant', 'recharge', 'coffret'],
      art: 'candle',
      seo: {
        keyword: 'boutique écoresponsable',
        title: 'Boutique écoresponsable, bougies et entretien | Verdelune',
        meta: 'Bougie, nettoyant, recharge et coffret : les quatre références de Maison Verdelune, atelier lyonnais.',
        slug: 'tous',
        alt: 'Sélection de produits Maison Verdelune'
      }
    }
  ];

  MV.homeSeo = {
    title: 'Maison Verdelune | Bougies et entretien écoresponsables',
    meta:
      'Atelier lyonnais : bougies parfumées et produits d’entretien écoresponsables. Composition, livraison (4,90 €, offerte dès 50 €) et retours expliqués.'
  };

  /* ------------------------------------------------------------------ */
  /* Pages d’information et pages légales (CONTENUS FICTIFS)             */
  /* ------------------------------------------------------------------ */
  const FIC =
    '<p class="notice notice--warn"><strong>Contenu fictif de démonstration.</strong> Cette page a été rédigée pour un exercice : elle n’a pas été validée juridiquement. Les mentions entre crochets [ ] sont des informations à fournir ou à vérifier avant toute mise en ligne réelle.</p>';

  MV.pages = [
    {
      slug: 'a-propos',
      title: 'Notre histoire',
      group: 'info',
      seoTitle: 'Notre histoire | Maison Verdelune, atelier lyonnais',
      seoMeta: 'Maison Verdelune est une marque lyonnaise de bougies parfumées et de produits d’entretien écoresponsables, fondée par Camille Roussel.',
      html:
        '<p class="lead">Maison Verdelune est née à Lyon, sur les marchés locaux et par messages Instagram.</p>' +
        '<p>Camille Roussel, fondatrice, y vend des bougies parfumées et des produits d’entretien écoresponsables. Les clients posaient toujours les mêmes questions : qu’y a-t-il dedans, combien coûte la livraison, que se passe-t-il si le produit ne convient pas ? La boutique en ligne répond à ces questions avant la commande.</p>' +
        '<h2>Ce que vous trouvez sur chaque fiche</h2>' +
        '<ul><li>La composition du produit et son poids.</li><li>Le prix TTC et le stock disponible.</li><li>Les frais de livraison : 4,90 € en colis suivi, offerts dès 50 € de produits après réduction.</li><li>Le retrait gratuit à l’atelier de Lyon.</li></ul>' +
        '<h2>L’atelier</h2>' +
        '<p>Le retrait se fait à l’atelier de Lyon (adresse fictive dans cette démonstration : 00 rue de l’Exemple, 69000 Lyon).</p>' +
        '<p><a class="btn btn--primary" href="#/collections/tous">Voir toute la boutique</a></p>'
    },
    {
      slug: 'livraison',
      title: 'Livraison et retrait',
      group: 'info',
      seoTitle: 'Livraison et retrait | Maison Verdelune',
      seoMeta: 'Colis suivi en France métropolitaine à 4,90 €, offert dès 50 € de produits après réduction. Retrait gratuit à l’atelier de Lyon.',
      html:
        '<table class="table"><thead><tr><th>Mode</th><th>Tarif TTC</th><th>Précisions</th></tr></thead><tbody>' +
        '<tr><td>Colis suivi, France métropolitaine</td><td>4,90 €</td><td>Par colis.</td></tr>' +
        '<tr><td>Colis suivi, dès 50 € de produits</td><td>Offert</td><td>Le seuil se calcule sur le montant des produits après réduction, frais de livraison exclus.</td></tr>' +
        '<tr><td>Retrait à l’atelier de Lyon</td><td>Gratuit</td><td>Adresse fictive dans cette démonstration.</td></tr></tbody></table>' +
        '<h2>Délais</h2><p>Délais indicatifs d’exemple : expédition sous 2 jours ouvrés, livraison en 2 à 3 jours ouvrés <em>[délais fictifs à confirmer avec le transporteur]</em>.</p>' +
        '<h2>Exemple de calcul</h2><p>Un coffret « Maison douce » (39 €) avec le code BIENVENUE10 donne 35,10 € de produits après réduction. Le seuil de 50 € n’est pas atteint : la livraison coûte 4,90 €, soit 40,00 € TTC.</p>' +
        '<p>Livraison limitée à la France métropolitaine. <a href="#/pages/retours">Voir les retours et remboursements</a>.</p>'
    },
    {
      slug: 'contact',
      title: 'Contact',
      group: 'info',
      seoTitle: 'Contact | Maison Verdelune',
      seoMeta: 'Contactez Maison Verdelune pour une question sur une commande, une composition ou un retrait à l’atelier de Lyon.',
      html:
        '<p>Une question sur une composition, une commande ou un retrait ? Écrivez-nous, nous répondons en jours ouvrés <em>[délai de réponse fictif]</em>.</p>' +
        '<ul><li>E-mail : <strong>contact@maison-verdelune.example</strong> (adresse fictive)</li><li>Atelier : 00 rue de l’Exemple, 69000 Lyon (adresse fictive)</li><li>Téléphone : [à renseigner]</li></ul>' +
        '<form class="form" data-contact-form novalidate>' +
        '<label>Votre prénom<input name="n" autocomplete="off" placeholder="Prénom fictif" /></label>' +
        '<label>Votre e-mail<input name="e" type="email" autocomplete="off" placeholder="exemple@example.com" /></label>' +
        '<label>Votre message<textarea name="m" rows="4"></textarea></label>' +
        '<button class="btn btn--primary" type="submit">Envoyer le message (simulation)</button>' +
        '<p class="muted small" data-contact-result role="status"></p></form>' +
        '<p class="muted small">Démonstration : ce formulaire n’envoie rien. Ne saisissez aucune donnée personnelle réelle.</p>'
    },
    {
      slug: 'mentions-legales',
      title: 'Mentions légales',
      group: 'legal',
      seoTitle: 'Mentions légales | Maison Verdelune',
      seoMeta: 'Mentions légales fictives de la boutique de démonstration Maison Verdelune.',
      missing: [
        'Dénomination sociale, forme juridique et capital réels',
        'Numéro SIREN/SIRET, RCS et numéro de TVA intracommunautaire réels',
        'Adresse du siège et coordonnées réelles (téléphone obligatoire ou moyen de contact direct)',
        'Directeur de la publication et hébergeur réels (nom, adresse, contact)',
        'Médiateur de la consommation à désigner'
      ],
      html:
        FIC +
        '<h2>Éditeur du site</h2><ul>' +
        '<li>Marque : Maison Verdelune</li>' +
        '<li>Dénomination sociale et forme juridique : [à renseigner, fictif]</li>' +
        '<li>Fondatrice et directrice de la publication : Camille Roussel</li>' +
        '<li>Adresse : 00 rue de l’Exemple, 69000 Lyon (adresse fictive)</li>' +
        '<li>E-mail : contact@maison-verdelune.example (adresse fictive)</li>' +
        '<li>SIREN / SIRET : [numéro fictif non attribué]</li><li>RCS : [à renseigner]</li><li>TVA intracommunautaire : [à renseigner]</li></ul>' +
        '<h2>Hébergement</h2><p>[Nom, adresse et contact de l’hébergeur à renseigner.] Dans cette démonstration, la boutique fonctionne dans le navigateur de l’utilisateur.</p>' +
        '<h2>Propriété intellectuelle</h2><p>Les textes, illustrations et le nom « Maison Verdelune » de cette démonstration sont fictifs. [Règles de reproduction à définir.]</p>' +
        '<h2>Données personnelles et cookies</h2><p>Voir la <a href="#/pages/confidentialite">politique de confidentialité</a>. Vous pouvez à tout moment modifier votre choix avec le lien « Gérer mes cookies » en bas de page.</p>' +
        '<h2>Médiation de la consommation</h2><p>[Coordonnées du médiateur à désigner.]</p>' +
        '<p class="muted small">Dernière mise à jour : 17 décembre 2026 (version de démonstration).</p>'
    },
    {
      slug: 'cgv',
      title: 'Conditions générales de vente',
      group: 'legal',
      seoTitle: 'Conditions générales de vente | Maison Verdelune',
      seoMeta: 'Conditions générales de vente fictives de la boutique de démonstration Maison Verdelune : prix, commande, livraison, retours.',
      missing: [
        'Délais de préparation et de livraison réels (transporteur)',
        'Rédaction définitive du droit de rétractation et du formulaire type',
        'Garanties légales (conformité, vices cachés) : formulation à valider',
        'Règles du code BIENVENUE10 : cumul, exclusions, durée, contrôle de « première commande »',
        'Conditions d’annulation, de rupture de stock et de commande non retirée',
        'Clause de médiation, droit applicable et juridiction'
      ],
      html:
        FIC +
        '<h2>1. Objet</h2><p>Les présentes conditions encadrent les ventes de Maison Verdelune aux consommateurs, en France métropolitaine, via la boutique en ligne.</p>' +
        '<h2>2. Produits</h2><p>Les produits sont décrits sur leur fiche : composition, poids indicatif, formats. Les illustrations sont indicatives.</p>' +
        '<h2>3. Prix</h2><p>Les prix sont en euros, toutes taxes comprises (TVA 20 %). Les frais de livraison sont indiqués avant la validation de la commande.</p>' +
        '<h2>4. Commande</h2><p>La commande est validée après paiement. Une confirmation est envoyée par e-mail. Les stocks sont limités : en cas d’indisponibilité, le client est informé <em>[procédure à définir]</em>.</p>' +
        '<h2>5. Code promotionnel</h2><p>Le code BIENVENUE10 offre 10 % de réduction sur le montant des produits de la première commande <em>[cumul et exclusions à définir]</em>.</p>' +
        '<h2>6. Paiement</h2><p>Paiement par carte bancaire ou PayPal. Dans cette démonstration, les paiements sont uniquement simulés en mode test : aucun débit n’a lieu.</p>' +
        '<h2>7. Livraison et retrait</h2><p>Colis suivi en France métropolitaine : 4,90 €, offert dès 50 € de produits après réduction, frais de livraison exclus. Retrait gratuit à l’atelier de Lyon. Délais : <a href="#/pages/livraison">voir la page Livraison</a> <em>[délais fictifs]</em>.</p>' +
        '<h2>8. Retours et rétractation</h2><p>Voir la <a href="#/pages/retours">politique de retours et de remboursements</a>.</p>' +
        '<h2>9. Garanties légales</h2><p>[Mention des garanties légales applicables aux consommateurs à rédiger et à valider.]</p>' +
        '<h2>10. Données personnelles</h2><p>Voir la <a href="#/pages/confidentialite">politique de confidentialité</a>.</p>' +
        '<h2>11. Litiges</h2><p>[Droit applicable, médiateur de la consommation et juridiction à renseigner.]</p>' +
        '<p class="muted small">Dernière mise à jour : 17 décembre 2026 (version de démonstration).</p>'
    },
    {
      slug: 'confidentialite',
      title: 'Politique de confidentialité',
      group: 'legal',
      seoTitle: 'Politique de confidentialité | Maison Verdelune',
      seoMeta: 'Politique de confidentialité fictive de la boutique de démonstration Maison Verdelune : données collectées, finalités, droits, cookies.',
      missing: [
        'Responsable de traitement réel et coordonnées de contact pour les droits',
        'Bases légales et durées de conservation à valider pour chaque finalité',
        'Liste réelle des prestataires (CMS, paiement, transporteur, e-mailing, mesure d’audience) et transferts hors UE',
        'Liste exhaustive des cookies et traceurs réellement déposés, vérifiée par un scan',
        'Registre des traitements et nécessité éventuelle d’un DPO : à évaluer'
      ],
      html:
        FIC +
        '<h2>Responsable du traitement</h2><p>Maison Verdelune, représentée par Camille Roussel <em>[entité juridique et adresse réelles à renseigner]</em>. Contact : contact@maison-verdelune.example (fictif).</p>' +
        '<h2>Données collectées et finalités</h2><ul>' +
        '<li>Commande : nom, adresse, e-mail, contenu de la commande, pour exécuter la vente et la livraison <em>[base légale : exécution du contrat, à valider]</em>.</li>' +
        '<li>Paiement : géré par un prestataire de paiement ; la boutique ne conserve pas les numéros de carte.</li>' +
        '<li>Contact : message et e-mail, pour répondre à votre demande.</li>' +
        '<li>Mesure d’audience : uniquement si vous l’acceptez dans le bandeau cookies.</li></ul>' +
        '<h2>Durées de conservation</h2><p>[Durées à définir, par exemple pour les commandes, la facturation et les messages.]</p>' +
        '<h2>Destinataires</h2><p>Prestataires de paiement, transporteur, hébergeur et outil d’e-mail <em>[liste réelle à compléter]</em>.</p>' +
        '<h2>Vos droits</h2><p>Accès, rectification, effacement, opposition, limitation et portabilité, en écrivant à l’adresse de contact. Vous pouvez aussi saisir la CNIL.</p>' +
        '<h2>Cookies</h2><p>Les cookies nécessaires au panier sont toujours actifs. La mesure d’audience et le marketing sont désactivés tant que vous ne les acceptez pas. Le lien « Gérer mes cookies » en bas de page permet de changer d’avis.</p>' +
        '<h2>Démonstration</h2><p>Dans cette version de démonstration, le panier, les commandes et vos choix sont enregistrés uniquement dans votre navigateur et ne sont envoyés à aucun serveur.</p>' +
        '<p class="muted small">Dernière mise à jour : 17 décembre 2026 (version de démonstration).</p>'
    },
    {
      slug: 'retours',
      title: 'Retours et remboursements',
      group: 'legal',
      seoTitle: 'Retours et remboursements | Maison Verdelune',
      seoMeta: 'Politique de retours et de remboursements fictive de Maison Verdelune : délai, démarche, frais de retour et remboursement.',
      missing: [
        'Délai de rétractation, point de départ et exceptions (produits descellés pour raison d’hygiène) à valider',
        'Qui paie les frais de retour (à définir) et modalités d’envoi',
        'Délai exact de remboursement et moyen utilisé',
        'Modèle de formulaire de rétractation à joindre',
        'Procédure pour produit endommagé ou erreur de préparation'
      ],
      html:
        FIC +
        '<h2>Délai pour changer d’avis</h2><p>Vous disposez de 14 jours après la réception de votre colis pour nous informer de votre retour <em>[délai et point de départ à valider]</em>.</p>' +
        '<h2>Comment faire</h2><ol><li>Écrivez à contact@maison-verdelune.example (adresse fictive) avec votre numéro de commande.</li><li>Nous vous indiquons l’adresse de retour. Pour une commande retirée à l’atelier, le retour se fait sur place.</li><li>Renvoyez le produit dans son emballage <em>[frais de retour : à définir]</em>.</li></ol>' +
        '<h2>État des produits</h2><p>Les produits doivent être renvoyés complets et en bon état. <em>[Cas des bougies utilisées et des flacons ouverts, pour raisons d’hygiène : à valider.]</em></p>' +
        '<h2>Remboursement</h2><p>Le remboursement est fait avec le moyen de paiement utilisé, <em>[délai à définir]</em> après réception du retour. Les frais de livraison standard sont remboursés selon les règles applicables <em>[à valider]</em>.</p>' +
        '<h2>Produit abîmé ou erreur</h2><p>Écrivez-nous avec une photo dans les jours suivant la réception : nous remplaçons ou remboursons <em>[procédure à valider]</em>.</p>' +
        '<p class="muted small">Dernière mise à jour : 17 décembre 2026 (version de démonstration).</p>'
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
