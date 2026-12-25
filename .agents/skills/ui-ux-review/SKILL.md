---
name: ui-ux-review
description: Audit an existing interface for visual hierarchy, usability, accessibility, responsive behavior, and interaction quality. Use when asked to critique or review UI/UX.
---

# UI/UX review

Separate confirmed task blockers from style choices and craft recommendations; do not assign release severity to a visual preference without a concrete user impact.

Review the implementation and rendered experience where available. This skill synthesizes review ideas from Impeccable, Interface Design, and Vercel's agent-skills. It is an advisory review: do not make edits unless the user also asks for fixes.

## Review in this order

1. **Purpose:** Can a user tell where they are, what the screen is for, and what action to take?
2. **Hierarchy and craft:** Is there a clear focal point? Are typography, spacing, density, surfaces, and alignment coherent with the product?
3. **Task flow and preservation:** Are navigation, labels, states, forms, errors, empty states, and confirmations understandable? Does each control behave as named? In a redesign, compare existing copy, routes, links, fields, handlers, state, and useful test hooks against the proposed result; call out anything removed or changed.
4. **Accessibility:** Check semantics, accessible names, keyboard order, visible focus, contrast, labels, alt text, motion preferences, and status announcements where relevant.
5. **Responsive behavior:** Check for clipped content, collisions, overflow, poor wrapping, tiny touch targets, and layouts that fail at narrow widths or zoom. Include long or translated text when relevant.
6. **Performance:** Note heavy assets, unnecessary animation, avoidable React work, or expensive rendering only when supported by the code or measurements.

## Report findings

- Rank issues as **Blocker**, **High**, **Medium**, or **Polish** by user impact.
- Reserve **Blocker** for confirmed failures that prevent the main task, a serious accessibility barrier, or a broken supported layout; rank polish by concrete user impact.
- Cite a concrete file and line when reviewing source, or a specific screen/state when reviewing a rendered page.
- State the observed problem and a practical fix. Separate confirmed issues from questions or items that need browser verification.
- Keep the report focused: lead with the few fixes that would most improve the experience. Include what you checked and what you could not inspect.

For each confirmed finding, give the triggering action, affected state, observed evidence, and user impact before suggesting a correction. Label unverified concerns separately. When reviewing a change, compare the relevant existing behavior and report only supported regressions. This evidence format adapts the local Agent Workflow Kit's `repository-code-review` approach.

