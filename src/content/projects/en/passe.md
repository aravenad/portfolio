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
  - "Running a V-model, where each design stage prepares the tests that will check it."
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

### Phase 1: framing and requirements

We delivered this phase on November 20, 2026.

Two national surveys guide the design. One student in three has already
skipped meals for lack of money. Fewer than three in ten students in distress
have seen someone. We compared five existing solutions. None combines
filtering by profile, a map, health, food and publishing by local
associations.

We prioritized the scope with the MoSCoW method. We scored each risk by impact
and likelihood. Once treated, none exceeds a criticality of 4 out of 9. Each
use case has a reduced version, to deliver if time runs short.

We drew the user stories and use cases from five personas. Eight use cases are
essential. The non-functional requirements are measurable:

- a service found in under two minutes;
- WCAG 2.2 level AA;
- a page displayed in under 2.5 s on 4G.

### Phase 2: design

We delivered this phase on December 18, 2026. The data model produces a script
tested on PostgreSQL 17. Sequence diagrams, a class diagram and BPMN processes
describe three journeys: signing up, publishing an event and an association's
account request.

We drew the mockups for phone and desktop. We assessed them against Bastien
and Scapin's criteria. A test plan ties each essential requirement to an
observable result.

### Architecture and technical choices

The whole team knows PHP. I was the only one who had used Symfony before. So
we chose tools close to what we know:

- **Symfony 7.4 and Twig** render pages on the server. They stay light on a
  modest phone.
- **PostgreSQL 17** holds the data.
- **Leaflet and OpenStreetMap** show the map.
- **EasyAdmin** runs the back office.

The application will run on two virtual machines at the IUT2. The first hosts
the staging and demo environments. Only the demo is public, over HTTPS. The
second hosts the database. It only accepts connections from the first, over
TLS. We have no mail server: emails go out through the Brevo API. GitLab CI
deploys staging once the tests pass.

### Organization

The team has five students from the RA track and two from the DACS track. It
follows a V-model: each design stage prepares the tests that will check it. A
stage lasts two weeks and ends with a review with the mentors.

We track tasks on a Jira Kanban board. A task is done once a peer has reviewed
it and it is merged on Git.

## Coming next

- **Phase 3**, from January 4 to 22, 2027: we will develop the essential
  features, starting with browsing without an account. We will enter 10 to 20
  real, sourced service pages. We will then run end-to-end and accessibility
  tests.
- **User testing**, on January 19 and 20: twelve students will try the
  application, five of them thinking aloud. They will fill in the SUS
  questionnaire. The final presentation and demo will follow.

I will add screenshots of the application and a review here.
