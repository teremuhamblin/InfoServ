# 🚀 Déploiement

## 🌐 Production
- URL : https://teremuhamblin.github.io/InfoServ/
- Source : GitHub Actions, workflow [pages.yml](../.github/workflows/pages.yml), branche `main`.
- HTTPS forcé dans **Settings → Pages**.

```mermaid
flowchart LR
    PR[🔀 PR] --> CI[✅ CI Ubuntu + Windows]
    PR --> QL[🛡️ CodeQL]
    CI --> M[🔒 main protégée]
    QL --> M
    M --> PG[🌐 Pages]
```

## ✅ Avant fusion
1. `python scripts/validate.py`
2. Workflows verts, 0 alerte de sécurité.
3. Aperçu mobile et clavier.
4. Après fusion : vérifier l’URL publique et le badge Pages.
