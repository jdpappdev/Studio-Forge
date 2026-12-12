# Design file workflow review

The baseline was Studio Forge `fc1f835` with the local search relevance changes already applied. The running baseline design workflow asked agents to inspect tokens and record substantial choices in a project design document. This revision gives that document an explicit place in the work, a format for projects starting a new direction, and a catalog lookup.

The acceptance criteria were to preserve existing project guides and stacks, support a new project with a valid example, keep small changes proportionate, and prove the workflow on an existing task flow.

| Case | Baseline | Candidate | Evidence |
| --- | --- | --- | --- |
| Existing project with established design rules | Generic design document instruction. Plotline `ce1ebf3` already had its own guide and motion library. | The workflow starts by reading the existing guide. Plotline retained the existing guide format and used its accent and motion tokens for the task board and dialog. | Local inspection of Plotline's `DESIGN.md`, task components, and package manifest. Chrome confirmed 27 tasks changed to 14 with the High priority filter, existing cards moved and settled with standard motion, and the same count appeared without movement with reduced motion. Keyboard dragging still moved a card to In progress. |
| New direction without a guide | Direction and decisions were described without a starter format. | A reusable design file demonstrates tokens and the prose that explains them. | [Design file example](../.agents/skills/frontend-design/references/design-template.md). The Google Labs CLI 0.4.0 reported zero errors and zero warnings. |
| Focused change using the existing stack | Small fixes already used lightweight guidance. | Keeps small changes proportionate. Component presets and list-motion libraries are optional when they fit the project. | Static review of the frontend, React, and motion instructions. Plotline's pilot added no dependency. |
| Existing interaction and search behavior | Two MCP tools and four workflows. Plotline had a touch-input regression test for its dialogs. | Both MCP tools and all four workflows respond. Searching for the project design file returns the guidance entry. At 390 px the New task dialog fit the viewport, Escape returned focus, and the mobile dialog test passed. | Fresh stdio session, catalog tests, Chrome emulation, and the existing Playwright test. Keyboard and pointer submissions both created a local sample task and returned focus to the New task button. |

Keep the revision based on source, tool, and browser checks. The report does not measure time savings or how a fresh Codex conversation follows the instructions without additional prompting.
