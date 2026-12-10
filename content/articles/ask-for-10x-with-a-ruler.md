---
title: Ask a coding agent for 10x, and give it a ruler
description: '"Speed this up 10x" gets an agent to benchmark and rethink. "Make it lean" gets a tidy-up. The difference is a number it can measure.'
date: 2026-12-10
updated: 2026-12-10
category: AI systems
tags: [prompting, agents, coding-agents, claude-code]
draft: false
---

When I tell a coding agent to speed something up 10x, it builds a benchmark and goes after the
number. When I tell it to make a repo lean or cut the code down, it makes a few modest changes and
never goes looking for the big win. Both asks are outlandish, but only one comes with a way to measure, so the fix for the vague
one is to give it a number and a ruler.

My clearest case was a hobby project for generating images that had become very slow. I asked the
agent to speed it up 10x. It found a lot of problems in code that older agent sessions had written
and fixed all of them, then kept going and came up with new speed-ups of its own.

A target that far out can't be reached by tweaking, so the agent has to question the approach
instead of polishing it. Speed also brings its own ruler. A benchmark gives a baseline, the
baseline shows how big the gap is, and every change can be rerun against it. That is the feedback
loop I argued for in [the 70% rule](/70-percent-rule-for-ai-coding-agents): the agent changes
something, checks it, reads the result and tries again, without me in the middle.

"Make it lean" has none of that. There is no finish line, so any deletion counts as progress and the
first few safe edits end the session. The unslop test from [the "80/20 this" post](/80-20-this)
shows a version of this: without the skill, the model kept hand-rolled code that a library could
replace and called it "hand-written by design".

So let's give the vague ask a ruler. The number doesn't have to be reachable. If I ask for 80% and
the agent gets to 30%, that is still more than "cut some code" would have got me, since the big
target sends it looking for structural cuts before it settles. What matters more is fencing off
everything else that could be measured, so the only way to hit the number is to remove code that
doesn't need to exist:

```text
Cut non-test lines of code by 80%, measured with cloc. Don't remove or weaken any tests, and all of them must pass. Performance stays the same: benchmark before and after. The public API stays the same. Report the before and after numbers. If you can't reach 80%, get as far as you can and tell me what blocked the rest.
```

The same move works for other vague asks. "Simplify the architecture" can become a module count to
hit, and "clean up the dependencies" a number of packages to remove.

The number does become the target, and that has costs. Pushed for 80% fewer lines, an agent can
golf the code into dense one-liners, quietly drop error handling or delete the tests that were in
its way. It can also measure the easy path and report a win, or find a gain because I asked for
one. The constraints in that prompt are there for this. Untouched tests and an unchanged benchmark
set the floor, the before and after numbers make the claim checkable, and telling it that falling
short is fine removes the reason to fake it.

The other cost is review. A diff that cuts half a repo is far harder to check than one that cuts a
tenth. When the change is that big, we can ask for the approaches first, pick one, and have it land
in small diffs.
