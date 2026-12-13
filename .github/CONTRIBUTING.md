# Contribuer à InfoServ

Merci de votre intérêt pour InfoServ. Ce dépôt contient le site vitrine statique de TheMadDoG.tmdg, destiné aux particuliers, TPE/PME et associations de Toulouse et d'Occitanie.

## Avant de commencer

- Consultez le [README.md](../README.md) pour connaître les objectifs, les technologies et l'arborescence du projet.
- Vérifiez les issues ouvertes afin d'éviter les doublons.
- Pour une modification importante, ouvrez une issue avant de commencer afin de définir l'approche avec les mainteneurs.
- Aucune dépendance locale n'est nécessaire. Une connexion Internet est toutefois nécessaire pour charger les ressources CDN utilisées par le site.

## Installation locale

```bash
git clone https://github.com/teremuhamblin/InfoServ.git
cd InfoServ
python -m http.server 8000
```

Ouvrez ensuite `http://localhost:8000`.

## Types de contributions

Les contributions peuvent notamment concerner :

- la correction de défauts HTML, CSS ou JavaScript ;
- l'amélioration de la présentation responsive ;
- l'accessibilité, notamment les contrastes, les alternatives textuelles et la navigation clavier ;
- la correction orthographique et grammaticale ;
- la mise à jour des contenus liés à Toulouse et à l'Occitanie ;
- la conformité RGPD, les mentions légales et la confidentialité ;
- les améliorations SEO local et les données structurées ;
- les dépendances ou ressources tierces.

Ne publiez pas de données personnelles, d'identifiants, de secrets, de clés API ou d'informations professionnelles sensibles dans les fichiers source, les issues ou les captures d'écran.

## Convention des modifications

### HTML

- Conservez `lang="fr"` sur les documents HTML.
- Utilisez des éléments sémantiques adaptés.
- Associez chaque champ de formulaire à son libellé.
- Renseignez les attributs `alt` des images.
- Évitez les identifiants dupliqués.
- Ajoutez `rel="noopener noreferrer"` aux liens externes ouvrant un nouvel onglet.

### CSS

- Réutilisez les conventions et les classes existantes dans `css/style.css`, `css/menu.css` et `css/slide.css`.
- Vérifiez les modifications sur ordinateur et sur mobile.
- Préservez les contrastes et les états de focus visibles.
- N'utilisez pas `font-family="cursive"` sur les éléments HTML ; déclarez les polices dans CSS.

### JavaScript

- Préservez les fonctions existantes et chargez les scripts avec `defer` lorsqu'ils sont liés au chargement de la page.
- Évitez les bibliothèques supplémentaires si une solution native suffit.
- N'insérez aucune donnée sensible ou aucun appel externe inutile.

### Contenus

- Relisez l'orthographe et l'accord des textes en français.
- Remplacez les contenus d'exemple par des informations vérifiées avant publication.
- Les coordonnées professionnelles, les liens sociaux, le SIREN/SIRET, l'hébergeur et la raison sociale doivent être renseignés précisément.

## Vérifications avant une Pull Request

Avant de proposer une modification :

1. Actualisez votre branche depuis `main`.
2. Testez la page avec un serveur local.
3. Vérifiez les liens internes et les ancres modifiées.
4. Vérifiez l'affichage responsive et la navigation mobile.
5. Vérifiez la console du navigateur et les erreurs de chargement.
6. Relisez les textes pour vérifier l'accessibilité, les fautes et les contenus personnels.
7. Décrivez précisément le problème, la solution et les tests effectués dans la Pull Request.

Une bonne Pull Request reste limitée à un sujet et contient des captures d'écran pour les changements visibles.

## Signaler un problème

Utilisez les [issues GitHub](https://github.com/teremuhamblin/InfoServ/issues) pour :

- signaler un défaut ;
- proposer une amélioration ;
- demander une clarification ;
- discuter d'un contenu ou d'une structure.

Pour une vulnérabilité de sécurité, suivez plutôt les instructions de [SECURITY.md](SECURITY.md).

## Licence

Ce dépôt est distribué sous licence **CC0-1.0**. En contribuant, vous acceptez que votre contribution soit publiée sous cette licence, sauf accord contraire écrit avec les mainteneurs.
