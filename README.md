<div align="center">

<img src="logo.png" alt="Linted" width="360">

### Une vue liste détaillée pour Vinted, directement dans Firefox

![Firefox](https://img.shields.io/badge/Firefox-115%2B-FF7139?logo=firefoxbrowser&logoColor=white)
![Manifest](https://img.shields.io/badge/Manifest-V3-007782)
![Données](https://img.shields.io/badge/collecte%20de%20donn%C3%A9es-aucune-2ea44f)

</div>

---

**Linted** remplace la grille de résultats de [vinted.fr](https://www.vinted.fr) par une liste lisible : grande photo, marque, titre, prix, frais de protection, vendeur, score de recherche… sans quitter la page et sans toucher à ton compte.

## Fonctionnalités

| | |
|---|---|
| 📋 **Vue liste** | Une ligne par article avec photo en grand, marque, état/taille, prix, total « frais inclus », pastilles *PRO* et *Boosté*, nombre de favoris. |
| 🔄 **Bascule liste / grille** | Un bouton dans la barre des résultats. Le choix est mémorisé pour l'onglet. |
| 🖍️ **Surlignage de la recherche** | Les mots de ta recherche sont surlignés dans les résultats, sans tenir compte des accents ni de la casse. |
| ⚡ **Pages voisines préchargées** | Les pages précédente et suivante sont lues en arrière-plan, avec une pause entre les requêtes et sans rien refaire si elles sont déjà en mémoire. |
| 🔁 **Navigation fluide** | Suit les changements de page et de recherche sans rechargement. |

L'extension est active sur les pages `vinted.fr/catalog…` et `vinted.fr/brand/…`.

## Installation

### Test rapide (temporaire)

1. Ouvre `about:debugging#/runtime/this-firefox` dans Firefox.
2. Clique sur **Charger un module complémentaire temporaire…**
3. Sélectionne [`extension/manifest.json`](extension/manifest.json).

Le module disparaît au redémarrage de Firefox.

### Installation permanente

Firefox exige une extension signée. Deux options :

- **Signer l'extension** sur [addons.mozilla.org](https://addons.mozilla.org/developers/) (distribution « non listée » possible, donc privée), avec le paquet généré par :
  ```bash
  npx web-ext build --source-dir extension
  ```
- Utiliser **Firefox Developer Edition** ou **Nightly** avec `xpinstall.signatures.required` à `false` dans `about:config`.

## Fonctionnement

Vinted est une application Next.js : les articles de chaque page sont déjà présents dans les données envoyées par le serveur (`self.__next_f`). Linted les récupère **sans appeler d'API privée** :

1. **Extraction** : lecture des données de la page courante, puis de la page précédente et suivante via un simple `fetch` de la page HTML, avec ta session.
2. **Mémoire** : les articles sont gardés dans le `sessionStorage` de l'onglet, par recherche.
3. **Rendu** : une ligne est insérée devant chaque carte du site. Les cartes d'origine sont seulement masquées par CSS, jamais modifiées.
4. **Un seul cycle de mise à jour** : un unique `MutationObserver` (anti-rebond) pilote la vue liste, le surlignage et les boutons.

### Structure

```
extension/
├── manifest.json          Manifest V3, cible Firefox
├── icons/                 Icônes 32 / 48 / 96 / 128 px
└── content/
    ├── core.js            Espace de noms partagé et utilitaires
    ├── data.js            Extraction et mémoire des articles
    ├── rows.js            Vue liste
    ├── highlight.js       Surlignage des mots de la recherche
    ├── view-toggle.js     Bouton liste / grille
    ├── main.js            Observateur unique et cycle de mise à jour
    └── styles.css         Tous les styles
```

## Confidentialité

- Aucune donnée n'est collectée, stockée à distance ni envoyée à un tiers (`data_collection_permissions: none`).
- Les seules requêtes réseau sont celles vers `vinted.fr` pour lire les pages de résultats voisines.
- Le bouton « like » des lignes est **local** : il n'envoie rien à Vinted.
- Aucune permission particulière n'est demandée, hormis l'accès aux pages `vinted.fr` listées ci-dessus.

## Dépannage

- **La liste reste vide** : ouvre la console de la page et cherche les messages `[Linted]`. Ils indiquent combien d'articles ont été lus et depuis quelle page.
- **Une carte n'a pas toutes ses infos** : la ligne est reconstruite dès que les données arrivent.
- **Vinted change son interface** : les sélecteurs (`data-testid`, classes) sont regroupés en haut de [`rows.js`](extension/content/rows.js) et [`core.js`](extension/content/core.js).

## Avertissement

Projet personnel et indépendant, **non affilié à Vinted**. Il ne modifie que l'affichage côté navigateur. Le nom et la marque Vinted appartiennent à leurs propriétaires.

---

<div align="center">
Fait par <b>Harlock</b>
</div>
