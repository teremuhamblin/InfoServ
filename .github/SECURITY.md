# Politique de sécurité

## Versions concernées

InfoServ est un site statique dont les fichiers publiés se trouvent sur la branche `main`. Toutes les versions visibles du dépôt peuvent être concernées jusqu'à la publication d'un correctif.

## Signaler une vulnérabilité

N'utilisez pas une issue publique pour signaler une faille de sécurité. Les rapports publics peuvent exposer les utilisateurs avant la publication d'un correctif.

Signalez une vulnérabilité via les **GitHub Security Advisories** du dépôt, accessibles depuis l'onglet **Security** :

https://github.com/teremuhamblin/InfoServ/security/advisories

Dans votre rapport, indiquez :

- une description claire du problème ;
- les fichiers ou URL concernés ;
- les étapes permettant de reproduire le problème ;
- l'impact estimé ;
- toute preuve de concept nécessaire, limitée au minimum requis ;
- les données de preuve qui ont été collectées.

Ne tentez pas d'accéder à des données qui ne vous appartiennent pas, ne modifiez pas les informations d'autres utilisateurs et n'altérez pas le service. Ne réalisez aucun test susceptible d'affecter la disponibilité du site ou de tiers.

## Périmètre

Les vulnérabilités couvertes peuvent notamment concerner :

- les scripts JavaScript exécutés dans le navigateur ;
- les liens, redirections ou ressources externes ;
- les données injectées dans les pages HTML ;
- les dépendances CDN, notamment AOS et Font Awesome ;
- les erreurs de configuration susceptibles d'exposer des données personnelles ;
- les problèmes d'intégrité ou de confidentialité liés au code du dépôt.

Ce dépôt ne contient pas actuellement de fonctionnalité serveur ou de base de données. Les formulaires ou systèmes d'authentification ajoutés ultérieurement doivent faire l'objet d'une analyse dédiée.

## Traitement des rapports

Après réception d'un rapport :

1. nous confirmerons sa réception ;
2. nous évaluerons sa reproductibilité et son impact ;
3. nous préparerons et testerons un correctif ;
4. nous publierons une annonce ou une advisory avec les personnes concernées lorsque cela sera utile ;
5. nous créditerons le chercheur sur sa demande, sauf préférence contraire.

Les délais peuvent varier selon la complexité du correctif. Les coordonnées professionnelles définitives doivent être ajoutées à ce document dès qu'elles seront disponibles.

## Divulgation responsable

Veuillez nous laisser un délai raisonnable pour corriger une vulnérabilité avant toute divulgation publique. Ne publiez pas de données personnelles, de secrets ou d'informations permettant d'exploiter le problème sans nécessité.

Pour les questions générales de sécurité sans vulnérabilité à signaler, utilisez les [issues GitHub](https://github.com/teremuhamblin/InfoServ/issues).
