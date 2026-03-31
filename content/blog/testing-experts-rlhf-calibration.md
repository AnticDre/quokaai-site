---
title: "The Case for Testing Experts in RLHF Calibration"
date: "2026-03-31"
excerpt: "QA agents are only as good as the judgement used to train them. Generic annotators can tell you if output is fluent. They can't tell you if the oracle is valid."
tags: ["RLHF", "AI Testing"]
---

## The problem with generic annotation

The AI testing market is growing fast. AI-enabled testing was valued at roughly $1B in 2025, heading toward $4.6B by 2034. Deloitte projects 25% of GenAI-investing businesses will deploy AI agents in 2026, rising to 50% in 2027.

But there's a trust problem. Developer confidence in AI accuracy actually *fell* between 2024 and 2025. Only 11% of companies have AI agents fully operational in production, despite 25% running pilots.

The gap between "we deployed an AI agent" and "we trust what it does" is where testing expertise comes in.

## Why testers, specifically?

RLHF — Reinforcement Learning from Human Feedback — is the technique used to align LLMs after pretraining. Humans rank model outputs, a reward model learns those preferences, and the LLM optimises accordingly.

The critical insight: when the humans providing that feedback are generic annotators, they default to surface traits like tone and verbosity. The model *appears* aligned while failing real use cases. A QA agent that sounds confident but recommends the wrong test strategy is worse than one that admits uncertainty.

Testing experts encode different priorities in their rankings:

- A security boundary violation outranks a UI regression
- A flaky test is worse than a missing test
- Risk-based prioritisation matters more than coverage percentage
- The oracle problem is real — "all tests pass" doesn't mean "the system works"

These are judgement calls that require years of testing experience to make well. No amount of annotator training compensates for this.

## The oracle problem as an RLHF problem

In RST methodology, the oracle problem asks: how do we know if the software is behaving correctly when we don't have a definitive specification to check against?

This maps directly onto the RLHF challenge. When a QA agent generates a test plan, who decides if it's good? Not good in the sense of "grammatically correct and well-structured" — good in the sense of "this will actually find the bugs that matter."

That judgement is what testing experts bring to calibration work. It's the difference between a QA agent that automates busywork and one that genuinely improves quality.

## What this means for the profession

The QA role is changing whether we like it or not. The question isn't whether AI will affect testing — it's whether testing expertise will shape how AI tests, or whether it'll be shaped by people who've never written a bug report.

I'd rather it be us.
