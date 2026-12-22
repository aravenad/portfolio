---
title: "Sorting news dispatches by topic"
summary: "This program sorts news dispatches by category with lists of weighted words. I wrote it in a pair in 2024. In 2026, I took it over on my own to fix its evaluation and compare it with other methods."
teaser: "A program that sorts news dispatches with weighted words."
tags: ["Java", "Maven", "JUnit", "GitHub Actions"]
kind: "algorithms"
status: "termine"
team: "In pairs"
year: 2024
reworked: 2026
order: 6
cover: algo
featured: false
links:
  repo: "https://github.com/aravenad/comparaison-algorithmique"
role:
  - "I wrote the economy and environment-science lexicons by hand. I wrote the class that pairs a word with its weight."
  - "I wrote the lookup functions on the lexicons: the weight of a word, the category with the best score."
  - "I developed the automatic lexicon generation with my teammate."
  - "I added binary search with my teammate. I then stored stop words in a HashSet and computed the scores with a HashMap."
  - "In 2026, I took over the project on my own: fixes, tests, lexicons tuned by cross-validation and a comparison with other methods."
sae: ["1.02"]
ac: ["AC12.01", "AC12.02", "AC12.03"]
learned:
  - "Measuring a program's running time and reducing the complexity of its algorithms: binary search, hash tables, a suitable sort."
  - "Splitting work across several threads, and waiting for them to finish before using their result."
  - "Evaluating a classifier on data it has never seen, and tuning its parameters by cross-validation."
  - "Implementing classic machine learning methods without a library: naive Bayes, TF-IDF, nearest neighbors, logistic regression."
  - "Reading a confusion matrix to understand where a classifier goes wrong."
  - "Setting up a Java project: Maven, JUnit 5 tests, continuous integration with GitHub Actions."
---

## Context

This first-year BUT project is SAÉ 1.02, "Comparing algorithmic approaches".
We did it in pairs from January 15 to 19, 2024. A fictional news site wanted
to sort its articles by category based on the related dispatches. The IUT
provided the program's Java skeleton and two sets of 500 dispatches from 2008.
The first was for training, the second for testing.

## Goals

- Sort each dispatch into one of five categories: environment-science,
  culture, economy, politics and sports.
- Write a lexicon of weighted words for each category by hand, then generate
  them automatically.
- Analyze the algorithms' complexity and reduce the running time.

## Implementation

### Phase 1: hand-written lexicons

Each lexicon lists the words typical of a category, with a weight from 1 to 3.
For example, "match" and "player" go with sports. The program puts the
dispatch in the category whose words weigh the most.

### Phase 2: automatic generation

The program then builds the lexicons on its own. A word gains a point every
time it appears in a dispatch of the category. It loses one every time it
appears elsewhere. This score becomes a weight from 1 to 3. The program leaves
out stop words (the, of, with…).

### Phase 3: efficiency

We cut the running time in four ways:

- binary search in sorted lists;
- stop words stored in a HashSet;
- scores computed with a HashMap;
- one thread per lexicon to generate.

## 2026 rework

In October 2026, I took the project over on my own. The submitted version
showed 98% accuracy. It was evaluated on the dispatches used to build its
lexicons. On unseen dispatches, it fell to 74%.

- **Reliability**: training and testing use separate dispatches. The program
  waits for its threads before classifying and reports its errors. The project
  uses Maven. GitHub Actions runs about thirty JUnit 5 tests.
- **Efficiency**: generating the five lexicons drops from 210 to 15 ms.
  Computing the 2,500 scores drops from 560 to 5 ms. The results are
  identical.
- **Tuning**: I chose the minimum word length and the weight thresholds by
  cross-validation, on the training dispatches alone. The generated lexicons
  go from 74 to 76%.
- **Comparison**: I wrote other learning methods without a library and
  evaluated them with the same protocol. The best, naive Bayes on fragments of
  words, reaches 78%.

## Results

On the 500 test dispatches, the hand-written lexicons classify 58% correctly.
The generated lexicons reach 76% and naive Bayes 78%. Every method tops out at
around 75 to 79%, because the dispatches are short and the categories overlap.
Our 98% in 2024 came from a flaw in the protocol. Since then, I check a good
result before I believe it.
