# Studio Forge

**Frontend design, motion, and review for coding agents.**

Studio Forge gives Codex a practical way to design and build an interface around the product. Use it to set a visual direction, implement it in your existing stack, and check how the result behaves on screen. Bring one skill into an existing project or connect the optional local MCP server to look up design guidance as you work.

[Quick start](#quick-start) · [Project example](#studio-forge-in-practice) · [Connect the MCP server](#connect-the-mcp-server)

## What you can do with it

| Skill | Use it for |
| --- | --- |
| [Frontend Design](.agents/skills/frontend-design/SKILL.md) | Define the visual hierarchy and responsive layout. For a landing page, make the offer, primary action, and supporting proof clear before styling. |
| [React UI Engineering](.agents/skills/react-ui-engineering/SKILL.md) | Build or refactor React components while preserving interaction behavior, accessibility, and project conventions. |
| [Motion Design](.agents/skills/motion-design/SKILL.md) | Give motion a purpose and decide how it behaves during rapid input, interrupted transitions, and reduced-motion use. |
| [UI/UX Review](.agents/skills/ui-ux-review/SKILL.md) | Check task flows, keyboard use, and responsive layouts. Prioritize issues by their impact on the person using the interface. |

For a new design direction, use the [design reference index](.agents/skills/frontend-design/references/design-reference-index.md) and record your own choices for type, color, spacing, components, and motion in a project design guide. The [DESIGN.md example](.agents/skills/frontend-design/references/design-template.md) gives you a starting point. For a larger feature, the [full-stack project prompt](templates/full-stack-project-master-prompt.md) helps define completion checks, verify risky assumptions early, and plan the work in stages.

For complex interface animation, the [motion review sheet](.agents/skills/motion-design/references/motion-review.md) records the intended sequence and observed behavior. UI reviews also separate confirmed findings from questions that need verification.

## Studio Forge in practice

We used Studio Forge to review Plotline’s task board and its New task dialog. In Chrome, the High priority filter narrowed the board from 27 tasks to 14 with both standard and reduced motion. Keyboard dragging still moved a card to In progress. At a 390 px viewport, the dialog fit the screen and Escape returned focus. [Read the project review](docs/design-file-workflow-review-2026-12-05.md)

## Quick start

From the project you want to work on, run this with Node.js 22.20 or later.

```sh
npx skills add jdpappdev/Studio-Forge --skill frontend-design -a codex
```

Replace `frontend-design` with `react-ui-engineering`, `motion-design`, or `ui-ux-review` to choose another skill. Add `-g` to make it available across projects, or open the [skill files](.agents/skills/) directly.

Try a brief with an outcome and a behavior to preserve.

> Use Studio Forge’s frontend design skill to improve our sign-up page. Keep the fields, validation, and submission behavior. Make the main action easier to find, then check keyboard navigation and the layout at phone and desktop widths. Tell me what you verified.

## Connect the MCP server

The optional server is a read-only reference for compatible coding agents. It runs locally over stdio and serves the bundled design catalog and workflow checklists. Your agent uses its own tools and permissions to work on the project. [Architecture](ARCHITECTURE.md)

| Tool | What it returns |
| --- | --- |
| `search_design_guidance` | Relevant catalog entries for questions about navigation, layout, accessibility, responsive design, motion, React, and other frontend topics. |
| `get_design_workflow` | A checklist for one of four tasks, covering design, implementation, motion, or review. |

Clone or download this repository using **Code**. With Bun on your PATH, open the repository folder and install the server dependencies.

```sh
cd mcp-server
bun install
```

**Codex.** Register the server using the absolute path to your checkout. Use forward slashes on Windows, then start a fresh Codex session.

```sh
codex mcp add studio-forge -- bun "/absolute/path/to/Studio-Forge/mcp-server/src/index.mjs"
codex mcp get studio-forge
```

**VS Code.** Open the repository root and start `studio-forge` from the MCP Servers view. The [workspace configuration](.vscode/mcp.json) points to the local server.

Studio Forge is a jdpappdev project released under the [MIT license](LICENSE).

[Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md) · [Code of conduct](CODE_OF_CONDUCT.md)
