---
version: alpha
name: Swiss Typo
description: A strict grid-based system in the International Typographic Style with huge heavy sans-serif type, black rules, and one red.
colors:
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-alt: "#F0F0F0"
  on-surface: "#000000"
  on-surface-muted: "#555555"
  outline: "#000000"
  primary: "#D80D1C"
  on-primary: "#FFFFFF"
  secondary: "#000000"
  on-secondary: "#FFFFFF"
  inverse-surface: "#D80D1C"
  on-inverse-surface: "#FFFFFF"
typography:
  headline-display:
    fontFamily: Inter, Pretendard Variable, Pretendard, sans-serif
    fontSize: 92px
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Inter, Pretendard Variable, Pretendard, sans-serif
    fontSize: 52px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Inter, Pretendard Variable, Pretendard, sans-serif
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter, Pretendard Variable, Pretendard, sans-serif
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter, Pretendard Variable, Pretendard, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter, Pretendard Variable, Pretendard, sans-serif
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  label-md:
    fontFamily: Inter, Pretendard Variable, Pretendard, sans-serif
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.04em
rounded:
  sm: 0px
  md: 0px
  lg: 0px
  full: 0px
spacing:
  xs: 4px
  sm: 12px
  md: 24px
  lg: 24px
  xl: 72px
  section: 120px
  gutter: 40px
  container: 1280px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: linear
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 28px
    height: 52px
  button-primary-hover:
    backgroundColor: "#000000"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 52px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    rounded: "{rounded.sm}"
    padding: 10px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 스위스 타이포
  summaryKo: 아주 크고 굵은 글자와 검은 선, 빨강 하나만으로 구성한 포스터 같은 스타일입니다.
  bestFor: 디자인 포트폴리오, 전시·학회 포스터형 사이트, 스튜디오 소개
  tags: [밝은, 대담한, 전문적인]
  mode: light
  order: 8
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 2px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: none
    shadowButton: none
    hoverLift: 0px
    headingTransform: none
    labelTransform: uppercase
    pageBackground: none
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(#D80D1C, #D80D1C) 0 0 / 38% 100% no-repeat, #F0F0F0"
---

## Overview

Swiss Typo follows the International Typographic Style: a strict grid, flush-left text, huge heavy sans-serif headlines, black rules, and exactly one color, red. It looks like a well-set poster. It suits design portfolios, exhibition and conference sites, and studios. The signature move is extreme type scale: a headline that fills the width of the page, aligned hard to the left edge of the grid.

## Colors

- **White (`{colors.background}`)** is the page and the card color. **Gray (`{colors.surface-alt}`)** is used sparingly for alternating bands.
- **Black (`{colors.on-surface}`, `{colors.outline}`)** is used for all text and all rules. **Mid Gray (`{colors.on-surface-muted}`)** is for captions only.
- **Signal Red (`{colors.primary}`)** is the only color. It fills the primary button, and it fills one full-width band per page (`{colors.inverse-surface}`) with white text.

There are no other hues, no tints of red, and no gradients.

## Typography

Inter for Latin and digits, Pretendard for Hangul. Headlines are weight 800 with very tight tracking (`-0.04em` at display size) and a line-height near 1.0. Body text is weight 400. Labels are small, bold, and uppercase (Latin only). All text is flush left and ragged right; never center and never justify.

Load the fonts from:

{{fontLinks}}

For Hangul headlines, relax the tracking to `-0.02em` and the line-height to at least 1.15 so syllable blocks do not collide.

{{partial:korean-typography}}

## Layout

A 12-column grid in a wide `{spacing.container}` container with `{spacing.gutter}` margins and `{spacing.lg}` gutters. Every element starts on a column line. Use asymmetric layouts, such as a narrow label column of two or three columns beside a wide content column. Sections are separated by `{spacing.section}` of space and a `{{style.borderWidth}}` black rule across the full container width. Numbers ("01", "02") are welcome as section markers.

{{partial:responsive}}

## Elevation & Depth

None. `box-shadow: {{style.shadowCard}}`. The page is a flat printed sheet. Hierarchy comes from type size, weight, position on the grid, and black rules.

## Shapes

Everything is rectangular, with a radius of `{rounded.md}` on every element, including avatars and badges. Rules and borders are `{{style.borderWidth}}` `{{style.borderStyle}}` black. Media placeholders are flat gray blocks with a solid red vertical bar: `{{style.mediaBackground}}`.

## Motion & Micro-interaction

Almost none: `{motion.state-change.duration}` `{motion.state-change.timingFunction}` color swaps. The primary button turns black on hover. Links gain a 2px underline. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Objective, concise, and factual. No adjectives that cannot be verified.
- **Korean register:** Noun-ending headlines and plain 합니다체 body text.
- **Button and action labels:** One or two words, such as "신청" or "작업 보기".
- **Numbers:** Use index numbers prominently, and dates and counts when the site owner has supplied them.

## Components

- **Buttons:** The primary button is a Signal Red rectangle with white bold uppercase text, `{components.button-primary.height}` tall. On hover it turns black. The secondary button is white with a 2px black border and black text.
- **Cards:** White with a 2px black border, square corners, and `{components.card.padding}` padding. Prefer rule-separated rows over cards wherever possible.
- **Inputs:** White with a 2px black border, square.
- **Badges:** Black rectangles with white uppercase text.
- **Navigation:** A plain bar with a 2px black rule underneath. Links are regular weight and flush left after the logo.
- **Signature component:** A numbered list in which each item has a large index number ("01") in the label column and its content in the wide column, separated by black rules.

## Do's and Don'ts

- Do align everything to the grid and keep all text flush left.
- Do make the headline much larger than feels comfortable.
- Don't use any color other than black, white, gray, and Signal Red.
- Don't round corners, add shadows, or center text.
- Don't use more than one red band or one red button per screen.
{{partial:accessibility}}
