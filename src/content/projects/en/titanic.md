---
title: "The Titanic disaster as a database"
summary: "Entity-relationship modeling, PostgreSQL implementation and querying of a database about the sinking of the Titanic."
teaser: "A database about the sinking of the Titanic, from schema to queries."
tags: ["PostgreSQL", "SQL"]
kind: "database"
status: "termine"
team: "In pairs"
year: 2024
order: 8
cover: erd
featured: true
role:
  - "All the work done together, from analyzing the sinking to the queries: ERD, relational schema, creation and population scripts, queries and report."
sae: ["1.04"]
ac: ["AC14.01", "AC14.03"]
learned:
  - "Turning an entity-relationship diagram into a relational schema, justifying primary keys, foreign keys and cardinalities."
  - "Creating a PostgreSQL database from scripts: tables, integrity constraints, population and checks on the inserted data."
  - "Writing aggregate queries: COUNT and SUM, GROUP BY and HAVING, percentages rounded with ROUND."
  - "Combining queries: correlated subqueries, IN filters, joins across four tables, UNION to group by age range."
  - "Cross-checking a result with a second query and making sure the subtotals add up to the total."
---

## Context

SAÉ 1.04 in the first year of my BUT, "Creating a database", done in pairs and
delivered in three stages between December 2023 and January 2024. The brief:
model, create and then query a database to analyze what decided the survival
of the Titanic's passengers. The IUT provided the data: 1,309 passengers, the
servants and their employers, the lifeboats and their timings.

## Goals

- Analyze the historical context of the sinking.
- Model the database with an entity-relationship diagram.
- Build it in PostgreSQL and populate it.
- Answer the questions about passenger survival with queries.

## Implementation

### Stage 1: analysis and modeling

Several sources on how the rescue was organized gave us business rules:
passengers, ports of embarkation, cabins, lifeboats. The entity-relationship
diagram turned them into entities and relationships, each choice justified.

### Stage 2: implementation and population

After checking the derived relational schema, we wrote the SQL scripts for
creation, constraints and population, then checked the integrity of the
inserted data.

### Stage 3: querying and analysis

The queries count survivors and victims by class, then by category: child,
woman or man. Each result is cross-checked by a second query. Adding up the
categories, 263 of the 1,309 passengers were missing, as their age was
unknown; once the table was fixed, the totals matched the 500 survivors and
809 victims. Other queries study the lifeboats, their launch times and the
fate of the servants.

## Results

Class mattered a lot: 62% of first-class passengers survived, against 26% in
third class. Gender even more: 75% of women, against 17% of men. Getting into
a lifeboat decided almost everything: 97% of those who did survived. The
project taught me that rigorous modeling is what makes analysis possible, and
to check a result before interpreting it: totals that didn't add up revealed
the missing ages.
