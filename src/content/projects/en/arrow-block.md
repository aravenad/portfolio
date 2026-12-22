---
title: "Arrow Block"
summary: "Arrow Block is a 3D puzzle game for phones. A solver checks its 240 levels. I wrote it for the web with three.js, then for Android with Flutter."
teaser: "A 3D puzzle game for phones, with 240 levels checked by a solver."
tags: ["JavaScript", "three.js", "Capacitor", "Flutter", "Dart", "Android"]
kind: "game"
status: "en-cours"
team: "Personal project"
year: 2026
order: 4
cover: cube
featured: true
demo:
  src: "/demos/arrow-block/"
  caption: "Get every cube out. Each one moves in the direction of its arrow. A cube that hits another costs a heart. Tap or click a cube to launch it, drag to turn the shape. With a keyboard: arrows to turn, Tab to pick a cube, Enter to launch it, + and − to zoom, Escape to pause."
role:
  - "I designed the game: rules, twelve worlds and their mechanics, progression, missions and a cosmetic-only shop."
  - "I led development with an AI, Claude Opus 5.5. I gave the instructions, made the technical choices, then reviewed and approved each step."
  - "I developed the web version, its level generator and its solver."
  - "I packaged the game for Android with Capacitor, then rewrote the whole app in Flutter."
  - "I tested the game and measured its performance on a phone."
ac: ["AC21.02", "AC21.04"]
learned:
  - "Working with a coding AI: framing its task, checking what it produces, making the decisions."
  - "Writing 3D rendering without an engine: projection, face sorting, lighting and textures done by hand."
  - "Porting a program from one language to another and checking that its output does not change."
  - "Measuring an app's smoothness on a real phone."
  - "Keeping a single source for levels and texts, and generating everything else."
---

## Context

I started this personal project in 2026, during the second year of my BUT
degree. Arrow Block is a 3D puzzle game. The player takes apart a shape made
of arrow cubes. The cubes must be launched in the right order. A cube moves in
the direction of its arrow. If it hits another one, the player loses a heart.
The game was first a web page. It is now a phone app.

## Goals

- Create a complete game: 12 worlds of 20 levels, a daily challenge, missions
  and puzzle pieces to collect.
- Include no ads and no purchases.
- Offer levels that can always be solved, with rising difficulty.
- Get a smooth phone app, in 11 languages.
- Publish a playable demo here, built from the same source.
- Find out what an AI coding assistant can do on a full project, and learn to
  use one.

## Approach: a project led with AI

I built this project with Anthropic's Claude Opus 5.5. I started in
conversation, then used Claude Code. This agent reads the repository, writes
code and runs the tests. I wanted to test the limits of this technology on a
real project.

The AI wrote most of the code and suggested solutions. I decided what the game
should be and chose among its proposals. I reviewed each step and tried it on
my phone before approving it. I followed three rules:

- **A handoff document**: the AI rereads it at every session. It holds the
  decisions, the instructions and the pitfalls already met.
- **Automatic checks**: a fingerprint of the levels, a comparison of the
  JavaScript and Dart versions, tests on the phone.
- **Real measurements**: I judge a proposal by its frames per second or the
  size of the app.

AI speeds up writing code a lot. It does not know what matters for the
project, and it can be wrong. So specifying, testing and reviewing matter
more. I must understand the code that ships and be able to maintain it.

## Implementation

### Web version

The game is written in JavaScript, without a framework, with three.js for the
3D. A generator builds the 240 levels from a seed. A solver checks that each
one can be finished. Continuous integration checks a fingerprint of the first
120 levels. A change therefore cannot alter levels already played. The browser
generates the music and sound effects, with no audio files.

The camera frames itself. The first version kept turning and sometimes hid the
playable cubes. The second casts rays through the grid to measure what the
player sees. It picks the best of 96 views. Across the 240 levels, rotations
drop from 369 to 7.

### Android app

I first packaged the web page for Android with Capacitor, to get players
early. I then rewrote the app in Flutter, with a custom 3D renderer on the
canvas. This renderer projects the cubes and sorts them back to front. It adds
lighting and textured arrows, in a single draw call.

The logic is ported to Dart line by line. A test compares it field by field
with the JavaScript version on all 240 levels. Both apps share the same save
format.

### Demo

The demo on this page is the web version cut down to three levels. It runs in
an isolated frame that talks to the page through messages. It can also be
played with the keyboard.

## Results

On a Samsung Galaxy S23, the largest level (216 cubes) runs at 120 frames per
second. A frame takes about 2 ms of the 8 available. The game is translated
into 11 languages. Its logic is tested in JavaScript, in Dart and on the
phone. I learned to measure before optimizing and to compare a rewrite with
references.
