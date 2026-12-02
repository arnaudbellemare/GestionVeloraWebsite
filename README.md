# Gestion Velora

Site web Gestion Velora - design inspiré de Waabi.ai et PropVault : thème sombre, typographie Playfair Display, animations fluides, sections complètes.

## Structure

- **Hero** - Full viewport, split headline « Votre tranquillité. Notre affaire. », image Unsplash
- **Stats** - Métriques (immeubles, taux d'occupation, etc.)
- **Qui sommes-nous** - Présentation
- **Labels de valeur** - Transparent / Proactif / Fiable (toggle Waabi-style)
- **Ce que nous faisons** - Cartes services (Syndicat, Airbnb, Location)
- **Nos standards** - Mission
- **Partenaires de confiance** - Témoignages carousel + marquee logos
- **Insights** - Cartes blog
- **Contact** - Formulaire rond (3 champs) + CTA

## Démarrage

```bash
npm install
npm run dev
```

## Mesure SEO (cycle ~30 jours)

- **GA4** : rapports *Acquisition* > *Traffic acquisition* (organic) et *Pages et écrans* pour les landing *insights* (chemins `/blog/*`). Vérifier que les `page_view` SPA sont bien enregistrés après navigation.
- **Google Search Console** : performances par requête (impressions, clics) et pages ; surveiller les anomalies d’indexation.
- **Google AI Overviews / AI Mode** : rapport *Generative AI performance* de Search Console (impressions depuis juin 2026, clics et CTR depuis le 1er décembre 2026, par page). L’API Search Analytics n’expose pas ces données au 2 décembre 2026 : `npm run seo:gsc-export` ne les couvre pas, exporter le tableau depuis l’interface. Les groupes de requêtes IA du rapport *Insights* se déploient graduellement; la part d’impressions n’apparaît qu’au-delà de 100 impressions par groupe. Source : https://developers.google.com/search/blog/2026/12/search-generative-ai-insights
- **Autres moteurs (ChatGPT, Perplexity, Claude, Gemini)** : pas de tableau de bord natif ; échantillonner des requêtes cibles et noter la présence (outils externes ou revue manuelle), plus l’événement GA4 `ai_referral_visit`.

## GA4 / GTM event mapping

`src/lib/analytics.ts` centralise les événements `dataLayer` pour GA4 :

- **Catalog / content** : `view_item_list`, `select_item`
- **Lead** : `generate_lead`
- **AI / Vertex-ready** : `ai_search`, `ai_search_result_click`, `ai_chat_message`, `ai_response_view`

Paramètres recommandés pour AI search/chat :

- `search_query`
- `result_position`
- `result_url`
- `message_length`
- `ai_response_length`
- `ai_provider` (ex: `vertex_ai`)

## Thème

Bouton lune/soleil dans le header pour basculer entre mode clair et sombre.

## Dates de contenu

`src/data/pageDates.ts` centralise les dates vérifiées des pages statiques et
reprend les `dateModified` des articles et comparatifs. Les deux générateurs de
sitemap et les copies Markdown utilisent ces mêmes dates. Sans date vérifiée,
omettre `lastmod` et `dateModified` : ne pas utiliser la date du build, le mtime,
ni convertir une vérification mensuelle de chiffres en date de révision de page.

Après une modification substantielle, mettre à jour la date du contenu concerné
avec sa preuve éditoriale ou son commit. Une correction de métadonnées seule ne
justifie pas de rafraîchir toutes les dates. Vérification locale :
`npm run build`, `npm run sitemap`, puis `npm run test:dates`.

## Parité de la page d'accueil

Après `npm run build`, `npm run test:homepage` compare le titre, la FAQ et les
chiffres FR/EN du HTML généré aux composants React. Ce contrôle fait aussi partie
de `npm run seo:verify`. Les chiffres publiés sont dans `src/data/homepage.ts`.

## Tableaux de prix de copropriété

`src/data/condoPricing.ts` reprend les informations publiées sur `/tarifs` et la
page du syndicat. Les montants par taille sont des exemples calculés, pas une
grille de prix par tranche. Les prix manquants restent signalés. Après le build,
`npm run test:pricing` vérifie les tableaux FR/EN, leurs calculs et la parité HTML,
React et Markdown. Le contrôle est inclus dans `npm run seo:verify`.

Depuis le 1er décembre 2026, les petits syndicats de 6 à 12 unités peuvent être
tarifés dès 25 $ par unité par mois (forfait Essentiel). Les constantes
`SMALL_SYNDICATE_RATE` et `SMALL_SYNDICATE_MAX_UNITS` de `src/data/condoPricing.ts`
alimentent les tableaux, l’estimateur de la page d’accueil et le test.

## Références juridiques en copropriété

Revue du 29 novembre 2026 : le registre et sa consultation relèvent des articles
1070 et 1070.1 du Code civil; le carnet de l’article 1070.2; le fonds de prévoyance
et son étude de l’article 1071. Les Lois 16 (2019) et 31 (2024) et le règlement
entré en vigueur le 14 août 2025 encadrent le carnet et l’étude. La Loi 141
(2018) concerne notamment l’assurance et le fonds d’auto assurance (art. 1071.1
et 1073); son article 638 a aussi ajouté la description des parties privatives
au registre. Ne pas remplacer systématiquement « 141 » par « 16 ».

Les neuf articles corrigés citent les sources officielles :
[Code civil, livre IV](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/CodificationsAdministratives/CCQ_LIVRE_IV.pdf),
[règles de gestion des copropriétés](https://www.quebec.ca/habitation-territoire/achat-vente/condos-coproprietes/mesures-coproprietes),
et, dans le guide Loi 141, [loi sanctionnée en 2018](https://www.publicationsduquebec.gouv.qc.ca/fileadmin/Fichiers_client/lois_et_reglements/LoisAnnuelles/fr/2018/2018C23F.PDF).
Le guide PDF a été contrôlé : il cite déjà le Code civil et ne contient pas
d’attribution à la Loi 141. Après le build, `npm run test:law-citations` contrôle
les citations FR/EN et les sorties HTML/JSON-LD/Markdown; il fait aussi partie
de `npm run seo:verify`.
