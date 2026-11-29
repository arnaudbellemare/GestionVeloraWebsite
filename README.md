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
- **AEO / citations** : pas de tableau de bord natif ; échantillonner des requêtes cibles et noter présence dans résultats enrichis / AEO (outils externes ou revue manuelle).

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
