# InfoServ 1.8

**Site vitrine professionnel de TheMadDoG.tmdg — services informatiques à Toulouse et en Occitanie**

---

[![HTML5](https://img.shields.io/badge/HTML5-blue?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-blue?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

---

[![Licence CC0 1.0](https://img.shields.io/badge/license-CC0_1.0-lightgrey)](LICENSE)

---

InfoServ est un site vitrine statique destiné aux particuliers, TPE/PME et associations souhaitant obtenir un accompagnement en réseau, télécommunications, développement, intelligence économique et sécurité des systèmes d’information.

> **État du projet :** version de démonstration prépublication. Plusieurs coordonnées, partenaires et contenus éditoriaux restent à remplacer par des informations professionnelles vérifiées.

## Sommaire

- [Aperçu](#aperçu)
- [Contenu du site](#contenu-du-site)
- [Technologies](#technologies)
- [Structure du dépôt](#structure-du-dépôt)
- [Installation locale](#installation-locale)
- [Déploiement](#déploiement)
- [Personnalisation](#personnalisation)
- [Qualité et conformité](#qualité-et-conformité)
- [Contribution](#contribution)
- [Licence](#licence)

## Aperçu

La page d’accueil `index.html` présente les prestations, les formations, les partenaires, les missions et le profil de TheMadDoG.tmdg. La navigation combine des menus déroulants, une navigation mobile en CSS et des liens vers des pages dédiées.

Les principales capacités sont :

- six domaines de prestation ;
- quatre formats de formation ;
- pages dédiées pour les prestations et les formations ;
- galerie de réalisations ;
- pages partenaires, assistance, historique et missions ;
- mentions légales et politique de confidentialité ;
- animations au défilement via AOS ;
- mise en page responsive ;
- données structurées `LocalBusiness` sur la page d’accueil.

## Contenu du site

| Domaine | Page |
| --- | --- |
| Réseau informatique | `reseau_informatique.html` |
| Télécommunication | `telecommunication.html` |
| Génie logiciel | `genie_logiciel.html` |
| Intelligence économique | `intelligence_economique.html` |
| Technologie internet | `technologie_internet.html` |
| Sécurité des systèmes d’information | `securite_des_si.html` |

| Formation | Page |
| --- | --- |
| Certification | `certification.html` |
| Séminaire | `seminaire.html` |
| Conférence | `conference.html` |
| Atelier | `atelier.html` |

Pages institutionnelles :

- `historique.html`
- `mission.html`
- `partenaires_locaux.html`
- `partenaires_internationaux.html`
- `assistance.html`
- `telechargement.html`
- `mentions_legales.html`
- `politique_confidentialite.html`

## Technologies

- **HTML5** — contenu sémantique et liens internes
- **CSS3** — mise en page responsive dans `css/`
- **JavaScript** — interactions légères dans `js/script.js`
- **AOS 2.3.4** — animations au défilement
- **Font Awesome 6.1.1** — pictogrammes

Le dépôt ne nécessite ni gestionnaire de paquets ni étape de compilation. AOS et Font Awesome sont chargés depuis des CDN ; une connexion Internet est donc nécessaire pour afficher ces ressources.

## Structure du dépôt

```text
.
├── index.html                  # Page d'accueil
├── *.html                      # Pages publiques dédiées
├── css/
│   ├── style.css               # Styles principaux
│   ├── menu.css                # Navigation principale
│   └── slide.css               # Galerie et diaporama
├── js/
│   └── script.js               # JavaScript du site
├── images/                     # Visuels du site
├── docs/
│   └── structure.md            # Structure détaillée
├── .github/
│   ├── CONTRIBUTING.md         # Guide de contribution
│   ├── CODE_OF_CONDUCT.md      # Code de conduite
│   └── SECURITY.md             # Politique de sécurité
├── LICENSE                     # Licence CC0-1.0
└── README.md
```

## Installation locale

Aucune dépendance n’est à installer.

```bash
git clone https://github.com/teremuhamblin/InfoServ.git
cd InfoServ
python3 -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000`.

Le serveur Python est prévu uniquement pour le développement local. Il ne doit pas être utilisé comme serveur de production.

## Déploiement

Le site peut être publié sur toute solution d’hébergement statique :

- GitHub Pages ;
- un hébergement web classique ;
- Netlify, Cloudflare Pages ou Vercel ;
- un serveur HTTP configuré pour servir les fichiers HTML à la racine.

Pour GitHub Pages, sélectionner dans **Settings → Pages** :

- **Source :** Deploy from a branch ;
- **Branch :** `main` ;
- **Folder :** `/ (root)`.

Ne configurez pas de redirection vers un sous-répertoire tant que `index.html` reste à la racine du dépôt.

## Personnalisation

Avant une mise en production, remplacer les contenus provisoires :

1. Adresse professionnelle, téléphone et e-mail :
   - `index.html`
   - toutes les pages affichant le pied de page
   - `mentions_legales.html`
   - `politique_confidentialite.html`
   - `assistance.html`
2. Liens LinkedIn et Instagram.
3. Nom, statut, SIREN/SIRET, adresse de l’éditeur, directeur de publication et hébergeur dans `mentions_legales.html`.
4. Partenaires présents dans `partenaires_locaux.html` et `partenaires_internationaux.html`.
5. Réalisations de démonstration et dates présentes dans `index.html`.
6. Horaires d’ouverture indiqués dans le pied de page.
7. Visuels et logos propriétaires dans `images/`.

Les valeurs placeholders actuellement visibles incluent notamment `contact@votre-domaine.fr`, `+33 X XX XX XX XX` et les mentions « à renseigner » ou « à remplacer ».

## Qualité et conformité

Avant publication, vérifier au minimum :

- tous les liens internes et externes ;
- les ancres du menu principal ;
- l’affichage ordinateur, tablette et mobile ;
- les attributs `alt`, les contrastes et la navigation clavier ;
- l’absence d’identifiants HTML dupliqués ;
- les messages de la console du navigateur ;
- les droits d’utilisation des images et logos ;
- les informations légales et professionnelles ;
- les traitements de données, cookies et services tiers ;
- l’éligibilité locale et les données structurées SEO.

Les mentions légales et la politique de confidentialité sont présentes, mais nécessitent des informations vérifiées avant tout usage professionnel.

Pour les standards de contribution HTML, CSS et JavaScript, consulter [CONTRIBUTING.md](.github/CONTRIBUTING.md).

## Contribution

Les propositions sont les bienvenues : corrections de contenu, responsive, accessibilité, qualité du code, référencement local ou conformité.

Avant toute contribution :

1. consultez les issues ouvertes ;
2. créez une branche dédiée ;
3. testez le site sur un serveur local ;
4. vérifiez les pages concernées sur plusieurs tailles d’écran ;
5. documentez précisément les changements dans la Pull Request.

Consultez le [guide de contribution](.github/CONTRIBUTING.md) et le [code de conduite](.github/CODE_OF_CONDUCT.md).

## Licence

Le contenu de ce dépôt est distribué sous licence **CC0-1.0**. Consultez [LICENSE](LICENSE) pour le texte complet.
