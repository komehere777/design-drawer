---
version: alpha
name: Cinematic Dark
description: A dramatic, luxurious dark system with large light serif headlines, a muted gold accent, and vast empty space.
colors:
  background: "#0A0A0A"
  surface: "#141414"
  surface-alt: "#101010"
  on-surface: "#F2EEE6"
  on-surface-muted: "#A8A297"
  outline: "#2E2C29"
  primary: "#D4AF6A"
  on-primary: "#0A0A0A"
  secondary: "#F2EEE6"
  on-secondary: "#0A0A0A"
  inverse-surface: "#F2EEE6"
  on-inverse-surface: "#0A0A0A"
typography:
  headline-display:
    fontFamily: Cormorant Garamond, Noto Serif KR, serif
    fontSize: 84px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Cormorant Garamond, Noto Serif KR, serif
    fontSize: 48px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0em
  headline-md:
    fontFamily: Cormorant Garamond, Noto Serif KR, serif
    fontSize: 26px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0em
  body-lg:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 18px
    fontWeight: 300
    lineHeight: 1.85
    letterSpacing: 0em
  body-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.85
    letterSpacing: 0em
  body-sm:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0.02em
  label-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.2em
rounded:
  sm: 0px
  md: 0px
  lg: 2px
  full: 9999px
spacing:
  xs: 4px
  sm: 14px
  md: 24px
  lg: 40px
  xl: 72px
  section: 152px
  gutter: 40px
  container: 1200px
motion:
  state-change:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 36px
    height: 54px
  button-primary-hover:
    backgroundColor: "#E6C88C"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 36px
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 54px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.background}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 14px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 시네마틱 다크
  summaryKo: 검은 화면에 큰 명조 제목과 금빛 포인트. 영화 포스터처럼 고급스럽고 극적입니다.
  bestFor: 사진·영상 포트폴리오, 전시·공연 소개, 프리미엄 브랜드
  tags: [어두운, 고급스러운, 감성적인]
  mode: dark
  order: 7
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Noto+Serif+KR:wght@400;500;600&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 1px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: none
    shadowButton: none
    hoverLift: 0px
    headingTransform: none
    labelTransform: uppercase
    pageBackground: "radial-gradient(1200px 700px at 50% -10%, rgba(212, 175, 106, 0.14), transparent 70%)"
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(160deg, #2A2520, #0F0E0D 70%)"
---

## Overview

Cinematic Dark feels like the title sequence of a film. The page is nearly black, headlines are large and set in a light, elegant serif, and a single muted gold marks the one thing to act on. Empty space is used extravagantly. It suits photography and film portfolios, exhibitions and performances, and premium brands. The signature move is scale contrast: an enormous quiet headline next to tiny, widely tracked uppercase labels.

## Colors

- **Black (`{colors.background}`)** is the page, with a faint warm glow falling from the top like a spotlight: `{{style.pageBackground}}`. **Charcoal (`{colors.surface}`)** is for cards.
- **Ivory (`{colors.on-surface}`)** is the text color, a warm white. Never use pure `#FFFFFF`. **Ash (`{colors.on-surface-muted}`)** is for supporting text and labels.
- **Gold (`{colors.primary}`)** is the only accent: the primary button, thin decorative lines, and small markers. Use it on less than 5% of any screen.
- **Seam (`{colors.outline}`)** draws hairline borders that are barely visible.
- **Inverse (`{colors.inverse-surface}`)** flips one band to Ivory with Black text for maximum drama.

## Typography

Headlines use Cormorant Garamond for Latin and Noto Serif KR for Hangul, at weight 500, large and calm. Body text uses Pretendard at weight 300 with a very open 1.85 line-height. Labels are tiny (12px), uppercase (Latin only), and tracked at `0.2em`. Never bold a headline; let size do the work.

Load the fonts from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}` and sections are separated by `{spacing.section}`, far more than usual. One idea per screen. Prefer full-bleed imagery, centered single-column statements, and wide two-column splits with a lot of air between columns (`{spacing.xl}`). Do not fill empty space.

{{partial:responsive}}

## Elevation & Depth

There are no shadows: `box-shadow: {{style.shadowCard}}`. Depth comes from light and darkness: imagery fades into the black page, and Charcoal cards sit one step above it with a `{{style.borderWidth}}` Seam border. Use gradients from an image into black instead of hard image edges.

## Shapes

Shapes are sharp and architectural: buttons and inputs are perfectly square (`{rounded.md}`), cards and media have a barely perceptible `{rounded.lg}`. Thin 1px Gold lines may be used as decorative dividers. Media placeholders are dark warm gradients: `{{style.mediaBackground}}`.

## Motion & Micro-interaction

Motion is slow and graceful: `{motion.state-change.duration}` with `{motion.state-change.timingFunction}`. Content may fade and rise 16px into view on scroll, once. Hover changes are color fades only. Nothing is quick or bouncy. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Restrained, poetic, and confident. Say less.
- **Korean register:** Formal 합니다체 or noun-ending lines. Headlines are short and evocative.
- **Button and action labels:** Two or three words, such as "작품 보기" or "예약 문의".
- **Labels:** Short uppercase Latin words are welcome as decoration, such as `SELECTED WORKS` or `EST. 2026`.

## Components

- **Buttons:** The primary button is a Gold rectangle with Black uppercase tracked text, `{components.button-primary.height}` tall with wide `{components.button-primary.padding}` horizontal padding. On hover it lightens to `{components.button-primary-hover.backgroundColor}`. The secondary button is Black, the same as the page, with a Seam border and Ivory text.
- **Cards:** Charcoal with a Seam hairline border, `{components.card.padding}` padding, no shadow.
- **Inputs:** Black with a Seam border; on focus the border turns Gold.
- **Badges:** Small rectangles with a Seam border and Gold uppercase text.
- **Navigation:** Minimal. A logo, a few widely spaced links, and one button. A centered logo works well.
- **Signature component:** A full-width image with a gradient fade to black at the bottom and a headline overlapping the fade.

## Do's and Don'ts

- Do leave large areas of the screen empty.
- Do keep Gold rare so it stays precious.
- Don't use pure white, bright colors, or more than one accent.
- Don't bold headlines or use heavy sans-serif type for titles.
- Don't use rounded buttons, drop shadows, or busy card grids.
{{partial:accessibility}}
