---
title: How much should a team's outer harness decide?
description: Write down what your team knows first. Add workflow logic only where it coordinates people or covers for the model, and let engineers override it.
date: 2026-12-10
updated: 2026-12-10
category: AI systems
tags: [harness, outer-harness, agents, teams, knowledge-base, claude-code, codex]
draft: true
---

If you are building an outer harness for a team, I'd put most of the effort into what the team knows and very little into workflow logic. Write down what is true about your company first. Add logic only where it coordinates people or covers for a model that can't do the job alone, and make each piece something an engineer can see coming and override. An outer harness that decides too much works well for the person who built it and turns everyone else into passengers.

Claude Code, Codex and the other clients are harnesses already: the loop, the tools and the permissions around the model. The outer harness is what a team builds on top "specifically for our use case and system", in Birgitta Böckeler's phrase ([martinfowler.com](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering.html)): the instructions, skills, hooks and scripts the client doesn't ship with. It comes in two kinds, knowledge and logic, and they age differently.

```uipack The outer harness sits between the engineer and each engineer's client. Knowledge is the layer every client reads; logic splits into coordination, which keeps, and model gaps, which should expire. Layer heights are not to scale.
team-harness-layers
```

Claude Code and Codex are good at the generic job: read the code, make a change, run the tests. What they can't know is everything that makes a team's work unusual. Deployment may go through an internal pipeline with its own rules. The dev process may have steps no public repository has. The business may have so many moving parts that the usual way a feature goes wrong is that nobody understood how the parts link together. None of that is in the training data, so the agent only knows it when something points it there.

Every one of those gaps has three possible answers: leave it to the engineer, write it down, or build logic that enforces it.

## Write down what is true first

Most gaps are facts, so most of the answer is knowledge. That means how deploys work, which service owns what, what the last version of a feature did and which error a teammate already solved. The spec usually carries most of the context for a feature, but when I build the second version of something, having the first version's record at hand makes it far easier. The record says what the system already is and what broke last time.

The knowledge has to be in view, too. Vercel tested agents on Next.js 16 APIs that aren't in any training data. A skill holding the docs scored 53%, the same as no docs at all, because in 56% of cases the agent never invoked it. A compressed 8 KB docs index in `AGENTS.md` scored 100% ([Vercel](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals)). OpenAI's team that shipped a product with no hand-written code arrived at the same shape: a roughly 100-line `AGENTS.md` used "as the table of contents", a structured `docs/` directory as the system of record, and linters and CI jobs that check the docs stay current and cross-linked ([OpenAI](https://openai.com/index/harness-engineering/)).

Knowledge is also the only layer that moves between clients for free. On a team where every engineer uses a different client, and some of us switch between Claude Code, Codex and Trae in the same day, a Markdown page reads the same everywhere. Every hook needs its own adapter for each client.

## Logic earns its place in two cases

The first is coordination. Some facts live between people, so no single agent session can see them, such as whether a teammate already started this spec, whether the requirements changed after both sides agreed the API, whether the spec still matches what is about to ship. A wiki page can't stop two engineers starting the same work; a claim written before work starts can. This kind of logic stays useful however good the models get, since the model was never missing that information because it was weak. The information was never in its session.

The second is covering for the model, and that kind should come with an expiry date. Anthropic's harness team puts it plainly: "every component in a harness encodes an assumption about what the model can't do on its own", and those assumptions "can quickly go stale as models improve" ([Anthropic](https://www.anthropic.com/research/harness-design-long-running-apps)). My own example is the team wiki. Claude usually adds what it learned without being asked. The other agents don't unless they are told, so we have hooks and gates that tell them.

How much of this second kind you need depends on the weakest model your team runs. Microsoft's Freehand harness gives the model a prompt of about 200 words and a single bash tool. On Terminal-Bench 4 it beat the first-party harness on all three frontier models, by 2.5 to 7.6 points. On the three lower-tier models, GPT-6 Sol and DeepSeek V4.1 Flash among them, the first-party harness won by 5.1 to 6.7 points ([Freehand](https://microsoft.github.io/FreeHand/)). The paper calls the same presets a crutch for weaker models and a cage for strong ones. A team whose company models sit in that lower tier, and whose engineers mix clients, has to build for the slowest ship in the convoy, and should plan to take some of that structure out when the models catch up.

```sorter Pick a need to see where it belongs and why. | The needs and reasons restate this article.
harness-sorter
```

## The outer harness should follow the engineer

This is the trade-off I most want to get right. If I build the outer harness, I will understand how it works. Everyone else will ask the agent how it works, which means they learn its behaviour second-hand, through the same model it is steering. The more it decides, the more each engineer is a passenger in a workflow someone else designed.

The test I'd use is whether an engineer can predict what the outer harness will do before it does it. Platform teams solved a version of this with the paved road, the supported and easy route that you are always allowed to leave. For an outer harness that means very few hard stops, kept for mistakes that are expensive and easy to miss, and soft steps everywhere else that move forward when the engineer does.

When an engineer disagrees, the outer harness should log the override and then follow the engineer's route for the rest of the work, instead of steering back to its own plan. The log matters as much as the override. I want the whole team to maintain the outer harness, and it to improve itself as much as it can without anyone editing it by hand. The override log is where it learns. An override that keeps coming back is either a fact missing from the knowledge layer or a rule that should be loosened.

```uipack An override changes the route at once. Overrides that keep coming back become a fact in the knowledge layer or a looser rule, and the rule change carries the overrides as its evidence.
override-loop
```

That gives each layer different rules for changing itself. Knowledge can update itself freely, since a wrong page is cheap to spot and fix. Logic that rewrites itself is harder to predict, and predictability is the thing engineers need from it, so a change to a gate should arrive with the overrides that justify it.

The question I haven't answered for my own outer harness is which piece I would delete when the next model ships.
