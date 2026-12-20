---
title: "Poste de développement sous Debian"
summary: "Installation et configuration complète d'un poste de développement sous Debian, du système aux outils."
teaser: "Installation et configuration d'un poste de travail Debian."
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

Projet individuel de BUT Informatique : installer et configurer un poste de
travail Debian pour le développement logiciel, du système d'exploitation aux
outils de développement.

## Objectifs

- Installer Debian avec l'environnement de bureau KDE/Plasma.
- Installer et configurer le JDK, Git et l'IDE NetBeans.
- Préparer le système à un usage quotidien en développement.

## Réalisation

### Installation du système

Image de Debian vérifiée avec `sha512sum`, machine virtuelle créée, puis
installation : comptes, partitionnement, paquets essentiels et bureau
KDE/Plasma.

### Amélioration du système

`apt` configuré pour les mises à jour et `sudo` pour l'administration ;
`snapd` et `flatpak` élargissent les sources de logiciels, puis les paquets
inutiles sont retirés.

### Outils de développement

JDK et Git installés par `apt`, chacun vérifié ; NetBeans installé selon trois
méthodes, archive, snap et flatpak, pour les comparer, avec des liens
symboliques pour simplifier l'usage des outils.

## Résultats

Le poste est opérationnel, avec KDE/Plasma, le JDK, Git et NetBeans. Le projet
m'a appris l'installation d'un système Linux, la gestion des paquets et la
configuration d'outils de développement. L'étape suivante serait d'automatiser
ces installations par un script.
