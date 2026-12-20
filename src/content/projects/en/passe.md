---
title: "PASSE"
summary: "A web application that guides new students in Grenoble facing financial hardship to health and food support, which I am leading as project manager of a team of seven."
teaser: "A web application that guides students to health and food support."
tags: ["Symfony", "Twig", "PostgreSQL", "Leaflet", "OpenStreetMap", "EasyAdmin", "Figma", "Jira", "Git"]
kind: "web-app"
status: "en-cours"
team: "Team of 7"
year: 2026
order: 2
cover: web
featured: true
role:
  - "Project manager: a schedule in two-week stages of a V-model, tracked on a Jira Kanban board, progress check-ins and liaising with the mentors."
  - "Project framing: scope prioritized with the MoSCoW method, a register of constraints and risks scored by criticality, a reduced version of each use case."
  - "Workload management: the team’s capacity estimated in points, and each stage’s workload checked against it."
  - "Technical support: the only team member who had used Symfony and Twig before, I help the other six get started with them."
sae: ["3.Real.01"]
ac: ["AC21.01", "AC21.02", "AC25.02", "AC25.03", "AC25.04", "AC26.02", "AC26.03", "AC26.04"]
learned:
  - "Framing a product from a pitch: problem, target users, priorities and risks."
  - "Scoring risks by impact and likelihood, and planning a fallback version for each use case."
  - "Running a V-model, where each design stage prepares the tests that will check it."
  - "Running a team with Kanban: short stand-ups, peer review and a definition of done."
---

## Context

SAÉ 3.01, a second-year BUT course project, from October 2026 to January 2027:
starting from a need described in a few lines, each team of six or seven
students designs and deploys a secure client-server application, commissioned
by the Université Grenoble Alpes.

Our topic targets new students facing financial hardship. Support exists, but
it is scattered across the student health service, the Crous student services
and associations: a student arriving in Grenoble on a tight budget doesn't
know about it, and quickly gives up on a heavy process. PASSE brings it
together in a phone-first web application that points to the official services
without replacing them.

## Goals

- Bring together the health and food support services of the Grenoble area.
- Let anyone browse without an account: service pages, a map of places, a
  calendar of events. An account, with a short optional questionnaire,
  personalizes the home page.
- Reach any service page in three clicks at most, without ever showing the
  word "hardship", so that no one feels labeled.
- Let associations update their pages and publish their events, once an
  administrator has approved their request.
- Provide reliable information: every page cites its source and the date it
  was last checked.
- Comply with GDPR and security practice: minimal data, one consent per
  purpose, which can be withdrawn from the profile, hashed passwords, HTTPS
  and the OWASP Top 10.

## Work

### Phase 1: framing and requirements

Delivered on November 20, 2026.

Two national surveys guide the design: one student in three has already
skipped meals for lack of money, and fewer than three in ten students in
distress have seen someone. Of five existing solutions we compared, none
combines filtering by profile, a map, health, food and publishing by local
associations.

The scope is prioritized with the MoSCoW method, and each risk is scored by
impact and likelihood: once treated, none exceeds a criticality of 4 out of 9.
Each use case has a reduced version, to deliver if time runs short. Five
personas lead to the user stories and use cases, eight of which are essential.
The non-functional requirements are measurable: a service found in under two
minutes, WCAG 2.2 level AA, a page displayed in under 2.5 s on 4G.

### Phase 2: design

Delivered on December 18, 2026. The data model produces a script tested on
PostgreSQL 17; sequence diagrams, a class diagram and BPMN processes detail
signing up, publishing an event and an association's account request. The
mockups, for phone and desktop, are assessed against Bastien and Scapin's
criteria, and a test plan ties each essential requirement to an observable
result.

### Architecture and technical choices

The whole team knows PHP, but I was the only one who had used Symfony before:
the stack stays close to what we know, and I help the other six get started
with it. Symfony 7.4 and Twig render pages on the server, light on a modest
phone; PostgreSQL 17 holds the data, Leaflet and OpenStreetMap show the map,
EasyAdmin runs the back office.

The application will run on two virtual machines at the IUT2. The first hosts
the staging and demo environments, only the demo being public, over HTTPS; the
database, on the second, only accepts its connections, over TLS. As there is
no mail server, emails go out through the Brevo API, and GitLab CI deploys
staging once the tests pass.

### Organization

The team, five students from the RA track and two from the DACS track, follows
a V-model: each design stage prepares the tests that will check it. Stages
last two weeks and end with a review with the mentors. Tasks are tracked on a
Jira Kanban board, and a task is only done once a peer has reviewed it and it
is merged on Git. As project manager, I estimated the team's capacity in
points, to check each stage's planned workload against it.

## Coming next

- **Phase 3**, from January 4 to 22, 2027: developing the essential features,
  starting with browsing without an account, entering 10 to 20 real, sourced
  service pages, then end-to-end and accessibility testing.
- **User testing** on January 19 and 20: twelve students, five of them
  thinking aloud, and the SUS questionnaire, before the final presentation and
  demo.

This page will be completed as the project progresses: screenshots of the
application and a review.
