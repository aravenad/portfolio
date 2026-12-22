---
title: "A Debian development workstation"
summary: "I installed and configured a complete development workstation on Debian, from the system to the tools."
teaser: "A Debian development workstation, set up from system to tools."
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

This individual BUT project was to prepare a Debian workstation for software
development. I installed and configured the system, then the tools.

## Goals

- Install Debian with the KDE/Plasma desktop environment.
- Install and configure the JDK, Git and the NetBeans IDE.
- Prepare the system for daily development use.

## Implementation

### System installation

I checked the Debian image with `sha512sum` and created a virtual machine. I
then installed the system: accounts, partitioning, essential packages and the
KDE/Plasma desktop.

### System improvements

I configured `apt` for updates and `sudo` for administration. I added `snapd`
and `flatpak` to get access to more software. I removed the unneeded packages.

### Development tools

I installed the JDK and Git with `apt`, then checked each one. I installed
NetBeans in three ways to compare them: archive, snap and flatpak. I created
symbolic links to start the tools more easily.

## Results

The workstation works, with KDE/Plasma, the JDK, Git and NetBeans. I learned
to install a Linux system, manage its packages and configure development
tools. The next step would be to automate these installations with a script.
