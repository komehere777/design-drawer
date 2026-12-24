---
version: alpha
name: Clean Minimal
description: A quiet black-and-white system with one blue accent, hairline borders, and generous whitespace.
colors:
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-alt: "#F6F6F4"
  on-surface: "#111111"
  on-surface-muted: "#666666"
  outline: "#E4E4E0"
  primary: "#111111"
  on-primary: "#FFFFFF"
  secondary: "#2457F5"
  on-secondary: "#FFFFFF"
  inverse-surface: "#111111"
  on-inverse-surface: "#FFFFFF"
typography:
  headline-display:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: -0.01em
  body-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-sm:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 56px
  section: 112px
  gutter: 32px
  container: 1120px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 22px
    height: 48px
  button-primary-hover:
    backgroundColor: "#333333"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 28px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 48px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    padding: 12px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 클린 미니멀
  summaryKo: 흰 바탕에 검은 글자, 가는 선만으로 정리한 가장 기본적인 스타일입니다.
  bestFor: 포트폴리오, 서비스 소개, 무엇이든 무난하게
  tags: [차분한, 전문적인]
  mode: light
  order: 1
  fontLinks:
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 1px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: none
    shadowButton: none
    hoverLift: 0px
    headingTransform: none
    labelTransform: none
    pageBackground: none
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(135deg, #F6F6F4, #E4E4E0)"
---

## Overview

Clean Minimal is a quiet, content-first system. The page is white, the text is near-black, and structure comes from whitespace and hairline borders instead of color or shadow. It suits portfolios, product pages, and any site where the content should speak and the design should stay out of the way. The one signature move is restraint: a single blue accent that appears rarely enough to mean something.

## Colors

The palette is almost entirely neutral.

- **Ink (`{colors.on-surface}`, also `{colors.primary}`)** is used for headlines, body text, and the primary button. The primary action is black, not colored.
- **Paper (`{colors.background}`)** is the page and card color. **Mist (`{colors.surface-alt}`)** tints alternating section bands and badges so sections separate without lines.
- **Graphite (`{colors.on-surface-muted}`)** is for supporting text such as lead paragraphs, captions, and metadata.
- **Hairline (`{colors.outline}`)** draws every border and divider.
- **Signal Blue (`{colors.secondary}`)** is the only hue. Use it for inline links, focus states, and at most one highlight per screen. Never use it as a large background.
- **Inverse (`{colors.inverse-surface}`)** flips one band per page to black, typically the final call to action or the footer.

## Typography

One family does everything: Pretendard, a neutral sans-serif designed for Hangul and Latin together. Hierarchy comes from size and weight alone. Headlines are bold (700) with slightly tight tracking; body text is regular (400) with a relaxed 1.7 line-height.

Load the font from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

Content sits in a centered container of `{spacing.container}` with `{spacing.gutter}` side padding. Sections are separated by `{spacing.section}` of vertical padding, which is deliberately large: whitespace is the main structural device. Inside a section, use `{spacing.xl}` between the heading block and the content, `{spacing.lg}` between cards, and `{spacing.md}` inside components. Align everything to a 12-column grid and prefer left-aligned text blocks; center only short headline blocks.

{{partial:responsive}}

## Elevation & Depth

The system is flat. Cards use `box-shadow: {{style.shadowCard}}` and are separated from the page by a `{{style.borderWidth}}` `{{style.borderStyle}}` border in `{colors.outline}`. Hierarchy is conveyed by borders, the Mist band color, and spacing. Do not add drop shadows, gradients on surfaces, or blur.

## Shapes

Corners are slightly softened, never pill-shaped: `{rounded.md}` for buttons and inputs, `{rounded.lg}` for cards and media. Only badges and avatars use `{rounded.full}`. Borders are always `{{style.borderWidth}}`. Media placeholders use a subtle neutral gradient: `{{style.mediaBackground}}`.

## Motion & Micro-interaction

Motion is nearly invisible. Hover and focus changes use `{motion.state-change.duration}` with `{motion.state-change.timingFunction}` and change color only. Nothing moves, scales, or bounces. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Plain, calm, and exact. Short sentences. No exclamation marks and no hype words.
- **Korean register:** Use the polite 해요체 for body copy ("모임을 한곳에서 관리해요") and noun-ending phrases for headlines.
- **Button and action labels:** A verb phrase that names the outcome, such as "무료로 시작하기" or "문의 보내기". Never "확인" or "클릭".
- **Numbers:** Use a specific figure when the site owner has supplied one. Otherwise describe plainly, without a number or a vague boast.

## Components

- **Buttons:** The primary button is solid Ink with white text, `{components.button-primary.height}` tall with `{components.button-primary.padding}` horizontal padding. On hover it lightens to `{components.button-primary-hover.backgroundColor}`. The secondary button is white with a Hairline border and Ink text. Use at most one primary button per section.
- **Cards:** White surface, Hairline border, `{rounded.lg}` corners, `{components.card.padding}` padding, no shadow.
- **Inputs:** `{components.input.height}` tall, Hairline border, `{rounded.md}` corners. The label sits above the field in label style.
- **Badges:** Pill-shaped, Mist background, Ink text, used for short status words.
- **Navigation:** A plain bar with a Hairline bottom border. Links are regular weight; the current page is not highlighted with color.
- **Section labels (eyebrows):** A small Ink label preceded by a 10px Ink square.

## Do's and Don'ts

- Do let whitespace separate sections before reaching for a border or a background band.
- Do keep Signal Blue to links, focus rings, and one highlight per screen.
- Don't add shadows, gradients on surfaces, or decorative illustrations.
- Don't use more than two font weights in one section.
- Don't center long paragraphs.
{{partial:accessibility}}
