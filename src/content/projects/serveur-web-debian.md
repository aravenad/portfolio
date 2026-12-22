---
title: "Serveur web Debian : Apache, PostgreSQL, PHP"
summary: "J'ai rédigé en anglais le guide d'installation d'un serveur Debian 12 avec Apache, PostgreSQL et PHP. J'ai validé le serveur depuis la machine hôte."
teaser: "Guide d'installation en anglais d'un serveur web Debian."
tags: ["Linux", "Debian", "QEMU/KVM", "Apache", "PHP", "PostgreSQL"]
kind: "systems"
status: "termine"
team: "Seul"
year: 2025
order: 10
cover: network
sae: ["2.03"]
ac: ["AC13.02", "AC13.03", "AC13.04"]
---

## Contexte

Ce projet individuel associait administration système et rédaction technique.
Je devais rédiger en anglais le guide d'installation d'un serveur Debian 12
avec Apache, PostgreSQL et PHP. Le serveur devait être accessible depuis la
machine hôte.

## Objectifs

- Installer et configurer Apache, PostgreSQL et PHP pour servir des pages qui
  interrogent la base.
- Rendre le serveur accessible depuis la machine hôte.
- Documenter chaque étape dans un guide en anglais.

## Réalisation

### Phase 1 : préparation

J'ai créé une machine virtuelle sous QEMU/KVM et vérifié l'image de Debian 12.
J'ai installé le système sans environnement graphique.

### Phase 2 : installation des services

- **Apache** : je l'ai installé et démarré. Une redirection de port le rend
  accessible depuis l'hôte.
- **PostgreSQL** : j'ai créé un utilisateur et une base. J'ai ouvert les
  connexions externes dans `postgresql.conf` et `pg_hba.conf`.
- **PHP** : je l'ai installé avec le module Apache et le pilote PostgreSQL.
  Une page `info.php` confirme qu'il fonctionne.

### Phase 3 : validation

J'ai testé le serveur depuis l'hôte : le site sur `http://localhost:8080`, des
requêtes sur PostgreSQL, puis la gestion des bases avec phpPgAdmin. Des
captures d'écran documentent chaque étape.

## Résultats

Le guide permet de reconstruire le serveur pas à pas. Le serveur affiche des
pages dynamiques qui interrogent la base. J'ai travaillé la rédaction
technique en anglais, où une imprécision suffit à rendre une étape impossible
à reproduire.
