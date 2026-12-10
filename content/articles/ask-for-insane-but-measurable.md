---
title: Ask your agent for something insane, but make it measurable
description: 'Stop telling coding agents to "improve it" or "reduce it". Give an exact, ambitious number and a way to measure it, and the agent works much harder.'
date: 2026-12-10
updated: 2026-12-10
category: AI systems
tags: [prompting, agents, coding-agents, claude-code]
draft: false
---

```text
Cut non-test lines of code by 80%, measured with cloc.
Don't remove or weaken any tests. All of them must pass.
Keep performance the same: benchmark before and after.
Keep the public API the same.
Report the before and after numbers.
If you can't reach 80%, get as far as you can and tell me what blocked the rest.
```

That's what I'd send instead of "clean this up". Telling a coding agent to "improve it" or "reduce it" doesn't get you very far. Give it an exact, ambitious number and say how you'll measure it. Asking an agent to "speed this up 10x" gets way more out of it than "make it faster". Same with the prompt above versus "cut some code".

I noticed this from two kinds of requests that behave very differently. When I ask an agent to speed something up 10x, it builds a benchmark and goes after the number. Tell it to make a repo lean or cut some code instead, and you get a few modest changes before it stops.

The clearest case for me was an image-generation hobby project that had gotten very slow. I asked the agent to speed it up 10x. It found a bunch of problems in code from older agent sessions, fixed all of them, then kept going and came up with new speed-ups of its own.

Part of it is that "improve it" doesn't have a finish line, so the first safe edit counts as done. You can't get to an exact target that far out just by tweaking things, so the agent has to rethink the approach. Having something measurable also gives it a loop to work in: take a baseline, change something, measure again, and keep going. That's the same loop I argued for in [the 70% rule](/70-percent-rule-for-ai-coding-agents).

Without a number, the model is also happy to defend what's already there. In the unslop test from [the "80/20 this" post](/80-20-this), the model without the skill kept hand-rolled code that a library could replace and called it "hand-written by design".

The number doesn't even have to be reachable. If I ask for 80% and the agent gets to 30%, that's still more than "cut some code" would have got me.

You can swap out most vague prompts the same way:

- "Make it faster" becomes "make it 10x faster on this benchmark".
- "Simplify the architecture" becomes "halve the number of modules".
- "Clean up the dependencies" becomes "remove half of them".

Once you give an agent a number, though, that number becomes the target. Push it for 80% fewer lines, and it can golf the code into one-liners, drop error handling, or delete tests in its way, and report a win it measured on the easy path. That's why you have to fence off everything else that can be measured, the way the prompt at the top does, so the only way to move the number is the way you actually want. You block those shortcuts by leaving the tests untouched and keeping the benchmark unchanged. Getting the before and after numbers makes the claim checkable, and saying upfront that falling short is fine removes the reason to fake it.

A diff that size is also hard to review, so for large cuts we can ask for the approaches first and land the chosen one in small diffs.

<!--
CLAUDE REVIEW NOTES - 2026-12-10
For the owner's review on 2026-12-11. Suggestions only; the published prose above
is unchanged. These are editorial recommendations, not new measured results.

1. Scope the causal language to the owner's experience. The description says
   "the agent works much harder"; the opening says a 10x request "gets way more";
   later the agent "has to rethink the approach." The article supplies anecdotes,
   not a controlled comparison or evidence of the model's internal mechanism.
   Prefer "In my runs, a numeric target led to more attempts and measurement"
   where that matches the owner's observation. Keep the strong recommendation,
   but do not turn it into a universal claim.

2. Rework the 80%/30% sentence. "That's still more than 'cut some code' would
   have got me" is an untested counterfactual. The 30% is hypothetical here,
   not a reported reduction. Suggested wording:
   "If it gets to 30% rather than 80%, that can still be a useful result,
   provided the constraints hold and the shortfall is reported honestly."
   Do not invent before/after numbers for the image-generation anecdote.

3. Strengthen the verification contract without bloating the opening prompt.
   Save the original baseline/revision and reuse it across candidates. Freeze
   the tests, representative workload, environment and inputs; agree benchmark
   noise tolerance before measuring. Define the cloc scope consistently,
   including treatment of generated, vendored and minified code. Report gains,
   regressions and limitations together.

4. "The only way to move the number is the way you actually want" is too strong.
   Unchanged tests and benchmarks block some shortcuts, not every regression.
   Add important failure-path and public-API checks; a passing suite does not
   prove full behavioral equivalence. Retain the permission to fall short.

5. Keep proxy metrics tied to the real objective. Halving modules or dependency
   count can make maintenance worse or encourage reimplementing a proven library.
   Name the protected behavior/maintenance constraints, not just the count.
   Preserve the useful advice to compare approaches and land small diffs.

Evidence status: the 80% is a prompt target; the 10x image-project story is the
owner's observation; this draft contains no controlled numeric-vs-vague trial.
If adding that comparison later, use fresh sessions, equal budgets, the same
model/version and starting code, and repeated representative tasks. Do not
present the unrelated unslop test as proof of this prompt's causal effect.

Keep this a short first-person post, not an evaluation-methodology article.
Prioritize the counterfactual, headline/description scope and verification gaps.
END CLAUDE REVIEW NOTES
-->
