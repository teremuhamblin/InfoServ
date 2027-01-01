# 🏗️ Architecture

<img src="assets/banner.svg" alt="InfoServ" width="100%">

## 🧩 Principes
- ⚡ **Statique** : HTML/CSS/JS, aucun build, aucune base de données.
- ♿ **Accessible** : sémantique, focus, contraste, mouvements réduits.
- 🛡️ **Sûr** : pas de collecte serveur, liens externes `noopener`, CodeQL.
- 🔎 **Visible** : métadonnées, Open Graph, JSON-LD, sitemap.

```mermaid
sequenceDiagram
    participant V as 👤 Visiteur
    participant P as 🌐 Pages
    participant S as 📄 Site statique
    V->>P: Demande une page
    P->>S: Sert HTML/CSS/JS
    S-->>V: Affiche + navigation accessible
```

| Couche | Rôle |
|---|---|
| 📄 `*.html` | Contenu et SEO |
| 🎨 `css/` | Design responsive |
| ⚡ `js/` | Navigation et animations |
| 🧩 `.github/` | CI/CD et communauté |
