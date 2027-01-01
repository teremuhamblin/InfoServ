<div align="center">

<img src="docs/assets/banner.svg" alt="InfoServ — services informatiques à Toulouse" width="100%">

# 💻 InfoServ `v2.0.0`

### 🌐 Site vitrine de **TheMadDoG.tmdg** — réseau, sécurité, développement et formation à Toulouse 🇫🇷

[![CI](https://github.com/teremuhamblin/InfoServ/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/teremuhamblin/InfoServ/actions/workflows/ci.yml)
[![CodeQL](https://github.com/teremuhamblin/InfoServ/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/teremuhamblin/InfoServ/actions/workflows/codeql.yml)
[![Pages](https://github.com/teremuhamblin/InfoServ/actions/workflows/pages.yml/badge.svg?branch=main)](https://github.com/teremuhamblin/InfoServ/actions/workflows/pages.yml)
[![Release](https://img.shields.io/github/v/release/teremuhamblin/InfoServ?sort=semver&color=2563eb&logo=github)](https://github.com/teremuhamblin/InfoServ/releases/latest)
[![Licence](https://img.shields.io/github/license/teremuhamblin/InfoServ?color=16a34a)](LICENSE)
[![Dernier commit](https://img.shields.io/github/last-commit/teremuhamblin/InfoServ/main?color=7c3aed&logo=git&logoColor=white)](https://github.com/teremuhamblin/InfoServ/commits/main)
[![Issues](https://img.shields.io/github/issues/teremuhamblin/InfoServ?color=f59e0b&logo=github)](https://github.com/teremuhamblin/InfoServ/issues)
[![Stars](https://img.shields.io/github/stars/teremuhamblin/InfoServ?style=social)](https://github.com/teremuhamblin/InfoServ/stargazers)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Accessibilité](https://img.shields.io/badge/Accessibilité-WCAG_2.2-0f766e)
![Sécurité](https://img.shields.io/badge/Sécurité-CodeQL_%2B_Dependabot-dc2626)

**[🚀 Site](https://teremuhamblin.github.io/InfoServ/) · [📚 Docs](docs/README.md) · [🗂️ Project](https://github.com/teremuhamblin/InfoServ/projects) · [💬 Discussions](https://github.com/teremuhamblin/InfoServ/discussions) · [🏷️ Release](https://github.com/teremuhamblin/InfoServ/releases/latest)**

</div>

---

## ✨ Aperçu

InfoServ présente les prestations de **TheMadDoG.tmdg** pour particuliers, TPE/PME et associations : assistance, atelier, réseau, télécommunications, sécurité des SI, génie logiciel, intelligence économique, conférences, séminaires et certifications.

| 🎯 Domaine | 🧩 Contenu | 🔗 Page |
|---|---|---|
| 🛠️ Assistance & atelier | Dépannage, maintenance, accompagnement | [assistance.html](assistance.html) |
| 🌐 Réseau & télécoms | Infrastructure, connectivité, internet | [reseau_informatique.html](reseau_informatique.html) |
| 🛡️ Sécurité des SI | Protection et bonnes pratiques | [securite_des_si.html](securite_des_si.html) |
| 💻 Génie logiciel | Développement et technologies web | [genie_logiciel.html](genie_logiciel.html) |
| 🎓 Formation | Conférences, séminaires, certifications | [conference.html](conference.html) |

## 🧭 Architecture

```mermaid
flowchart LR
    U[👤 Visiteur] --> P[🌐 GitHub Pages]
    P --> H[📄 HTML5]
    H --> C[🎨 CSS3 responsive]
    H --> J[⚡ JavaScript]
    J --> A[✨ Animations & navigation]
    H --> S[🔎 SEO + JSON-LD]
    R[📦 Dépôt GitHub] --> CI[✅ CI Ubuntu + Windows]
    R --> Q[🛡️ CodeQL + Dependabot]
    CI --> P
```

## 🗂️ Structure

```text
InfoServ/
├── .github/   🧩 workflows, templates, Dependabot, CODEOWNERS
├── css/       🎨 feuilles de style
├── docs/      📚 documentation et assets SVG
├── js/        ⚡ scripts d’interface
├── *.html     📄 pages du site vitrine
└── README.md  📘 ce document (≤ 150 lignes)
```

## 🚀 Démarrage local

```bash
git clone https://github.com/teremuhamblin/InfoServ.git
cd InfoServ
python -m http.server 8000
# Ouvrir http://localhost:8000
```

> 💡 Aucune dépendance ni build : site 100 % statique, déployé par GitHub Pages.

## ✅ Qualité & sécurité

- 🧪 **CI** Ubuntu + Windows (jamais macOS) : structure, liens, HTML/CSS/JS, accessibilité.
- 🛡️ **CodeQL**, Dependabot, secret scanning, push protection : objectif **0 alerte**.
- ♿ Clavier, contraste, `prefers-reduced-motion`, liens externes sécurisés.
- 🔎 Open Graph/Twitter, JSON-LD, `robots.txt`, `sitemap.xml`, `site.webmanifest`.
- 🔒 `main` protégée, PR et contrôles requis, sans revue obligatoire.

## 🤝 Contribuer

1. 🍴 Forkez, puis branche `feat/…`, `fix/…` ou `docs/…`.
2. ✍️ Suivez [CONTRIBUTING.md](.github/CONTRIBUTING.md) et le [code de conduite](.github/CODE_OF_CONDUCT.md).
3. ✅ Workflows verts, puis PR avec le template fourni.
4. 🐛 Bug ou idée ? [Templates d’issue](https://github.com/teremuhamblin/InfoServ/issues/new/choose).

<details>
<summary>📌 Notes de version</summary>

- **v2.0.0** — modernisation professionnelle complète : [CHANGELOG.md](CHANGELOG.md).
- Déduite du tag `v1.9` (release 1.8.1) : saut majeur justifié par la refonte.
- Historique : [docs/changelog.md](docs/changelog.md) · [releases](https://github.com/teremuhamblin/InfoServ/releases).
</details>

## 📄 Licence

**CC0 1.0** — voir [LICENSE](LICENSE). © TheMadDoG.tmdg · Toulouse, Occitanie 🇫🇷
