---
title: "Open Food Facts and the Nutri-Score"
summary: "We cleaned the Open Food Facts database in PostgreSQL, analyzed its data in R and wrote a report in English about the Nutri-Score."
teaser: "Cleaning Open Food Facts data and analyzing the Nutri-Score in R."
tags: ["PostgreSQL", "SQL", "R", "R Markdown"]
kind: "database"
status: "termine"
team: "In pairs"
year: 2024
order: 9
cover: chart
role:
  - "We did everything together: psql exploration and cleaning script, statistics and charts in R, report in English and project framing."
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

This first-year BUT project is SAÉ 2.04, "Using a database". We did it in
pairs from April 2 to 9, 2024. It mixed databases, statistics and English. In
the scenario, an open-data association wants to inform consumers about the
Nutri-Score.

The data came from Open Food Facts. Contributors fill in this database, and it
is messy. It had over 3 million rows, about 7 GiB. We queried it in
PostgreSQL. Each pair had to answer a specific question.

## Goals

- Extract from the database, with a psql script, a CSV file keeping only the
  useful, cleaned data.
- Produce at least five commented charts or tables in R.
- Write a study in English that answers the question.
- Frame the project: constraints, risks and how to control them.

## Implementation

### Phase 1: exploration and cleaning

We first explored the useful fields with SQL queries, a few rows at a time. We
removed duplicates and impossible values. We checked barcodes and nutritional
values. We added fields, such as organic or vegan, to simplify the analysis.
The selected data went through temporary tables before the CSV export.

### Phase 2: statistics

Simple statistics described the variables and showed the outliers. Charts and
tables then answered the question, in the Nutri-Score colors. We put
everything together as a PDF with R Markdown.

### Phase 3: report in English

The report introduced the Nutri-Score, the products studied and the outline.
It announced each chart, then interpreted it with the right vocabulary.

### Project management

We listed the constraints of time, resources and technology, then the risks
they created. We scored each risk by multiplying its impact by its likelihood.
Each one had a preventive or corrective measure.

## Results

In one week, we went from a raw database of several million rows to a report
in English. Cleaning shapes everything else. Without it, the charts show
trends that do not exist.
