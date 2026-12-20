---
title: "Open Food Facts and the Nutri-Score"
summary: "Cleaning the Open Food Facts database in PostgreSQL, statistical analysis in R and a report in English about the Nutri-Score."
teaser: "Cleaning Open Food Facts data and analyzing the Nutri-Score in R."
tags: ["PostgreSQL", "SQL", "R", "R Markdown"]
kind: "database"
status: "termine"
team: "In pairs"
year: 2024
order: 9
cover: chart
role:
  - "All the work done together: psql exploration and cleaning script, statistics and charts in R, report in English and project framing."
sae: ["2.04"]
ac: ["AC14.01", "AC14.02"]
learned:
  - "Exploring a table of several million rows with SQL queries, going through only part of it at a time with LIMIT and OFFSET."
  - "Cleaning open data entered by contributors: duplicates, impossible values, barcodes and nutritional values to check."
  - "Preparing a dataset for analysis: derived fields, temporary tables, CSV export from a psql script."
  - "Producing statistics and charts in R suited to a question, then a PDF report with R Markdown."
  - "Describing charts in English with the vocabulary of statistics: comparatives, quartiles, outliers."
---

## Context

SAÉ 2.04 in the first year of my BUT, "Using a database", done in pairs from
April 2 to 9, 2024, at the crossroads of databases, statistics and English.
The scenario: an open-data association wants to inform consumers about the
Nutri-Score. The data came from Open Food Facts, a crowd-sourced database, and
so a messy one: over 3 million rows, about 7 GiB, queried in PostgreSQL with a
specific question for each pair.

## Goals

- Extract from the database, with a psql script, a CSV file keeping only the
  useful, cleaned data.
- Produce at least five commented charts or tables in R.
- Write a study in English that answers the question.
- Frame the project: constraints, risks and how to control them.

## Implementation

### Phase 1: exploration and cleaning

SQL queries first explored the useful fields, a few rows at a time. Cleaning
removed duplicates and impossible values, and checked barcodes and nutritional
values; added fields, such as organic or vegan, made the analysis simpler. The
selected data went through temporary tables before the CSV export.

### Phase 2: statistics

Simple statistics described the variables and brought out the outliers, then
charts and tables answered the question, in the Nutri-Score colors. Everything
was put together as a PDF with R Markdown.

### Phase 3: report in English

The report introduced the Nutri-Score, the products studied and the outline,
then announced each chart before interpreting it, with the vocabulary suited
to each kind of chart.

### Project management

Analyzing the brief brought out the constraints, of time, resources and
technology, then the risks they created. Each risk was scored by criticality,
impact times likelihood, and given a preventive or corrective measure.

## Results

In one week, the project covered the whole chain of a data study, from a raw
database of several million rows to a report in English. It showed me how much
cleaning shapes everything else: without it, the charts tell of trends that
don't exist.
