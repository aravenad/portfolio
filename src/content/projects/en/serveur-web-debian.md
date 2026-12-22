---
title: "A Debian web server: Apache, PostgreSQL, PHP"
summary: "I wrote, in English, the installation guide for a Debian 12 server with Apache, PostgreSQL and PHP. I validated the server from the host machine."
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

This individual project combined system administration and technical writing.
I had to write, in English, the installation guide for a Debian 12 server with
Apache, PostgreSQL and PHP. The server had to be reachable from the host
machine.

## Goals

- Install and configure Apache, PostgreSQL and PHP to serve pages that query
  the database.
- Make the server reachable from the host machine.
- Document every step in a guide written in English.

## Implementation

### Phase 1: preparation

I created a QEMU/KVM virtual machine and checked the Debian 12 image. I
installed the system without a desktop environment.

### Phase 2: installing the services

- **Apache**: I installed and started it. Port forwarding makes it reachable
  from the host.
- **PostgreSQL**: I created a user and a database. I opened external
  connections in `postgresql.conf` and `pg_hba.conf`.
- **PHP**: I installed it with the Apache module and the PostgreSQL driver. An
  `info.php` page confirms that it works.

### Phase 3: validation

I tested the server from the host: the site at `http://localhost:8080`,
queries on PostgreSQL, then database management with phpPgAdmin. Screenshots
document every step.

## Results

The guide makes it possible to rebuild the server step by step. The server
displays dynamic pages that query the database. I practiced technical writing
in English, where one imprecise word can make a step impossible to reproduce.
