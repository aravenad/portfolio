---
title: "Dauphinéo"
summary: "Dauphinéo is a booking site for guided tours of the heritage towns of the Dauphiné. I led the team of seven in 2024. I took the project over on my own and published a demo in 2026."
teaser: "A site for booking guided tours of the Dauphiné's heritage."
tags: ["React", "TypeScript", "MUI", "Laravel", "PostgreSQL", "Pest", "GitHub Actions"]
kind: "web-app"
status: "termine"
team: "Team of 7"
year: 2024
reworked: 2026
order: 3
cover: map
screenshot:
  src: "../../../assets/projects/dauphineo/accueil-en.webp"
  alt: "Dauphinéo home page: an aerial photo of Hières-sur-Amby, the question “What would you like to visit?”, a search bar and the questionnaire button."
  caption: "The home page of the demo. A banner reminds visitors that the data stays in their browser."
featured: true
links:
  site: "https://aravenad.github.io/dauphineo/"
  repo: "https://github.com/aravenad/dauphineo"
role:
  - "I was the project manager of the team of seven. I assigned the roles with a RACI matrix, organized the presentations and proofread every report before we handed it in."
  - "I wrote the Laravel API models and controllers for the sites, photos, reviews and guides. I documented them for the team."
  - "I wrote the first recommendation service. It sent the questionnaire answers to the OpenAI API. I also computed the average rating of the reviews."
  - "I developed online payment with PayPal and Stripe, left on a branch that was never merged. I wrote SQL scripts for GDPR compliance."
  - "In 2026, I took over the whole project on my own: pages connected to the API, security, recommendation, content, English version and online demo."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.03", "AC23.01", "AC24.03", "AC25.02", "AC25.03", "AC25.04", "AC26.03", "AC26.04"]
learned:
  - "Splitting a React site from a Laravel API. The API sets the price and the remaining places, and validates the data."
  - "Securing an API: short-lived Sanctum tokens, rate limiting, Argon2id password hashing, a content security policy."
  - "Keeping data consistent with a PostgreSQL trigger, even when two bookings arrive at the same time."
  - "Calling a language model from a server without exposing the key, with a local engine that takes over."
  - "Testing an API with Pest, then automating tests, linting and deployment with GitHub Actions."
  - "Coordinating seven people across two design reports, several presentations and a demo."
---

## Context

Dauphinéo is a second-year BUT project (SAÉ 3.Real.01), from October 2024 to
January 2025. There were seven of us. The client wanted a web application to
showcase cultural heritage. We chose the Sites Patrimoniaux Remarquables.
These are French towns and villages whose historic centers are protected, such
as Grenoble or Saint-Antoine-l'Abbaye. The project had three phases: scoping,
design and development. Each one ended with a presentation.

## Goals

- Present each site on a clear, verified page: description, photos, themes,
  map and accessibility.
- Recommend sites from a questionnaire about what the visitor is looking for.
- Book a tour with a local guide.
- Review and rate the sites visited.

## Work

### Phase 1: scoping

We compared several services, from TripAdvisor to Booking. None combined
detailed pages, recommendations, guide booking and reviews. Our report scored
each risk before and after mitigation. It assigned the roles with a RACI
matrix. It described three personas, including a person with reduced mobility.

### Phase 2: design

We described nine use cases and drew the mockups in Figma. We designed the
code architecture and the database schema. After comparing options, we chose
React, TypeScript and MUI for the site, Laravel for the API and PostgreSQL for
the database.

### Phase 3: development

We coded for three weeks in January 2025, the site on one side, the API on the
other. I wrote several API resources and a first recommendation feature with
an OpenAI model. The project ended on January 24, 2025 with a presentation and
a demo, on an IUT server.

## 2026 rework

In October 2026, I took the project over on my own. Some pages were not
connected to the API. The payment had never been merged. The site only ran on
the IUT's servers, since shut down.

- **Architecture**: every page goes through the API. It sets the price and the
  remaining places, and accepts one review per user. The database is built by
  migrations and filled from CSV files. The project now uses Laravel 12, React
  19 and MUI 9.
- **Security**: tokens expire, passwords are hashed with Argon2id and attempts
  are limited. An email confirms sign-up. A PostgreSQL trigger stops two
  simultaneous bookings from exceeding a tour's capacity. 59 Pest tests cover
  the API.
- **Recommendations**: a local engine picks and ranks the sites. Claude Haiku
  only writes the reasons. Without a key, the site works without it.
- **Content**: the site presents 46 sites across the whole Dauphiné, up from
  19 in Isère. It has 60 credited, freely licensed photos and a complete
  English version.
- **Demo**: a serverless version is online on GitHub Pages. It keeps the
  account, bookings and reviews in the browser. GitHub Actions tests and
  deploys it.

## Screenshots

![The “Explore the heritage” page: 46 sites out of 46, sorted by rating, led by Saint-Véran, Saint-Antoine-l'Abbaye, Vienne and Mirmande.](../../../assets/projects/dauphineo/explorer-en.webp "The 46 sites, sorted here by average rating.")

![The “Our recommendations” dialog: Espeluche, Tallard and Revel-Tourdan, each with the themes that match the questionnaire ticked.](../../../assets/projects/dauphineo/recommandations-en.webp "The recommendations after the questionnaire. The local engine ranks them and each one gives its reasons.")

![The “Book a guided tour” form in Grenoble: picking a date, the 13:00 to 17:00 slot and the group size, with the total.](../../../assets/projects/dauphineo/reservation-en.webp "Booking a tour. The API checks the price and the remaining places before accepting it.")

## Results

Dauphinéo covers the main use cases of our design. The payment and the guides'
area were not finished. We had split the work by layer, the site on one side
and the API on the other. Integration therefore waited until the last days.
