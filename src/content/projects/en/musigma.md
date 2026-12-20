---
title: "Musigma"
summary: "A Java desktop application for organizing a music festival, which I led as project manager of a team of six, then reworked and finished in 2026."
teaser: "A Java desktop app for organizing a music festival."
tags: ["Java", "JavaFX", "CalendarFX", "UML", "SpotBugs", "PMD"]
kind: "desktop-app"
status: "termine"
team: "Team of 6"
year: 2024
order: 5
cover: uml
featured: true
links:
  repo: "https://github.com/aravenad/musigma"
role:
  - "Project manager: split the work among the six members, tracked the deliverables, signed off on the design document, the math report and the application."
  - "Project charter, with three teammates: requirements, risk analysis and roles."
  - "Domain class diagram and an analysis of task scheduling with graph theory, each with a teammate."
  - "User interfaces, with a teammate: main window and workspace menu, concert schedule, stock and ticket screens, validated input fields."
  - "Took part in the persona, the logo, the Lean Canvas and the pitches in French and English."
  - "In 2026, a solo rework of the whole application: code audit, fixes, use cases completed, tests and usability."
sae: ["2.01", "2.02", "2.05", "2.06"]
ac: ["AC11.01", "AC11.02", "AC11.03", "AC11.04", "AC12.01", "AC12.03", "AC15.01", "AC15.02", "AC15.03", "AC16.03", "AC16.04"]
learned:
  - "Modeling software in UML before coding it: detailed use cases, class, sequence and object diagrams."
  - "Building a desktop application in Java and JavaFX with an MVC architecture."
  - "Framing a project: risks scored and ranked in a criticality matrix, roles assigned with the RACI method."
  - "Splitting a team’s work to limit the dependencies between its members."
  - "Turning a business problem into a linear program and solving it."
  - "Taking over existing code: a test written before each fix, static analysis with SpotBugs and PMD."
---

## Context

An end-of-first-year BUT project, from April to June 2024. This "Mega SAÉ"
combined four course projects, from developing an application to organizing
teamwork, for about 100 hours per student. The brief: a desktop application
that helps event organizers run their project. We chose music festivals and
named the application **Musigma**.

## Goals

- Create a festival: dates, venue, area, rental price and stages.
- Book artists and schedule their performances without overlaps.
- Define ticket types, with their prices and perks, and work out the stock
  needed.
- Simulate revenue and find the most profitable ticket sales.

## Implementation

### Phase 1: framing

The [project
charter](https://github.com/aravenad/musigma/blob/master/conception/note-de-cadrage.pdf)
ranked the use cases by priority and scored twelve risks before and after
mitigation, in a criticality matrix. Roles were assigned with the RACI method.

### Phase 2: design

The [design
document](https://github.com/aravenad/musigma/blob/master/conception/dossier-de-conception.pdf)
detailed the use cases and the UML architecture; the [user interface
document](https://github.com/aravenad/musigma/blob/master/conception/conception-des-interfaces.pdf)
went from personas to mockups, checked against ergonomic criteria. We also
modeled ticket sales as a [linear
program](https://github.com/aravenad/musigma/blob/master/conception/optimisation-des-ventes.pdf):
in our example, they bring in at most €205,000, a result found graphically,
then confirmed in R.

### Phase 3: development

The application is written in Java with JavaFX, using MVC, and the schedule
relies on CalendarFX. Split by layer, the work fell behind, each part waiting
for the other; pair programming then gave us a shared view of the code. The
project ended on June 21, 2024 with a demo and a pitch in English.

## 2026 rework

In October 2026, I took the application over on my own to bring it in line
with our design: the 2024 version ran none of its tests, had no screen for
artists, and its sales optimization gave a wrong result.

- **Reliability**: more than 80 tests, which finally run; each bug is first
  reproduced by a test, and SpotBugs and PMD analyze the code.
- **Features**: the priority use cases are done. The schedule refuses two
  concerts at the same time on the same stage, and the optimization finds the
  model's €205,000 again.
- **Usability**: dark theme, zoom, contextual help, keyboard shortcuts and a
  rewritten user guide. The packaged application, which wouldn't start, runs
  on Windows, Linux and macOS.

## Results

Musigma covers every priority use case of our design, from creating the
festival to forecasting revenue. As project manager, I learned from our
organizational mistake: splitting the work by complete module would have kept
everyone from waiting on each other. The rework taught me to secure code I
hadn't entirely written with tests before changing it.
