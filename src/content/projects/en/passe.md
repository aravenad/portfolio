---
title: "PASSE"
summary: "PASSE is a web application. It guides new students in Grenoble to health and food support. I lead the team of seven."
teaser: "A web application that guides students to health and food support."
tags: ["Symfony", "Twig", "PostgreSQL", "Leaflet", "OpenStreetMap", "EasyAdmin", "Figma", "Jira", "Git"]
kind: "web-app"
status: "en-cours"
team: "Team of 7"
year: 2026
order: 2
cover: phone
featured: true
screenshot:
  src: "../../../assets/projects/passe/maquettes.webp"
  alt: "Three phone screens, in French. The home page: a search bar, then tiles for health, food, other support and the map. The food page: today's distributions. The form to publish a distribution."
  caption: "The team's mockups: the home page without an account, the food distributions and the form an association uses to publish one."
role:
  - "I am the project manager. I plan the two-week stages of a V-model and track the tasks on a Jira Kanban board. I run the check-ins and liaise with the mentors."
  - "I framed the project. I prioritized the scope with the MoSCoW method and kept the register of constraints and risks. I planned a reduced version of each use case."
  - "I estimate the team's capacity in points and compare it with each stage's workload."
  - "I was the only one who had used Symfony and Twig before. I help the other six get started with them."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.02", "AC25.02", "AC25.03", "AC25.04", "AC26.02", "AC26.03", "AC26.04"]
learned:
  - "Framing a product from a pitch: problem, target users, priorities and risks."
  - "Scoring risks by impact and likelihood, and planning a fallback version for each use case."
  - "Fitting the method to the schedule: moving from Scrum to a V-model, where each design stage prepares its tests."
  - "Running a team with Kanban: short stand-ups, peer review and a definition of done."
---

## Context

PASSE is a second-year BUT project (SAÉ 3.Real.01), from October 2026 to January
2027. The Université Grenoble Alpes commissioned it. Each team of six or seven
students starts from a need described in a few lines. It designs and deploys a
secure client-server application.

Our topic targets new students facing financial hardship. Support exists, but
it is scattered across the student health service, the Crous student services
and associations. A student who arrives in Grenoble on a tight budget does not
know about it. A heavy process quickly puts them off. PASSE brings this
support together in a phone-first web application. It points to the official
services and does not replace them.

## Goals

- Bring together the health and food support services of the Grenoble area.
- Let anyone browse without an account: service pages, a map of places, a
  calendar of events.
- Personalize the home page with an account and a short optional
  questionnaire.
- Reach any service page in three clicks at most.
- Never show the word "hardship", so that no one feels labeled.
- Let associations update their pages and publish their events. An
  administrator first approves their request.
- Provide reliable information: every page cites its source and the date it
  was last checked.
- Comply with GDPR: minimal data and one consent per purpose, which can be
  withdrawn from the profile.
- Secure the application: hashed passwords, HTTPS and the OWASP Top 10.

## Work

The reports of the first two phases are online, in French. The names of the team
and the teachers are redacted, as are my teammates' personality profiles.

### Phase 1: framing and requirements

This phase ran from October 20 to November 20, 2026. Read the [phase 1
report](/dossiers/passe-phase-1.pdf) (PDF in French, 22 pages, 0.7 MB).

Two national surveys guide the design. One student in three has already
skipped meals for lack of money. Fewer than three in ten students in distress
have seen someone. We compared five existing solutions. None combines
filtering by profile, a map, health, food and publishing by local
associations.

From four personas, we defined 27 requirements and 15 use cases. The MoSCoW
method keeps 14 essential requirements, spread over eight use cases. Each use
case has a reduced version, to deliver if time runs short.

We scored 21 risks by impact and likelihood. Ten were critical. Once treated,
none exceeds a criticality of 4 out of 9.

The requirements are measurable:

- a service found in under two minutes;
- a score of at least 70 out of 100 on the SUS questionnaire, which measures
  ease of use;
- a contrast of 4.5:1 and 44 px buttons, following WCAG 2.2;
- a home page displayed in under 2.5 s on 4G.

### Phase 2: design

This phase ran from November 23 to December 18, 2026. Read the [phase 2
report](/dossiers/passe-phase-2.pdf) (PDF in French, 65 pages, 4.4 MB).

- **Data**: the model has 17 entities. We tested its creation script on
  PostgreSQL 17.
- **Models**: we described signing up, publishing an event and an association's
  account request. The class diagram revealed four mismatches between our
  models. We settled them before coding.
- **Mockups**: they cover six journeys, with 72 phone screens and 68 desktop
  screens. Our review, against Bastien and Scapin's criteria, found sixteen
  issues to fix or decide on.
- **Privacy**: an account requires an email address, a password, the minimum
  age and consent to the terms. Every other use has its own unticked box. No
  question is about mental health status.
- **Tests**: thirteen scenarios cover the 14 essential requirements. We will
  run them in January.
- **Users**: a fifth persona, the administrator, completes the first four.

### What we changed along the way

- **The method**: we had started with Scrum. We moved to a V-model. It better
  suits three fixed deadlines and requirements settled in the first phase.
- **The environment**: the IUT workstations do not have Docker. So everyone uses
  the same versions of PHP and PostgreSQL.
- **The content**: we aimed for 30 real service pages. We will deliver 10 to 20,
  each checked against its source.
- **The language**: the lack of an English version is the most serious issue in
  our review. We accept it for this version, with texts in plain French.

### Architecture and technical choices

The whole team knows PHP. I was the only one who had used Symfony before. So
we chose tools close to what we know:

- **Symfony 7.4 and Twig** render pages on the server. They stay light on a
  modest phone.
- **PostgreSQL 17** holds the data.
- **Leaflet and OpenStreetMap** show the map, with no paid key.
- **EasyAdmin** runs the back office.

The application will run on two virtual machines at the IUT2. It will not be
open to the Internet. The first machine hosts the staging environment and the
demo, served over HTTPS. The second hosts the database. It only accepts connections from the first, over
TLS. We have no mail server: emails will go out through the Brevo API. GitLab
CI will deploy staging once the tests pass.

We have already created a first Symfony project on an IUT workstation. It is
not connected to the database yet.

### Organization

The team has five students from the RA track and two from the DACS track. Each
one is responsible for an area and has a deputy. A stage lasts two weeks and
ends with a review with the mentors.

We track tasks on a Jira Kanban board. A task is done once a peer has reviewed
it and it is merged on Git. We only plan 80% of our time, to absorb the
unexpected.

The detailed design was the heaviest stage: 36 points, for a capacity of 22 to
33. If some of this work runs into January, we will deliver the reduced
versions planned in the first phase.

## Coming next

- **Development**, from January 4 to 15, 2027: we will start with browsing
  without an account. Accounts, the associations' area and administration will
  follow.
- **User testing**, on January 19 and 20: twelve students will do six tasks on a
  phone, five of them thinking aloud. They will fill in the SUS questionnaire.
- **Validation and presentation**, from January 18 to 22: we will check every
  journey, accessibility and security. The demo will follow.

I will add screenshots of the application and a review here.
