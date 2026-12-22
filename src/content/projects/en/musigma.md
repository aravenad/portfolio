---
title: "Musigma"
summary: "Musigma is a Java desktop application for organizing a music festival. I led the team of six in 2024. I took over and finished the application on my own in 2026."
teaser: "A Java desktop app for organizing a music festival."
tags: ["Java", "JavaFX", "CalendarFX", "UML", "SpotBugs", "PMD"]
kind: "desktop-app"
status: "termine"
team: "Team of 6"
year: 2024
reworked: 2026
order: 5
cover: uml
featured: true
links:
  repo: "https://github.com/aravenad/musigma"
role:
  - "I was the project manager. I split the work among the six members and tracked the deliverables. I signed off on the design document, the math report and the application."
  - "I wrote the project charter with three teammates: requirements, risk analysis and roles."
  - "I drew the domain class diagram and analyzed task scheduling with graph theory, each time with a teammate."
  - "I developed the user interfaces with a teammate: main window, workspace menu, concert schedule, stock and ticket screens. The input fields are validated."
  - "I took part in the persona, the logo, the Lean Canvas and the pitches in French and English."
  - "In 2026, I took over the whole application on my own: code audit, fixes, use cases completed, tests and usability."
sae: ["2.01", "2.02", "2.05", "2.06"]
ac: ["AC11.01", "AC11.02", "AC11.03", "AC11.04", "AC12.01", "AC12.03", "AC15.01", "AC15.02", "AC15.03", "AC16.03", "AC16.04"]
learned:
  - "Modeling software in UML before coding it: detailed use cases, class, sequence and object diagrams."
  - "Building a desktop application in Java and JavaFX with an MVC architecture."
  - "Framing a project: risks scored and ranked in a criticality matrix, roles assigned with the RACI method."
  - "Splitting a team's work to limit the dependencies between its members."
  - "Turning a business problem into a linear program and solving it."
  - "Taking over existing code: a test written before each fix, static analysis with SpotBugs and PMD."
---

## Context

Musigma is the final project of my first BUT year, from April to June 2024.
This "Mega SAÉ" combined four course projects, from developing an application
to organizing teamwork. It took about 100 hours per student. The brief was a
desktop application that helps event organizers run their project. We chose
music festivals.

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
ranked the use cases by priority. It scored twelve risks before and after
mitigation, in a criticality matrix. It assigned the roles with the RACI
method.

### Phase 2: design

The [design
document](https://github.com/aravenad/musigma/blob/master/conception/dossier-de-conception.pdf)
described the use cases and the UML architecture. The [user interface
document](https://github.com/aravenad/musigma/blob/master/conception/conception-des-interfaces.pdf)
went from personas to mockups. We checked the mockups against ergonomic
criteria.

We also modeled ticket sales as a [linear
program](https://github.com/aravenad/musigma/blob/master/conception/optimisation-des-ventes.pdf).
In our example, they bring in at most €205,000. We found this result on a
graph, then confirmed it in R.

### Phase 3: development

The application is written in Java with JavaFX, using MVC. The schedule uses
CalendarFX. We had split the work by layer. Each part waited for the other and
we fell behind. Pair programming then gave us a shared view of the code. The
project ended on June 21, 2024 with a demo and a pitch in English.

## 2026 rework

In October 2026, I took the application over on my own to bring it in line
with our design. The 2024 version ran none of its tests. It had no screen for
artists. Its sales optimization gave a wrong result.

- **Reliability**: more than 80 tests run. I reproduced each bug with a test
  before I fixed it. SpotBugs and PMD analyze the code.
- **Features**: the priority use cases are done. The schedule refuses two
  concerts at the same time on the same stage. The optimization finds the
  model's €205,000 again.
- **Usability**: I added a dark theme, zoom, contextual help and keyboard
  shortcuts. I rewrote the user guide. The packaged application would not
  start. It now runs on Windows, Linux and macOS.

## Results

Musigma covers every priority use case of our design, from creating the
festival to forecasting revenue. As project manager, I learned from our
organizational mistake. We should have split the work by complete module: no
one would have waited for the others.
