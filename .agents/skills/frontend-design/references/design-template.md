---
version: alpha
name: Project design example
colors:
  primary: "#204282"
  canvas: "#F6F6F5"
  surface: "#FCFCF9"
  ink: "#161615"
  on-primary: "#FFFFFF"
typography:
  body:
    fontFamily: system-ui
    fontSize: 1rem
rounded:
  control: 8px
spacing:
  stack: 16px
components:
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "{spacing.stack}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
---

# Project design

## Overview

Replace the example tokens with approved project values. Describe who uses the interface, what they need to accomplish, and how the visual direction supports that task. Link to the source styles, component definitions, or other implementation files once they exist.

## Colors

Map the canvas, surfaces, text, primary action, and status colors to their roles. Check important text, boundaries, and focus states against their actual backgrounds.

## Typography

Name the fonts and where each text role appears. Include the intended heading hierarchy and how long labels wrap.

## Layout

Describe the spacing rhythm, content width, and how the reading order changes at narrow widths.

## Components

Document only recurring patterns and important states. For example, identify the primary action, show a visible focus indicator, and define how disabled and pending actions communicate their state. Capture scoped exceptions with a reason.

## Motion

For each recurring interaction that moves, record what triggers it, what the movement communicates, duration and easing, and what the user sees with reduced motion. Keep the final state available immediately.
