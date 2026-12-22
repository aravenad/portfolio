---
title: "Arrow Block"
summary: "Arrow Block is a 3D puzzle game for phones. A solver checks its 360 levels. It runs on the web and on Android, with its own WebGL 3D engine."
teaser: "A 3D puzzle game for phones, with 360 levels checked by a solver."
tags: ["JavaScript", "WebGL", "Capacitor", "Flutter", "Dart", "Android"]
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
  - "I designed the game: rules, eighteen worlds and their mechanics, progression, economy, missions and a cosmetic-only shop."
  - "I led development with an AI, Claude (Opus 5.5, then 5.6). I gave the instructions, made the technical choices, then reviewed and approved each step."
  - "I developed the web version, its level generator and its solver."
  - "I released the game for Android with Capacitor, and wrote a second version in Flutter."
  - "I tested the game and measured its performance on a phone."
ac: ["AC21.02", "AC21.04"]
learned:
  - "Working with a coding AI: framing its task, checking what it produces, making the decisions."
  - "Writing 3D rendering without an engine: projection, face sorting, lighting and textures done by hand."
  - "Porting a program from one language to another and checking that its output does not change."
  - "Measuring an app's smoothness on a real phone."
  - "Tuning a game's difficulty and economy by simulating players."
  - "Keeping a single source for levels and texts, and generating everything else."
---

## Context

I started this personal project in 2026, during the second year of my BUT
degree. Arrow Block is a 3D puzzle game. The player takes apart a shape made
of arrow cubes. The cubes must be launched in the right order. A cube moves in
the direction of its arrow. If it hits another one, the player loses a heart.
The game was first a web page. It is now a phone app.

## Goals

- Create a complete game: 18 worlds of 20 levels, an infinite mode, a daily
  challenge, missions and puzzle pieces to collect.
- Include no ads and no purchases.
- Offer levels that can always be solved, with rising difficulty.
- Get a smooth phone app, in 11 languages.
- Publish a playable demo here, built from the same source.
- Find out what an AI coding assistant can do on a full project, and learn to
  use one.

## Approach: a project led with AI

I built this project with Claude, Anthropic's AI. I started in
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

The game is written in JavaScript, without any framework or library. A
generator builds the 360 levels from a seed. A solver checks that each one can
be finished. Continuous integration checks a fingerprint of the first
120 levels. A change therefore cannot alter levels already played. The browser
generates the sound effects. The music tracks are public domain recordings.

The 3D first relied on three.js. A WebGL2 engine written for the game replaced
it. It draws all the cubes in a few calls and only updates those that
change. It lowers the resolution if the graphics card cannot keep up. The demo
script went from 229 to 115 KB compressed.

The camera frames itself. The first version kept turning and sometimes hid the
playable cubes. The second casts rays through the grid to measure what the
player sees. It picks the best of 96 views. Simulated games showed that stones
pushed it too far back in 168 of the 360 levels. This no longer happens in any
of them.

### Balancing

Simulated players, from beginner to expert, go through every level. They
revealed levels that were too hard and timers that could not be met. The timer
now follows the size of the level. A lost heart comes back after 25 cubes
launched without a mistake. The same method sets the shop prices.

### Android app

The Android app displays the web version with Capacitor. It looks for new
versions at launch and installs them if the player agrees. One command builds,
signs and publishes each version. The app can be
[downloaded from GitHub](https://github.com/aravenad/arrow-block-releases).

I also rewrote the app in Flutter, with a custom 3D renderer on the canvas. This renderer projects the cubes and sorts them back to front. It adds
lighting and textured arrows, in a single draw call.

The logic is ported to Dart line by line. A test compares it field by field
with the JavaScript version on all 360 levels. Both apps share the same save
format. The Flutter version does not have the new interface yet.

### Demo

The demo on this page is the web version cut down to three levels, followed by
the infinite mode. A short tutorial, which can be skipped, first explains how to
play. It runs in an isolated frame that talks to the page through messages. It
can also be played with the keyboard.

## Results

On a Samsung Galaxy S23, levels of nearly 200 cubes run at 120 frames per
second, with the heaviest effects. The game is translated into 11 languages.
Its logic is tested in JavaScript and in Dart. I learned to measure before optimizing and to compare a rewrite with
references.
