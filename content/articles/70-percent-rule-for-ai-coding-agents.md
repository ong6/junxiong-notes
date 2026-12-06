---
title: The 70% rule for AI coding agents
description: Build automatic verification loops so engineers can spend more time shipping features and less time checking every agent-generated change.
date: 2026-12-06
updated: 2026-12-06
category: AI systems
tags: [agents, coding-agents, verification, productivity]
draft: false
---

My rule of thumb for building useful AI coding workflows is to spend roughly 70% of the effort on automatic verification. That investment should give engineers more time to ship features and less time checking whether every generated change actually works.

```uipack Checks compare the patch with agreed behaviour. Failures return to the agent for repair; passing results or unresolved failures reach an engineer, and deployment gets its own smoke check. | Conceptual workflow; 70% is a proposed allocation of effort.
automatic-verification-loop
```

An agent can produce a patch and say that the feature is complete. We still have to establish what happened. Did the code compile? Did it preserve existing behaviour? Does the feature work when someone uses it? If an engineer has to answer those questions manually after every edit, verification becomes the next bottleneck. Generating another patch adds another thing to check.

The workflow needs a feedback loop. The agent makes a change, runs checks against the expected behaviour and receives the failures. It uses that feedback to repair the change, then runs the checks again. The engineer receives the result with evidence of what passed and what remains unresolved. A failing assertion gives the agent something specific to investigate; an instruction to “make sure it works” leaves the meaning of success open.

Suppose we're adding a CSV export to a dashboard. The user should be able to select a date range and download the matching records. Before implementation, we can turn that requirement into a small fixture with known records inside and outside the range, and an expected export. We can also define what the download should contain when there are no matching records.

Now the agent has a way to check its work. A test can compare the exported records with the expected output. A browser check can select the range, click Export and inspect the downloaded file. If the export includes a record outside the range, the failure can show the unexpected record and the filter that produced it. The agent can investigate the boundary condition and rerun the same check after changing the code.

A successful response from the export endpoint wouldn't establish that the file contains the right records. A screenshot of the button wouldn't establish that a download works. The checks have to reach the behaviour we promised the user. Otherwise, we can have a passing test suite and still need an engineer to repeat the whole flow by hand.

The expected behaviour also needs an independent basis. An agent that misunderstands the requirement can write an implementation and a test that agree with each other. For the export, the selected date range and expected records should come from the agreed requirement. The agent can propose extra cases as it works, but changing an expected result to make a failure disappear needs review. We should be able to explain why each assertion represents correct behaviour. I covered the same boundary in [the verification layers around agent-written code](/anthropic-verification-layers#1-the-agent-checks-its-own-work).

For this to save engineering time, running the loop has to be straightforward. The agent needs a repeatable command in a usable test environment. Failure output must be available for it to inspect. It also needs a stopping condition. After repeated failures, it should hand back the failing check, the relevant output and the changes it tried. An engineer can then investigate the unresolved issue with that context.

There is some upfront work here. Someone has to connect the browser checks to a maintained test environment, with fixtures that give repeatable results. The return comes when those checks run again on the next change. If we later add a column to the export, the existing loop can still check that date filtering works and that the browser downloads the file. That is less behaviour for an engineer to manually recheck on every patch.

Verification should also follow the feature through deployment. A local browser check proves something about the version running locally. Once deployed, a smoke check should exercise the export on the deployed version with known test data. That catches a different class of problems, including a release that never picked up the change or configuration that differs from the test environment.

Engineers still own the requirements and the design. We need to decide what the date range means and what users are allowed to export. We also need to assess whether the approach fits the system. Automatic checks take on the repeatable parts of establishing that the implementation behaves as intended. Review can then spend more time on those decisions, with the test results available beside the code.

The 70% allocation is a starting rule of thumb for building this workflow. Once the export checks are reliable, they should keep running while we work on the next feature. When a bug gets through, we can add a check for the missed behaviour so the next change gets that feedback automatically.
