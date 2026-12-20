---
title: "A Debian web server: Apache, PostgreSQL, PHP"
summary: "Writing an installation guide in English for a Debian 12 server running Apache, PostgreSQL and PHP, validated from the host machine."
teaser: "An installation guide in English for a Debian web server."
tags: ["Linux", "Debian", "QEMU/KVM", "Apache", "PHP", "PostgreSQL"]
kind: "systems"
status: "termine"
team: "Solo"
year: 2025
order: 10
cover: network
sae: ["2.03"]
ac: ["AC13.02", "AC13.03", "AC13.04"]
---

## Context

An individual project: writing, in English, the installation guide for a
Debian 12 server with Apache, PostgreSQL and PHP, reachable from the host
machine. The exercise combined system administration and technical writing.

## Goals

- Install and configure Apache, PostgreSQL and PHP to serve pages that query
  the database.
- Make the server reachable from the host machine.
- Document every step in a guide written in English.

## Implementation

### Phase 1: preparation

A QEMU/KVM virtual machine, a verified Debian 12 image, then an installation
without a desktop environment.

### Phase 2: installing the services

- **Apache**: installed, started, and made reachable from the host through
  port forwarding.
- **PostgreSQL**: a user and a database created, then external connections
  opened in `postgresql.conf` and `pg_hba.conf`.
- **PHP**: installed with the Apache module and the PostgreSQL driver, then
  validated with an `info.php` page.

### Phase 3: validation

From the host: the site at `http://localhost:8080`, queries on PostgreSQL,
then database management with phpPgAdmin. Every step is documented with
screenshots.

## Results

The guide makes it possible to rebuild the server step by step, and the server
serves dynamic pages that query the database. This project made me practice
technical writing in English, where the slightest imprecision makes a step
impossible to reproduce.
