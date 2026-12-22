---
title: "The Titanic disaster as a database"
summary: "We modeled, built and queried a PostgreSQL database about the sinking of the Titanic, to understand what decided the survival of its passengers."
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
  - "We did everything together, from analyzing the sinking to the queries: entity-relationship diagram, relational schema, creation and population scripts, queries and report."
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

This first-year BUT project is SAÉ 1.04, "Creating a database". We did it in
pairs and delivered it in three stages, between December 2023 and January
2024. We had to model, create and then query a database to analyze the
survival of the Titanic's passengers. The IUT provided the data: 1,309
passengers, the servants and their employers, the lifeboats and their timings.

## Goals

- Analyze the historical context of the sinking.
- Model the database with an entity-relationship diagram.
- Build it in PostgreSQL and populate it.
- Answer the questions about passenger survival with queries.

## Implementation

### Stage 1: analysis and modeling

We studied several sources on how the rescue was organized. We drew business
rules from them about passengers, ports of embarkation, cabins and lifeboats.
The entity-relationship diagram reflects these rules. We justified each
choice.

### Stage 2: implementation and population

We checked the relational schema. We then wrote the SQL scripts for creation,
constraints and population. Finally, we checked the integrity of the inserted
data.

### Stage 3: querying and analysis

The queries count survivors and victims by class, then by category: child,
woman or man. A second query cross-checks each result. The categories did not
add up to the total: 263 of the 1,309 passengers were missing. Their age was
unknown. We fixed the table. The totals now give the 500 survivors and 809
victims.

Other queries study the lifeboats, their launch times and the fate of the
servants.

## Results

- **Class**: 62% of first-class passengers survived, against 26% in third
  class.
- **Gender**: 75% of women survived, against 17% of men.
- **Lifeboats**: 97% of the passengers who got into a lifeboat survived.

Totals that did not add up revealed the missing ages. So I check a result
before I interpret it.
