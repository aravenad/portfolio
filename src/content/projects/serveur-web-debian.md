---
title: "Serveur web Debian : Apache, PostgreSQL, PHP"
summary: "Rédaction d'un guide d'installation en anglais pour un serveur Debian 12 équipé d'Apache, PostgreSQL et PHP, validé depuis la machine hôte."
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

Projet individuel : rédiger en anglais le guide d'installation d'un serveur
Debian 12 avec Apache, PostgreSQL et PHP, accessible depuis la machine hôte.
L'exercice associait administration système et rédaction technique.

## Objectifs

- Installer et configurer Apache, PostgreSQL et PHP pour servir des pages qui
  interrogent la base.
- Rendre le serveur accessible depuis la machine hôte.
- Documenter chaque étape dans un guide en anglais.

## Réalisation

### Phase 1 : préparation

Machine virtuelle sous QEMU/KVM, image de Debian 12 vérifiée, puis
installation sans environnement graphique.

### Phase 2 : installation des services

- **Apache** : installé, démarré, et rendu accessible depuis l'hôte par une
  redirection de port.
- **PostgreSQL** : un utilisateur et une base créés, puis les connexions
  externes ouvertes dans `postgresql.conf` et `pg_hba.conf`.
- **PHP** : installé avec le module Apache et le pilote PostgreSQL, puis
  validé par une page `info.php`.

### Phase 3 : validation

Depuis l'hôte : le site sur `http://localhost:8080`, des requêtes sur
PostgreSQL, puis la gestion des bases avec phpPgAdmin. Chaque étape est
documentée par des captures d'écran.

## Résultats

Le guide permet de reconstruire pas à pas le serveur, qui sert des pages
dynamiques interrogeant la base. Ce projet m'a fait travailler la rédaction
technique en anglais, où la moindre imprécision rend une étape
irreproductible.
