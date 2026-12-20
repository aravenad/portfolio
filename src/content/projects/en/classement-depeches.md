---
title: "Sorting news dispatches by topic"
summary: "Automatic classification of news dispatches using weighted lexicons, built in pairs, then reworked in 2026 to make its evaluation sound and compare it with other machine learning methods."
teaser: "Automatic classification of news dispatches with weighted lexicons."
tags: ["Java", "Maven", "JUnit", "GitHub Actions"]
kind: "algorithms"
status: "termine"
team: "In pairs"
year: 2024
order: 6
cover: algo
featured: false
links:
  repo: "https://github.com/aravenad/comparaison-algorithmique"
role:
  - "Hand-written lexicons for economy and environment-science, and the class that pairs a word with its weight."
  - "Lookup functions on the lexicons: the weight of a word, the category with the best score."
  - "Automatic lexicon generation, with my teammate."
  - "Optimization: binary search with my teammate, then stop words stored in a HashSet and scores computed with a HashMap."
  - "In 2026, a solo rework of the project: fixes, tests, lexicons tuned by cross-validation and a comparison with other methods."
sae: ["1.02"]
ac: ["AC12.01", "AC12.02", "AC12.03"]
learned:
  - "Measuring a program’s running time and reducing the complexity of its algorithms: binary search, hash tables, a suitable sort."
  - "Splitting work across several threads, and waiting for them to finish before using their result."
  - "Evaluating a classifier on data it has never seen, and tuning its parameters by cross-validation."
  - "Implementing classic machine learning methods without a library: naive Bayes, TF-IDF, nearest neighbors, logistic regression."
  - "Reading a confusion matrix to understand where a classifier goes wrong."
  - "Setting up a Java project: Maven, JUnit 5 tests, continuous integration with GitHub Actions."
---

## Context

SAÉ 1.02 in the first year of my BUT, "Comparing algorithmic approaches", done
in pairs from January 15 to 19, 2024. A fictional news site wanted to sort its
articles by category based on the related news dispatches. The IUT provided
the program's Java skeleton and two sets of 500 dispatches from 2008, one for
training, one for testing.

## Goals

- Sort each dispatch into one of five categories: environment-science,
  culture, economy, politics and sports.
- Write a lexicon of weighted words for each category by hand, then generate
  them automatically.
- Analyze the algorithms' complexity and reduce the running time.

## Implementation

### Phase 1: hand-written lexicons

Each lexicon lists the words typical of a category, with a weight from 1 to 3:
"match" or "player" for sports. A dispatch goes to the category whose words
weigh the most in its text.

### Phase 2: automatic generation

The program then builds the lexicons on its own: each word gains a point every
time it appears in a dispatch of the category and loses one elsewhere, and
that score becomes a weight from 1 to 3. Stop words (the, of, with…) are left
out.

### Phase 3: efficiency

To cut the running time, we used binary search in sorted lists, stored stop
words in a HashSet, computed the scores with a HashMap and generated each
lexicon in its own thread.

## 2026 rework

In October 2026, I took the project over on my own. The submitted version
showed 98% accuracy, but it was evaluated on the dispatches used to build its
lexicons: on unseen dispatches, it fell to 74%.

- **Reliability**: training and testing on separate dispatches, threads
  awaited before classifying, errors reported instead of ignored. The project
  moves to Maven, with about thirty JUnit 5 tests run by GitHub Actions.
- **Efficiency**: generating the five lexicons drops from 210 to 15 ms, and
  computing the 2,500 scores from 560 to 5 ms, with identical results.
- **Tuning**: minimum word length and weight thresholds chosen by
  cross-validation on the training dispatches alone. The generated lexicons go
  from 74 to 76%.
- **Comparison**: other learning methods, written without libraries and
  evaluated with the same protocol. The best, naive Bayes on fragments of
  words, reaches 78%.

## Results

On the 500 test dispatches, the hand-written lexicons classify 58% correctly,
the generated lexicons 76% and naive Bayes 78%. Every method tops out at
around 75 to 79%: the dispatches are short and the categories overlap. In
2024, the project taught me to make an algorithm faster; the rework, to check
a good result before believing it, since our 98% came from a flaw in the
protocol.
