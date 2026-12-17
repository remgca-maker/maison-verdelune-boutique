/* Maison Verdelune – textes du dossier (extensions, note, KPI, limites, déclaration IA).
   Réutilisés par la console de contrôle ET par le générateur du dossier PDF. */
(function (root) {
  const MV = (root.MV = root.MV || {});

  MV.extensions = [
    {
      id: 'seo',
      kind: 'SEO',
      name: 'Yoast SEO (version gratuite)',
      sim: 'Module « SEO » de la console (onglet SEO) : mêmes champs et aperçu Google.',
      lines: [
        ['Utilité', 'centralise, pour chaque produit et chaque collection, le mot-clé principal, le titre SEO, la méta-description, l’URL et un aperçu Google, avec contrôle des longueurs.'],
        ['Bénéfice', 'des fiches mieux présentées dans les résultats de recherche sur des requêtes comme « bougie parfumée écoresponsable », sans toucher au code.'],
        ['Coût / limites', 'version gratuite, aucun abonnement souscrit ; les options avancées (plusieurs mots-clés par page, redirections, suggestions de liens internes) relèvent de l’offre payante, à vérifier sur la page officielle lors de l’installation.']
      ],
      check: 'Vérification prévue en réel : ouvrir une fiche produit, contrôler les champs SEO, le sitemap XML et le code source (balises title et meta description).'
    },
    {
      id: 'cookies',
      kind: 'Cookies / RGPD',
      name: 'Complianz (version gratuite)',
      sim: 'Bandeau de consentement fonctionnel de la boutique (refuser, accepter, personnaliser) et onglet Extensions de la console.',
      lines: [
        ['Utilité', 'affiche un bandeau qui bloque la mesure d’audience et le marketing tant que le visiteur ne les accepte pas, avec un lien permanent « Gérer mes cookies ».'],
        ['Bénéfice', 'limite le risque de traceurs déposés sans accord et rassure Léa sur ses données, tout en mesurant la conversion mobile des visiteurs qui acceptent.'],
        ['Coût / limites', 'version gratuite, aucun abonnement souscrit ; les fonctions avancées (plusieurs régions, journal détaillé, documents légaux générés) sont probablement payantes, à vérifier. Une extension ne garantit pas la conformité : scan des cookies et validation juridique restent nécessaires.']
      ],
      check: 'Vérification prévue en réel : navigation privée, refus du bandeau, puis contrôle dans les outils du navigateur (onglet Application > Cookies) qu’aucun cookie de mesure n’est déposé avant accord.'
    }
  ];
  MV.extensionsNote =
    'Aucun CMS n’ayant été fourni par la Rocket School, ces deux extensions n’ont pas été installées. Leurs fonctions sont reproduites dans la simulation, ce qui ne prouve pas leur installation réelle.';

  MV.note = {
    to: 'Camille Roussel, fondatrice de Maison Verdelune',
    from: 'Rémi Garcia',
    subject: 'Boutique en ligne : deux priorités et deux indicateurs pour atteindre 150 commandes',
    intro: 'Camille, la boutique est prête à vendre. 150 commandes à 45 € de panier moyen représentent 6 750 € TTC, soit 5 commandes par jour.',
    priorities: [
      ['Relancer les paniers abandonnés par e-mail', 'Léa commande sur son téléphone, souvent entre deux occupations : laisser un panier en route est courant. Un e-mail 1 h après, puis un second à 24 h rappelant BIENVENUE10, récupère des ventes sans dépense publicitaire. L’e-mail se recueille dès l’étape « Contact ».'],
      ['Afficher des avis clients vérifiés', 'Pour un premier achat, Léa veut être rassurée sur le parfum et la composition. Invitez par e-mail, 7 jours après la livraison, vos clients des marchés et d’Instagram à noter leur produit : les premiers avis donnent une preuve sociale à une marque nouvelle.']
    ],
    kpis: [
      ['Taux de conversion mobile', 'Mesure : part des sessions mobiles qui finissent en commande.', 'Utilité : Léa achète sur smartphone ; un taux bas signale un blocage dans la fiche, le panier ou le paiement. Hypothèse : à 2 %, 150 commandes demandent 7 500 visites.', 'Suivi : analytics de l’admin de la boutique, complété par Google Analytics 4 (après consentement), segment mobile.'],
      ['Panier moyen', 'Mesure : montant TTC moyen par commande, à comparer à 45 €.', 'Utilité : le coffret à 39 € et le seuil de livraison offerte à 50 € pilotent le montant ; sous 45 €, on pousse « plus que X € pour la livraison offerte ».', 'Suivi : rapport des ventes de l’admin, relevé chaque lundi.']
    ],
    footer: 'Cibles chiffrées à fixer après 7 jours de données réelles.'
  };

  MV.limits = [
    ['Pas de CMS réel', 'La Rocket School n’a fourni aucun CMS (Shopify ou WordPress/WooCommerce) pour cette épreuve. Faute d’environnement, j’ai tout réalisé de zéro : la boutique est une simulation développée en HTML/CSS/JS (avec l’aide de l’IA déclarée en section 6) qui reproduit catalogue, collections, panier, promo, livraison et commande. Aucune capture n’est celle d’un vrai CMS ; le « lien de la boutique » pointe vers cette simulation hébergée gratuitement sur GitHub Pages (page non indexée).'],
    ['Paiements simulés', 'Carte bancaire et PayPal sont simulés (carte de test 4242…, validation PayPal fictive). Aucune passerelle, clé de test ou webhook n’est configuré : la configuration réelle du mode test reste à vérifier dans le CMS.'],
    ['Confirmation e-mail simulée', 'L’e-mail de confirmation s’affiche à l’écran ; aucun message n’est envoyé et la délivrabilité n’est pas testée.'],
    ['Données locales', 'Panier, commandes et stocks sont enregistrés dans le navigateur (localStorage). Ils disparaissent si le cache est vidé et ne se partagent pas entre appareils. La « première commande » est contrôlée par e-mail, localement.'],
    ['SEO non testé en ligne', 'Les routes utilisent un « # » : elles ne sont pas indexables. Sitemap, balises canoniques et données structurées sont générés côté navigateur à titre de démonstration ; URL sur un domaine fictif (.example).'],
    ['Consentement non audité', 'Le bandeau et le blocage conditionnel de la mesure d’audience sont simulés. Aucun scan réel des cookies et traceurs n’a été fait.'],
    ['Livraison et taxes simplifiées', 'Tarif fixe, poids informatif (pas de calcul au poids), contrôle de zone par code postal. TVA unique de 20 % sur prix TTC ; pas de facturation ni de multi-taux.'],
    ['Visuels', 'Photos d’illustration libres de droits (Pexels), sans lien avec les produits réels : étiquettes, flacons et contenants diffèrent. À remplacer par des photos de Camille. Les illustrations vectorielles restent en secours si une image ne charge pas.'],
    ['Pas de validation juridique', 'Les quatre pages légales sont fictives, signalent leurs manques et n’ont pas été relues par un juriste. Les allégations « écoresponsable » et les compositions sont des exemples non justifiés.'],
    ['Accessibilité partielle', 'Contrastes calculés, navigation clavier et libellés vérifiés ; pas d’audit RGAA/WCAG complet.']
  ];

  MV.aiDeclaration = {
    tool: 'Claude (Anthropic, modèle Claude Sonnet 5.5) utilisé via Claude Code, avec les skills « copywriting » et « direction artistique ».',
    help: 'Écriture du code de la boutique de démonstration, rédaction des contenus (descriptions produits, textes SEO, quatre pages légales fictives, justifications d’extensions, note de recommandations) et mise en page du dossier de preuves.',
    resp: 'Rémi Garcia a fourni le sujet et le cadrage, et reste responsable des réglages effectués, de leur vérification et de la qualité des livrables.'
  };
})(typeof window !== 'undefined' ? window : globalThis);
