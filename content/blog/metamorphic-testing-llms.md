---
title: "Metamorphic Testing for LLMs: A Practical Introduction"
date: "2026-03-15"
excerpt: "When you can't define expected output, test the relationships between inputs and outputs instead. Metamorphic relations give you oracles where none existed."
tags: ["Metamorphic Testing", "LLMs"]
---

## The oracle problem with LLMs

Traditional testing relies on expected outputs. You provide input X, you expect output Y. If you get Y, the test passes. Simple.

LLMs break this model entirely. Ask a model the same question twice and you might get two different — but both valid — answers. There's no single "correct" output to check against. This is the oracle problem in its purest form.

Metamorphic testing sidesteps this by testing *relationships* between inputs and outputs rather than specific outputs.

## What's a metamorphic relation?

A metamorphic relation (MR) defines a property that should hold when you transform an input in a specific way. For example:

**MR1 — Paraphrase invariance**: If you rephrase a question without changing its meaning, the model's answer should be semantically equivalent.

**MR2 — Irrelevant context injection**: Adding unrelated context to a prompt should not change the core answer.

**MR3 — Case invariance**: Changing the case of input text should not materially affect the response.

**MR4 — Negation consistency**: If you negate a factual claim, the model should recognise and respond to the negation appropriately.

**MR5 — Ordering invariance**: Presenting the same information in a different order should not change the conclusion.

## Building a scaffold

In practice, you implement these as parameterised test suites. Each MR generates pairs: a source input and a follow-up input with a known transformation. You run both through the model and check whether the relation holds.

The scaffold I built for the Compass wellbeing platform uses 20 metamorphic relations across six system components, generating 89 tests. The key insight: you don't need to know what the "right" answer is. You just need to know that the model behaves *consistently* with respect to properties you care about.

## When it breaks

MR violations are where the interesting bugs live. A model that gives contradictory safety advice when you rephrase a question has a real problem — one that traditional output-matching tests would never catch, because there's no "expected output" to match against.

This is testing epistemology applied to AI systems. Not "does the model give the right answer?" but "does the model's behaviour exhibit properties we'd expect from a reliable system?"
