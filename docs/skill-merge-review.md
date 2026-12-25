# Skill merge review

Baseline and restore point `2a446dd`. The candidate changes only guidance and documentation.

The MCP catalog also exposes the motion and finding checks. `local-agent-workflow-kit` identifies the local `motion-graphics` and `repository-code-review` formulations used as design inputs.

| Case | Baseline guidance | Candidate guidance | Evidence |
| --- | --- | --- | --- |
| Small button transition | Use a purpose and reduced-motion behavior | Same, with the review sheet explicitly optional for simple transitions | Static instruction comparison |
| Interruptible dialog animation | Check interruption, focus, and reduced motion | Adds a beat record and explicit rendered-state checks | Static instruction comparison |
| UI critique without fixes | Review only, rank by impact | Adds triggering action and evidence to findings while retaining review-only scope | Static instruction comparison |

The catalog tests passed before and after the change. These cases compare instructions only. No fresh browser implementation or model-output benchmark was run.
