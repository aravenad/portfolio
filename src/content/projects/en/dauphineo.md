---
title: "Dauphinéo"
summary: "A booking site for guided tours of the heritage towns of the Dauphiné, which I led as project manager of a team of seven, then reworked and published in 2026."
teaser: "A booking site for guided tours of the Dauphiné's heritage."
tags: ["React", "TypeScript", "MUI", "Laravel", "PostgreSQL", "Pest", "GitHub Actions"]
kind: "web-app"
status: "termine"
team: "Team of 7"
year: 2024
order: 3
cover: map
featured: true
links:
  site: "https://aravenad.github.io/dauphineo/"
  repo: "https://github.com/aravenad/dauphineo"
role:
  - "Project manager of the team of seven: assigned the roles with a RACI matrix, organized the presentations and proofread every report before it was handed in."
  - "Laravel API models and controllers for the sites, photos, reviews and guides, documented for the rest of the team."
  - "The first recommendation service, which sent the questionnaire answers to the OpenAI API, and the average rating of the reviews."
  - "Online payment with PayPal and Stripe, left on a branch that was never merged, and SQL scripts for GDPR compliance."
  - "In 2026, a solo rework of the whole project: every page wired to the API, security, recommendation, content, English version and online demo."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.03", "AC23.01", "AC24.03", "AC25.02", "AC25.03", "AC25.04", "AC26.03", "AC26.04"]
learned:
  - "Splitting a React site from a Laravel API that has the final say on prices, remaining seats and data validation."
  - "Securing an API: short-lived Sanctum tokens, rate limiting, Argon2id password hashing, a content security policy."
  - "Keeping data consistent with a PostgreSQL trigger, even when two bookings arrive at the same time."
  - "Calling a language model from a server without exposing the key, with a local engine that takes over."
  - "Testing an API with Pest, then automating tests, linting and deployment with GitHub Actions."
  - "Coordinating seven people across two design reports, several presentations and a demo."
---

## Context

SAÉ 3.01, a second-year BUT project, from October 2024 to January 2025, with a
team of seven. The client wanted a web application to showcase cultural
heritage: we focused it on the Sites Patrimoniaux Remarquables, the French
towns and villages whose historic centers are protected, such as Grenoble or
Saint-Antoine-l'Abbaye. The project had three phases, scoping, design then
code, each closed by a presentation.

## Goals

- A clear, verified page for each site: description, photos, themes, map and
  accessibility.
- Sites recommended from a questionnaire about what the visitor is looking
  for.
- Booking a tour with a local guide.
- Reviews and ratings for the sites visited.

## Work

### Phase 1: scoping

None of the services we compared, from TripAdvisor to Booking, combined
detailed pages, recommendations, guide booking and reviews. The report scored
each risk before and after mitigation, assigned the roles with a RACI matrix
and described three personas, including a person with reduced mobility.

### Phase 2: design

Nine use cases, mockups in Figma, the code architecture and the database
schema. After comparing options, we chose React, TypeScript and MUI for the
site, Laravel for the API and PostgreSQL for the database.

### Phase 3: development

Three weeks of coding in January 2025, the site on one side, the API on the
other. I wrote several API resources and a first recommendation feature handed
to an OpenAI model. The project ended on January 24, 2025 with a presentation
and a demo, on an IUT server.

## 2026 rework

In October 2026, I took the project over on my own: some pages were not
connected to the API, the payment had never been merged, and the site only ran
on the IUT's servers, since shut down.

- **Architecture**: every page goes through the API, which has the final say
  on the price, the remaining places and one review per user. The database is
  built by migrations and filled from CSV files; the project moves to Laravel
  12, React 19 and MUI 9.
- **Security**: expiring tokens, Argon2id password hashing, rate limiting,
  sign-up confirmed by email. A PostgreSQL trigger stops two simultaneous
  bookings from exceeding a tour's capacity, and 59 Pest tests cover the API.
- **Recommendations**: a local engine picks and ranks the sites; Claude Haiku
  only writes the reasons, and the site works without it when no key is set.
- **Content**: 46 sites across the whole Dauphiné instead of 19 in Isère, 60
  credited, freely licensed photos and a complete English version.
- **Demo**: a serverless version on GitHub Pages, which keeps the account,
  bookings and reviews in the browser, tested and deployed by GitHub Actions.

## Screenshots

![Dauphinéo home page: an aerial photo of Hières-sur-Amby, the question “What
would you like to visit?”, a search bar and the questionnaire
button.](../../../assets/projects/dauphineo/accueil-en.webp "The home page of
the demo, with a banner reminding visitors that the data stays in their
browser.")

![The “Explore the heritage” page: 46 sites out of 46, sorted by rating, led
by Saint-Véran, Saint-Antoine-l'Abbaye, Vienne and
Mirmande.](../../../assets/projects/dauphineo/explorer-en.webp "Browsing the
46 sites, sorted here by average rating.")

![The “Our recommendations” dialog: Espeluche, Tallard and Revel-Tourdan, each
with the themes that match the questionnaire
ticked.](../../../assets/projects/dauphineo/recommandations-en.webp "The
recommendations after the questionnaire, ranked by the local engine, each with
its reasons.")

![The “Book a guided tour” form in Grenoble: picking a date, the 13:00 to
17:00 slot and the group size, with the
total.](../../../assets/projects/dauphineo/reservation-en.webp "Booking a
tour: the API checks the price and the remaining seats before accepting it.")

## Results

Dauphinéo covers the main use cases of our design; only the payment and the
guides' area remain to be done. As project manager, I learned that splitting
the work by layer, the site on one side and the API on the other, pushed
integration back to the last days. The rework taught me to secure a web
application end to end and to make it available to anyone, without a server.
