---
name: "LeanLog Operating System"
description: "A calm, analytical, offline-first personal fitness, nutrition, and body-recomposition design system."
---

## Overview

LeanLog is a private, science-grounded, offline-first personal fitness, nutrition, and body-recomposition operating system for Android mobile (`390×844` viewport). The interface feels like a quiet, precision instrument: spacious, structured, and free of social noise, gamification, streaks, or guilt-tripping alarms. Every surface prioritizes legibility, tabular numeric alignment, and honest distinction between measured inputs, estimated metrics (`~`), calculated averages, and practical heuristics.

## Colors

The palette is anchored in a crisp, low-glare light mode: a subtle off-white canvas (`#F8FAFC`), pure white cards (`#FFFFFF`) framed by 1px hairline borders (`#E2E8F0`), deep slate primary ink (`#0F172A`), and muted slate secondary ink (`#64748B`). A single calm Deep Emerald/Teal accent (`#0F766E`) drives primary actions and active navigation states. Semantic status tints are reserved strictly for status pills and progress indicators—never decorative.

```yaml
colors:
  background: "#F8FAFC"
  on-background: "#0F172A"
  surface: "#FFFFFF"
  on-surface: "#0F172A"
  surface-subtle: "#F1F5F9"
  on-surface-subtle: "#475569"
  on-surface-muted: "#64748B"
  border: "#E2E8F0"
  primary: "#0F766E"
  on-primary: "#FFFFFF"
  primary-tint: "#F0FDFA"
  on-primary-tint: "#0F766E"
  status-success: "#16A34A"
  status-success-bg: "#F0FDF4"
  on-status-success-bg: "#15803D"
  status-warning: "#D97706"
  status-warning-bg: "#FFFBEB"
  on-status-warning-bg: "#B45309"
  status-recovery: "#EA580C"
  status-recovery-bg: "#FFF7ED"
  on-status-recovery-bg: "#C2410C"
  status-neutral: "#64748B"
  status-neutral-bg: "#F1F5F9"
  on-status-neutral-bg: "#475569"
  info-bg: "#EFF6FF"
  on-info-bg: "#1D4ED8"
```

## Typography

**Inter** provides a clean, geometric sans-serif hierarchy across all headings, labels, and body copy. All numeric figures (weights, calories, protein, reps, percentages, and dates) use `tabular-nums` (`tnum`) so columns and deltas align vertically without jitter.

```yaml
typography:
  display-sm:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
    fontFeature: "tnum"
  headline-lg:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.3px
    fontFeature: "tnum"
  headline-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.2px
    fontFeature: "tnum"
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.1px
    fontFeature: "tnum"
  title-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
    fontFeature: "tnum"
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
    fontFeature: "tnum"
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
    fontFeature: "tnum"
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
    fontFeature: "tnum"
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
    fontFeature: "tnum"
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
    fontFeature: "tnum"
```

## Layout & Spacing

Designed for a `390×844` Android mobile viewport with a 4px/8px spatial grid. Page margins are `16px` (`page-margin`), cards use `16px` internal padding (`gutter-lg`), and vertical stacks use `12px` (`gutter-md`) or `16px` (`gutter-lg`) gaps. A fixed 5-tab bottom navigation bar (`Today`, `Food`, `Train`, `Progress`, `Plan`) sits at the bottom of all primary destination screens, with matching bottom padding on `<main>` so content never hides behind the dock.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  page-margin: 16px
```

## Elevation & Depth

LeanLog uses **crisp hairline borders** (`1px solid #E2E8F0`) on pure white (`#FFFFFF`) cards over a `#F8FAFC` canvas. Drop shadows, glassmorphism, and backdrop blurs are intentionally avoided so data tables, charts, and macro bars read with clinical clarity.

## Shapes

Cards use a calm, medium-rounded `12px` (`md`) or `16px` (`lg`) radius, buttons and inputs use `10px` (`DEFAULT`), and status pills and quick-log chips use `9999px` (`full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, fast, and strictly functional: `120ms` ease-out for button taps, pill toggles, and collapsible meal accordions. Nothing bounces, pulses, or animates decoratively.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, factual, encouraging without hype. Never use guilt-tripping copy, exclamation marks, or red "failed" alarms.
- **Epistemic Clarity:** Distinguish clearly between Measured data, Estimated scale metrics (`~`), Calculated trends, and Practical Heuristics.
- **Formatting:** Sentence case for headings and buttons; uppercase tracking only for compact micro-labels like `NEXT ACTION` or `TODAY'S SPLIT`. All numbers use `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
