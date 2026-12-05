# InfoServ 1.8

### Services informatiques à Toulouse

Site vitrine statique de **TheMadDoG.tmdg**, prestataire informatique basé à **Toulouse (Haute-Garonne, Occitanie, France)**. Il présente ses domaines d'expertise, ses formations, ses partenaires et ses moyens de contact pour les particuliers, TPE/PME et associations de la Métropole toulousaine et de la région Occitanie.

---

![HTML5](https://img.shields.io/badge/HTML5-blue?logo=html5&logoColor=red)
![CSS3](https://img.shields.io/badge/CSS3-white?logo=css3&logoColor=red)
![JavaScript](https://img.shields.io/badge/JavaScript-red?logo=javascript&logoColor=red)

---

![Langue](https://img.shields.io/badge/langue-fran%C3%A7ais-white)
![Zone](https://img.shields.io/badge/zone-Toulouse%20%C2%B7%20Occitanie-white)

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Structure de la page](#structure-de-la-page)
- [Navigation](#navigation)
- [Technologies](#technologies)
- [Arborescence](#arborescence)
- [Installation](#installation)
- [Conformité France / UE](#conformité-france--ue)
- [Référencement local](#référencement-local)
- [Améliorations recommandées](#améliorations-recommandées)
- [Contact](#contact)
- [Licence](#licence)

## Aperçu

`index.html` est la page d'accueil du site. Elle est organisée en sections ancrées (`#home`, `#destination`, `#services`, `#gallery`, `#partenaire`, `#blogs`, `#book-form`). Le menu comporte des sous-menus déroulants et une version mobile en CSS pur. Les animations au défilement utilisent AOS.

## Fonctionnalités

- Menu à sous-menus, avec bascule mobile via `<input type="checkbox">`.
- Animations d'apparition au scroll (AOS, durée 800 ms).
- 6 domaines de prestation et 4 types de formation.
- Sections partenaires, missions, actualités et présentation.
- Pied de page avec réseaux sociaux et coordonnées.
- Mise en page responsive.

## Structure de la page

| Section | Ancre | Contenu |
|---|---|---|
| En-tête | `header` | Logo « TheMadDoG.tmdg – Services informatiques », menu, visuel cybersécurité |
| Accueil | `#home` | Accroche locale (« Votre informaticien à Toulouse ») et bouton d'appel à l'action |
| Prestations | `#destination` | 6 cartes de domaines |
| Formations | `#services` | Certification, Séminaire, Conférence, Atelier |
| Galerie | `#gallery` | Diaporama de réalisations |
| Partenaires | `#partenaire` | Partenaires locaux (Toulouse/Occitanie) et européens/internationaux |
| Présentation | `#blogs` | Historique et actualités |
| Missions | `#mission` | Formation, cybersécurité, accompagnement des entreprises locales |
| Profil | `#equipe` | Présentation de TheMadDoG.tmdg |
| Pied de page | `#book-form` | Réseaux sociaux, support, coordonnées, mentions légales |

### Domaines de prestation

1. Réseau informatique (câblage, Wi-Fi, VPN, supervision)
2. Télécommunication (téléphonie IP, fibre, 4G/5G)
3. Génie logiciel (applications web et sur mesure)
4. Intelligence économique (veille concurrentielle et technologique)
5. Technologie internet (sites web, hébergement, SEO local)
6. Sécurité des SI (audit, durcissement, sensibilisation)

### Profil

| Pseudo | Rôle |
|---|---|
| TheMadDoG.tmdg | Développeur logiciel, spécialiste réseau et sécurité des systèmes d'information |

## Navigation

| Menu | Entrées |
|---|---|
| Accueil | `index.html` |
| Présentation | Historique, Mission, Profil |
| Prestation | Réseau, Télécom, Génie logiciel, Intelligence économique, Technologie internet, Sécurité des SI |
| Formation | Certification, Séminaire, Conférence, Atelier |
| Partenaire | Locaux (Toulouse/Occitanie), Européens et internationaux |
| Support | Assistance, Téléchargement |
| Contact | Ancre `#book-form` |

## Technologies

- **HTML5**, **CSS3** (`style.css`, `menu.css`, `slide.css`) et **JavaScript** (`script.js`, chargé avec `defer`).
- [AOS 2.3.4](https://michalsnik.github.io/aos/) : animations au scroll.
- [Font Awesome](https://fontawesome.com/) 5.15.4 et 6.1.1 : icônes (CDN cdnjs).

## Arborescence

```text
InfoServ1.8/
├── index.html
├── reseau_informatique.html
├── telecommunication.html
├── genie_logiciel.html
├── intelligence_economique.html
├── technologie_internet.html
├── securite_des_si.html
├── certification.html
├── seminaire.html
├── conference.html
├── atelier.html
├── partenaires_locaux.html
├── partenaires_internationaux.html
├── assistance.html
├── telechargement.html
├── historique.html
├── mission.html
├── mentions_legales.html
├── politique_confidentialite.html
├── css/        (style.css, menu.css, slide.css)
├── js/         (script.js)
└── images/
```

## Installation

Aucune dépendance locale. Une connexion Internet est nécessaire pour les CDN.

```bash
git clone [https://github.com/TheMadDoG-tmdg/InfoServ1.8.git](https://github.com/TheMadDoG-tmdg/InfoServ1.8.git)
cd InfoServ1.8
python -m http.server 8000
# puis ouvrir http://localhost:8000
```

Remplacez l'URL du dépôt par la vôtre si elle diffère.

## Conformité France / UE

- **Mentions légales** : l'éditeur doit être identifié (nom ou raison sociale, adresse, SIREN/SIRET si activité professionnelle, hébergeur). Ajouter `mentions_legales.html`.
- **RGPD** : ajouter une politique de confidentialité, surtout si un formulaire de contact est mis en place.
- **Cookies et tiers** : les CDN (cdnjs) transmettent l'adresse IP des visiteurs. Héberger localement AOS et Font Awesome limite cet effet.
- **Statut professionnel** : si vous facturez des prestations, vérifiez votre statut (micro-entreprise, etc.) et vos obligations de facturation.
- **Accessibilité** : viser le RGAA/WCAG (contrastes, `alt` renseignés, navigation clavier).

## Référencement local

- Mettre `<html lang="fr">`.
- Titre conseillé : `TheMadDoG.tmdg – Informaticien à Toulouse | Réseau, Sécurité, Développement`.
- Ajouter une balise `meta description` mentionnant Toulouse et l'Occitanie.
- Intégrer des données structurées `LocalBusiness` (JSON-LD) avec l'adresse de Toulouse.
- Créer une fiche Google Business Profile et citer les quartiers ou communes desservis (Toulouse, Blagnac, Colomiers, Labège, Balma, etc.).

## Améliorations recommandées

- Corriger les `id` dupliqués (`services`) et la balise `</div>` en trop dans la galerie.
- Retirer l'attribut invalide `font-family="cursive"` et utiliser le CSS.
- Ne charger qu'une seule version de Font Awesome.
- Corriger l'orthographe (« Securiter », « Inteligence », « diffrent », « assitant », etc.).
- Remplacer les actualités d'exemple (2021-2022) par des réalisations locales datées.
- Ajouter `rel="noopener noreferrer"` aux liens externes.
- Remplacer l'e-mail en clair par un formulaire de contact pour limiter le spam.
- Mettre le copyright à jour (« © 2026 TheMadDoG.tmdg »).

## Contact

- Localisation : Toulouse (31), France
- Téléphone : `+33 X XX XX XX XX` (à renseigner)
- E-mail : `contact@votre-domaine.fr` (à renseigner)
- Disponibilité : lundi–vendredi, 9h–18h (à adapter)
- Réseaux : liens GitHub / LinkedIn / Instagram de TheMadDoG.tmdg (à renseigner)

## Licence

© 2026 TheMadDoG.tmdg – Toulouse, France.
Précisez ici la licence du dépôt (par exemple MIT) si vous souhaitez le rendre open source.
