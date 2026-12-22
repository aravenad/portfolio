---
title: "Poste de développement sous Debian"
summary: "J'ai installé et configuré un poste de développement complet sous Debian, du système aux outils."
teaser: "Un poste de développement Debian, installé du système aux outils."
tags: ["Linux", "Debian", "KDE Plasma", "JDK", "Git", "NetBeans"]
kind: "systems"
status: "termine"
team: "Seul"
year: 2024
order: 11
cover: terminal
sae: ["1.03"]
ac: ["AC13.02", "AC13.03"]
---

## Contexte

Ce projet individuel de BUT consistait à préparer un poste de travail Debian
pour le développement logiciel. J'ai installé et configuré le système, puis
les outils.

## Objectifs

- Installer Debian avec l'environnement de bureau KDE/Plasma.
- Installer et configurer le JDK, Git et l'IDE NetBeans.
- Préparer le système à un usage quotidien en développement.

## Réalisation

### Installation du système

J'ai vérifié l'image de Debian avec `sha512sum` et créé une machine virtuelle.
J'ai ensuite installé le système : comptes, partitionnement, paquets
essentiels et bureau KDE/Plasma.

### Amélioration du système

J'ai configuré `apt` pour les mises à jour et `sudo` pour l'administration.
J'ai ajouté `snapd` et `flatpak` pour accéder à plus de logiciels. J'ai retiré
les paquets inutiles.

### Outils de développement

J'ai installé le JDK et Git avec `apt`, puis vérifié chacun. J'ai installé
NetBeans de trois façons pour les comparer : archive, snap et flatpak. J'ai
créé des liens symboliques pour lancer les outils plus facilement.

## Résultats

Le poste fonctionne, avec KDE/Plasma, le JDK, Git et NetBeans. J'ai appris à
installer un système Linux, à gérer ses paquets et à configurer des outils de
développement. L'étape suivante serait d'automatiser ces installations avec un
script.
