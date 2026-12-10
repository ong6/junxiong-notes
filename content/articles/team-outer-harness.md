---
title: How much should a team's outer harness decide?
description: Each layer you add to a coding agent buys something and costs something. Where knowledge and workflows pay off for a team, and where the harness starts driving.
date: 2026-12-10
updated: 2026-12-10
category: AI systems
tags: [harness, outer-harness, agents, teams, knowledge-base, claude-code, codex]
draft: true
---

If you are building an outer harness for a team, I'd put most of the effort into what the team knows, and most of the logic into workflows: the team's own process, written down as steps the agent follows. Coordination gates sit on top of that, and hooks that cover for a weak model should come with an expiry date. Past that point the harness starts deciding for the engineers, and everyone except the person who built it becomes a passenger.

Claude Code, Codex and the other clients are harnesses already, the loop and tools around the model. The outer harness is what a team builds on top "specifically for our use case and system", in Birgitta Böckeler's phrase ([martinfowler.com](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering.html)): the instructions, skills, hooks and scripts the client doesn't ship with. It comes in two kinds, knowledge and logic, and each can be turned up a notch at a time.

```slider Move each track to see what one more notch adds and what it costs. | Every line restates a section of this post.
harness-levels
```

The stock client is good at the generic job: read the code, make a change, run the tests. What it can't know is everything that makes a team's work unusual. Deployment may go through an internal pipeline with its own rules. The dev process may have steps no public repository has. The business may have so many moving parts that the usual way a feature goes wrong is that nobody understood how the parts link together. None of that is in the training data, so the agent only knows it when something points it there.

## Knowledge pays off at every notch

With no knowledge layer, the agent guesses and each engineer fills the gaps from memory, again, in every session. The first notch is an index in `AGENTS.md`, and it is the cheapest win in the whole harness. Vercel tested agents on Next.js 16 APIs that aren't in any training data. A skill holding the docs scored 53%, the same as no docs at all, because in 56% of cases the agent never invoked it. A compressed 8 KB docs index in `AGENTS.md` scored 100% ([Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals)). The cost is context in every session, so the index should be a map. OpenAI's team kept theirs to roughly 100 lines, used "as the table of contents", with a structured `docs/` directory behind it ([OpenAI](https://openai.com/index/harness-engineering/)).

The next notch is cards, one page per repository, per internal platform and per solved problem. This is where debugging starts from a teammate's earlier fix. Two design choices keep cards usable when a whole team writes them. One topic per file means two people adding entries never conflict. And a card should name a repository the way the team does, since a path on someone's laptop means nothing on another machine.

Records of past work come after that, one per feature, kept in git. The spec usually carries most of the context for a feature, but when I build the second version of something, having the first version's record at hand makes it far easier. The record says what the system already is and what broke last time. Because it lives in a repository, anyone can pick the work up on any machine. The cost is volume: more to search, and old records that describe a system that has since moved.

The top notch is knowledge that keeps itself current. OpenAI's team runs linters and CI jobs that check the docs are "up to date, cross-linked, and structured correctly", plus a recurring "doc-gardening" agent that finds pages that no longer match the code and opens fix-up pull requests. A rule that helps here is that generated pages, like indexes, are rebuilt and never edited by hand. The risk is a wrong page that nobody notices, so checks come with it. This is also the notch where knowledge needs a little logic: Claude usually adds what it learned without being asked, but the other agents don't unless they are told.

Knowledge is the only layer that moves between clients for free. On a team where every engineer uses a different client, and some of us switch between Claude Code, Codex and Trae, a Markdown page reads the same everywhere.

## Workflows are where logic earns its keep

Logic is the part of the harness that acts. With none, each engineer runs the team's process from memory, and two engineers run it two ways.

Coordination gates are the first notch. Some facts live between people, so no single agent session can see them: whether a teammate already started this spec, or whether the requirements changed after both sides agreed the API. A wiki page can't stop two engineers starting the same work; a claim written before work starts can. This kind of logic stays useful however good the models get, since the information was never in the session. Gates work best when they are mechanical. A step counts as done only when the file it produces exists, which a script can check in milliseconds, and Böckeler's split between fast, deterministic checks and slower model-judged ones is the right lens for choosing which kind a gate should be. Most gates should record and warn, and let the work carry on. In my own harness, a step taken without an answer becomes a dated assumption that stays visible until someone resolves it, and nobody is held up. Hard stops are kept for mistakes that are expensive and easy to miss, such as a commit landing in a repository another team owns.

Workflows are the notch that matters most. A team with an unusual process, such as a spec review before any code, an agreed API contract between frontend and backend, and a deploy through an internal pipeline, can write that process down as steps the agent walks through. That is what makes the process run the same way for every engineer, in every client.

Workflows come in two kinds, and they cost different amounts. The first runs beside the engineer: syncing the team's records and wiki at the start and end of each session, opening the merge request, deploying to a test environment and checking the deploy picked up the commit. Nobody codes any differently, so it is cheap to accept, and in my own harness it is where most of the value sits. The second kind acts on the engineer's work. Mine fixes the review bot's comments after every push and redeploys, and keeps all of a feature's work on one branch. Those save real time, and they are where the question of whether an engineer can predict the harness matters most.

Three design choices keep either kind helpful. The harness should infer the current step from what the engineer is doing, so nobody types commands to advance it. Steps should be soft by default, moving forward when the engineer does and reopening when they object. And the workflow's state should live in plain files in git, so every client reads the same state and a teammate can resume it. The cost is real. Every client needs its own adapter for hooks, and every step is one more behaviour the engineers have to understand.

Model-gap hooks are the next notch, and they are the kind that should expire. Anthropic's harness team puts it plainly: "every component in a harness encodes an assumption about what the model can't do on its own", and those assumptions "can quickly go stale as models improve" ([Anthropic](https://www.anthropic.com/research/harness-design-long-running-apps)). How many you need depends on the weakest model your team runs. Microsoft's Freehand harness gives the model a prompt of about 200 words and a single bash tool. On Terminal-Bench 4 it beat the first-party harness on all three frontier models, by 2.5 to 7.6 points. On the three lower-tier models, GPT-6 Sol and DeepSeek V4.1 Flash among them, the first-party harness won by 5.1 to 6.7 points ([Freehand](https://microsoft.github.io/FreeHand/)). The paper calls the same presets a crutch for weaker models and a cage for strong ones. A team whose company models sit in that lower tier, and whose engineers mix clients, has to build for the slowest ship in the convoy. Each hook of this kind should say which gap it covers, so it can be removed when the models catch up.

The last notch is a harness that runs itself, deciding the route for the engineer. It saves the most typing and costs the most understanding, and it is where Freehand's warning applies in full: every preset is a decision made before the model, or the engineer, has seen the task.

## The outer harness should follow the engineer

This is the trade-off I most want to get right. If I build the outer harness, I will understand how it works. Everyone else will ask the agent how it works, which means they learn its behaviour second-hand, through the same model it is steering.

The test I'd use is whether an engineer can predict what the outer harness will do before it does it. Platform teams solved a version of this with the paved road, the supported and easy route that you are always allowed to leave. When an engineer disagrees, the harness should log the override and then follow the engineer's route for the rest of the work, instead of steering back to its own plan. The log matters as much as the override. I want the whole team to maintain the outer harness, and it to improve itself as much as it can without anyone editing it by hand. The override log is where it learns. An override that keeps coming back is either a fact missing from the knowledge layer or a rule that should be loosened.

```uipack An override changes the route at once. Overrides that keep coming back become a fact in the knowledge layer or a looser rule, and the rule change carries the overrides as its evidence.
override-loop
```

That gives each layer different rules for changing itself. Knowledge can update itself freely, since a wrong page is cheap to spot and fix. Logic that rewrites itself is harder to predict, and predictability is the thing engineers need from it, so a change to a gate or a workflow step should arrive with the overrides that justify it.

The question I haven't answered for my own outer harness is which piece I would delete when the next model ships.

<!--
CLAUDE REVIEW NOTES - 2026-12-10
For the owner's review on 2026-12-11. Suggestions only; the article above has not
been rewritten. These are editorial recommendations, not additional owner claims.

Priority corrections:

1. Clarify the two axes. "Knowledge and logic" is too broad for the intended
   distinction. Prefer "context and workflows / skills": context is facts,
   decisions and reusable lessons; skills prescribe repeatable task steps.
   Suggested opening direction: rich context, workflows where sequencing matters,
   and workflows that keep the context current. Complex platform development tasks
   are a reason for more structure, not evidence that all structure is bad.

2. Replace "With none, each engineer runs the team's process from memory."
   Less prescribed workflow means the model reasons from the available team
   context and chooses the steps it thinks are right. It does not imply a human
   must remember and manually run the process. Suggested wording:
   "Without a prescribed workflow, the model chooses the steps from the team
   context it has. The route can vary even when the desired outcome is the same."

3. Bound "two people adding entries never conflict." Separate files reduce
   conflicts between independent topics; two people editing the same card can
   still conflict. Suggested wording: "One topic per file lets independent
   additions land separately, though shared-card edits still need reconciliation."

4. Replace portability "for free" with "with little format-specific work."
   Markdown is portable, but loading, retrieval, permissions and client hooks
   still need integration. Shared text does not guarantee identical behavior.

5. Replace "Knowledge can update itself freely" and "cheap to spot and fix."
   Wrong context can silently influence later work. Suggested direction:
   "Knowledge can refresh automatically within an agreed scope, after checking
   its source. Publication and destructive changes retain their required approvals."
   Separate automated sync and generated indexes from deciding which new facts
   are true. Likewise, automatic learning by Claude versus other clients is an
   observation about the configured setup, not an inherent model guarantee.

6. Qualify gates and overrides. A file existing is a cheap structural check,
   not proof that its contents satisfy the requirement. Name the evidence check
   too. An engineer's route override must not bypass security, publication or
   ownership approvals. Recurring overrides are evidence for a workflow change,
   but the candidate still needs a baseline comparison.

Source cross-check, performed 2026-12-10:

- Vercel's source supports 53% baseline/default skill, 56% non-invocation and
  100% with the compressed 8 KB index. It also reports 79% for a skill with
  explicit invocation instructions. Include that comparison or clarify that
  53% describes default invocation, not the best skill configuration. The source
  says context and action-specific skills complement one another. Keep the
  result scoped to its Next.js evaluation, not every model's training data.
  https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals
- OpenAI supports roughly 100 lines, table-of-contents use, CI/linters and
  doc-gardening fix-up PRs. These are described practices, not a universal benefit.
  https://openai.com/index/harness-engineering/
- Anthropic supports the quoted assumptions becoming stale as models improve.
  It also describes removing one component at a time to test what is load-bearing.
  https://www.anthropic.com/research/harness-design-long-running-apps
- Freehand supports the approximately 200-word prompt, bash tool, frontier
  gains of 2.5-7.6 points and lower-tier deficits of 5.1-6.7 points. Preserve
  Terminal-Bench 4 and mean-of-five-rounds scope. Do not treat model tier labels
  as proof that our own team's hooks help; test the actual model/task combination.
  https://microsoft.github.io/FreeHand/
- Fowler supports the outer-harness definition and computational versus
  inferential checks. Keep those attributed distinctions.
  https://martinfowler.com/articles/exploring-gen-ai/harness-engineering.html

When applying the edits, reconcile content/data/harness-levels.yaml as well:
its "logic" track repeats the memory claim, "No duplicate work" and the
conflict-free-card claim. Align visible labels and costs with the revised prose;
preserve identifiers until their renderer references have been checked.
Review the override-loop figure/caption for the same authorization boundary.
Re-render and verify the article after any diagram/data change. Preserve the
owner's voice, citations, qualifiers and actual numbers; invent no team results.
END CLAUDE REVIEW NOTES
-->
