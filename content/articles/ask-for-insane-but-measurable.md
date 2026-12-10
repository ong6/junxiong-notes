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

That is what I would send instead of "clean this up". Stop telling coding agents to "improve it" or
"reduce it": give them an exact, ambitious number and say how it will be measured. "Speed this up
10x" gets far more out of an agent than "make it faster", and the prompt above gets far more than
"cut some code".

I noticed it from two asks that went very differently. When I tell an agent to speed something up
10x, it builds a benchmark and goes after the number. When I tell it to make a repo lean or cut some
code, it makes a few modest changes and stops.

My clearest case was a hobby project for generating images that had become very slow. I asked the
agent to speed it up 10x. It found a lot of problems in code that older agent sessions had written
and fixed all of them, then kept going and came up with new speed-ups of its own.

"Improve it" has no finish line, so the first safe edit counts as done. An exact target that far out
can't be reached by tweaking, so the agent has to rethink the approach. A target it can measure also
gives it a loop to work in: take a baseline, change something, measure again and keep going, the
same loop I argued for in [the 70% rule](/70-percent-rule-for-ai-coding-agents). Without a number,
the model is also happy to defend what is already there. In the unslop test from [the "80/20 this"
post](/80-20-this), the model without the skill kept hand-rolled code that a library could replace
and called it "hand-written by design".

The number doesn't have to be reachable. If I ask for 80% and the agent gets to 30%, that is still
more than "cut some code" would have got me. What matters is fencing off everything else that can
be measured, as the prompt at the top does, so the only way to move the number is the way I want.

The same swap works for most vague asks:

- "Make it faster" becomes "make it 10x faster on this benchmark".
- "Simplify the architecture" becomes "halve the number of modules".
- "Clean up the dependencies" becomes "remove half of them".

The fences matter because the number becomes the target. Pushed for 80% fewer lines, an agent can
golf the code into one-liners, drop error handling or delete the tests in its way, and it can report
a win it measured on the easy path. Untouched tests and an unchanged benchmark block those shortcuts,
the before and after numbers make the claim checkable, and saying that falling short is fine removes
the reason to fake it. A diff that big is also hard to review, so for large cuts we can ask for the
approaches first and land the chosen one in small diffs.
