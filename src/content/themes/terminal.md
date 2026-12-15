---
version: alpha
name: Terminal
description: A dark, monospaced system that looks like a command line, with phosphor green on near-black and dashed rules.
colors:
  background: "#0C0F0A"
  surface: "#11150F"
  surface-alt: "#0F130D"
  on-surface: "#D6F5C8"
  on-surface-muted: "#8FA886"
  outline: "#2F3F2A"
  primary: "#7CFF6B"
  on-primary: "#0C0F0A"
  secondary: "#FFC857"
  on-secondary: "#0C0F0A"
  inverse-surface: "#D6F5C8"
  on-inverse-surface: "#0C0F0A"
typography:
  headline-display:
    fontFamily: JetBrains Mono, Nanum Gothic Coding, ui-monospace, monospace
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: JetBrains Mono, Nanum Gothic Coding, ui-monospace, monospace
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.01em
  headline-md:
    fontFamily: JetBrains Mono, Nanum Gothic Coding, ui-monospace, monospace
    fontSize: 19px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0em
  body-lg:
    fontFamily: JetBrains Mono, Nanum Gothic Coding, ui-monospace, monospace
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: 0em
  body-md:
    fontFamily: JetBrains Mono, Nanum Gothic Coding, ui-monospace, monospace
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: 0em
  body-sm:
    fontFamily: JetBrains Mono, Nanum Gothic Coding, ui-monospace, monospace
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  label-md:
    fontFamily: JetBrains Mono, Nanum Gothic Coding, ui-monospace, monospace
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.06em
rounded:
  sm: 0px
  md: 0px
  lg: 0px
  full: 0px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 28px
  xl: 48px
  section: 88px
  gutter: 28px
  container: 1040px
motion:
  state-change:
    duration: 80ms
    delay: 0ms
    timingFunction: steps(2, end)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.sm}"
    padding: 20px
    height: 44px
  button-primary-hover:
    backgroundColor: "#B6FFAA"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 24px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 44px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.background}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.sm}"
    padding: 10px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 터미널
  summaryKo: 검은 화면에 초록 글자. 명령줄 화면처럼 고정폭 글꼴과 점선으로만 구성합니다.
  bestFor: 개발자 포트폴리오, 기술 블로그, 해커톤·동아리 소개
  tags: [어두운, 개성 있는, 기술적인]
  mode: dark
  order: 5
  fontLinks:
    - https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&family=Nanum+Gothic+Coding:wght@400;700&display=swap
  style:
    borderWidth: 1px
    borderStyle: dashed
    buttonBorderColor: transparent
    shadowCard: none
    shadowButton: none
    hoverLift: 0px
    headingTransform: none
    labelTransform: uppercase
    pageBackground: "repeating-linear-gradient(0deg, rgba(124, 255, 107, 0.035) 0 1px, transparent 1px 4px)"
    surfaceBlur: 0px
    mediaBackground: "repeating-linear-gradient(135deg, #11150F 0 10px, #1A2216 10px 20px)"
---

## Overview

Terminal borrows the look of a command line: a near-black screen, phosphor-green text, one monospaced typeface, and dashed rules where other systems would use boxes and shadows. It suits developer portfolios, technical blogs, hackathon pages, and club sites that want to feel made by people who write code. Nothing is rounded, nothing glows softly, and nothing pretends to be paper.

## Colors

- **Screen (`{colors.background}`)** is the page: a green-tinted black, never pure `#000`. **Panel (`{colors.surface}`)** is one step lighter for cards.
- **Phosphor (`{colors.on-surface}`)** is the default text color, a pale green that stays readable for long passages. **Dim (`{colors.on-surface-muted}`)** is for comments, captions, and metadata.
- **Prompt Green (`{colors.primary}`)** is the bright accent for the primary button, key links, and markers. Its text color is Screen.
- **Amber (`{colors.secondary}`)** is the warning-light accent for badges and highlighted values. Use it sparingly and never next to Prompt Green in the same component.
- **Rule (`{colors.outline}`)** draws every dashed border.
- **Inverse (`{colors.inverse-surface}`)** flips a band to pale green with Screen-colored text, like selected text in a terminal.

## Typography

Everything is monospaced: JetBrains Mono for Latin and digits, Nanum Gothic Coding for Hangul. There is no second family. Hierarchy comes from size and weight (400 and 700 only). Labels are uppercase with `0.06em` tracking, in the manner of column headers in a CLI table.

Load the fonts from:

{{fontLinks}}

Monospaced Hangul is wide, so keep headlines short and keep the body size modest.

{{partial:korean-typography}}

## Layout

Content sits in a `{spacing.container}` container with `{spacing.gutter}` side padding, narrower than usual so monospaced lines stay readable. Sections use `{spacing.section}` vertical padding. Treat the page as a text grid: left-align everything, line items up in columns, and separate groups with dashed rules instead of whitespace alone. The page background carries faint horizontal scanlines: `{{style.pageBackground}}`.

{{partial:responsive}}

## Elevation & Depth

There is no elevation. Cards use `box-shadow: {{style.shadowCard}}` and are outlined with a `{{style.borderWidth}}` `{{style.borderStyle}}` border in `{colors.outline}`. Depth is suggested only by the Panel color being one step lighter than Screen. No blur, no glow, no gradients on surfaces.

## Shapes

Every corner is square: all radius tokens are `{rounded.sm}`. Borders are `{{style.borderWidth}}` `{{style.borderStyle}}`. Media placeholders are diagonal hatch patterns: `{{style.mediaBackground}}`. Icons are simple filled squares, bars, and rings; do not use rounded icon sets.

## Motion & Micro-interaction

Motion is instant and stepped, like a screen redraw: `{motion.state-change.duration}` with `{motion.state-change.timingFunction}`. Hover swaps colors without easing. A blinking block cursor after the hero headline is the only permitted looping animation, and it must stop under `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Dry, precise, and a little playful. Write like good documentation.
- **Korean register:** Short 합니다체 or noun-ending lines ("출석을 자동으로 기록합니다").
- **Button and action labels:** Short verb phrases. A leading prompt character is allowed on the primary button, for example "> 시작하기".
- **Section labels:** Uppercase Latin labels that read like commands or paths, for example `FEATURES` or `~/pricing`.

## Components

- **Buttons:** The primary button is a solid Prompt Green block with Screen-colored bold text, `{components.button-primary.height}` tall, square corners. On hover it brightens to `{components.button-primary-hover.backgroundColor}`. The secondary button is Screen-colored with a dashed Rule border and Prompt Green text.
- **Cards:** Panel background, dashed Rule border, square corners, `{components.card.padding}` padding.
- **Inputs:** Screen background, dashed Rule border, Phosphor text. The placeholder is in Dim.
- **Badges:** Square, Screen background, Amber uppercase text, dashed border.
- **Navigation:** A plain bar with a dashed bottom rule. The logo is the site name in bold preceded by a small Prompt Green square.
- **Signature component:** A code-style block with Dim line numbers on the left for showing steps or features as a numbered list.

## Do's and Don'ts

- Do keep everything left-aligned and on the text grid.
- Do use dashed rules to separate content instead of cards wherever possible.
- Don't round any corner or add any shadow, glow, or blur.
- Don't introduce a second typeface or an italic.
- Don't use Prompt Green for long passages of text; it is an accent.
{{partial:accessibility}}
