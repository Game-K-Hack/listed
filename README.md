<div align="center">

<img src="logo.png" alt="Listed" width="360">

### Une vue liste détaillée pour Vinted, directement dans Firefox

![Firefox](https://img.shields.io/badge/Firefox-115%2B-FF7139?logo=firefoxbrowser&logoColor=white)
![Manifest](https://img.shields.io/badge/Manifest-V3-007782)
![Données](https://img.shields.io/badge/collecte%20de%20donn%C3%A9es-aucune-2ea44f)

</div>

---

**Listed** remplace la grille de résultats de [vinted.fr](https://www.vinted.fr) par une liste lisible : grande photo, marque, titre, prix, frais de protection, vendeur, score de recherche… sans quitter la page et sans toucher à ton compte.

## Fonctionnalités

| | |
|---|---|
| **Vue liste** | Une ligne par article avec photo en grand, marque, état/taille, prix, total « frais inclus », pastilles *PRO* et *Boosté*, nombre de favoris. |
| **Bascule liste / grille** | Un bouton dans la barre des résultats. Le choix est mémorisé pour l'onglet. |
| **Surlignage de la recherche** | Les mots de ta recherche sont surlignés dans les résultats, sans tenir compte des accents ni de la casse. |
| **Pages voisines préchargées** | Les pages précédente et suivante sont lues en arrière-plan, avec une pause entre les requêtes et sans rien refaire si elles sont déjà en mémoire. |
| **Navigation sans rechargement** | Suit les changements de page et de recherche sans rechargement. |

L'extension est active sur les pages `vinted.fr/catalog…` et `vinted.fr/brand/…`.

## Aperçu

La grille de Vinted (à gauche) devient une liste détaillée (à droite), avec un bouton pour basculer de l'une à l'autre.

<p align="center">
  <img src="docs/comparison.jpg" alt="Grille de Vinted à gauche, vue liste de Listed à droite" width="900">
</p>

Les mots de la recherche peuvent être surlignés dans les titres et les descriptions :

<p align="center">
  <img src="docs/highlight.png" alt="Vue liste avec les mots de la recherche surlignés" width="900">
</p>

Chaque ligne regroupe l'essentiel d'un article : marque, état, taille, vendeur, prix, total frais inclus et frais de protection.

<p align="center">
  <img src="docs/row.png" alt="Gros plan sur une ligne de la vue liste" width="900">
</p>

## Installation

### Extension Firefox (recommandé)

Listed est signé par Mozilla : l'installation se fait en un clic, sans manipulation.

- **[Installer depuis addons.mozilla.org](https://addons.mozilla.org/fr/firefox/addon/listed/)** (mises à jour automatiques)
- **[Télécharger le dernier XPI](https://github.com/Game-K-Hack/listed/releases/latest/download/listed.xpi)** : ouvre le lien dans Firefox et accepte l'installation.

### Userscript (Tampermonkey, Violentmonkey, Greasemonkey)

Même fonctionnalités, pour les autres navigateurs ou si tu préfères un gestionnaire de scripts.

1. Installe [Tampermonkey](https://www.tampermonkey.net/) ou [Violentmonkey](https://violentmonkey.github.io/).
2. **[Clique ici pour installer le script](https://raw.githubusercontent.com/Game-K-Hack/listed/master/userscript/listed.user.js)** : le gestionnaire propose l'installation, et le script se met ensuite à jour tout seul.

N'active pas l'extension et le userscript en même temps : les deux modifieraient la page.

## Développement

Le code source est dans [`extension/`](extension/). Le userscript est **généré** à partir de ces mêmes fichiers, il ne faut donc pas le modifier à la main :

```bash
node scripts/build-userscript.mjs
```

Pense à relancer cette commande, et à monter `version` dans [`manifest.json`](extension/manifest.json), avant chaque publication.

## Confidentialité

- Aucune donnée n'est collectée, stockée à distance ni envoyée à un tiers (`data_collection_permissions: none`).
- Les seules requêtes réseau sont celles vers `vinted.fr` pour lire les pages de résultats voisines.
- Le bouton « like » des lignes est **local** : il n'envoie rien à Vinted.
- Aucune permission particulière n'est demandée, hormis l'accès aux pages `vinted.fr` listées ci-dessus.

## Avertissement

Projet personnel et indépendant, **non affilié à Vinted**. Il ne modifie que l'affichage côté navigateur. Le nom et la marque Vinted appartiennent à leurs propriétaires.
