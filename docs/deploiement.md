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

## ↩️ Retour arrière

Si le site publié est dégradé après une fusion :

1. Identifier la PR fusionnée à l'origine du problème dans l'historique de `main`.
2. Ouvrir une PR de revert de cette fusion plutôt que de réécrire l'historique de `main`.
3. Attendre les workflows verts, fusionner le revert, puis vérifier l'URL publique.
4. Corriger ensuite la cause sur une nouvelle branche, avec un test ou une validation qui couvre le cas rencontré.
