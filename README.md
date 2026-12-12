# Studio Forge

[![Catalog checks](https://github.com/jdpappdev/Studio-Forge/actions/workflows/catalog-check.yml/badge.svg)](https://github.com/jdpappdev/Studio-Forge/actions/workflows/catalog-check.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

**A frontend design toolkit for Codex and other coding agents.** Use it to plan a design around your product, build accessible interfaces, add purposeful motion, and review the result in the browser.

Studio Forge gives your agent four focused sets of instructions and a searchable design catalog. Bring any one skill into an existing project, or connect the optional local server to look up guidance as you work.

[Quick start](#quick-start) · [What you get](#what-you-get) · [Try a real task](#try-a-real-task) · [Connect the MCP server](#connect-the-mcp-server)

## What you get

| Skill | Use it to |
| --- | --- |
| [Frontend design](.agents/skills/frontend-design/SKILL.md) | Give a site or product a distinct visual direction. Plan hierarchy, layout, and responsive reading order. For landing pages, clarify the offer, primary action, and proof before styling. |
| [React UI engineering](.agents/skills/react-ui-engineering/SKILL.md) | Implement or refactor React components while preserving behavior, accessibility, and the project's conventions. |
| [Motion design](.agents/skills/motion-design/SKILL.md) | Give an interaction a reason to move. Define timing, what happens when users interrupt it, and how it behaves with reduced motion. |
| [UI/UX review](.agents/skills/ui-ux-review/SKILL.md) | Review an existing interface and rank issues by their effect on the user. Check task flow, accessibility, and responsive behavior. |

For a larger application or feature, start with the [full-stack project prompt](templates/full-stack-project-master-prompt.md). It turns a brief into completion criteria, brings risky assumptions forward, and makes room to verify business rules and permissions.

For substantial interface work, read the project's `DESIGN.md` or existing design guide first. It gives the next person or agent the same visual rules for colors, type, spacing, components, and motion. When a new direction needs a guide, start with the [design file example](.agents/skills/frontend-design/references/design-template.md). Use the [design reference index](.agents/skills/frontend-design/references/design-reference-index.md) when exploring that direction.

## Quick start

From the project you want to work on, use the [Skills CLI](https://github.com/vercel-labs/skills) with Node.js 22.20 or later.

```sh
npx skills add jdpappdev/Studio-Forge --skill frontend-design -a codex
```

Replace `frontend-design` with `react-ui-engineering`, `motion-design`, or `ui-ux-review` to install a different skill. Add `-g` to use it across projects. The Markdown files are also available directly under [`.agents/skills/`](.agents/skills/).

## Try a real task

Ask your agent to use the frontend design skill on a page you already own.

> Use Studio Forge's frontend design skill to improve our sign-up page. Keep the existing fields, validation, and submission. Identify the main action, show evidence near the claims it supports, and check the finished page at phone and desktop widths. Tell me what you verified.

The existing form gives the agent something concrete to preserve. Ask it to show the design choice it made, the behavior it checked, and any checks it could not run.

## Connect the MCP server

The optional Model Context Protocol (MCP) server gives your agent two ways to consult Studio Forge from a compatible client. It runs locally over standard input and output and reads its bundled catalog and workflow definitions. Your coding agent handles project changes through its own tools and permissions.

With [Bun](https://bun.sh/) on your path, clone the repository and install the server dependencies.

```sh
git clone https://github.com/jdpappdev/Studio-Forge.git
cd Studio-Forge/mcp-server
bun install
```

**VS Code.** Open the `Studio-Forge` folder in VS Code and start `studio-forge` from the MCP Servers view. The repository includes the [workspace configuration](.vscode/mcp.json).

**Codex.** Run these commands with the absolute path to your checkout. Use forward slashes in the path on Windows. Open a new Codex session after registering the server.

```sh
codex mcp add studio-forge -- bun "/absolute/path/to/Studio-Forge/mcp-server/src/index.mjs"
codex mcp get studio-forge
```

### What the server returns

| Tool | Example |
| --- | --- |
| `search_design_guidance` | Ask “How can I keep keyboard focus in a dialog?” or search for `landing page audience offer primary action objections proof` in the `design` domain. |
| `get_design_workflow` | Ask for `motion` for a checklist covering purpose, timing, interruption, and reduced motion. Other workflows are `design`, `implement`, and `review`. |

Search domains include `design`, `ui-ux`, `design-system`, `motion`, `accessibility`, `responsive-design`, `react`, `review`, and `implementation`. See the [catalog](knowledge/catalog.mjs) for entries and source references, or read the [architecture](ARCHITECTURE.md) for the server's scope and data flow.

## Project notes

- [Changelog](CHANGELOG.md) and [workflow review notes](docs/) record changes and the evidence used to review them.
- [Contributing](CONTRIBUTING.md) explains how to propose guidance and run the catalog checks. The [Code of Conduct](CODE_OF_CONDUCT.md) sets community expectations.
- [Security](SECURITY.md) explains how to report a vulnerability privately. Studio Forge is available under the [MIT License](LICENSE). Referenced third-party projects retain their own license terms.
