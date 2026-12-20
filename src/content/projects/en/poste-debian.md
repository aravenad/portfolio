---
title: "A Debian development workstation"
summary: "Complete installation and configuration of a Debian development workstation, from the system to the tools."
teaser: "Installing and configuring a Debian development machine."
tags: ["Linux", "Debian", "KDE Plasma", "JDK", "Git", "NetBeans"]
kind: "systems"
status: "termine"
team: "Solo"
year: 2024
order: 11
cover: terminal
sae: ["1.03"]
ac: ["AC13.02", "AC13.03"]
---

## Context

An individual project in my computer science degree: installing and
configuring a Debian workstation for software development, from the operating
system to the development tools.

## Goals

- Install Debian with the KDE/Plasma desktop environment.
- Install and configure the JDK, Git and the NetBeans IDE.
- Prepare the system for daily development use.

## Implementation

### System installation

A Debian image checked with `sha512sum`, a virtual machine created, then the
installation: accounts, partitioning, essential packages and the KDE/Plasma
desktop.

### System improvements

`apt` configured for updates and `sudo` for administration; `snapd` and
`flatpak` broaden the software sources, then unneeded packages are removed.

### Development tools

The JDK and Git installed through `apt`, each one checked; NetBeans installed
with three methods, archive, snap and flatpak, to compare them, with symbolic
links to make the tools easier to use.

## Results

The workstation is operational, with KDE/Plasma, the JDK, Git and NetBeans.
The project taught me to install a Linux system, manage packages and configure
development tools. The next step would be to automate these installations with
a script.
